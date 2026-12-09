function setup() {
  createCanvas(600, 600);
}//mouseX=300 mouseY=300

function draw() {
  background(42,133,3)
ellipse(mouseX,mouseY,200,250)
ellipse(mouseX-50,mouseY-50,50,30)
ellipse(mouseX+50,mouseY-50,50,30)
arc (mouseX,mouseY+50,120,40,0,PI)
triangle(mouseX,mouseY,mouseX+30,310,320,260)
}



