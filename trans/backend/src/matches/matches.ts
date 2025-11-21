import { FastifyInstance } from "fastify";
import {db} from '../database/database'

import {gameRoom,sendTofriendInwebsocket} from "../websocket/server"


export function HandelGame(server :FastifyInstance)
{
    server.post ("/game/invite",{onRequest: [(server as any).authenticate]},(request : any,reply)=>
    {
        const user_id = request.user_id;
        const {friend_id} = request.body as {friend_id : number};

        const user = db.prepare ("SELECT * FROM users WHERE id =?").get(friend_id);
        if (!user)
            reply.code(404).send({error: "user not found "});
        if (!Number.isInteger(friend_id) || friend_id === user_id)
            return reply.code(400).send({ error: "invalid friend id" });
        try
        {
            let stmt = db.prepare ("INSERT INTO game_invate(from_user_id, to_user_id) VALUES (?,?)");
            stmt.run(user,friend_id);
            stmt = db.prepare (`SELECT id FROM game_invate WHERE from_user_id =?`)
            const game_id = stmt.get(user_id);
            if (!sendTofriendInwebsocket(friend_id,{type: "game_invite", from: user_id }))
                return reply.send({message : "user not online"})
            return reply.send({messge : "waiting"});
        }
        catch(error )
        {
            reply.code(400).send({error: "create game failed"})
        }
    });

    server.post("/game/join",{onRequest: [(server as any).authenticate]},(request : any,reply : any )=>
    {
        const user_id = request.user_id;
        const {friend_id} = request.body as {friend_id : number};
        if (!Number.isInteger(friend_id) || friend_id === user_id)
            return reply.code(400).send({ error: "invalid friend id" });
        try
        {
            let stmt = db.prepare(`UPDATE game_invate set status=? WHERE from_user_id ?`);
            stmt.run("accepted",friend_id);

            stmt = db.prepare (`INSERT INTO games(player_id1,player_id2,status) VALUES (?,?,?)`)
            stmt.run (user_id,friend_id,"playing");
            gameRoom.set(user_id,friend_id)
            sendTofriendInwebsocket(friend_id,{type: "game_start", from: user_id })
        }
        catch (error : any)
        {
            return reply.code(400).send({ error: "invalid friend id " });
        }

    })

    server.post ("/api/game/finish",{onRequest: [(server as any).authenticate]},(request,reply)=>
    {
        
    })

}