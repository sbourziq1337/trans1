import {db} from '../database/database'
import { Friend } from '../../schema/types';

export function BlockeFriend(user_id: number, friend_id: number)
{
  const stmt = db.prepare (`UPDATE friends set status=? WHERE (user_id =? AND friend_id = ?)
    OR (friend_id = ? AND user_id =?)`)
    stmt.run ("blocked",user_id,friend_id,user_id,friend_id);
}

export function getFriends(user_id: number)
{
  const stmt = db.prepare(`SELECT u.id, u.username, u.avatar_path
      FROM friends f
      JOIN users u
      ON (u.id = f.friend_id AND f.user_id = ?)
      OR (u.id = f.user_id AND f.friend_id = ?)
      WHERE f.status = 'accepted'`)
   const friends =  stmt.all(user_id,user_id) as Friend[];
   return friends;
}

export function AcceptFriend(user_id: number,friend_id: number)
{
    const stmt = db.prepare (`UPDATE friends SET status=? WHERE user_id = ? AND friend_id = ?`);
    stmt.run('accepted',friend_id,user_id);
}

export function AddFriend(user_id: number,friend_id: number)
{
    const stmt = db.prepare(`INSERT INTO friends(user_id,friend_id) VALUES(?,?)`)
    stmt.run(user_id,friend_id)
}
