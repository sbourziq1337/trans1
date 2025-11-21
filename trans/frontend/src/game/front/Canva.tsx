/** @jsx createElement */
import { createElement, useEffect} from "loomjs";
import { localGame } from "../local/local";
import {Controls} from './Controls'
export const Canvas = () => {
    let game: any;
    useEffect(() => {
        setTimeout(() => {
            try {
                game = new localGame("pongCanvas");

                const startBtn = document.getElementById("startBtn");
                const resetBtn = document.getElementById("resetBtn");
                // const easierBtn = document.getElementById("easier");
                // const harderBtn = document.getElementById("harder");
                const timeleft = document.getElementById("timeleft");
                const pl1score = document.getElementById("player1score");
                const pl2score = document.getElementById("player2score");

                const interval = setInterval(() => {
                    if (timeleft) timeleft.textContent = game?.timeLeft();
                    if (pl1score) pl1score.textContent = game?.getPlayerScore(1);
                    if (pl2score) pl2score.textContent = game?.getPlayerScore(2);
                }, 1000);

                if (startBtn) startBtn.addEventListener("click", () => game?.start());
                if (resetBtn) resetBtn.addEventListener("click", () => game?.pause());
                // if (easierBtn) easierBtn.addEventListener("click", () => game?.easier());
                // if (harderBtn) harderBtn.addEventListener("click", () => game?.harder());
                return () => {
                    clearInterval(interval);
                };
            } catch (error) {
                console.error("Failed to initialize game:", error);
            }
        }, 100);

        return () => {
            if (game) game.cleanup();
        };
    }, []);

    return (
        <div className="relative w-full max-w-5xl">
          {/* decorative side borders with pattern */}
          <div
            className="absolute -left-8 top-0 bottom-0 w-8 rounded-l-lg opacity-80"
            style="background: url('/assets/game_decoration.png') center/cover;"
          ></div>
          <div
            className="absolute -right-8 top-0 bottom-0 w-8 rounded-r-lg opacity-80"
            style="background: url('/assets/game_decoration.png') center/cover;"
          ></div>

          {/* decorative top/bottom borders with pattern */}
          <div
            className="absolute -top-8 left-0 right-0 h-8 rounded-t-lg opacity-80"
            style="background: url('/assets/game_decoration.png') center/cover;"
          ></div>
          <div
            className="absolute -bottom-8 left-0 right-0 h-8 rounded-b-lg opacity-80"
            style="background: url('/assets/game_decoration.png') center/cover;"
          ></div>

          {/* decorative corners */}
          <div className="absolute -top-4 -left-4 w-16 h-16 border-t-4 border-l-4 border-darkyellow rounded-tl-lg z-10"></div>
          <div className="absolute -top-4 -right-4 w-16 h-16 border-t-4 border-r-4 border-darkyellow rounded-tr-lg z-10"></div>
          <div className="absolute -bottom-4 -left-4 w-16 h-16 border-b-4 border-l-4 border-darkyellow rounded-bl-lg z-10"></div>
          <div className="absolute -bottom-4 -right-4 w-16 h-16 border-b-4 border-r-4 border-darkyellow rounded-br-lg z-10"></div>
          {/* game canvas */}
          <div className="relative bg-lightblue/30 backdrop-blur-sm border-4 border-yellowgold rounded-lg shadow-darkyellow-md overflow-hidden">
            <canvas
              id="pongCanvas"
              width="800"
              height="500"
              className="w-full h-auto"
            ></canvas>

            {/* center line decoration */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-1 h-full opacity-20">
              <div
                className="w-full h-full bg-darkyellow"
                style="background: repeating-linear-gradient(to bottom, var(--darkyellow) 0px, var(--darkyellow) 20px, transparent 20px, transparent 40px);"
              ></div>
            </div>
          </div>

          {/* score display */}
          <div className="absolute top-8 left-0 right-0 flex justify-between px-16">
            <div className=" px-2 py-2 rounded-lg border-2 border-yellowgold shadow-darkyellow-sm scale-90">
              <div className="text-center">
                <div className="font-sans-pro text-xs text-blue opacity-70">Player 1</div>
                <div
                  id="player1score"
                  className="font-elegant text-3xl font-bold text-darkyellow">
                  0
                </div>
              </div>
            </div>
            <div className=" px-2 py-2 rounded-lg border-2 border-yellowgold shadow-darkyellow-sm scale-90">
              <div className="text-center">
                <div className="font-sans-pro text-xs text-blue opacity-70">Time Left</div>
                <div
                  id="timeleft"
                  className="font-elegant text-3xl font-bold text-darkyellow">
                  00:00
                </div>
              </div>
            </div>
            <div className="px-2 py-2 rounded-lg border-2 border-yellowgold shadow-darkyellow-sm scale-90">
              <div className="text-center">
                <div className="font-sans-pro text-xs text-blue opacity-70">Player 2</div>
                <div
                  id="player2score"
                  className="font-elegant text-3xl font-bold text-darkyellow">
                  0
                </div>
              </div>
            </div>
          </div>
        <Controls />
        </div>
        
    );
};
