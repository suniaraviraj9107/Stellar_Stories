// Game Hub Management System
class GameHub {
    constructor() {
        this.currentUser = this.getCurrentUser();
        this.leaderboard = this.getLeaderboard();
        this.gameProgress = this.getGameProgress();
        this.weeklyTasks = this.getWeeklyTasks();
        
        this.init();
    }
    
    init() {
        this.updateUserDisplay();
        this.updateLeaderboard();
        this.updateGameProgress();
        this.updatePlayerCounts();
        this.setupEventListeners();
        this.startPeriodicUpdates();
    }
    
    getCurrentUser() {
        const userData = localStorage.getItem('spacequest-user');
        if (userData) {
            return JSON.parse(userData);
        } else {
            // Create a guest user
            const guestUser = {
                id: 'guest_' + Date.now(),
                username: 'Guest Player',
                totalPoints: 0,
                weeklyPoints: 0,
                rank: 'Beginner',
                joinDate: new Date().toISOString()
            };
            localStorage.setItem('spacequest-user', JSON.stringify(guestUser));
            return guestUser;
        }
    }
    
    getLeaderboard() {
        const stored = localStorage.getItem('weekly-leaderboard');
        if (stored) {
            return JSON.parse(stored);
        }
        
        // Generate sample leaderboard data
        const sampleLeaderboard = [
            { username: "CosmicCommander", points: 2350, avatar: "🏆", rank: "Universe Master" },
            { username: "StarNavigator", points: 1890, avatar: "🚀", rank: "Galaxy Guardian" },
            { username: "SpaceExplorer", points: 1675, avatar: "�", rank: "Stellar Navigator" },
            { username: "RocketEngineer", points: 1420, avatar: "�", rank: "Cosmic Explorer" },
            { username: "GalaxyHunter", points: 1280, avatar: "�", rank: "Cosmic Explorer" },
            { username: "AstronautAce", points: 1150, avatar: "👨‍🚀", rank: "Space Cadet" },
            { username: "PlanetScout", points: 980, avatar: "🪐", rank: "Space Cadet" },
            { username: "SolarPilot", points: 875, avatar: "☀️", rank: "Space Cadet" },
            { username: "SpaceQuizzer", points: 720, avatar: "🧠", rank: "Beginner" },
            { username: "CosmicStudent", points: 650, avatar: "📚", rank: "Beginner" }
        ];
        
        localStorage.setItem('weekly-leaderboard', JSON.stringify(sampleLeaderboard));
        return sampleLeaderboard;
    }
    
    getGameProgress() {
        const stored = localStorage.getItem('game-progress');
        if (stored) {
            return JSON.parse(stored);
        }
        
        // Initialize empty progress
        const progress = {
            solar: 0,
            station: 0,
            rocket: 0,
            galaxy: 0,
            space: 0,
            quiz: 0
        };
        
        localStorage.setItem('game-progress', JSON.stringify(progress));
        return progress;
    }
    
    getWeeklyTasks() {
        const stored = localStorage.getItem('weekly-tasks');
        if (stored) {
            const tasks = JSON.parse(stored);
            // Check if it's a new week
            const lastUpdate = new Date(tasks.lastUpdate);
            const now = new Date();
            const daysDiff = Math.floor((now - lastUpdate) / (1000 * 60 * 60 * 24));
            
            if (daysDiff >= 7) {
                return this.generateWeeklyTasks();
            }
            return tasks;
        }
        
        return this.generateWeeklyTasks();
    }
    
