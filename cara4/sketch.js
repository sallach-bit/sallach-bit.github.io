
function setup() {
  createCanvas(600, 600);
}

function draw() {
  let movimiento = sin(frameCount * 0.04) * 3;
  let mirada1 = sin(frameCount * 0.035) * 9;
  let mirada2 = cos(frameCount * 0.035) * 9;
  let nariz = sin(frameCount * 0.06) * 3;
  let sonrisa = sin(frameCount * 0.05) * 5;

  background(235, 220, 245);

  // PELO LARGO DETRAS
  fill(35, 20, 30);
  stroke(20, 10, 20);
  ellipse(300 + movimiento, 300, 310, 390);

  // RIZOS LATERALES
  for (let i = 0; i < 8; i++) {
    fill(35, 20, 30);
    ellipse(175 + movimiento, 190 + i * 43, 65, 65);
    ellipse(425 + movimiento, 190 + i * 43, 65, 65);
  }

  for (let i = 0; i < 4; i++) {
    let x = 160 + i * 18 + movimiento;
    arc(x, 300, 35, 100, 0, PI);
    arc(440 - i * 18 + movimiento, 300, 35, 100, 0, PI);
  }

  // CARA
  fill(255, 205, 185);
  stroke(60, 35, 40);
  strokeWeight(2);
  ellipse(300 + movimiento, 300, 220, 275);

  // PELO SUPERIOR
  fill(35, 20, 30);
  noStroke();
  ellipse(300 + movimiento, 190, 235, 115);

  // FLEQUILLO
  ellipse(230 + movimiento, 215, 75, 65);
  ellipse(275 + movimiento, 205, 70, 65);
  ellipse(325 + movimiento, 205, 70, 65);
  ellipse(370 + movimiento, 215, 75, 65);

  // CEJAS GRANDES
  stroke(35, 20, 30);
  strokeWeight(9);
  line(220 + movimiento, 230, 275 + movimiento, 225);
  line(325 + movimiento, 225, 380 + movimiento, 230);

  // OJOS BLANCOS
  stroke(50, 30, 35);
  strokeWeight(2);
  fill(255);
  ellipse(250 + movimiento, 265, 65, 48);
  ellipse(350 + movimiento, 265, 65, 48);

  // IRIS DIFERENTES
  fill(160, 105, 45);
  ellipse(250 + movimiento + mirada1, 265, 32, 34);

  fill(145, 90, 190);
  ellipse(350 + movimiento + mirada2, 265, 32, 34);

  // PUPILAS
  fill(20, 15, 25);
  ellipse(250 + movimiento + mirada1, 265, 17, 23);
  ellipse(350 + movimiento + mirada2, 265, 17, 23);

  // BRILLO DE LOS OJOS
  fill(255);
  noStroke();
  ellipse(244 + movimiento + mirada1, 257, 9, 9);
  ellipse(344 + movimiento + mirada2, 257, 9, 9);

  // PESTAÑAS
  stroke(35, 20, 30);
  strokeWeight(3);
  line(225 + movimiento, 248, 215 + movimiento, 237);
  line(245 + movimiento, 243, 240 + movimiento, 231);
  line(275 + movimiento, 248, 280 + movimiento, 237);

  line(325 + movimiento, 248, 320 + movimiento, 237);
  line(355 + movimiento, 243, 360 + movimiento, 231);
  line(375 + movimiento, 248, 385 + movimiento, 237);

  // NARIZ ANIMADA
  fill(230, 145, 135);
  stroke(130, 75, 75);
  triangle(
    300 + movimiento + nariz, 275,
    286 + movimiento + nariz, 310,
    310 + movimiento + nariz, 310
  );

  // MEJILLAS
  noStroke();
  fill(245, 125, 150, 130);
  ellipse(220 + movimiento, 325, 38, 20);
  ellipse(380 + movimiento, 325, 38, 20);

  // PECAS
  fill(150, 85, 75);
  ellipse(235 + movimiento, 320, 4, 4);
  ellipse(245 + movimiento, 327, 4, 4);
  ellipse(365 + movimiento, 320, 4, 4);
  ellipse(355 + movimiento, 327, 4, 4);

  // BOCA ANIMADA
  fill(190, 45, 90);
  stroke(100, 30, 55);
  strokeWeight(2);
  arc(
    300 + movimiento,
    365,
    65 + sonrisa,
    30 + sonrisa,
    0,
    PI,
    CHORD
  );

  // LABIO INFERIOR
  noFill();
  stroke(230, 100, 130);
  strokeWeight(2);
  arc(300 + movimiento, 367, 45, 15, 0, PI);

  // ESTRELLITAS EN EL PELO
  fill(255, 220, 120);
  noStroke();
  star(210 + movimiento, 170, 5, 12, 5);
  star(390 + movimiento, 180, 5, 12, 5);
}

// FUNCION PARA DIBUJAR ESTRELLAS
function star(x, y, r1, r2, n) {
  let angle = TWO_PI / n;
  let halfAngle = angle / 2;

  beginShape();
  for (let a = 0; a < TWO_PI; a += angle) {
    vertex(x + cos(a) * r2, y + sin(a) * r2);
    vertex(x + cos(a + halfAngle) * r1,
           y + sin(a + halfAngle) * r1);
  }
  endShape(CLOSE);
}
