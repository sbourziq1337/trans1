/** @jsx createElement */
import { createElement, useEffect } from "loomjs";
// import { localGame } from "../local/local";
// import {Canvas} from "./Canva";
export const WaitingPlayer = () => {
    let game: any;
    useEffect(() => {
        setTimeout(() => {
            try {
                game = null;
            } catch (error) {
                console.error("Failed to initialize game:", error);
            }
        }, 100);
        return () => { if (game) game.cleanup();};
    }, []);
    return (<div  className="relative w-full max-w-5xl"></div>);
};
