
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const road = { width: 300, x: (canvas.width - 300) / 2 };
const player = { width: 46, height: 82, x: (canvas.width - 46) / 2, y: canvas.height - 125, speed: 5 }; let lives = 3;
const trafficCar = { width: 46, height: 82, x: road.x + 27, y: 180, speed: 3 };
const keys = { left: false, right: false };
window.addEventListener("keydown", (event) => { if (event.code === "ArrowLeft" || event.code === "ArrowRight") { event.preventDefault(); } if (event.code === "ArrowLeft" || event.code === "KeyA") { keys.left = true; } if (event.code === "ArrowRight" || event.code === "KeyD") { keys.right = true; } });
window.addEventListener("keyup", (event) => { if (event.code === "ArrowLeft" || event.code === "KeyA") { keys.left = false; } if (event.code === "ArrowRight" || event.code === "KeyD") { keys.right = false; } });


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

    for (let y = 20; y < canvas.height; y += 100) {
        ctx.fillRect(road.x + laneWidth - 2, y, 4, 50);
        ctx.fillRect(road.x + laneWidth * 2 - 2, y, 4, 50);
    }
}
function drawPlayerCar() { const carX = player.x; const carY = player.y; ctx.save(); ctx.fillStyle = "#030611"; ctx.fillRect(carX - 4, carY + 17, 8, 18); ctx.fillRect(carX + player.width - 4, carY + 17, 8, 18); ctx.fillRect(carX - 4, carY + 52, 8, 18); ctx.fillRect(carX + player.width - 4, carY + 52, 8, 18); ctx.shadowColor = "#ff2dbd"; ctx.shadowBlur = 16; ctx.fillStyle = "#ff2dbd"; ctx.fillRect(carX, carY, player.width, player.height); ctx.shadowBlur = 0; ctx.fillStyle = "#10233b"; ctx.fillRect(carX + 6, carY + 22, player.width - 12, 20); ctx.fillRect(carX + 6, carY + 49, player.width - 12, 17); ctx.fillStyle = "#21e6f5"; ctx.fillRect(carX + 5, carY + 3, 10, 4); ctx.fillRect(carX + player.width - 15, carY + 3, 10, 4); ctx.fillStyle = "#ff355e"; ctx.fillRect(carX + 5, carY + player.height - 5, 10, 4); ctx.fillRect(carX + player.width - 15, carY + player.height - 5, 10, 4); ctx.restore(); }
function updatePlayer() { if (keys.left) { player.x -= player.speed; } if (keys.right) { player.x += player.speed; } const leftLimit = road.x + 3; const rightLimit = road.x + road.width - player.width - 3; if (player.x < leftLimit) { player.x = leftLimit; } if (player.x > rightLimit) { player.x = rightLimit; } }
function drawTrafficCar() { const carX = trafficCar.x; const carY = trafficCar.y; ctx.save(); ctx.fillStyle = "#030611"; ctx.fillRect(carX - 4, carY + 17, 8, 18); ctx.fillRect(carX + trafficCar.width - 4, carY + 17, 8, 18); ctx.fillRect(carX - 4, carY + 52, 8, 18); ctx.fillRect(carX + trafficCar.width - 4, carY + 52, 8, 18); ctx.fillStyle = "#ff8c32"; ctx.shadowColor = "#ff8c32"; ctx.shadowBlur = 14; ctx.fillRect(carX, carY, trafficCar.width, trafficCar.height); ctx.shadowBlur = 0; ctx.fillStyle = "#10233b"; ctx.fillRect(carX + 6, carY + 22, 34, 20); ctx.fillRect(carX + 6, carY + 49, 34, 17); ctx.fillStyle = "#fff3a3"; ctx.fillRect(carX + 5, carY + 75, 10, 4); ctx.fillRect(carX + 31, carY + 75, 10, 4); ctx.restore(); }
function updateTrafficCar() { trafficCar.y += trafficCar.speed; if (trafficCar.y > canvas.height) { trafficCar.y = -trafficCar.height; } }
function checkCollision() {const hit = player.x < trafficCar.x + trafficCar.width && player.x + player.width > trafficCar.x && player.y < trafficCar.y + trafficCar.height && player.y + player.height > trafficCar.y; if (hit) {lives--; trafficCar.y = -trafficCar.height}}
function drawGame() { drawBackground(); drawRoad(); drawLaneLines(); drawTrafficCar(); drawPlayerCar(); ctx.fillStyle = "#ffffff";ctx.font =  "bold 20px Arial";ctx.fillText("Lives: " + lives, 20,35); }

function gameLoop() {drawGame();if(lives <= 0) {ctx.fillStyle = "#ff355e"; ctx.font ="bold 40px Arial";ctx.fillText("GAME OVER", 80 ,canvas.height / 2); return;} updatePlayer(); updateTrafficCar();checkCollision();  requestAnimationFrame(gameLoop); }
gameLoop();