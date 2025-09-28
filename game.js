const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let earth = { x: canvas.width / 2, y: canvas.height - 100, size: 30, speed: 5 };
let fireballs = [];
let fireballSpeed = 4;
let gameOver = false;
let score = 0;
let survivalTime = 0;
let gameStartTime = Date.now();

function drawSun() {
  ctx.beginPath();
  ctx.arc(canvas.width / 2, 100, 70, 0, Math.PI * 2);
  ctx.fillStyle = "yellow";
  ctx.fill();
  ctx.closePath();
}

function drawEarth() {
  ctx.beginPath();
  ctx.arc(earth.x, earth.y, earth.size, 0, Math.PI * 2);
  ctx.fillStyle = "blue";
  ctx.fill();
  ctx.closePath();
}

function drawFireballs() {
  fireballs.forEach(fb => {
    // Create gradient for realistic fireball effect
    const gradient = ctx.createRadialGradient(fb.x, fb.y, 0, fb.x, fb.y, fb.size);
    gradient.addColorStop(0, "#FFD700"); // Bright yellow center
    gradient.addColorStop(0.3, "#FF4500"); // Orange-red
    gradient.addColorStop(0.7, "#FF0000"); // Red
    gradient.addColorStop(1, "#8B0000"); // Dark red edge
    
    // Draw glow effect
    ctx.save();
    ctx.shadowColor = "#FF4500";
    ctx.shadowBlur = 15;
    ctx.beginPath();
    ctx.arc(fb.x, fb.y, fb.size, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();
    ctx.closePath();
    ctx.restore();
  });
}

function spawnFireball() {
  let x = canvas.width / 2 + (Math.random() * 120 - 60);
  fireballs.push({ x: x, y: 160, size: 15 });
}

function updateFireballs() {
  fireballs.forEach(fb => fb.y += fireballSpeed);

  // Remove fireballs that are off-screen and increase score
  fireballs = fireballs.filter(fb => {
    if (fb.y > canvas.height + fb.size) {
      score += 10; // 10 points for each dodged fireball
      return false;
    }
    return true;
  });

  // Collision detection
  fireballs.forEach(fb => {
    let dx = fb.x - earth.x;
    let dy = fb.y - earth.y;
    let distance = Math.sqrt(dx * dx + dy * dy);
    if (distance < fb.size + earth.size) {
      gameOver = true;
    }
  });
}

function drawUI() {
  // Update survival time
  if (!gameOver) {
    survivalTime = Math.floor((Date.now() - gameStartTime) / 1000);
  }
  
  // Draw score
  ctx.save();
  ctx.fillStyle = "#FFD700";
  ctx.font = "bold 24px Arial";
  ctx.textAlign = "left";
  ctx.fillText(`Score: ${score}`, 20, 40);
  
  // Draw survival time
  ctx.fillText(`Time: ${survivalTime}s`, 20, 75);
  ctx.restore();
}

function drawGame() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawSun();
  drawEarth();
  drawFireballs(); // Fireballs drawn after Earth so they appear in front
  drawUI();

  if (gameOver) {
    document.getElementById("gameOver").classList.remove("hidden");
    // Update final score display
    document.getElementById("finalScore").textContent = score;
    document.getElementById("finalTime").textContent = survivalTime;
    return;
  }

  requestAnimationFrame(drawGame);
}

// Movement
document.addEventListener("keydown", e => {
  if (gameOver) return;

  if (e.key === "ArrowLeft" && earth.x - earth.size > 0) earth.x -= earth.speed;
  if (e.key === "ArrowRight" && earth.x + earth.size < canvas.width) earth.x += earth.speed;
  if (e.key === "ArrowUp" && earth.y - earth.size > canvas.height / 2) earth.y -= earth.speed;
  if (e.key === "ArrowDown" && earth.y + earth.size < canvas.height) earth.y += earth.speed;
});

// Fireball spawn loop
setInterval(() => {
  if (!gameOver && Math.random() < 0.3) spawnFireball();
}, 500);

// Fireball movement loop
setInterval(() => {
  if (!gameOver) updateFireballs();
}, 30);

function restartGame() {
  fireballs = [];
  earth.x = canvas.width / 2;
  earth.y = canvas.height - 100;
  gameOver = false;
  score = 0;
  survivalTime = 0;
  gameStartTime = Date.now();
  document.getElementById("gameOver").classList.add("hidden");
  drawGame();
}

drawGame();