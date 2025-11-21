import { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import * as servise from "./user.service"
import bcrypt from 'bcrypt';
import { server } from '../../index';

async function handleregister(request : FastifyRequest, reply : FastifyReply)
{
    const user = request.body as any;
    if (!user.username || !user.email || !user.password)
      return reply.code(400).send({ error: 'username, email, password required' });

    if (!servise.checkeEmail(user.email))
      return reply.code(400).send({ error: "Invalid email format" });

    if (user.password.length < 8)
      return reply.code(400).send({error: "password Minimun 8 character"});
    try
    {
      await servise.createUser(user);
      return reply.code(201).send({message: "register successfull"});
    }
    catch(err: any)
    {
      return reply.code(409).send({ error: 'User or email already  exists' });
    }
}
  
async  function  handlelogin(request : FastifyRequest, reply : FastifyReply)
{
  let  avatar;
  const { username, password } = request.body as { username: string; password: string};
  if (!username || !password)
    return reply.code(400).send({ error: 'username and password required' });
  const user = servise.findByUsername(username) as any;
  if (!user)
    return reply.code(404).send({ error: 'User not found' });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok)
    return reply.code(401).send({ error: 'Invalid password'})
  const host = request.headers.host;
  if (user.avatar_path.startsWith("https://"))
    avatar = user.avatar_path;
  else
    avatar = `http://${host}/api/image/${user.avatar_path}`;
  const infoUser = servise.infoRespons(user,avatar);
  if (user.twofa_enabled == 1)
    await servise.sendTwofa(reply,infoUser);
  else
    await servise.sendRespons(server,infoUser,reply)
};

function handlelogout(request : any, reply : FastifyReply)
{

  try
  {
    reply.clearCookie("auth_token", { path: "/" });
    reply.code (200).send ({message: "Logout successful" })
  }
  catch (erro :any)
  {
    return reply.code(401).send({erro: "Invalid Token"})
  }
}

async function updateAvatar(request :any,reply: FastifyReply)
{
    const user_id  = request.user_id as number;
    const file = await request.file();
    const allowed = ['image/png', 'image/jpeg', 'image/webp'];

    if (!allowed.includes(file.mimetype))
      return reply.code(400).send({ error: 'Invalid file type' });
    try
    {
      const  avatarFile = await servise.UpdateAvatar(file,user_id);
      const host = request.host;
      const avatarPath = `http://${host}/api/image/${avatarFile}`;
      return reply.code(200).send({message:"Update successful", avatar : avatarPath});
    }
    catch(error: any)
    {
      return reply.code(500).send({error: "Failed to update avatar"});
    }
};

async function updateEmail(request : FastifyRequest,response : FastifyReply)
{
  const {email} = request.body as {email :string};
  const user_id : number = (request as any).user_id;

  if (!servise.checkeEmail(email))
    return response.code(400).send({ error: "Invalid email format" });
  try
  {
    servise.UpdateEmail(email,user_id)
    return response.code(200).send({ message: "Update successful"});
  }
  catch (err)
  {
     return response.code(409).send({ error: "email already in exist" });
  }
}

async function updateUsername(request : FastifyRequest,response: FastifyReply)
{
  const {username} = request.body as {username :string};
  const user_id : number = (request as any).user_id as number;
  try
  {
    servise.UpdateUsername(username,user_id)
    return response.send({ message: "Update username successful"});
  }
  catch (err)
  {
    return response.code(409).send({ error: "username already in exist" });
  }
}

async function sendProfile(request : FastifyRequest, reply : FastifyReply)
{
  let avatar;
  const user_id = (request as any).user_id as number;
  try
  {
    const user = servise.findUserById(user_id)  as any;
    const host = request.headers.host;
    if (user.avatar_path.startsWith("https://"))
      avatar = user.avatar_path;
    else 
      avatar = `http://${host}/api/image/${user.avatar_path}`;
    const userInfo = servise.infoRespons(user,avatar);
    return reply.send(userInfo);
  }
  catch(error)
  {
    reply.code(400).send({messag: "error to get me"})
  }
}

async function updatePassword(request : any,reply : FastifyReply)
{
  const user_id = request.user_id as number;
  const {newpassword,oldpassword} = request.body as {newpassword : string,oldpassword : string}
  if (!newpassword ||!oldpassword)
      return reply.code(400).send({error: "error password"})
  const user = servise.findUserById(user_id)  as any;
  const ok = await bcrypt.compare(oldpassword,user.password)
  if (!ok)
    return reply.code(401).send({ error: 'Invalid password'})
  if (newpassword == oldpassword)
    return reply.code(400).send({error: "new password must be different vs old password"})
  if (user.password.length < 8)
    return reply.code(400).send({error: "password Minimun 8 character"});
  try
  {
    await servise.ApdatePassword(user_id,newpassword);
    reply.send({message: "password update successful"})
  }
  catch (error)
  {
    reply.code(500).send({error: "failed to update password"})
  }
}

function sendUsers(request : FastifyRequest,reply : FastifyReply)
{
  const user_id = (request as any).user_id as number;
  const users = servise.getAllUsers(user_id);
  return reply.code(200).send(users);
}

export function userManagement(server : FastifyInstance)
{
  server.post("/api/register",handleregister)
  server.post('/api/login',handlelogin)
  server.post ("/api/logout",{onRequest: [(server as any ).authenticate]},handlelogout)
  server.post ("/api/update/avatar",{onRequest: [(server as any ).authenticate]},updateAvatar)
  server.post("/api/update/email",{onRequest: [(server as any ).authenticate]},updateEmail);
  server.post("/api/update/username",{onRequest: [(server as any ).authenticate]},updateUsername);
  server.get('/api/me',{onRequest: [(server as any ).authenticate]},sendProfile)
  server.post("/api/password",{onRequest: [(server as any).authenticate]},updatePassword)
  server.get("/api/users",{onRequest: [(server as any ).authenticate]},sendUsers)
}