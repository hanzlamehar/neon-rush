
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const road = { width: 300, x: (canvas.width - 300) / 2 };
const trafficCars = [{ width: 46, height: 82, x: road.x + 27, y: 180, speed: 3,color: "#ff8c32"},{width:46, height:82,x: road.x +127,y:-200,speed:3,color: "#a855f7"},{width:46,height:82,x:road.x +227,y: -580,speed:3,color:"#22c55e"}] 
let lives = 3;
let score = 0; 
let isPaused = false;
let roadLineOffset = 0;
const player = { width: 46, height: 82, x: (canvas.width - 46) / 2, y: canvas.height - 125, speed: 5 };
const keys = { left: false, right: false };
window.addEventListener("keydown", (event) => { if (event.code === "ArrowLeft" || event.code === "ArrowRight") { event.preventDefault(); } if (event.code === "ArrowLeft" || event.code === "KeyA") { keys.left = true; } if (event.code === "ArrowRight" || event.code === "KeyD") { keys.right = true; } });
window.addEventListener("keydown", (event) => { if ( event.code === "KeyP" && lives > 0 && !event.repeat){isPaused = !isPaused;}});
window.addEventListener("keyup", (event) => { if (event.code === "ArrowLeft" || event.code === "KeyA") { keys.left = false; } if (event.code === "ArrowRight" || event.code === "KeyD") { keys.right = false; } });
window.addEventListener("keydown", (event) => {if(event.code === "KeyR" && lives <= 0 && !event.repeat){restartGame()}})

