import {db} from '../database/database';
import { pipeline } from 'stream/promises';
import fsp from 'fs/promises';
import fs from 'fs';
import path from 'path';
import { randomUUID } from 'crypto';
import bcrypt from 'bcrypt';
import { FastifyReply } from 'fastify';
import { sendToEmail } from '../auth/twofa';
import {User} from "../../schema/types"

export function infoRespons(user : any, avatar :string) : User
{
 const  profiledata: User = {
    id: user.user_id,
    username: user.username,
    email: user.email,
    avatar_path: avatar,
    created_at: user.created_at,
    status: {
    wins: user.wins,
    losses: user.losses,
    total_matches: user.total_matches
    }
  }
  return profiledata;
}
export function checkeEmail(email: string)
{
  const emailRegex = /^[^\s]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email)
}  
 
export async function  UpdateAvatar(file: any, user_id: number)
{
  let stmt = db.prepare ("SELECT avatar_path FROM users WHERE id = ?")
  const {avatar_path} = stmt.get(user_id) as {avatar_path :string};
  
  const ext = path.extname(file.filename);
  const newName = `${Date.now()}_${randomUUID()}${ext}`;
  if (avatar_path != "avatar.png" && !avatar_path.startsWith("https:/"))
    fsp.unlink(`image/${avatar_path}`);
  await pipeline(file.file, fs.createWriteStream(`./image/${newName}`));
  stmt = db.prepare("UPDATE users SET avatar_path = ? WHERE id = ? ");
  stmt.run(newName,user_id);
  return newName;
}

export async function ApdatePassword(user_id : number,newpassword : string)
{
  const hash = await bcrypt.hash(newpassword , 12);
  const stmt = db.prepare (`UPDATE users SET password = ? WHERE id = ?`)
  return stmt.run(hash,user_id)
}

export async function sendTwofa(reply :any,user : User)
{
  sendToEmail(user.id,user.email);
  const token = await reply.jwtSign({user_id : user.id, token_type: "2fa"},{expiresIn: '5m'});
  return reply.code(202).send({token: token, message: 'Verification code sent. Check your inbox.'});
}

export async function  sendRespons(server: any, infouser : User,reply : any)
{
  const token = await reply.jwtSign({user_id : infouser.id, token_type: "access"});
  reply.setCookie("auth_token", token, {
        httpOnly: true,
        secure: false,
        sameSite: true,
        path: "/"
      }).send({message: "Login successful",user: infouser});
}

export async function createUser(user : any)
{
  const hash = await bcrypt.hash(user.password, 12);
  let stmt = db.prepare('INSERT INTO users (username, email, password) VALUES (?, ?, ?)');
  const status = stmt.run(user.username, user.email, hash);
  stmt = db.prepare (`INSERT INTO user_stats (user_id) VALUES (?)`)
  stmt.run (status.lastInsertRowid);
  return status;
}

export function findByUsername(username: string)
{
  const stmt = db.prepare(` SELECT * 
      FROM user_stats s
      JOIN users u ON s.user_id = u.id
      WHERE u.username = ?`);

  return stmt.get(username);
}

export function UpdateEmail(email: string, user_id: number)
{
  let stmt;
  stmt = db.prepare("UPDATE users SET email = ? WHERE id = ?");
  const result = stmt.run(email, user_id);
  if (result.changes > 0)
    return true;
  return false
}

export function UpdateUsername(username : string,user_id : number)
{
  let stmt;
  stmt = db.prepare("UPDATE users SET username = ? WHERE id = ?");
  const result = stmt.run(username, user_id);
  return true;
}
export function findUserById(id: number)
{
   const stmt = db.prepare(` SELECT * 
      FROM user_stats s
      JOIN users u ON s.user_id = u.id
      WHERE u.id = ?`);
  return stmt.get(id);
}

// export function addToken(token: string,user_id: number)
// {
//   const stmt = db.prepare('INSERT INTO session (token, user_id) VALUES (?, ?)');
//   return stmt.run(token,user_id);
  
// }

// export function DeleteToken(user_id: number)
// {
//   const stmt = db.prepare ("DELETE FROM session WHERE id = ?")
//   return stmt.run (user_id);

// }

export function getAllUsers(user_id :number)
{
  const stmt = db.prepare ("SELECT id,username FROM users WHERE id != ?");
  const users = stmt.all(user_id);
  return users;
}

export function getProfile(user_id: number)
{
   const stmt = db.prepare('SELECT id, username, avatar_path, created_at, wins, losses, total_matches FROM users WHERE id = ?');
  const user =  stmt.get(user_id) as any;
  return user;
}
