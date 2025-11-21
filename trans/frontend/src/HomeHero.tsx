/** @jsx createElement */
import { createElement, Link } from "loomjs";
import { BattleIcon } from "./icons/Battle.js";
import { MedalIcon } from "./icons/Medal.js";
import { TrophyIcon } from "./icons/Trohpy.js";

export const HomeHero = () => {
  return (
    <div className="flex flex-col  items-center gap-8 w-full max-w-2xl">
      {/* welcome section */}
      <div className="text-blue font-medium w-full text-center sm:text-left">
        <p className="text-2xl sm:text-3xl md:text-4xl">Welcome</p>
        <p className="text-4xl sm:text-5xl md:text-6xl font-bold">
          Sbah lkhir,
        </p>
        <p className="text-4xl sm:text-5xl md:text-6xl font-bold">
          OmarTheChampion!
        </p>
      </div>

      {/* stats section */}
      <div className="flex flex-col gap-4 w-full bg-lightblue/30 backdrop-blur-sm rounded-xl p-6 border-2 border-yellowgold/50 shadow-sm">
        <p className="text-xl font-elegant font-bold text-blue">Quick Stats</p>
        <div className="flex flex-col gap-3">
          <div className="flex flex-row gap-3 items-center text-lg">
            <BattleIcon className="w-6 h-6 text-darkyellow shrink-0" />
            <div className="font-semibold">Matches:</div>
            <span className="font-bold text-darkyellow">120</span>
          </div>

          <div className="flex flex-row gap-3 items-center text-lg">
            <TrophyIcon className="w-6 h-6 text-darkyellow shrink-0" />
            <div className="font-semibold">Win Rate:</div>
            <span className="font-bold text-darkyellow">65%</span>
          </div>

          <div className="flex flex-row gap-3 items-center text-lg">
            <MedalIcon className="w-6 h-6 text-darkyellow shrink-0" />
            <div className="font-semibold">Ranking:</div>
            <span className="font-bold text-darkyellow">7th</span>
          </div>
        </div>
      </div>

      {/* play buttons */}
      <div className="flex flex-col gap-4 w-full">
        <button className="bg-blue text-lightyellow rounded-xl h-14 sm:h-16 text-lg sm:text-xl font-bold border-2 border-lightyellow uppercase shadow-lightyellow hover:opacity-90 cursor-pointer transition-all">
          <Link to={"/game"}>Play Online</Link>
        </button>

        <button className="bg-lightblue text-blue rounded-xl h-14 sm:h-16 text-lg sm:text-xl font-bold border-2 border-blue shadow-sm hover:opacity-90 cursor-pointer transition-all">
          <Link to={"/game"}>Play Local</Link>
        </button>
      </div>
    </div>
  );
};
