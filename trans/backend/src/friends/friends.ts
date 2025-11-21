import bcrypt from 'bcrypt';
import { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify';
import * as servise from "./friend.service"
import { Friend } from '../../schema/types';
function sendFriends(request : any,reply: FastifyReply)
{
  const user_id = (request as any).user_id as number;
  try
  {
    const friends = servise.getFriends(user_id);
    if (friends.length == 0)
      return reply.send({message : "you don't have friends"})
    const friendSend : Friend[] = [];
    const host = request.host;
    for ( const n of friends)
    {
      friendSend.push({id : n.id,
      username : n.username,
      avatar_path : `http://${host}/api/image/${n.avatar_path}`})
    }
    reply.send(friends);
    }
    catch(error)
    {
      reply.code(400).send({error: " error to get friends in databse"})
    }
}

function handlefriendrequst(request : FastifyRequest,reply: FastifyReply)
{
  try
  {
    const user_id = (request as any).user_id as number;
    const { friend_id } = request.body as { friend_id: number };
    if (!Number.isInteger(friend_id))
      return reply.code(400).send({ error: "friend_id must be an integer" });
    if (friend_id === user_id)
      return reply.code(400).send({ error: "you cannot block yourself" });
    if (!friend_id)
        return reply.code(400).send({error: "invalid user id"})
    servise.AddFriend(user_id,friend_id);
    reply.send({message: "panding"})
  }
  catch (erro)
  {
    reply.code(400).send({error: "fialed friend request "});
  }
}

function acceptFriend(request : any,reply : FastifyReply)
{
  const user_id : number = request.user_id;
  try
  {
    const { friend_id } = request.body as {friend_id: number};
    if (!Number.isInteger(friend_id))
      return reply.code(400).send({ error: "friend_id must be an integer" });
    if (friend_id === user_id)
      return reply.code(400).send({ error: "you cannot block yourself" });
    servise.AcceptFriend(user_id,friend_id)
    return reply.send({messag: "accept friend successful"})
  }
  catch(error)
  {
    reply.code(400).send({error: "error accept"})
  }
}

function blockedFriend(request : any,reply: FastifyReply)
{
  const user_id : number = request.user_id;
  const { friend_id } = request.body as {friend_id: number};
  try
  {
    if (!Number.isInteger(friend_id))
      return reply.code(400).send({ error: "friend_id must be an integer" });
    if (friend_id === user_id)
      return reply.code(400).send({ error: "you cannot block yourself" });
    servise.BlockeFriend(user_id, friend_id);
  }
  catch(error:any)
  {
    return reply.code(500).send ({error  : "blocked friend failed"});
  }
  return reply.send({ message: "blocked" });
}

export function HandelFriends(server : FastifyInstance)
{
  server.get("/api/user/friends",{onRequest: [(server as any ).authenticate]},sendFriends)
  server.post("/api/user/friend-request",{onRequest: [(server as any ).authenticate]},handlefriendrequst)
  server.post("/api/user/accept-friend",{onRequest: [(server as any ).authenticate]},acceptFriend)
  server.post("/api/user/blocked",{onRequest: [(server as any ).authenticate]},blockedFriend)
}