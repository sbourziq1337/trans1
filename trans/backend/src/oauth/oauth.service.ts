import {db} from "../database/database"

export function addUserInDatabase(intra_id : number, username: string, avatar: string,email: string)
{
  let user;
  let stmt; 
  let user_id;
  stmt = db.prepare(`SELECT id FROM users WHERE intra_id = ?`)
  user_id = stmt.get (intra_id) as {id : number}
  if (user_id)
    return user_id
  stmt = db.prepare(`SELECT id FROM users WHERE email = ?`)
  user_id = stmt.get (intra_id) as {id : number}
  if (user_id)
  {
    stmt = db.prepare (`UPDATE users SET intra_id = ? WHERE user_id = ?`)
    stmt.run (intra_id,user_id);
    return user_id
  }

  stmt = db.prepare(`INSERT INTO users(intra_id, username, email,avatar_path) VALUES (?, ?, ?,?)`)
  user = stmt.run(intra_id, username, email,avatar);

  const newuserId = user.lastInsertRowid as number;
  stmt = db.prepare('INSERT INTO user_stats (user_id) VALUES (?)');
  stmt.run(newuserId);
  return newuserId
}