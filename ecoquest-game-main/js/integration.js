// Main integration file that ties all systems together
class SpaceQuestIntegration {
    constructor() {
        this.systems = {};
        this.init();
    }

    init() {
        this.initializeSystems();
        this.setupCrossSystemCommunication();
        this.setupGlobalEventHandlers();
        this.loadUserData();
    }

    initializeSystems() {
        // Initialize all game systems
        this.systems = {
            app: window.spaceQuestApp,
            game: window.spaceQuestGame,
            ai: window.aiAssistant,
            tasks: window.taskSystem,
            quiz: window.quizSystem,
            language: window.languageManager
        };

        // Wait for all systems to be ready
        this.waitForSystems().then(() => {
            this.onSystemsReady();
        });
    }

    waitForSystems() {
        return new Promise((resolve) => {
            const checkSystems = () => {
                const allReady = Object.values(this.systems).every(system => system !== undefined);
                if (allReady) {
                    resolve();
                } else {
                    setTimeout(checkSystems, 100);
                }
            };
            checkSystems();
        });
    }

    onSystemsReady() {
        console.log('All SpaceQuest systems initialized successfully!');
        
        // Initialize cross-system communication
        this.setupEventForwarding();
        this.syncUserData();
        this.setupAutoSave();
        
        // Show welcome message
        this.showWelcomeMessage();
    }

    setupCrossSystemCommunication() {
        // Global event bus for system communication
        window.spaceQuestEvents = {
            on: this.onEvent.bind(this),
            emit: this.emitEvent.bind(this)
        };

        // System status monitoring
        this.monitorSystemHealth();
    }

    onEvent(event, callback) {
        document.addEventListener(`spacequest-${event}`, (e) => {
            callback(e.detail);
        });
    }

    emitEvent(event, data) {
        document.dispatchEvent(new CustomEvent(`spacequest-${event}`, {
            detail: data
        }));
    }

    setupEventForwarding() {
        // Forward events between systems
        this.forwardGameEvents();
        this.forwardAIEvents();
        this.forwardTaskEvents();
    }

    forwardGameEvents() {
        if (this.systems.game) {
            // Game events that other systems might care about
            const gameEvents = ['level_complete', 'rank_up', 'points_earned'];
            
            gameEvents.forEach(event => {
                this.onEvent(event, (data) => {
                    // Notify AI system
                    if (this.systems.ai) {
                        this.systems.ai.onGameEvent(event, data);
                    }
                    
                    // Update task system if needed
                    if (this.systems.tasks) {
                        this.systems.tasks.onGameEvent(event, data);
                    }
                });
            });
        }
    }

    forwardAIEvents() {
        if (this.systems.ai) {
            this.onEvent('ai_message', (data) => {
                // Log AI interactions for analytics
                this.logAIInteraction(data);
            });
        }
    }

    forwardTaskEvents() {
        if (this.systems.tasks) {
            this.onEvent('task_completed', (data) => {
                // Award bonus points for task completion
                if (this.systems.game) {
                    this.systems.game.awardBonusPoints('task_completion', data.points);
                }
                
                // Notify AI
                if (this.systems.ai) {
                    this.systems.ai.onGameEvent('task_completed', data);
                }
            });
        }
    }

