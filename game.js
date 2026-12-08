
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

/ 
const road = { width : 300, x:(canvas.width - 300)/2};


function drawBackground(){ctx.fillStyle ="#080b19";
    ctx.fillRect(0,0, canvas.width, canvas.height);}
 
function drawRoad() {ctx.fillStyle = "#11172b";
    ctx.fillRect(road.x,0,road.width,canvas.height);

ctx.fillStyle == "#21e6f5";
ctx.fillRect(road.x,0,3,canvas.height);
ctx.fillRect(road.x + road.width - 3,0,3, canvas.height);}
 
function drawLaneLines(){ctx.fillStyle = "#b8faff";


const laneWidth = road.width / 3;

for (let y = 20; y< canvas.height; y += 100) 
{ctx.fillRect(road.x + laneWidth - 2,y,4,50);
ctx.fillRect(road.x + laneWidth *2 - 2,y,4,50);}}
// 6. Draw the complete scene 
function drawGame(){drawBackground();drawRoad();drawLaneLines();}
// 7. Strat Drawing
drawGame();