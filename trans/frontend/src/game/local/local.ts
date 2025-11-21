import * as i from './interfaces.js'
import * as f from './gameLogic.js'
import * as d from './drawingCanva.js'

export class localGame {
    private ca: i.canva;
    private initGame: i.gameState;
    private ctx: CanvasRenderingContext2D;
    private animationFrameId: number | null = null;

    constructor(canvasId: string) {
        this.ca = {
            height: 500, width: 800, paddleH: 100, paddleW: 10, paddleS: 7, ballSize: 10,
        };
        const ball: i.Ball = {
            ballPos: { x: this.ca.width / 2, y: this.ca.height / 2 },
            ballVel: { x: 5, y: 3 }
        };
        this.initGame = {
            player1: { Id: 1, score: 0, paddleY: (this.ca.height / 2) - this.ca.paddleH / 2 },
            player2: { Id: 2, score: 0, paddleY: (this.ca.height / 2) - this.ca.paddleH / 2 },
            timeLeft: 60, winner: null, keyPress: {}, Ball: ball
        };
        this.ctx = d.initCanvas(canvasId);
        window.addEventListener("keydown", this.handleKeyDown);
        window.addEventListener("keyup", this.handleKeyUp);
    }
    private handleKeyDown = (e: KeyboardEvent) => f.setkey(this.initGame, e.key, true);
    private handleKeyUp = (e: KeyboardEvent) => f.setkey(this.initGame, e.key, false);

    private gameLoop = () => {
        f.moveBall(this.initGame, this.ca);
        f.handleInput(this.initGame, this.ca);
        f.updateTime(this.initGame);
        f.updatePaddleSize(this.initGame, this.ca);
        d.drawGame(this.initGame, this.ctx, this.ca);
        this.animationFrameId = requestAnimationFrame(this.gameLoop);
    }
    public timeLeft():string{
        if (this.initGame.timeLeft === 0 && this.initGame.player1.score === this.initGame.player2.score) this.initGame.timeLeft += 5;
        var ti = Math.floor(this.initGame.timeLeft);
        var time = (ti <= 9)? "0" + ti.toString() : ti.toString();
        if (ti <= 0 && this.initGame.player1.score !== this.initGame.player2.score) this.pause();
        return ("00:" + time);
    }
    public getPlayerScore(id: 2 | 1):string{
        return (id === 1) ? this.initGame.player1.score.toString():
                            this.initGame.player2.score.toString();
    }
    public start() {
        if (!this.animationFrameId) {
             this.animationFrameId = requestAnimationFrame(this.gameLoop);
        }
    }
    public pause() {
    if (this.animationFrameId) {
        cancelAnimationFrame(this.animationFrameId);
        this.animationFrameId = null;
    }}
    public cleanup(){
       if (this.animationFrameId) {cancelAnimationFrame(this.animationFrameId);}
       window.removeEventListener("keydown", this.handleKeyDown);
       window.removeEventListener("keyup", this.handleKeyUp);
    }
}
