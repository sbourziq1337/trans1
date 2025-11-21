export interface canva {
    width       : number;
    height      : number;
    paddleW     : number;
    paddleH     : number;
    paddleS     : number;
    ballSize    : number;
}
export interface xy {
    x           : number;
    y           : number;
}
export interface player {
    Id          : number;
    score       : number;
    paddleY     : number;
}
export interface Ball {
    ballPos     : xy;
    ballVel     : xy;
}
type keyPress = { [key: string]: boolean };
export interface gameState {
    player1     : player;
    player2     : player;
    timeLeft    : number;
    winner      : player | null;
    keyPress    : keyPress;
    Ball        : Ball;
}