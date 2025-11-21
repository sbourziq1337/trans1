/** @jsx createElement */
import { createElement} from "loomjs";

export const Controls = () => {
    return (
        <div className="flex flex-col justify-between relative">
        <div className="flex flex-col md:flex-row gap-8 items-center justify-center mt-4">
            <button
                id="startBtn"
                className="px-8 py-3 bg-yellowgold hover:bg-darkyellow text-bluedark font-bold rounded-xl border-2 border-darkyellow shadow-darkyellow-sm hover:shadow-darkyellow-md transition-all cursor-pointer"
                >Start Game</button>
            <button
                id="resetBtn"
                className="px-8 py-3 bg-lightblue hover:bg-blue text-bluedark hover:text-lightyellow font-bold rounded-xl border-2 border-blue shadow-sm hover:shadow-md transition-all cursor-pointer"
            >Reset</button>
        </div>
        <div className="flex flex-col md:flex-row gap-8 items-center justify-center mt-4">
                <div className="bg-lightblue/40 backdrop-blur-sm px-6 py-4 rounded-xl border-2 border-yellowgold/50 shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="font-sans-pro font-bold text-blue">Player 1:</div>
                        <div className="flex gap-2">
                            <kbd className="px-3 py-1 bg-bg rounded border-2 border-darkyellow font-mono text-sm">
                                W
                            </kbd>
                            <kbd className="px-3 py-1 bg-bg rounded border-2 border-darkyellow font-mono text-sm">
                                S
                            </kbd>
                        </div>
                    </div>
                </div>
                <div className="bg-lightblue/40 backdrop-blur-sm px-6 py-4 rounded-xl border-2 border-yellowgold/50 shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="font-sans-pro font-bold text-blue">Player 2:</div>
                        <div className="flex gap-2">
                            <kbd className="px-3 py-1 bg-bg rounded border-2 border-darkyellow font-mono text-sm">
                                ↑
                            </kbd>
                            <kbd className="px-3 py-1 bg-bg rounded border-2 border-darkyellow font-mono text-sm">
                                ↓
                            </kbd>
                        </div>
                    </div>
                </div>
        </div>
        </div>
    );
};