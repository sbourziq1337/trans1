import {server} from "../../index"
import {db} from "../database/database"
import { FastifyInstance } from "fastify";
import { User } from "../../schema/types";
import {infoRespons,findUserById,sendRespons} from '../user/user.service'

const nodemailer = require("nodemailer");

function getEmailInDB (user_id : number)
{
   const stmt = db.prepare (`SELECT email from users where id = ?`);
   return stmt.get(user_id);
}
function getSicriteInDB(user_id : number)
{
   const stmt = db.prepare ("select twofa_sicrite from users where id = ?")
   const {twofa_sicrite} = stmt.get(user_id) as {twofa_sicrite : number};
   return twofa_sicrite;
}

function addNumberInDB(number : number,user_id : number)
{
   const stmt = db.prepare("UPDATE users SET twofa_sicrite = ? where id = ?")
   stmt.run (number,user_id);
}

function changeStatus2faInDB(user_id :number)
{
   const stmt = db.prepare("UPDATE users SET twofa_enabled = ? where id = ?")
   stmt.run (1,user_id);
}

function generateNumber() : number
{
   return Math.floor(Math.random() * 900000);
}

export async function  sendToEmail(user_id : number,email: string)
{
   const number = generateNumber();
   const transport = nodemailer.createTransport({
   host: process.env.EMAIL_HOST,
   port: process.env.EMAIL_PORT,
   auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
   }
})
   const info = await transport.sendMail({
   from: process.env.EMAIL,
   to: email,
   subject: 'confirm',
   text: `here is your code confirm ${number}`})
   addNumberInDB(number,user_id);
}

async function setuptwofa(request : any,reply : any)
{
   const user_id = request.user_id;
   try
   {
      const {email} = getEmailInDB(user_id) as {email : string};
      await sendToEmail(user_id,email);
      reply.send({ message: "check your email for the verification" })
   }
   catch (err)
   {
      reply.code(500).send({ error: 'Mail send failed'})
   }
}

async function verify2fa(request : any,reply : any)
{
   const token = await request.jwtVerify();
   if (token.token_type !== "2fa")
      return reply.code(401).send ()
   const user_id = token.user_id;
   const {twofa} = request.body as {twofa: number};
   try
   {
      const secrite = getSicriteInDB(user_id);
      if (secrite == twofa)
      {
         let avatar;
         const user =  findUserById(user_id) as any;
         const host = request.host;
         if (user.avatar_path.startsWith("https://"))
            avatar = user.avatar_path;
         else 
            avatar = `http://${host}/image/${user.avatar_path}`;
         const responseInfo = infoRespons(user,avatar)
         sendRespons(server,responseInfo,reply)
      }
      else
         return reply.code(400).send("invalid Two-factor authentication code")
      }
      catch(error)
      {
         reply.code(500).send("Failed to confirm two-factor authentication")
      }
}

function confirm2tfa(request : any,reply : any)
{
   const {twofa} = request.body as {twofa: number};
   if (!twofa)
      return reply.code(400).send({error: "sicrite must not impty"})
   const user_id = 1;
   try
   {
      const secrite = getSicriteInDB(user_id);
      if (secrite == twofa)
      {
         changeStatus2faInDB(user_id);
         return reply.send({message:"Two-factor authentication enabled"})
      }
      else
         return reply.code(400).send({error:"invalid Two-factor authentication code"})
   }
   catch(error)
   {
      reply.code(500).send({error:"Failed to confirm two-factor authentication"})
   }
   }

export function twoFactore(server: any)
{   

    server.get("/api/email/setup",{onRequest : server.authenticate},setuptwofa)

   server.post("/api/email/confirm",{onRequest: server.authenticate},confirm2tfa)

   server.post("/api/2fa/verify",verify2fa)
}