import * as i from './interfaces.js'

export function setkey(game: i.gameState,key: string, pres: boolean){
    game.keyPress[key] = pres;
}
export function movePaddle(player: i.player, newY : number){
    if (player.Id === 1) player.paddleY = newY;
    else if (player.Id === 2) player.paddleY = newY;
}
export function updateScore(player: i.player){
    if (player.Id === 1) player.score += 1;
    else if (player.Id === 2) player.score += 1;
}
export function updateWinner(game: i.gameState){
    if (game.player1.score > game.player2.score) game.winner = game.player1;
    else if (game.player1.score < game.player2.score) game.winner = game.player2;
    else game.winner = null;
}

export function restBall(ball: i.Ball, ca: i.canva){
    ball.ballPos = {
        x : ca.width / 2,
        y : ca.height / 2
    };
    ball.ballVel = {
        x : 5 * (Math.random() > 0.5 ? 1 : -1),
        y: 5 * (Math.random() > 0.5 ? 1 : -1)
    };
}

export function paddleCollision(
    ca: i.canva, 
    pl: i.player,
    ball: i.Ball,
    derection: boolean = false): boolean{

    const paddleX = derection ? ca.width - 40 - ca.paddleW : 40;
    return (
        ball.ballPos.x + ca.ballSize >= paddleX &&
        ball.ballPos.x <= paddleX + ca.paddleW &&
        ball.ballPos.y + ca.ballSize >= pl.paddleY &&
        ball.ballPos.y <= pl.paddleY + ca.paddleH
    );
}
export function moveBall(game: i.gameState, can: i.canva){
    let newXY : i.xy = {
        x : game.Ball.ballPos.x + game.Ball.ballVel.x,
        y : game.Ball.ballPos.y + game.Ball.ballVel.y
    }
    if (newXY.y <= 0 || newXY.y >= can.height - can.ballSize) game.Ball.ballVel.y *= -1;
    if (paddleCollision(can, game.player1, game.Ball)){
        game.Ball.ballVel.x = Math.abs(game.Ball.ballVel.x) * 1.03;
    }
    if (paddleCollision(can, game.player2, game.Ball, true)){
        game.Ball.ballVel.x = -Math.abs(game.Ball.ballVel.x) * 1.03;
    }
    if (newXY.x <= 0){
        updateScore(game.player2);
        restBall(game.Ball, can);
    }
    else if (newXY.x >= can.width){
        updateScore(game.player1);
        restBall(game.Ball, can);
    }
    else{
        game.Ball.ballPos.x = newXY.x;
        game.Ball.ballPos.y = newXY.y;
    }
}

export function updateTime(game : i.gameState){
    game.timeLeft -= 1 / 60;
    if (game.timeLeft <= 0){
        game.timeLeft = 0;
        updateWinner(game);
    }
}
export function handleInput(gm: i.gameState, ca: i.canva){
    const speed = 9;
    const margin = 6;
    if (gm.keyPress["w"]) gm.player1.paddleY -= speed;
    else if (gm.keyPress["s"]) gm.player1.paddleY += speed;
    else if (gm.keyPress["ArrowUp"]) gm.player2.paddleY -= speed;
    else if (gm.keyPress["ArrowDown"]) gm.player2.paddleY += speed;

    gm.player1.paddleY = Math.max(
        margin,
        Math.min(ca.height - ca.paddleH - margin, gm.player1.paddleY)
    );
    gm.player2.paddleY = Math.max(
        margin,
        Math.min(ca.height - ca.paddleH - margin, gm.player2.paddleY)
    );
}

export function updatePaddleSize(game: i.gameState, can: i.canva) {
    const start = 35;
    const minH = 40;
    const originalH = 100;
    if (game.timeLeft <= start && game.timeLeft > 0) {
        const total = originalH - minH;
        const resizeS = total / start;
        const elapsedS = start - Math.ceil(game.timeLeft);
        let newH = originalH - resizeS * elapsedS;
        if (newH < minH) newH = minH;
        can.paddleH = newH;
    }
    if (game.timeLeft <= 0) {
        can.paddleH = minH;
    }
}