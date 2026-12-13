const kugla = {
  x: 0,
  y: 0,
  size: KUGLA_SIZE,
  vx: 0,
  vy: 0,
  launched: false
}; //kugla ko objekt s početnim vrijednostima

function resetKugla() { // kugla se resetira na početnu brzinu i poziciju iznat reketa
  kugla.launched = false;
  kugla.x = recket.x + recket.w / 2 - kugla.size / 2;
  kugla.y = recket.y - kugla.size;
  kugla.vx = 0;
  kugla.vy = 0; 
}

function launchKugla() { //kugla se lansira nasumicno u lijevo i desno
  if (kugla.launched) return;
  kugla.launched = true;
  kugla.vx = (Math.random() < 0.5 ? -1 : 1) * KUGLA_SPEED; // lijevo ili desno
  kugla.vy = -KUGLA_SPEED;                                 // gore
}

document.addEventListener("keydown", (e) => { //kad se pritisne space, resetiraju se metrici
  if (e.code === "Space" ) {                  //kreiraju se nove cigle i resetira se kugla
    e.preventDefault();                       //preventDefault() sprječava da se stranica 
     if (gameOver || winner) {                //skrola kad se pritisne space
      gameOver = false;
      winner = false;
      score = 0;
      createBrics();
      recket.x = (GAME_W - recket.w) / 2;
      resetKugla();
      return;
  }

  launchKugla();
  }
});



function updateKugla() {
  // prije lansiranja loptice prati palicu kako bi kugla ostala iznad nje
  if (!kugla.launched) {
    kugla.x = recket.x + recket.w / 2 - kugla.size / 2;
    kugla.y = recket.y - kugla.size;
    return;
  }

  kugla.x += kugla.vx;
  kugla.y += kugla.vy;

  // prevencija izlaženja kugle izvan igre lijevo i desno
  if (kugla.x < 0) {
    kugla.x = 0;
    kugla.vx = -kugla.vx;
  } else if (kugla.x + kugla.size > GAME_W) {
    kugla.x = GAME_W - kugla.size;
    kugla.vx = -kugla.vx;
  }

  // isto to samo za gore, kad ide dole onda je gotovo
  if (kugla.y < 0) {
    kugla.y = 0;
    kugla.vy = -kugla.vy;
  }

  //GG EZ FF15 NOOBS 
  if (kugla.y > GAME_H) {
    gameOver = true;
    return;
  }

  checkRecketCollision(); //funkcija koja provjerava sudar reketa i kugle
  checkBrickCollision(); //funkcja koja provjerava sudar cigle i kugle
}

function overlaps(a, b) {  //provjerava jel se elementi a i b preklapaju
  return a.x < b.x + b.w &&
         a.x + a.size > b.x &&
         a.y < b.y + b.h &&
         a.y + a.size > b.y;
}

function checkRecketCollision() { //provjerava sudar reketa i kugle, ako je kugla tocno iznad reketa
  if (kugla.vy > 0 && overlaps(kugla, recket)) { //mjenja joj se smjer i pozicija da ne bi zaglavila u reketu
    kugla.y = recket.y - kugla.size;
    kugla.vy = -kugla.vy;
  }
}

function checkBrickCollision() { //provejrava sudar reketa i cigle
  for (const b of cigle) {
    if (!b.alive || !overlaps(kugla, b)) continue; //ako je cigla mrtva ili se ne preklapa nastavlja se dalje

    //nasli smo ciglu koja se preklapa s kuglom, sad provjeravamo gdje je pogodak
    const cx = kugla.x + kugla.size / 2; 
    const cy = kugla.y + kugla.size / 2;

    const outsideX = cx < b.x || cx > b.x + b.w;
    const outsideY = cy < b.y || cy > b.y + b.h; 

    if (outsideX && outsideY) { //gledamo jel pogodak u kut, sastrane ili odozgo ili odozdo, 
    // pogodak u kut cigle      //ako je pogodak u kut onda se kugla ubrzava
      kugla.vx = -kugla.vx;
      kugla.vy = -kugla.vy;
      speedUpKugla(KUGLA_CORNER_BOOST);
    } else if (outsideX) {
      kugla.vx = -kugla.vx;   // sa strane
    } else {
      kugla.vy = -kugla.vy;   // odozgo ili odozdo
    }

    b.alive = false; 
    score++;
    //mjenjamo rezultat i usporedujemo ga s najboljim rezultatom
    //ako je najbolji losiji, onda mjenjamo najbolji ko bi reko
    if (score > bestScore) { 
      bestScore = score;
      localStorage.setItem("bestScore", bestScore);
    }
    break;
  }
}

function speedUpKugla(factor) { //ubrzavanje kugle za faktor ubrzanja, ali ne smije prijeći maksimalnu brzinu 
                                //jako losa implementacija s moje strane jer ne mogu naći
                                //savršene konstante da igra ne bude predosadna,
                                //a da kasnije ne bude preteška
  const sx = Math.sign(kugla.vx);
  const sy = Math.sign(kugla.vy);
  kugla.vx = sx * Math.min(Math.abs(kugla.vx) * factor, KUGLA_MAX_SPEED);
  kugla.vy = sy * Math.min(Math.abs(kugla.vy) * factor, KUGLA_MAX_SPEED);
}

function drawKugla(ctx) { //crtanje kugle, pogledati draw_fun.js za više
  draw3DRect(ctx, kugla.x, kugla.y, kugla.size, kugla.size, "white");
}