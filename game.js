
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
 
const road = { width : 300, x:(canvas.width - 300)/2};
const player = {width:46,height:82,x:(canvas.width - 46) / 2, y: canvas.height - 125, speed :5};
const keys = {left : false ,right: false};
window.addEventListener("keydown", (event)=> {if ( event.code === "ArrowLeft" || event.code === "ArrowRight"){event.preventDefault();} if ( event.code === "ArrowLeft" || event.code === "KeyA"){keys.left = true;} if (event.code === "ArrowRight" || event.code === "KeyD") {keys.right = true ;}});
window.addEventListener("keyup", (event) => { if (event.code === "ArrowLeft" || event.code === "KeyA"){keys.left = false;} if(event.code === "ArrowRight" || event.code === "KeyD"){ keys.right = false ;}});


function drawBackground(){ctx.fillStyle ="#080b19";
    ctx.fillRect(0,0, canvas.width, canvas.height);}
 
function drawRoad() {ctx.fillStyle = "#11172b";
    ctx.fillRect(road.x,0,road.width,canvas.height);

ctx.fillStyle = "#21e6f5";
ctx.fillRect(road.x,0,3,canvas.height);
ctx.fillRect(road.x + road.width - 3,0,3, canvas.height);}
 
function drawLaneLines(){ctx.fillStyle = "#b8faff";


const laneWidth = road.width / 3;

for (let y = 20; y< canvas.height; y += 100) 
{ctx.fillRect(road.x + laneWidth - 2,y,4,50);
ctx.fillRect(road.x + laneWidth *2 - 2,y,4,50);}}
function drawPlayerCar() {const carX = player.x;const carY = player.y; ctx.save(); ctx.fillStyle = "#030611"; ctx.fillRect(carX - 4, carY + 17,8,18);ctx.fillRect(carX + player.width - 4, carY + 17 , 8,18); ctx.fillRect(carX - 4, carY + 52, 8, 18); ctx.fillRect(carX + player.width - 4 , carY + 52,8,18);ctx.shadowColor = "#ff2dbd";ctx.shadowBlur = 16; ctx.fillStyle= "#ff2dbd";ctx.fillRect(carX, carY,player.width, player.height);ctx.shadowBlur = 0; ctx.fillStyle = "#10233b"; ctx.fillRect(carX + 6, carY + 22 ,player.width - 12, 20); ctx.fillRect(carX + 6 , carY + 49 , player.width - 12 , 17); ctx.fillStyle = "#21e6f5"; ctx.fillRect(carX + 5, carY + 3 , 10 , 4); ctx.fillRect (carX + player.width - 15 , carY + 3 , 10,4); ctx.fillStyle = "#ff355e"; ctx.fillRect(carX + 5 , carY + player.height - 5, 10 , 4); ctx.fillRect(carX + player.width - 15 , carY + player.height - 5 , 10 , 4); ctx.restore();} 
function updatePlayer () {if (keys.left){player.x -= player.speed;} if (keys.right) {player.x += player.speed;} const leftLimit = road.x + 3; const rightLimit = road.x + road.width - player.width - 3 ;if (player.x < leftLimit) { player.x = leftLimit;} if (player.x > rightLimit ) { player.x = rightLimit ; }}
function drawGame(){drawBackground();drawRoad();drawLaneLines(); drawPlayerCar();}

function gameLoop () { updatePlayer(); drawGame();  requestAnimationFrame(gameLoop);}
gameLoop();