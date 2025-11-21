import { FastifyInstance } from 'fastify';
import {HandelFriends} from '../friends/friends'
import {db} from '../database/database';
import {HandelGame} from '../matches/matches'
import fastifyStatic from "@fastify/static";
import WebSocket  from '@fastify/websocket';
import path from 'path'
import { oauth }  from "../oauth/oauth"
import {userManagement} from "../user/user.routes"   
import {serverSocket} from "../websocket/server"
import { twoFactore } from '../auth/twofa';


async function authenticate(request: any, reply: any)
{
  try
  {
    const token = await request.jwtVerify();
    if (token.token_type !== "access")
      return reply.code(401).send({ error: "that is NOT access token"});
    request.user_id = token.user_id;
  }
  catch (err)
  {
    return reply.code(401).send({ error: "Unauthorized"});
  }
}

export async  function routes(server: FastifyInstance)
{
  await server.register(require('@fastify/cookie'));
  await server.register (require("@fastify/multipart"));
  await server.register (WebSocket);
  const imageRoot = path.resolve(process.cwd(), 'image');
  await server.register(fastifyStatic, {
  root:  imageRoot,
  prefix: "/api/image",});

  await server.register(require('@fastify/jwt'),
  {
    secret: process.env.JWT_SECRET,
    cookie: {
    cookieName: 'auth_token',
    signed: false
  }
  });


  server.decorate('authenticate',authenticate)
  await serverSocket(server);
  await userManagement(server);
  await HandelFriends(server);
  await oauth(server);
  await HandelGame(server);
  await twoFactore(server);
}