    setupGlobalEventHandlers() {
        // Handle map location clicks
        this.setupMapLocationHandlers();
        
        // Handle browser visibility changes
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.onAppBackground();
            } else {
                this.onAppForeground();
            }
        });

        // Handle online/offline status
        window.addEventListener('online', () => {
            this.syncWithServer();
        });

        window.addEventListener('offline', () => {
            this.showOfflineWarning();
        });

        // Handle resize events
        window.addEventListener('resize', () => {
            this.handleResize();
        });

        // Handle beforeunload for data saving
        window.addEventListener('beforeunload', () => {
            this.saveAllData();
        });
    }

    setupMapLocationHandlers() {
        // Handle clicks on map locations in the dashboard
        document.addEventListener('click', (e) => {
            const mapLocation = e.target.closest('.map-location');
            if (mapLocation) {
                const topic = mapLocation.getAttribute('data-topic');
                if (topic) {
                    this.handleTopicSelection(topic);
                }
            }
        });
    }

    handleTopicSelection(topic) {
        // Store the selected topic
        localStorage.setItem('current-topic', topic);
        
        // Handle different topic types
        switch(topic) {
            case 'water':
                window.location.href = 'learning-space.html';
                break;
            case 'waste':
                window.location.href = 'learning-space.html';
                break;
            case 'energy':
                window.location.href = 'learning-space.html';
                break;
            case 'climate':
                window.location.href = 'learning-space.html';
                break;
            case 'space':
                window.location.href = 'learning-space.html';
                break;
            case 'hub':
                window.location.href = 'game-hub.html';
                break;
            default:
                console.warn('Unknown topic selected:', topic);
        }
        
        // Emit event for other systems
        this.emitEvent('topic-selected', { topic });
    }

    onAppBackground() {
        // Auto-save when app goes to background
        this.saveAllData();
        
        // Pause any active games
        if (this.systems.game && this.systems.game.gameState === 'playing') {
            this.systems.game.pauseGame();
        }
    }

    onAppForeground() {
        // Refresh data when app comes to foreground
        this.loadUserData();
        
        // Check for daily rewards
        this.checkDailyRewards();
    }

    syncUserData() {
        // Ensure all systems have consistent user data
        const userData = this.getUserData();
        
        Object.values(this.systems).forEach(system => {
            if (system && typeof system.updateUserData === 'function') {
                system.updateUserData(userData);
            }
        });
    }

    getUserData() {
        return JSON.parse(localStorage.getItem('spacequest-user') || '{}');
    }

    setupAutoSave() {
        // Auto-save every 30 seconds
        setInterval(() => {
            this.saveAllData();
        }, 30000);
    }

    saveAllData() {
        try {
            // Save game progress
            if (this.systems.game) {
                this.systems.game.savePlayerData();
            }
            
            // Save task progress
            if (this.systems.tasks) {
                this.systems.tasks.saveUserTasks();
            }
            
            // Save quiz progress
            if (this.systems.quiz) {
                localStorage.setItem('spacequest-quiz-progress', 
                    JSON.stringify(this.systems.quiz.userProgress));
            }
            
            // Save AI chat history
            if (this.systems.ai) {
                this.systems.ai.saveChatHistory();
            }
            
            console.log('All game data saved successfully');
        } catch (error) {
            console.error('Error saving game data:', error);
        }
    }

    loadUserData() {
        // Load and validate user data
        try {
            const userData = this.getUserData();
            
            if (!userData || !userData.username) {
                // Redirect to login if no valid user data
                if (!window.location.pathname.includes('index.html') && 
                    !window.location.pathname.includes('auth.html')) {
                    window.location.href = 'index.html';
                }
                return;
            }
            
            // Validate data integrity
            this.validateUserData(userData);
            
        } catch (error) {
            console.error('Error loading user data:', error);
        }
    }

    validateUserData(userData) {
        // Ensure required fields exist
        const requiredFields = ['username', 'points', 'rank', 'level'];
        const missingFields = requiredFields.filter(field => !userData[field]);
        
        if (missingFields.length > 0) {
            console.warn('Missing user data fields:', missingFields);
            this.repairUserData(userData);
        }
    }

    repairUserData(userData) {
        // Repair corrupted or missing user data
        const defaultData = {
            username: userData.username || 'Eco Warrior',
            points: userData.points || 0,
            rank: userData.rank || 'Seedling',
            level: userData.level || 1,
            stats: userData.stats || {
                gamesPlayed: 0,
                tasksCompleted: 0,
                quizzesTaken: 0,
                currentStreak: 1
            },
            equipment: userData.equipment || {
                hat: 'basic',
                tool: 'watering_can',
                outfit: 'green'
            }
        };
        
        localStorage.setItem('spacequest-user', JSON.stringify(defaultData));
    }

    monitorSystemHealth() {
        // Monitor system performance and health
        setInterval(() => {
            this.checkSystemHealth();
        }, 60000); // Check every minute
    }

    checkSystemHealth() {
        const healthReport = {
            timestamp: new Date().toISOString(),
            systems: {}
        };

        // Check each system's health
        Object.entries(this.systems).forEach(([name, system]) => {
            healthReport.systems[name] = {
                status: system ? 'healthy' : 'missing',
                memory: this.getSystemMemoryUsage(),
                performance: this.getSystemPerformance()
            };
        });

        // Log health report (in production, this would be sent to analytics)
        console.log('System Health Report:', healthReport);
    }

    getSystemMemoryUsage() {
        // Simple memory usage estimation
        if (performance.memory) {
            return {
                used: Math.round(performance.memory.usedJSHeapSize / 1048576),
                total: Math.round(performance.memory.totalJSHeapSize / 1048576)
            };
        }
        return { used: 0, total: 0 };
    }

    getSystemPerformance() {
        // Simple performance monitoring
        return {
            fps: this.calculateFPS(),
            loadTime: performance.timing.loadEventEnd - performance.timing.navigationStart
        };
    }

    calculateFPS() {
        // Simple FPS calculation
        let frameCount = 0;
        let lastTime = performance.now();
        
        const countFrame = () => {
            frameCount++;
            const currentTime = performance.now();
            if (currentTime - lastTime >= 1000) {
                const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
                frameCount = 0;
                lastTime = currentTime;
                return fps;
            }
            requestAnimationFrame(countFrame);
        };
        
        return countFrame();
    }

    showWelcomeMessage() {
        // Show personalized welcome message
        const userData = this.getUserData();
        const welcomeMessages = [
            `Welcome back, ${userData.username}! Ready to continue your eco-adventure? 🌍`,
            `Great to see you again, ${userData.rank} ${userData.username}! 💚`,
            `Your planet-saving journey continues, ${userData.username}! 🌱`
        ];
        
        const randomMessage = welcomeMessages[Math.floor(Math.random() * welcomeMessages.length)];
        
        if (this.systems.app) {
            setTimeout(() => {
                this.systems.app.showNotification(randomMessage, 'success');
            }, 1000);
        }
    }

    checkDailyRewards() {
        // Check if user is eligible for daily login reward
        const lastLogin = localStorage.getItem('spacequest-last-login');
        const today = new Date().toDateString();
        
        if (lastLogin !== today) {
            this.awardDailyReward();
            localStorage.setItem('spacequest-last-login', today);
        }
    }

    awardDailyReward() {
        const reward = 50; // Daily login points
        const streak = this.getLoginStreak();
        
        if (this.systems.game) {
            this.systems.game.player.points += reward;
            this.systems.game.player.stats.currentStreak = streak;
            this.systems.game.savePlayerData();
            
            this.systems.app.showNotification(
                `Daily login reward! +${reward} points! Streak: ${streak} days 🔥`, 
                'success'
            );
        }
    }

    getLoginStreak() {
        // Calculate login streak
        // This would be more sophisticated in production
        return 1; // Simplified for demo
    }

    handleResize() {
        // Handle responsive layout changes
        const isMobile = window.innerWidth < 768;
        
        document.body.classList.toggle('mobile-view', isMobile);
        
        // Notify systems about resize
        this.emitEvent('window_resize', { isMobile, width: window.innerWidth });
    }

    showOfflineWarning() {
        if (this.systems.app) {
            this.systems.app.showNotification(
                'You are offline. Some features may be limited.', 
                'warning'
            );
        }
    }

    syncWithServer() {
        // Sync data with server when online
        if (navigator.onLine) {
            // This would contain actual server sync logic
            console.log('Syncing with server...');
        }
    }

    logAIInteraction(data) {
        // Log AI interactions for improvement
        const logEntry = {
            timestamp: new Date().toISOString(),
            userMessage: data.userMessage,
            aiResponse: data.aiResponse,
            topic: data.topic
        };
        
        // Store in localStorage (in production, this would go to a server)
        const aiLogs = JSON.parse(localStorage.getItem('spacequest-ai-logs') || '[]');
        aiLogs.push(logEntry);
        localStorage.setItem('spacequest-ai-logs', JSON.stringify(aiLogs.slice(-100))); // Keep last 100
    }
}

// Initialize the integration system
document.addEventListener('DOMContentLoaded', function() {
    window.spaceQuestIntegration = new SpaceQuestIntegration();
});