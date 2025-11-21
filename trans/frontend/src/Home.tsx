/** @jsx createElement */
import { createElement } from "loomjs";

import { HomeHero } from "./HomeHero.js";
import { Game } from "./Game.js";
import { getReq } from "request";
import { BASE_URL } from "globals";

export const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full px-4 sm:px-8 py-8 sm:py-12">
      <button onClick={async () => {
         window.location.href = BASE_URL + "/login/intra"
         window.open()
      }}>
        login intra
      </button>
      <HomeHero />

      
    </div>
  );
};
