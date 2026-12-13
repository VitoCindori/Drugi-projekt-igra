function draw3DRect(ctx, x, y, w, h, color) { // funkcija za crtanje 3D pravokutnika
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);

  const b = 3;      //"pikseliziranost" 3D efekta
  ctx.fillStyle = "rgba(255,255,255,0.5)"; 
  ctx.fillRect(x, y, w, b);              
  ctx.fillRect(x, y, b, h);              

  ctx.fillStyle = "rgba(0,0,0,0.5)";//sjenčanje
  ctx.fillRect(x, y + h - b, w, b);       
  ctx.fillRect(x + w - b, y, b, h);       
}
/* ovo je sotalo od 3D kugle, mislio sam da kugla treba stvarno biti kugla, a ne pravokutnik
function draw3DSphere(ctx, x, y, r) {
  const gradient = ctx.createRadialGradient(
    x - r * 0.35, y - r * 0.4, r * 0.05,
    x, y, r
  );

  gradient.addColorStop(0, "#ffffff");
  gradient.addColorStop(0.35, "#e8f3ff");
  gradient.addColorStop(0.72, "#8799ad");
  gradient.addColorStop(1, "#303a46");

  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}*/