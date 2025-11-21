

export interface Friend
{
  id: number;
  username: string;
  avatar_path: string;
}

export type status =
{
  wins: number;
  losses: number;
  total_matches: number
}

export type User = 
{
  id: number;
  username: string;
  email: string;
  avatar_path: string;
  created_at: string;
  status: status;
}