function drawBackground() {
    ctx.fillStyle = "#080b19";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawRoad() {
    ctx.fillStyle = "#11172b";
    ctx.fillRect(road.x, 0, road.width, canvas.height);

    ctx.fillStyle = "#21e6f5";
    ctx.fillRect(road.x, 0, 3, canvas.height);
    ctx.fillRect(road.x + road.width - 3, 0, 3, canvas.height);
}

function drawLaneLines() {
    ctx.fillStyle = "#b8faff";


    const laneWidth = road.width / 3;

    for (let y = roadLineOffset - 100; y < canvas.height;y += 100) {
        ctx.fillRect(road.x + laneWidth - 2, y, 4, 50);
        ctx.fillRect(road.x + laneWidth * 2 - 2, y, 4, 50);
    }
}
function drawPlayerCar() { const carX = player.x; const carY = player.y; ctx.save(); ctx.fillStyle = "#030611"; ctx.fillRect(carX - 4, carY + 17, 8, 18); ctx.fillRect(carX + player.width - 4, carY + 17, 8, 18); ctx.fillRect(carX - 4, carY + 52, 8, 18); ctx.fillRect(carX + player.width - 4, carY + 52, 8, 18); ctx.shadowColor = "#ff2dbd"; ctx.shadowBlur = 16; ctx.fillStyle = "#ff2dbd"; ctx.fillRect(carX, carY, player.width, player.height); ctx.shadowBlur = 0; ctx.fillStyle = "#10233b"; ctx.fillRect(carX + 6, carY + 22, player.width - 12, 20); ctx.fillRect(carX + 6, carY + 49, player.width - 12, 17); ctx.fillStyle = "#21e6f5"; ctx.fillRect(carX + 5, carY + 3, 10, 4); ctx.fillRect(carX + player.width - 15, carY + 3, 10, 4); ctx.fillStyle = "#ff355e"; ctx.fillRect(carX + 5, carY + player.height - 5, 10, 4); ctx.fillRect(carX + player.width - 15, carY + player.height - 5, 10, 4); ctx.restore(); }
function updatePlayer() { if (keys.left) { player.x -= player.speed; } if (keys.right) { player.x += player.speed; } const leftLimit = road.x + 3; const rightLimit = road.x + road.width - player.width - 3; if (player.x < leftLimit) { player.x = leftLimit; } if (player.x > rightLimit) { player.x = rightLimit; } }
function drawTrafficCar() {for (const car of trafficCars) {const carX = car.x;const carY = car.y; ctx.save();ctx.fillStyle = "#030611";
        ctx.fillRect(carX - 4, carY + 17, 8, 18);
        ctx.fillRect(carX + 42, carY + 17, 8, 18);
        ctx.fillRect(carX - 4, carY + 52, 8, 18);
        ctx.fillRect(carX + 42, carY + 52, 8, 18);

        
        ctx.fillStyle = car.color;
        ctx.shadowColor = car.color;
        ctx.shadowBlur = 14;
        ctx.fillRect(carX, carY, car.width, car.height);

        
        ctx.shadowBlur = 0;
        ctx.fillStyle = "#10233b";
        ctx.fillRect(carX + 6, carY + 22, 34, 20);
        ctx.fillRect(carX + 6, carY + 49, 34, 17);

        
        ctx.fillStyle = "#fff3a3";
        ctx.fillRect(carX + 5, carY + 75, 10, 4);
        ctx.fillRect(carX + 31, carY + 75, 10, 4);

        ctx.restore();
    }
}
function updateTrafficCar() {for (const car of trafficCars) {car.speed = Math.min(3+ score *0.2,7);car.y += car.speed;if (car.y > canvas.height){score++; const laneWidth = road.width / 3;const randomLane = Math.floor(Math.random() * 3);car.x = road.x +randomLane * laneWidth + (laneWidth - car.width) / 2;car.y = Math.min(...trafficCars.map(c => c.y)) - 380;}}}
function checkCollision() {for (const car of trafficCars) {const hit = player.x<car.x + car.width && player.x + player.width > car.x && player.y < car.y + car.height && player.y + player.height > car.y; if (hit) {lives--; car.y =Math.min(...trafficCars.map(c => c.y)) - 380;if (lives <= 0){lives = 0;break;}}}}
function updateRoad() {if (lives <= 0){return;} roadLineOffset += Math.min(3 + score * 0.2 , 7) + 1;if (roadLineOffset >= 100) { roadLineOffset = 0;}}
function drawPauseScreen() {ctx.save(); ctx.fillStyle = "rgba(4,5,12,0.80)"; ctx.fillRect (0,0,canvas.width, canvas.height); ctx.fillStyle = "#21e6f5"; ctx.font = "bold 36px Arial"; ctx.textAlign = "center"; ctx.shadowColor = "#21e6f5"; ctx.shadowBlur = 15 ; ctx.fillText("PAUSED",canvas.width / 2 , canvas.height/ 2); ctx.shadowBlur = 0; ctx.fillStyle = "#ffffff"; ctx.font= "18px Arial"; ctx.fillText("PRESS P to Resume",canvas.width / 2, canvas.height / 2 + 40); ctx.restore();}
function restartGame() {lives = 3;score = 0; isPaused = false; roadLineOffset = 0; player.x = (canvas.width - player.width) / 2; player.y = canvas.height - 125; trafficCars.forEach((car, index)=> {car.speed = 3; car.x = road.x + 27 + index * 100;car.y = 180 - index * 380;}); keys.left = false; keys.right = false;}
function drawGameOverScreen() {ctx.save(); ctx.fillStyle = "rgba(4,5,12,0.88)"; ctx.fillRect(0,0, canvas.width, canvas.height); ctx.fillStyle = "#ff2d55" ; ctx.font = "bold 42px Arial"; ctx.textAlign = "center";  ctx.shadowColor = "#ff2d55"; ctx.shadowBlur = 20; ctx.fillText("GAME OVER", canvas.width / 2, canvas.height / 2 - 55);ctx.shadowBlur = 10; ctx.fillStyle = "#21e6f5"; ctx.font = "bold 24px Arial"; ctx.fillText("FINAL SCORE: " + score, canvas.width / 2, canvas.height / 2 +5); ctx.shadowBlur = 0; ctx.fillStyle = "#ffffff"; ctx.font = "16px Arial"; ctx.fillText("PRESS R TO RESTART",canvas.width / 2,canvas.height / 2 +55); ctx.restore();}
function drawGame() { drawBackground(); drawRoad(); drawLaneLines(); drawTrafficCar(); drawPlayerCar(); ctx.fillStyle = "#ffffff";ctx.font =  "bold 20px Arial";ctx.fillText("Lives: " + lives, 20,35);ctx.fillStyle = "#21e6f5"; ctx.font = "bold 20px Arial";ctx.textAlign = "right" ; ctx.fillText("SCORE: " + score, canvas.width - 20,35);ctx.fillStyle = "#ffffff";ctx.font = "bold 16px Arial";ctx.textAlign = "center"; ctx.fillText("LEVEL: " + (Math.floor(score / 5) +1),canvas.width / 2,35);ctx.textAlign = "left"; }

function gameLoop() {if (!isPaused && lives > 0) { updatePlayer(); updateTrafficCar(); checkCollision(); updateRoad();} drawGame(); if (isPaused && lives > 0) {drawPauseScreen();}if (lives <= 0) {drawGameOverScreen();} requestAnimationFrame(gameLoop);}
gameLoop()