    generateWeeklyTasks() {
        const tasks = {
            lastUpdate: new Date().toISOString(),
            solar: {
                completed: 0,
                total: 3,
                tasks: [
                    "Visit all 8 planets in solar system",
                    "Capture images of 5 different moons",
                    "Score 80%+ in planetary science quiz"
                ]
            },
            station: {
                completed: 0,
                total: 3,
                tasks: [
                    "Build 5 different station modules",
                    "Successfully dock 10 spacecraft",
                    "Complete 3 space experiments"
                ]
            },
            rocket: {
                completed: 0,
                total: 3,
                tasks: [
                    "Successfully launch 5 different rocket types",
                    "Achieve stable orbit with payload",
                    "Calculate optimal launch trajectories"
                ]
            },
            galaxy: {
                completed: 0,
                total: 3,
                tasks: [
                    "Discover 10 new exoplanets",
                    "Classify 5 different star types",
                    "Navigate through 3 different galaxies"
                ]
            },
            space: {
                completed: 0,
                total: 3,
                tasks: [
                    "Survive 2+ minutes in Solar Flare game",
                    "Complete moon observation journal",
                    "Master all 4 space learning chapters"
                ]
            },
            quiz: {
                completed: 0,
                total: 3,
                tasks: [
                    "Score perfect 100% in astronomy",
                    "Maintain 5-day quiz streak",
                    "Answer 50 space questions correctly"
                ]
            }
        };
        
        localStorage.setItem('weekly-tasks', JSON.stringify(tasks));
        return tasks;
    }
    
    updateUserDisplay() {
        document.getElementById('currentUsername').textContent = this.currentUser.username;
        document.getElementById('userTotalPoints').textContent = this.currentUser.totalPoints || 0;
        document.getElementById('userCurrentRank').textContent = this.currentUser.rank || 'Beginner';
    }
    
    updateLeaderboard() {
        // Update mini leaderboard
        for (let i = 0; i < 3; i++) {
            const player = this.leaderboard[i];
            if (player) {
                document.getElementById(`topPlayer${i + 1}`).textContent = player.username;
                document.getElementById(`topPoints${i + 1}`).textContent = `${player.points} pts`;
            }
        }
        
        // Update current week display
        const now = new Date();
        const weekStart = new Date(now.setDate(now.getDate() - now.getDay()));
        document.getElementById('currentWeek').textContent = weekStart.toLocaleDateString();
        
        // Calculate time until reset
        const nextWeek = new Date(weekStart);
        nextWeek.setDate(nextWeek.getDate() + 7);
        const timeUntilReset = nextWeek - new Date();
        const daysUntilReset = Math.ceil(timeUntilReset / (1000 * 60 * 60 * 24));
        document.getElementById('timeUntilReset').textContent = `${daysUntilReset} days`;
    }
    
    updateGameProgress() {
        Object.keys(this.gameProgress).forEach(game => {
            const progressFill = document.querySelector(`[data-game="${game}"] .progress-fill`);
            const progressText = document.querySelector(`[data-game="${game}"] .progress-text`);
            
            if (progressFill && progressText) {
                const progress = this.gameProgress[game];
                progressFill.style.width = `${progress}%`;
                progressText.textContent = `${progress}% Complete`;
            }
        });
    }
    
    updatePlayerCounts() {
        // Generate realistic player counts
        const baseCounts = {
            solar: 245,
            station: 189,
            rocket: 156,
            galaxy: 98,
            space: 67,
            quiz: 312
        };
        
        Object.keys(baseCounts).forEach(game => {
            const element = document.getElementById(`${game}Players`);
            if (element) {
                // Add some random variation to make it feel live
                const variation = Math.floor(Math.random() * 20) - 10;
                const count = Math.max(0, baseCounts[game] + variation);
                element.textContent = `${count} players`;
            }
        });
        
        // Update footer stats
        document.getElementById('activePlayers').textContent = '1,067';
        document.getElementById('impactPoints').textContent = '25,842';
    }
    
