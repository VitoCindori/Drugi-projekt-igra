const canvas = document.getElementById("myCanvas"); //funkcija crtanja canvasa
const ctx = canvas.getContext("2d");

createBrics();
resetKugla();
//kreiraju se cigle i kugla se resetira

function update() { //funkcija koja se vrti u nedogled svaki frame
  if (gameOver || winner) return;

  updateRecket(); //kostantno se poziva update reket i kugla, jer se oni stalno pomiču
  updateKugla();

  if (!gameOver && cigle.every((brick) => !brick.alive)) {
    winner = true; //ako se sve cigle unište, igrač pobjeđuje
  }
}

function draw() {
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, GAME_W, GAME_H);
  drawBricks(ctx);
  drawRecket(ctx);
  drawKugla(ctx); //crtanje svega

  if (gameOver) { //ako je igra gotova ispisuje se sljedeča poruka
    drawMessage("Game Over", 0, "rgba(0, 0, 0, 0.65)",40, "yellow");
  } else if (winner) {//ako je igrač pobijedio ispisuje se sljedeča poruka
    drawMessage("Winner!", 0, "rgba(0, 0, 0, 0.65)",40, "yellow");
  } else if (!kugla.launched) {//kad igra tek počne, sljedeča poruka se sipisuje
    drawMessage("BREAKOUT", 0, "rgba(0, 0, 0, 0.65)", 36);
    drawMessage("Press SPACE  to begin", 28, "rgba(0, 0, 0, 0)", 18, "white", "italic");

  }
  //ispis rezultata i najboljeg rezultata
  ctx.fillStyle = "white";
  ctx.font = "bold 18px Helvetica, Arial";
  ctx.textBaseline = "top";
  ctx.textAlign = "left";
  ctx.fillText(`Bodovi: ${score}`, 20, 20);
  ctx.textAlign = "right";
  ctx.fillText(`Najbolji rezultat: ${bestScore}`, GAME_W - 100, 20);
}
//funkcija koja se koristi pri ispisivanju "gamechanging" eventa, kao pobjeda odnosno gubitak
function drawMessage(message, offsetY = 0, backgroundColor = "rgba(0, 0, 0, 0)", font= 36, color = "white", fontStyle = "normal") {
  //kao parametre funkcije stavljaju se najčešće korištene vrijednosti,
  //kako bi što manje pisao, nije najbolja opcija pri programiranju velikih sustava,
  //ali u ovakvom malom je sasvim uredu, JER ZNAM ŠTO SAM RADIO PA SE NE MOGU IZGUBIT
  ctx.fillStyle = backgroundColor;
  ctx.fillRect(0, 0, GAME_W, GAME_H);

  ctx.fillStyle = color;
  ctx.font = `bold ${fontStyle} ${font}px Helvetica, Arial`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(message, GAME_W / 2, GAME_H / 2 + offsetY);
}

function loop() {
  update();
  draw();
  requestAnimationFrame(loop); //funkcije koje se konstantno pozivaju i gledaju promjene
}

loop();