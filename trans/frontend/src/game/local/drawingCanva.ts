import * as i from './interfaces.js'

export function initCanvas(
    canId: string
) {
    let canvas = document.getElementById(canId) as HTMLCanvasElement | null;
    if (!canvas) {
        canvas = document.createElement('canvas');
        canvas.id = canId;
        document.body.appendChild(canvas);
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Browser does not support 2d context');
    return ctx;
}
function clearCanvas(ctx: CanvasRenderingContext2D) {
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
}
function drawBackground(ctx: CanvasRenderingContext2D) {
    ctx.fillStyle = "rgba(173, 216, 230, 0.30)";
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#907e1aff";
    ctx.strokeRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    ctx.shadowColor = "rgba(255, 215, 0, 0.4)";
    ctx.shadowBlur = 15;
}

function drawPaddles(ctx: CanvasRenderingContext2D, game: i.gameState, ca : i.canva) {
    ctx.fillStyle = "#8a6c13";
    ctx.beginPath();
    ctx.roundRect(10, game.player1.paddleY, ca.paddleW, ca.paddleH, 6);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(ctx.canvas.width - 10 - ca.paddleW, game.player2.paddleY, ca.paddleW, ca.paddleH, 6);
    ctx.fill();
}
function drawBall(ctx: CanvasRenderingContext2D, game: i.gameState, ca : i.canva) {
    ctx.beginPath();
    ctx.arc(game.Ball.ballPos.x, game.Ball.ballPos.y, ca.ballSize, 0, Math.PI * 2);
    ctx.fillStyle = "#674f06ff";
    ctx.fill();
}
function drawWinner(ctx: CanvasRenderingContext2D, game: i.gameState) {
    if (game.winner) {
        ctx.fillStyle = "white";
        ctx.font = "40px Arial";
        ctx.fillText(
            `Player ${game.winner.Id} Wins!`,
            ctx.canvas.width / 2 - 150,
            ctx.canvas.height / 2
        );
    }
}
export function drawGame(game: i.gameState, ctx: CanvasRenderingContext2D, ca: i.canva){
    if (!ctx) return;
    clearCanvas(ctx);
    drawBackground(ctx);
    drawPaddles(ctx, game, ca);
    drawBall(ctx, game, ca);
    drawWinner(ctx, game);
}
