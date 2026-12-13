let cigle = [] //array cigli, svaka cigla je objekt sa svojstvima x,y,w,h,color,alive

function createBrics(){
    cigle = []; //inicijalizacija praznog niza
    
    const totalW = NOCOLUMS * BRICK_W + (NOCOLUMS - 1) * RUPA_X; //ukupna širina cigli, kolko zauzimaju mjesta s rupama
    const offsetLeft = (GAME_W - totalW) / 2; //s obzirom na broj cigli, kolko od lijevo treba krenut da sve bude centrirano

    for(let r = 0; r < NOROWS; r++){
        for(let c = 0; c < NOCOLUMS; c++){
            cigle.push({
                x: offsetLeft + c * (BRICK_W + RUPA_X),
                y: 80 + r * (BRICK_H + RUPA_Y),
                w: BRICK_W,
                h: BRICK_H,
                color: colors[r],
                alive: true, //ubacuje se cigla u array
            }

            )
        }
    }

}

function drawBricks(ctx) { //crtanje cigli ukoliku je cigla živa, ako nije ne crta se, za više pogledati draw_fun.js
  for (const b of cigle) {
    if (b.alive) draw3DRect(ctx, b.x, b.y, b.w, b.h, b.color);
  }
}