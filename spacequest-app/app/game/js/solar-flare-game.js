// Solar Flare Educational Game
class SolarFlareGame {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext("2d");
        
        // Game objects
        this.earth = { 
            x: this.canvas.width / 2, 
            y: this.canvas.height - 100, 
            size: 30, 
            speed: 8,
            hits: 0,
            maxHits: 3
        };
        
        this.solarFlares = [];
        this.particles = [];
        this.powerUps = [];
        
        // Game settings
        this.flareSpeed = 3;
        this.gameOver = false;
        this.score = 0;
        this.survivalTime = 0;
        this.gameStartTime = Date.now();
        this.level = 1;
        this.spacePoints = 0;
        
        // Educational facts
        this.facts = [
            "🌞 Solar flares are huge explosions of energy from the Sun!",
            "🛡️ Earth's magnetic field protects us from solar radiation!",
            "📡 Solar flares can affect satellites and radio communications!",
            "⚡ The largest solar flare recorded was in 1859 - it made telegraph wires spark!",
            "🌍 Solar storms can create beautiful auroras (Northern/Southern Lights)!",
            "🚀 Astronauts have to take shelter during major solar storms!",
            "📱 Solar flares can sometimes disrupt GPS and cell phone signals!",
            "🔬 Scientists use special telescopes to study the Sun safely!"
        ];
        this.currentFact = 0;
        this.showFact = false;
        this.factTimer = 0;
        
        // Controls
        this.keys = {};
        this.setupControls();
        
