function setup() 
{
 createCanvas(400, 400);
}

let y = 10;
let dy = 3;

function draw()
{
   background(222, 55, 55);
   ellipse(200, y, 20, 20);
   y+=dy;
   
   if(y> 390 || y < 10) dy = -(dy);
}