    setupEventListeners() {
        // Game card clicks
        document.querySelectorAll('.play-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const gameCard = e.target.closest('.game-card');
                const gameType = gameCard.getAttribute('data-game');
                this.startGame(gameType);
            });
        });
        
        // Game card hover effects
        document.querySelectorAll('.game-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (!e.target.classList.contains('play-btn')) {
                    const gameType = card.getAttribute('data-game');
                    this.showGameDetails(gameType);
                }
            });
        });
        
        // Modal close functionality
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('close-modal') || e.target.classList.contains('modal')) {
                this.closeModal();
            }
        });
        
        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
            
            // Quick game access (1-6 keys)
            if (e.key >= '1' && e.key <= '6') {
                const games = ['water', 'waste', 'energy', 'climate', 'space', 'quiz'];
                const gameIndex = parseInt(e.key) - 1;
                if (games[gameIndex]) {
                    this.startGame(games[gameIndex]);
                }
            }
        });
    }
    
    startGame(gameType) {
        // Update user activity
        this.trackUserActivity(gameType);
        
        // Navigate to appropriate game
        switch(gameType) {
            case 'solar':
                window.location.href = 'solar-system-explorer.html';
                break;
            case 'station':
                window.location.href = 'space-station-commander.html';
                break;
            case 'rocket':
                window.location.href = 'rocket-engineer.html';
                break;
            case 'galaxy':
                window.location.href = 'galaxy-explorer.html';
                break;
            case 'space':
                window.location.href = 'learning-space.html#challenges';
                break;
            case 'quiz':
                window.location.href = 'space-quiz.html';
                break;
            default:
                console.warn('Unknown game type:', gameType);
        }
    }
    
    showGameDetails(gameType) {
        // This could show additional game information in a modal
        console.log('Show details for:', gameType);
        // For now, just start the game
        this.startGame(gameType);
    }
    
    trackUserActivity(gameType) {
        // Record that user started this game
        const activity = {
            type: 'game_started',
            game: gameType,
            timestamp: new Date().toISOString(),
            user: this.currentUser.username
        };
        
        // Store in activity log
        let activityLog = JSON.parse(localStorage.getItem('activity-log') || '[]');
        activityLog.push(activity);
        
        // Keep only last 100 activities
        if (activityLog.length > 100) {
            activityLog = activityLog.slice(-100);
        }
        
        localStorage.setItem('activity-log', JSON.stringify(activityLog));
    }
    
    awardPoints(gameType, points, taskDescription) {
        // Add points to user
        this.currentUser.totalPoints = (this.currentUser.totalPoints || 0) + points;
        this.currentUser.weeklyPoints = (this.currentUser.weeklyPoints || 0) + points;
        
        // Update rank based on total points
        this.updateUserRank();
        
        // Save user data
        localStorage.setItem('ecoquest-user', JSON.stringify(this.currentUser));
        
        // Update leaderboard
        this.updateLeaderboardPosition();
        
        // Show achievement notification
        this.showAchievementNotification(points, taskDescription);
        
        // Update displays
        this.updateUserDisplay();
        this.updateLeaderboard();
    }
    
    updateUserRank() {
        const points = this.currentUser.totalPoints;
        
        if (points >= 3000) {
            this.currentUser.rank = 'Universe Master';
        } else if (points >= 2000) {
            this.currentUser.rank = 'Galaxy Guardian';
        } else if (points >= 1000) {
            this.currentUser.rank = 'Stellar Navigator';
        } else if (points >= 500) {
            this.currentUser.rank = 'Cosmic Explorer';
        } else if (points >= 100) {
            this.currentUser.rank = 'Space Cadet';
        } else {
            this.currentUser.rank = 'Beginner';
        }
    }
    
    updateLeaderboardPosition() {
        // Find user in leaderboard
        const userIndex = this.leaderboard.findIndex(player => 
            player.username === this.currentUser.username
        );
        
        if (userIndex >= 0) {
            // Update existing entry
            this.leaderboard[userIndex].points = this.currentUser.weeklyPoints;
            this.leaderboard[userIndex].rank = this.currentUser.rank;
        } else {
            // Add new entry
            this.leaderboard.push({
                username: this.currentUser.username,
                points: this.currentUser.weeklyPoints,
                avatar: "🎮",
                rank: this.currentUser.rank
            });
        }
        
        // Sort leaderboard
        this.leaderboard.sort((a, b) => b.points - a.points);
        
        // Keep top 100
        this.leaderboard = this.leaderboard.slice(0, 100);
        
        // Save updated leaderboard
        localStorage.setItem('weekly-leaderboard', JSON.stringify(this.leaderboard));
    }
    
    showAchievementNotification(points, description) {
        const notification = document.createElement('div');
        notification.className = 'achievement-notification';
        notification.innerHTML = `
            <div class="achievement-content">
                <div class="achievement-icon">🏆</div>
                <div class="achievement-text">
                    <h4>Achievement Unlocked!</h4>
                    <p>+${points} points: ${description}</p>
                </div>
            </div>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(145deg, #00ff88, #00cc66);
            color: black;
            padding: 15px;
            border-radius: 12px;
            border: 2px solid #00aa55;
            box-shadow: 0 0 25px rgba(0, 255, 136, 0.5);
            z-index: 9999;
            animation: slideInRight 0.5s ease-out;
            max-width: 300px;
        `;
        
        // Add CSS for animation if not already present
        if (!document.getElementById('achievementStyles')) {
            const style = document.createElement('style');
            style.id = 'achievementStyles';
            style.textContent = `
                @keyframes slideInRight {
                    from { transform: translateX(100%); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOutRight {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(100%); opacity: 0; }
                }
                .achievement-content {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                }
                .achievement-icon {
                    font-size: 24px;
                }
                .achievement-text h4 {
                    margin: 0 0 5px 0;
                    font-size: 12px;
                }
                .achievement-text p {
                    margin: 0;
                    font-size: 10px;
                }
            `;
            document.head.appendChild(style);
        }
        
        document.body.appendChild(notification);
        
        // Remove after 4 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.5s ease-out';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 500);
        }, 4000);
    }
    
    completeWeeklyTask(gameType, taskIndex) {
        if (this.weeklyTasks[gameType] && taskIndex < this.weeklyTasks[gameType].tasks.length) {
            this.weeklyTasks[gameType].completed++;
            localStorage.setItem('weekly-tasks', JSON.stringify(this.weeklyTasks));
            
            // Award bonus points for task completion
            const bonusPoints = 50;
            this.awardPoints(gameType, bonusPoints, `Completed weekly task`);
        }
    }
    
    closeModal() {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            modal.classList.add('hidden');
        });
    }
    
    startPeriodicUpdates() {
        // Update player counts every 30 seconds to simulate activity
        setInterval(() => {
            this.updatePlayerCounts();
        }, 30000);
        
        // Save user data every 60 seconds
        setInterval(() => {
            localStorage.setItem('ecoquest-user', JSON.stringify(this.currentUser));
        }, 60000);
    }
}

