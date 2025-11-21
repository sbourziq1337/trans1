/** @jsx createElement */
import { createElement } from "loomjs";
import {GameType} from './game/front/GameType'
// import {Controls} from './game/front/Controls'
// import { Canvas } from './game/front/Canva';
export const Game = () => {
    return (
        <div className="flex flex-col justify-between relative">
            <GameType />
            {/* <Canvas /> */}
            {/* <Controls /> */}
        </div>
    );
};