        // Start the game
        this.gameLoop();
        this.spawnLoop();
    }
    
    setupControls() {
        // Keyboard controls
        document.addEventListener("keydown", (e) => {
            this.keys[e.key] = true;
            e.preventDefault();
        });
        
        document.addEventListener("keyup", (e) => {
            this.keys[e.key] = false;
        });
        
        // Touch controls for mobile
        let touchStartX = 0;
        let touchStartY = 0;
        
        this.canvas.addEventListener("touchstart", (e) => {
            const touch = e.touches[0];
            touchStartX = touch.clientX;
            touchStartY = touch.clientY;
            e.preventDefault();
        });
        
        this.canvas.addEventListener("touchmove", (e) => {
            if (!touchStartX || !touchStartY) return;
            
            const touch = e.touches[0];
            const deltaX = touch.clientX - touchStartX;
            const deltaY = touch.clientY - touchStartY;
            
            // Move Earth based on touch movement
            if (Math.abs(deltaX) > Math.abs(deltaY)) {
                if (deltaX > 20) this.keys["ArrowRight"] = true;
                if (deltaX < -20) this.keys["ArrowLeft"] = true;
            } else {
                if (deltaY > 20) this.keys["ArrowDown"] = true;
                if (deltaY < -20) this.keys["ArrowUp"] = true;
            }
            
            e.preventDefault();
        });
        
        this.canvas.addEventListener("touchend", () => {
            // Reset all movement keys
            this.keys["ArrowLeft"] = false;
            this.keys["ArrowRight"] = false;
            this.keys["ArrowUp"] = false;
            this.keys["ArrowDown"] = false;
        });
    }
    
    drawSun() {
        // Animated sun with solar activity
        const time = Date.now() / 1000;
        const flicker = Math.sin(time * 3) * 5;
        
        // Sun body
        this.ctx.save();
        this.ctx.beginPath();
        this.ctx.arc(this.canvas.width / 2, 80, 50 + flicker, 0, Math.PI * 2);
        
        // Create solar gradient
        const gradient = this.ctx.createRadialGradient(
            this.canvas.width / 2, 80, 0,
            this.canvas.width / 2, 80, 50 + flicker
        );
        gradient.addColorStop(0, "#FFFF66");
        gradient.addColorStop(0.3, "#FFCC00");
        gradient.addColorStop(0.7, "#FF9900");
        gradient.addColorStop(1, "#FF6600");
        
        this.ctx.fillStyle = gradient;
        this.ctx.fill();
        
        // Sun corona effect
        this.ctx.shadowColor = "#FFAA00";
        this.ctx.shadowBlur = 20 + flicker;
        this.ctx.fill();
        
        // Solar prominences (little flares around the sun)
        for (let i = 0; i < 8; i++) {
            const angle = (i * Math.PI * 2 / 8) + time * 0.5;
            const x = this.canvas.width / 2 + Math.cos(angle) * (60 + flicker);
            const y = 80 + Math.sin(angle) * (60 + flicker);
            
            this.ctx.beginPath();
            this.ctx.arc(x, y, 3 + Math.sin(time * 2 + i) * 2, 0, Math.PI * 2);
            this.ctx.fillStyle = "#FFAA00";
            this.ctx.fill();
        }
        
        this.ctx.restore();
    }
    
    drawEarth() {
        // Earth with visual damage based on hits
        this.ctx.save();
        
        // Magnetic field lines (weaker with more hits)
        const shieldOpacity = (this.earth.maxHits - this.earth.hits) / this.earth.maxHits;
        this.ctx.strokeStyle = `rgba(0, 150, 255, ${shieldOpacity * 0.3})`;
        this.ctx.lineWidth = 2;
        
        for (let i = 0; i < 6; i++) {
            this.ctx.beginPath();
            const radius = this.earth.size + 20 + (i * 8);
            this.ctx.arc(this.earth.x, this.earth.y, radius, 0, Math.PI * 2);
            this.ctx.stroke();
        }
        
        // Earth body
        this.ctx.beginPath();
        this.ctx.arc(this.earth.x, this.earth.y, this.earth.size, 0, Math.PI * 2);
        
        // Earth gradient (gets redder with damage)
        const earthGradient = this.ctx.createRadialGradient(
            this.earth.x - 10, this.earth.y - 10, 0,
            this.earth.x, this.earth.y, this.earth.size
        );
        
        if (this.earth.hits === 0) {
            // Healthy Earth - blue/green
            earthGradient.addColorStop(0, "#66CCFF");
            earthGradient.addColorStop(0.4, "#0099FF");
            earthGradient.addColorStop(0.8, "#0066CC");
            earthGradient.addColorStop(1, "#003399");
        } else if (this.earth.hits === 1) {
            // Slightly damaged - yellow tint
            earthGradient.addColorStop(0, "#AACC99");
            earthGradient.addColorStop(0.4, "#6699CC");
            earthGradient.addColorStop(0.8, "#4466AA");
            earthGradient.addColorStop(1, "#223388");
        } else if (this.earth.hits === 2) {
            // Heavily damaged - red tint
            earthGradient.addColorStop(0, "#CC9966");
            earthGradient.addColorStop(0.4, "#AA6666");
            earthGradient.addColorStop(0.8, "#884444");
            earthGradient.addColorStop(1, "#662222");
        }
        
        this.ctx.fillStyle = earthGradient;
        this.ctx.fill();
        
        // Continents (darker with damage)
        const continentColor = this.earth.hits === 0 ? "#00AA00" : 
                              this.earth.hits === 1 ? "#888800" : "#884400";
        this.ctx.fillStyle = continentColor;
        this.ctx.beginPath();
        this.ctx.arc(this.earth.x - 8, this.earth.y - 5, 8, 0, Math.PI * 2);
        this.ctx.fill();
        
        this.ctx.beginPath();
        this.ctx.arc(this.earth.x + 10, this.earth.y + 8, 6, 0, Math.PI * 2);
        this.ctx.fill();
        
        // Add cracks/damage effects for hits
        if (this.earth.hits > 0) {
            this.ctx.strokeStyle = "#FF0000";
            this.ctx.lineWidth = 2;
            
            for (let i = 0; i < this.earth.hits; i++) {
                const angle = (i * Math.PI * 2) / 3;
                const startX = this.earth.x + Math.cos(angle) * (this.earth.size * 0.7);
                const startY = this.earth.y + Math.sin(angle) * (this.earth.size * 0.7);
                const endX = this.earth.x + Math.cos(angle) * this.earth.size;
                const endY = this.earth.y + Math.sin(angle) * this.earth.size;
                
                this.ctx.beginPath();
                this.ctx.moveTo(startX, startY);
                this.ctx.lineTo(endX, endY);
                this.ctx.stroke();
            }
        }
        
        this.ctx.restore();
    }
    
    drawSolarFlares() {
        this.solarFlares.forEach(flare => {
            this.ctx.save();
            
            // Flare trail effect
            this.ctx.shadowColor = "#FF4500";
            this.ctx.shadowBlur = 15;
            
            // Main flare body with realistic gradient
            const gradient = this.ctx.createRadialGradient(
                flare.x, flare.y, 0,
                flare.x, flare.y, flare.size
            );
            gradient.addColorStop(0, "#FFFFFF");
            gradient.addColorStop(0.2, "#FFFF00");
            gradient.addColorStop(0.4, "#FFAA00");
            gradient.addColorStop(0.7, "#FF4500");
            gradient.addColorStop(1, "#CC0000");
            
            this.ctx.beginPath();
            this.ctx.arc(flare.x, flare.y, flare.size, 0, Math.PI * 2);
            this.ctx.fillStyle = gradient;
            this.ctx.fill();
            
            // Energy particles around flare
            for (let i = 0; i < 3; i++) {
                const angle = Math.random() * Math.PI * 2;
                const distance = flare.size + Math.random() * 10;
                const px = flare.x + Math.cos(angle) * distance;
                const py = flare.y + Math.sin(angle) * distance;
                
                this.ctx.beginPath();
                this.ctx.arc(px, py, 2, 0, Math.PI * 2);
                this.ctx.fillStyle = "#FFAA00";
                this.ctx.fill();
            }
            
            this.ctx.restore();
        });
    }
    
    drawParticles() {
        this.particles.forEach(particle => {
            this.ctx.save();
            this.ctx.globalAlpha = particle.alpha;
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            this.ctx.fillStyle = particle.color;
            this.ctx.fill();
            this.ctx.restore();
        });
    }
    
    drawUI() {
        // Update survival time
        if (!this.gameOver) {
            this.survivalTime = Math.floor((Date.now() - this.gameStartTime) / 1000);
        }
        
        this.ctx.save();
        this.ctx.fillStyle = "#00FFFF";
        this.ctx.font = "bold 20px Arial";
        this.ctx.textAlign = "left";
        
        // Score and stats
        this.ctx.fillText(`Score: ${this.score}`, 20, 30);
        this.ctx.fillText(`Time: ${this.survivalTime}s`, 20, 55);
        this.ctx.fillText(`Level: ${this.level}`, 20, 80);
        
        // Hits counter with visual hearts/lives
        this.ctx.fillStyle = "#FFFFFF";
        this.ctx.font = "18px Arial";
        this.ctx.textAlign = "right";
        this.ctx.fillText("Earth Lives:", this.canvas.width - 120, 30);
        
        // Draw remaining lives as earth icons
        for (let i = 0; i < this.earth.maxHits; i++) {
            const x = this.canvas.width - 100 + (i * 25);
            const y = 35;
            
            if (i < this.earth.maxHits - this.earth.hits) {
                // Still alive - show blue earth
                this.ctx.fillStyle = "#0099FF";
            } else {
                // Hit - show red/damaged earth
                this.ctx.fillStyle = "#FF4444";
            }
            
            this.ctx.beginPath();
            this.ctx.arc(x, y, 8, 0, Math.PI * 2);
            this.ctx.fill();
        }
        
        // Educational fact display
        if (this.showFact) {
            const fact = this.facts[this.currentFact];
            const factBoxHeight = 60;
            
            // Fact background
            this.ctx.fillStyle = "rgba(0, 30, 60, 0.9)";
            this.ctx.fillRect(20, this.canvas.height - factBoxHeight - 20, this.canvas.width - 40, factBoxHeight);
            
            // Fact border
            this.ctx.strokeStyle = "#00AAFF";
            this.ctx.lineWidth = 2;
            this.ctx.strokeRect(20, this.canvas.height - factBoxHeight - 20, this.canvas.width - 40, factBoxHeight);
            
            // Fact text
            this.ctx.fillStyle = "#00FFFF";
            this.ctx.font = "14px Arial";
            this.ctx.textAlign = "center";
            this.ctx.fillText("🔬 Space Fact:", this.canvas.width / 2, this.canvas.height - factBoxHeight);
            
            this.ctx.fillStyle = "#FFFFFF";
            this.ctx.font = "12px Arial";
            this.wrapText(fact, this.canvas.width / 2, this.canvas.height - 35, this.canvas.width - 60, 16);
        }
        
        this.ctx.restore();
    }
    
    wrapText(text, x, y, maxWidth, lineHeight) {
        const words = text.split(' ');
        let line = '';
        
        for (let n = 0; n < words.length; n++) {
            const testLine = line + words[n] + ' ';
            const metrics = this.ctx.measureText(testLine);
            const testWidth = metrics.width;
            
            if (testWidth > maxWidth && n > 0) {
                this.ctx.fillText(line, x, y);
                line = words[n] + ' ';
                y += lineHeight;
            } else {
                line = testLine;
            }
        }
        this.ctx.fillText(line, x, y);
    }
    
    spawnSolarFlare() {
        // Random spawn position around the sun
        const angle = Math.random() * Math.PI * 2;
        const sunX = this.canvas.width / 2;
        const sunY = 80;
        const distance = 80 + Math.random() * 40;
        
        const startX = sunX + Math.cos(angle) * distance;
        const startY = sunY + Math.sin(angle) * distance;
        
        // Calculate direction toward Earth (with some randomness)
        const targetX = this.earth.x + (Math.random() - 0.5) * 100;
        const targetY = this.earth.y + (Math.random() - 0.5) * 100;
        
        const deltaX = targetX - startX;
        const deltaY = targetY - startY;
        const distance_to_earth = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        
        this.solarFlares.push({
            x: startX,
            y: startY,
            size: 12 + Math.random() * 8,
            speedX: (deltaX / distance_to_earth) * this.flareSpeed,
            speedY: (deltaY / distance_to_earth) * this.flareSpeed,
            intensity: Math.random()
        });
    }
    
    updateSolarFlares() {
        // Move flares
        this.solarFlares.forEach(flare => {
            flare.x += flare.speedX;
            flare.y += flare.speedY;
        });
        
        // Remove off-screen flares and add score
        this.solarFlares = this.solarFlares.filter(flare => {
            if (flare.y > this.canvas.height + flare.size || 
                flare.x < -flare.size || 
                flare.x > this.canvas.width + flare.size) {
                this.score += 15; // Points for surviving each flare
                this.spacePoints += 5;
                return false;
            }
            return true;
        });
        
        // Collision detection with Earth
        this.solarFlares.forEach((flare, index) => {
            const dx = flare.x - this.earth.x;
            const dy = flare.y - this.earth.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < flare.size + this.earth.size) {
                // Create explosion particles
                this.createExplosion(flare.x, flare.y);
                
                // Increase hit count
                this.earth.hits += 1;
                
                // Remove the flare
                this.solarFlares.splice(index, 1);
                
                // Check if game over (3 hits = destruction)
                if (this.earth.hits >= this.earth.maxHits) {
                    this.gameOver = true;
                }
            }
        });
    }
    
    createExplosion(x, y) {
        // Create particle explosion effect
        for (let i = 0; i < 10; i++) {
            this.particles.push({
                x: x,
                y: y,
                speedX: (Math.random() - 0.5) * 10,
                speedY: (Math.random() - 0.5) * 10,
                size: 3 + Math.random() * 5,
                color: ['#FF4500', '#FFAA00', '#FF6600'][Math.floor(Math.random() * 3)],
                alpha: 1,
                decay: 0.05
            });
        }
    }
    
    updateParticles() {
        this.particles.forEach(particle => {
            particle.x += particle.speedX;
            particle.y += particle.speedY;
            particle.alpha -= particle.decay;
            particle.size *= 0.98;
        });
        
        // Remove faded particles
        this.particles = this.particles.filter(particle => particle.alpha > 0);
    }
    
    updateEarth() {
        // Earth movement - ONLY LEFT AND RIGHT
        if (this.keys["ArrowLeft"] && this.earth.x - this.earth.size > 0) {
            this.earth.x -= this.earth.speed;
        }
        if (this.keys["ArrowRight"] && this.earth.x + this.earth.size < this.canvas.width) {
            this.earth.x += this.earth.speed;
        }
        // Removed up/down movement as requested
        
        // No shield regeneration - game ends after 3 hits
    }
    
    updateGame() {
        if (this.gameOver) return;
        
        // Level progression
        const newLevel = Math.floor(this.survivalTime / 30) + 1;
        if (newLevel > this.level) {
            this.level = newLevel;
            this.flareSpeed += 0.5; // Increase difficulty
            
            // Show educational fact
            this.showEducationalFact();
        }
        
        // Update fact timer
        if (this.showFact) {
            this.factTimer++;
            if (this.factTimer > 300) { // 5 seconds at 60fps
                this.showFact = false;
                this.factTimer = 0;
            }
        }
    }
    
    showEducationalFact() {
        this.currentFact = (this.currentFact + 1) % this.facts.length;
        this.showFact = true;
        this.factTimer = 0;
    }
    
    drawBackground() {
        // Space background with stars
        this.ctx.fillStyle = "#000011";
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw stars
        this.ctx.fillStyle = "#FFFFFF";
        for (let i = 0; i < 100; i++) {
            const x = (i * 37) % this.canvas.width;
            const y = (i * 73) % this.canvas.height;
            const size = Math.random() * 2;
            
            this.ctx.beginPath();
            this.ctx.arc(x, y, size, 0, Math.PI * 2);
            this.ctx.fill();
        }
    }
    
    gameLoop() {
        if (this.gameOver) {
            this.endGame();
            return;
        }
        
        // Clear canvas
        this.drawBackground();
        
        // Update game objects
        this.updateEarth();
        this.updateSolarFlares();
        this.updateParticles();
        this.updateGame();
        
        // Draw everything
        this.drawSun();
        this.drawEarth();
        this.drawSolarFlares();
        this.drawParticles();
        this.drawUI();
        
        // Continue game loop
        requestAnimationFrame(() => this.gameLoop());
    }
    
    spawnLoop() {
        if (this.gameOver) return;
        
        // Spawn solar flares RAPIDLY - increased spawn rate
        if (Math.random() < 0.15 + (this.level * 0.02)) {
            this.spawnSolarFlare();
        }
        
        // Faster spawn check interval for more rapid firing
        setTimeout(() => this.spawnLoop(), 50);
    }
    
    endGame() {
        // Calculate final space points
        const bonusPoints = this.score + (this.survivalTime * 2);
        this.spacePoints += bonusPoints;
        
        // Update UI elements
        document.getElementById("finalScore").textContent = this.score;
        document.getElementById("finalTime").textContent = this.survivalTime;
        document.getElementById("earnedPoints").textContent = `+${this.spacePoints}`;
        
        // Determine achievement
        let achievement = "Space Cadet";
        if (this.survivalTime >= 120) achievement = "Solar Storm Survivor";
        else if (this.survivalTime >= 60) achievement = "Earth Defender";
        else if (this.survivalTime >= 30) achievement = "Cosmic Navigator";
        
        document.getElementById("achievementText").textContent = achievement;
        
        // Save progress to localStorage
        this.saveProgress();
        
        // Show game over modal
        document.getElementById("gameOverModal").classList.remove("hidden");
    }
    
    saveProgress() {
        const existingPoints = parseInt(localStorage.getItem('spacePoints') || '0');
        const totalPoints = existingPoints + this.spacePoints;
        
        localStorage.setItem('spacePoints', totalPoints);
        localStorage.setItem('bestSurvivalTime', Math.max(
            parseInt(localStorage.getItem('bestSurvivalTime') || '0'),
            this.survivalTime
        ));
        localStorage.setItem('totalGamesPlayed', 
            parseInt(localStorage.getItem('totalGamesPlayed') || '0') + 1
        );
        
        // Award points to main game hub system
        if (typeof window.awardGamePoints === 'function') {
            let description = 'Space Explorer';
            if (this.survivalTime >= 120) description = 'Solar Storm Master';
            else if (this.survivalTime >= 60) description = 'Cosmic Defender';
            else if (this.survivalTime >= 30) description = 'Star Navigator';
            
            window.awardGamePoints('space', this.spacePoints, description);
        }
        
        // Check if completed weekly tasks
        if (this.survivalTime >= 120) { // 2+ minutes survival
            if (typeof window.completeGameTask === 'function') {
                window.completeGameTask('space', 0); // First task completed
            }
        }
        
        // Update space points display
        if (document.getElementById('spacePoints')) {
            document.getElementById('spacePoints').textContent = totalPoints;
        }
        
        // Save completion result for game hub
        const gameResult = {
            gameType: 'space',
            points: this.spacePoints,
            description: description,
            survivalTime: this.survivalTime,
            score: this.score
        };
        sessionStorage.setItem('game-completion-result', JSON.stringify(gameResult));
    }
}