// Global function for leaderboard button
function showFullLeaderboard() {
    const modal = document.getElementById('leaderboardModal');
    const leaderboardList = document.getElementById('fullLeaderboard');
    
    // Populate full leaderboard
    const gameHub = window.gameHub;
    if (gameHub && gameHub.leaderboard) {
        leaderboardList.innerHTML = gameHub.leaderboard.map((player, index) => `
            <div class="leaderboard-entry ${index < 3 ? 'top-player' : ''}">
                <span class="position">#${index + 1}</span>
                <span class="player-info">
                    <span class="player-avatar">${player.avatar}</span>
                    <span class="player-name">${player.username}</span>
                    <span class="player-rank">${player.rank}</span>
                </span>
                <span class="player-score">${player.points} pts</span>
            </div>
        `).join('');
    }
    
    modal.classList.remove('hidden');
}

// Global functions for game integration
window.awardGamePoints = function(gameType, points, description) {
    if (window.gameHub) {
        window.gameHub.awardPoints(gameType, points, description);
    }
};

window.completeGameTask = function(gameType, taskIndex) {
    if (window.gameHub) {
        window.gameHub.completeWeeklyTask(gameType, taskIndex);
    }
};

window.updateGameProgress = function(gameType, progress) {
    if (window.gameHub) {
        window.gameHub.gameProgress[gameType] = Math.min(100, Math.max(0, progress));
        localStorage.setItem('game-progress', JSON.stringify(window.gameHub.gameProgress));
        window.gameHub.updateGameProgress();
    }
};

