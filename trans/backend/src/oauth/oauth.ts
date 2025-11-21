import oauthPlugin from "@fastify/oauth2"
import {addUserInDatabase} from "./oauth.service"
import { User } from "../../schema/types"
import {infoRespons,findUserById,sendRespons} from '../user/user.service'
import { FastifyInstance } from "fastify"

async function handleOauth (server : FastifyInstance ,request : any,reply :any)
{
  try
  {
    const AccessToken = await (server as any).intraOAuth2.getAccessTokenFromAuthorizationCodeFlow(request);
    if (!AccessToken)
      return reply.code(404).send({error:" invalid sicrite "})
    let token = AccessToken.token;
    const response = await  fetch("https://api.intra.42.fr/v2/me",{headers: { Authorization: `Bearer ${token.access_token}`}})
    if (!response.ok)
    {
      return reply.code (response.status).send({error: "Failed to fetch user data intra"})
    }
    const user = await response.json();
    const user_id  =  addUserInDatabase(user.id,user.login,user.image.link,user.email);
    const {id} = user_id as {id : number}
    token = await reply.jwtSign({user_id : id, token_type: "access"});
    reply.setCookie("auth_token", token, {
        httpOnly: true,
        secure: false,
        sameSite: true,
        path: "/"
      })
      reply.redirect("http://localhost:5173/profile")
  }
  catch(error)
  {
    reply.code(400).send({error : " Authentication error "})
  }
}

export async function oauth(server: FastifyInstance)
{
  const optionOauth = {
    name: 'intraOAuth2',
    scope: ['public'],
    credentials: {
      client: {
        id: process.env.CLIENT_ID_INTRA,
        secret: process.env.SECRET_INTRA,
      },
      auth: {
        authorizeHost: 'https://api.intra.42.fr',
        authorizePath: '/oauth/authorize',
        tokenHost: 'https://api.intra.42.fr',
        tokenPath: '/oauth/token'
      }
    },
    startRedirectPath: '/api/login/intra',
    callbackUri: 'http://localhost:3000/api/login/intra/callback',
    generateStateFunction: () => Math.random().toString(36).substring(7),
    checkStateFunction: () => true
  };

  await (server as any).register(oauthPlugin,optionOauth);
  server.get("/api/login/intra/callback",function (request,reply){handleOauth(server,request,reply)})
}