// Game instance
let solarGame = null;

// Game control functions
function startSolarFlareGame() {
    const canvas = document.getElementById('spaceGameCanvas');
    if (canvas) {
        solarGame = new SolarFlareGame('spaceGameCanvas');
    }
}

function restartGame() {
    document.getElementById("gameOverModal").classList.add("hidden");
    if (solarGame) {
        solarGame = new SolarFlareGame('spaceGameCanvas');
    }
}

// Initialize play again button when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    const playAgainBtn = document.getElementById('playAgainBtn');
    if (playAgainBtn) {
        playAgainBtn.addEventListener('click', function() {
            // Play animation effect
            playAgainBtn.classList.add('clicked');
            setTimeout(() => {
                playAgainBtn.classList.remove('clicked');
            }, 200);
            
            // Restart the game
            restartGame();
        });
    }
});

function closeGameModal() {
    document.getElementById("gameOverModal").classList.add("hidden");
    
    // Stay on game section
    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.content-section').forEach(section => section.classList.remove('active'));
    
    document.querySelector('[data-section="game"]').classList.add('active');
    document.getElementById('gameSection').classList.add('active');
}

function returnToHub() {
    window.location.href = 'game-hub.html';
}

function showMoonMission() {
    // Close the game over modal
    closeGameModal();
    
    // Switch to Tasks section
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-section') === 'tasks') {
            btn.classList.add('active');
        }
    });
    
    // Show tasks section, hide others
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    document.getElementById('tasksSection').classList.add('active');
    
    // Scroll to Moon Phase mission
    document.querySelector('.mission-card').scrollIntoView({behavior: 'smooth'});
    
    // Add a highlight effect
    const missionCard = document.querySelector('.mission-card');
    missionCard.classList.add('highlight-mission');
    setTimeout(() => {
        missionCard.classList.remove('highlight-mission');
    }, 3000);
    
    // Add styling for highlight effect if it doesn't exist yet
    if (!document.getElementById('highlightStyle')) {
        const style = document.createElement('style');
        style.id = 'highlightStyle';
        style.textContent = `
            @keyframes highlightPulse {
                0% { box-shadow: 0 0 10px rgba(255, 215, 0, 0.5); }
                50% { box-shadow: 0 0 30px rgba(255, 215, 0, 0.8); }
                100% { box-shadow: 0 0 10px rgba(255, 215, 0, 0.5); }
            }
            .highlight-mission {
                animation: highlightPulse 1.5s ease-in-out 3;
                border: 2px solid gold !important;
            }
        `;
        document.head.appendChild(style);
    }
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Load saved progress
    const savedPoints = parseInt(localStorage.getItem('spacePoints') || '0');
    if (document.getElementById('spacePoints')) {
        document.getElementById('spacePoints').textContent = savedPoints;
    }
    
    // Start game when challenges section is activated
    const challengesBtn = document.querySelector('[data-section="challenges"]');
    if (challengesBtn) {
        challengesBtn.addEventListener('click', () => {
            setTimeout(() => {
                if (document.getElementById('challengesSection').classList.contains('active')) {
                    // Check if video has been watched
                    const videoCompleted = localStorage.getItem('solarFlareVideoWatched') === 'true';
                    const videoCompleteBtn = document.getElementById('videoCompleteBtn');
                    const gameCanvas = document.querySelector('.game-canvas-container');
                    const videoSection = document.getElementById('solarFlareVideoSection');
                    
                    if (videoCompleted && videoCompleteBtn && videoCompleteBtn.disabled === false) {
                        // If video was already watched, show the game
                        gameCanvas.style.display = 'block';
                        // Minimize video section
                        if (videoSection) {
                            videoSection.style.height = '120px';
                            videoSection.style.overflow = 'hidden';
                            videoSection.innerHTML = '<div class="video-container"><h3>🎬 Solar Flare Video Completed!</h3><p>You can now play the game. Remember to complete the Moon Phase Mission after playing!</p></div>';
                        }
                        startSolarFlareGame();
                    } else if (videoSection) {
                        // Show video section prominently
                        videoSection.style.display = 'block';
                    }
                }
            }, 100);
        });
    }
});