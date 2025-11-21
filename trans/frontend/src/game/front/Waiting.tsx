/** @jsx createElement */
import { createElement, useEffect } from "loomjs";
import { Empty } from "../../Empty";
// import { localGame } from "../local/local";
// import {Canvas} from "./Canva";
export const WaitingComponent = () => {
    useEffect(() => {
        // const ws = WebSocket('')
    }, [])
    return <div className="flex flex-col items-center justify-center gap-4">  
        <p className="text-lg font-elegant text-center px-4 font-semibold pb-10">you just joined the queue, waiting for an active player</p>
        {/* animation */}
        <div className="flex flex-col relative items-center justify-center min-h-[200px] w-full max-w-md">
            {/* ball */}
            <div className="absolute z-10 -top-10" id="ping-pong-yellow-ball">
                <div  className="bg-[#c19628] rounded-full w-8 h-8 shadow-lg">
                    <Empty />
                </div>
            </div>
            <img src="/assets/table_no_ball_shorter.png" alt="" className="relative z-0" />
        </div>
    </div>
};
