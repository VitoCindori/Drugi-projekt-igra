//kosntante  varijable, same konstante nazvane su tako da je lako prepoznatljivo što rade
//i kako se koriste u kodu, jedino sam objasnio konstante vezane za kuglu koje su netrivialne
const GAME_W = 800;
const GAME_H = 600;

const BRICK_W = 50;
const BRICK_H = 20;
const NOROWS = 2;
const NOCOLUMS = 1;
const RUPA_X = 30;
const RUPA_Y = 15;



const colors = [
  "rgb(153,51,0)",
  "rgb(255,0,0)",
  "rgb(255,153,204)",
  "rgb(0,255,0)",
  "rgb(255,255,153)"
]

const RECKET_W = 80;
const RECKET_H = 15;
const RECKET_SPEED =3;

const KUGLA_SIZE = 14;
const KUGLA_SPEED = 2;            // početna brzina po osi
const KUGLA_MAX_SPEED = 4;        // gornja granica da igra ostane igriva
const KUGLA_CORNER_BOOST = 1.02;  // ubrzanje kad pogodi kut cigle
const CIGLA_CORNER_TOLERANCE = 3; // koliko px razlike se računa kao kut

let score = 0;
let bestScore = Number(localStorage.getItem("bestScore")) || 0;
let gameOver = false;
let winner = false;