// Student Performance Tracking System
window.trackStudentPerformance = function(gameType, scoreData) {
    const performanceKey = `performance-${gameType}`;
    let performanceHistory = JSON.parse(localStorage.getItem(performanceKey) || '[]');
    
    // Add new score with timestamp
    const performanceEntry = {
        score: scoreData.score,
        maxScore: scoreData.maxScore || 100,
        percentage: Math.round((scoreData.score / (scoreData.maxScore || 100)) * 100),
        completionTime: scoreData.completionTime || null,
        tasksCompleted: scoreData.tasksCompleted || [],
        timestamp: new Date().toISOString(),
        sessionId: Date.now()
    };
    
    performanceHistory.push(performanceEntry);
    
    // Keep only last 20 sessions per game
    if (performanceHistory.length > 20) {
        performanceHistory = performanceHistory.slice(-20);
    }
    
    localStorage.setItem(performanceKey, JSON.stringify(performanceHistory));
    
    // Check for improvements and award bonus points
    checkForImprovements(gameType, performanceHistory);
    
    return performanceEntry;
};

// Check for performance improvements and award bonus points
function checkForImprovements(gameType, history) {
    if (history.length < 2) return;
    
    const current = history[history.length - 1];
    const previous = history[history.length - 2];
    
    // Check for score improvement
    if (current.percentage > previous.percentage) {
        const improvement = current.percentage - previous.percentage;
        let bonusPoints = Math.floor(improvement * 2); // 2 points per percentage improvement
        
        // Special bonuses for significant improvements
        if (improvement >= 20) {
            bonusPoints += 50; // Major improvement bonus
            window.gameHub?.awardPoints(gameType, bonusPoints, `🚀 Major Score Improvement: +${improvement}%!`);
        } else if (improvement >= 10) {
            bonusPoints += 25; // Good improvement bonus
            window.gameHub?.awardPoints(gameType, bonusPoints, `📈 Great Score Improvement: +${improvement}%!`);
        } else if (improvement >= 5) {
            bonusPoints += 10; // Small improvement bonus
            window.gameHub?.awardPoints(gameType, bonusPoints, `⭐ Score Improvement: +${improvement}%!`);
        }
    }
    
    // Check for perfect scores
    if (current.percentage === 100 && previous.percentage < 100) {
        window.gameHub?.awardPoints(gameType, 100, "🏆 Perfect Score Achievement!");
    }
    
    // Check for completion time improvements
    if (current.completionTime && previous.completionTime) {
        if (current.completionTime < previous.completionTime && current.percentage >= previous.percentage) {
            const timeSaved = Math.round((previous.completionTime - current.completionTime) / 1000);
            if (timeSaved >= 30) {
                window.gameHub?.awardPoints(gameType, 25, `⚡ Speed Improvement: ${timeSaved}s faster!`);
            }
        }
    }
}

// Initialize game hub when page loads
document.addEventListener('DOMContentLoaded', function() {
    window.gameHub = new GameHub();
    
    // Check if user came from a completed game session
    const gameResult = sessionStorage.getItem('game-completion-result');
    if (gameResult) {
        const result = JSON.parse(gameResult);
        window.gameHub.awardPoints(result.gameType, result.points, result.description);
        sessionStorage.removeItem('game-completion-result');
    }
});

// Export for potential use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = GameHub;
}