import Database from 'better-sqlite3';
import { create } from 'domain';

export const db = new Database('data.db');
db.pragma("foreign_keys = ON");

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
   id INTEGER PRIMARY KEY AUTOINCREMENT,
   intra_id INTEGER,
   username TEXT UNIQUE,
   email TEXT UNIQUE,
   twofa_enabled INTEGER DEFAULT 0,
   twofa_sicrite INTEGER,
   password TEXT,
   avatar_path TEXT DEFAULT 'avatar.png',
   created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`)
db.exec(`CREATE TABLE IF NOT EXISTS game_invate (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  from_user_id INTEGER,
  to_user_id INTEGER,
  status TEXT CHECK(status IN ('pending','accepted','rejected')) DEFAULT 'pending',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP );`)

db.exec (`CREATE TABLE IF NOT EXISTS user_stats (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  wins INTEGER DEFAULT 0,
  losses INTEGER DEFAULT 0,
  total_matches INTEGER DEFAULT 0,
  FOREIGN KEY (user_id) REFERENCES users(id)
  );`)
  
db.exec (`CREATE TABLE IF NOT EXISTS session(
 id  INTEGER PRIMARY KEY AUTOINCREMENT,
 user_id INTEGER,
 token TEXT
  );`)

db.exec (`CREATE TABLE IF NOT EXISTS friends(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  friend_id INTEGER ,
  status TEXT DEFAULT 'pending' CHECK(status IN ('pending','accepted','blocked')),
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (friend_id) REFERENCES users(id),
  UNIQUE(user_id, friend_id)
  );`)

db.exec(`CREATE TABLE IF NOT EXISTS games (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  status TEXT CHECK (status IN ('playing','finished')),
  player_id1 INTEGER NOT NULL,
  player_id2 INTEGER NOT NULL,
  win_id INTEGER NOT NULL,
  score TEXT
  );`)
  
db.exec(`CREATE TABLE IF NOT EXISTS match_history(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  result TEXT
  );`)



