/** @jsx createElement */
import { createElement, useState} from "loomjs";
import {Canvas} from "./Canva";
import { WaitingComponent } from "./Waiting";
export const GameType = () => {
    const [selected, setSelected] = useState<string | null>(null);
    if (selected === "pl-local") {return <Canvas />;}
    if (selected === "pl-live") {return <WaitingComponent />;}
    if (selected === "pl-ai") {return <Canvas />;}
    return (
        <div className="flex flex-col md:flex-row gap-6 mt-8 justify-center">
            {/* Play Local */}
            <div 
            onClick={() => setSelected("pl-local")}
            className="bg-lightblue/40 backdrop-blur-sm px-6 py-4 rounded-xl border-2 border-yellowgold/50 shadow-sm hover:shadow-md transition-all cursor-pointer">
                <div className="text-4xl mb-2">&#127757;</div>
                <h2 className="font-elegant text-xl font-bold text-blue mb-2">Play Local</h2>
                <p className="text-bluedark text-sm opacity-80">
                    Challenge your friends on the same device! Perfect for quick local matches.
                </p>
            </div>
            {/* Play Online */}
            <div 
            onClick={() => setSelected("pl-live")}
            className="bg-lightblue/40 backdrop-blur-sm px-6 py-4 rounded-xl border-2 border-yellowgold/50 shadow-sm hover:shadow-md transition-all cursor-pointer">
                <div className="text-4xl mb-2">&#127757;</div>
                <h2 className="font-elegant text-xl font-bold text-blue mb-2">Play Online</h2>
                <p className="text-bluedark text-sm opacity-80">
                    Play against players worldwide in real-time online matches. Compete and win!
                </p>
            </div>
            {/* play with Ai */}
            <div 
            onClick={() => setSelected("pl-ai")}
            className="bg-lightblue/40 backdrop-blur-sm px-6 py-4 rounded-xl border-2 border-yellowgold/50 shadow-sm hover:shadow-md transition-all cursor-pointer">
                <div className="text-4xl mb-2">&#127757;</div>
                <h2 className="font-elegant text-xl font-bold text-blue mb-2">PLay Ai</h2>
                <p className="text-bluedark text-sm opacity-80">
                    Test your skills against our intelligent AI opponents. Easy, Medium, or Hard.
                </p>
            </div>
        </div>
    );
};