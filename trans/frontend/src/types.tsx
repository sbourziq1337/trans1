type Method = "POST" | "GET";

interface ErrType {
  bool: boolean;
  msg: string;
}

interface BackendMsg {
  isError: boolean;
  display: boolean;
  msg: string;
}

/**
 * user: { id: user.id, username: user.username, avatar: avatar }
 */
interface BackendLoginUser {
  id: number;
  username: string;
  email: string;
  avatar_path: string;
  stats: UserStats;
}
interface FriendInfo {
  id: number;
  username: string;
  avatar: string;
  time: string;
  active: boolean;
}

/**
 * user : { id: info.lastInsertRowid, user: user.username }
 */
interface BackendRegisterUser {
  id: number;
  user: string; // username
}

interface UserStats {
  wins: number;
  losses: number;
  total_matches: number;
}

/**
 * creds : { username: user.username, email: email, password: password }
 */
interface BackendCredentials {
  username: string;
  email: string;
  password: string;
}

interface BackendProfile {
  id: number;
  username: string; // username
  email: string;
  avatar_path: string;
  stats: UserStats;
}
interface BackendErr {
  error: string;
}

export {
  type Method,
  type ErrType,
  type BackendErr,
  type BackendLoginUser,
  type BackendRegisterUser,
  type BackendCredentials,
  type BackendProfile,
  type FriendInfo,
  type BackendMsg,
  type UserStats,
};
