import { FastifyInstance } from "fastify";

export const Usersocket = new Map<number,WebSocket >();
export const gameRoom = new Map<number,number>();


export function sendTofriendInwebsocket(user_id: number,invate: object)
{
   let socket =  Usersocket.get(user_id) as WebSocket;
   if (!socket)
        return false;
    socket.send(JSON.stringify(invate))
    return true;
}

export async function serverSocket(server: FastifyInstance)
 {
 server.get("/api/users/online",{ websocket: true }, async (socket : any, req : any)=>
    {

        socket.on("message", (mesg : string)=>
        {
            const data = JSON.parse(mesg);
            if (data.type == "register")
            {
                Usersocket.set(data.id,socket);
                return;
            }
            if (data.type == "move_player")
            {
                const opponent = gameRoom.get(data.user_id) as number;
                const opponentSocket = Usersocket.get(opponent);
                if (!opponentSocket)
                   return socket.send(JSON.stringify({message : "opponent canceled match"}))
                opponentSocket.send(mesg);
            }
            if (data.type =="score_update")
            {
                
            }
        })
        socket.on("close", () => {
            Usersocket.delete(socket);
        })
    });
}                                                                                
