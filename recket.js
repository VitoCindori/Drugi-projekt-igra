const keys = { left: false, right: false }; //koji sve gumbi mogu biti stisnuti

const recket = {      //postavlja vrijednosti reketa na predodređene vrijednosti u info
  x: (GAME_W - RECKET_W) / 2,
  y: GAME_H - 30,
  w: RECKET_W,
  h: RECKET_H
};  

document.addEventListener("keydown", (e) => {   //kad se stisne gumb lijevo ili desno, 
  if (e.key === "ArrowLeft") keys.left = true;  //onda lijevo ili desno postane true kako bi update 
  if (e.key === "ArrowRight") keys.right = true;//znao di poslati reket
});

document.addEventListener("keyup", (e) => {
  if (e.key === "ArrowLeft") keys.left = false; //isto ko keydown samo obrnuto
  if (e.key === "ArrowRight") keys.right = false;
});

function updateRecket() { //funkcija za pomicanje reketa s obzirom na predodređenu brzinu
  if (keys.left)  recket.x -= RECKET_SPEED;
  if (keys.right) recket.x += RECKET_SPEED;

  recket.x = Math.max(0, Math.min(GAME_W - recket.w, recket.x)); //sprjecava da reket ode iznav igre
}//odnosno canvasa

function drawRecket(ctx) {//funkcija za crtanje reketa, za vise info pogledati draw_fun.js
  draw3DRect(ctx, recket.x, recket.y, recket.w, recket.h, "lightgray");
}