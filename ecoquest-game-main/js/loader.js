// Loader management system
class LoaderManager {
    constructor() {
        this.currentLoaders = new Map();
        this.init();
    }

    init() {
        this.setupGlobalLoader();
        this.interceptNavigation();
    }

    setupGlobalLoader() {
        // Create global loader element
        this.loaderElement = document.createElement('div');
        this.loaderElement.id = 'global-loader';
        this.loaderElement.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #0f3460, #1a1a2e);
            display: none;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            font-family: 'Press Start 2P', cursive;
        `;
        
        this.loaderElement.innerHTML = `
            <div class="loader-content">
                <div class="loader-animation">
                    <div class="running-character"></div>
                    <div class="loading-track">
                        <div class="loading-bar"></div>
                    </div>
                </div>
                <div class="loader-text">
                    <div class="loader-message">Loading EcoQuest...</div>
                    <div class="loader-tip"></div>
                </div>
            </div>
        `;
        
        document.body.appendChild(this.loaderElement);
        this.setupLoaderAnimations();
    }

    setupLoaderAnimations() {
        const style = document.createElement('style');
        style.textContent = `
            .running-character {
                width: 80px;
                height: 80px;
                background: linear-gradient(45deg, #4CAF50, #8BC34A);
                border-radius: 50%;
                position: relative;
                animation: run 2s infinite;
                margin: 0 auto 20px;
            }
            
            .running-character::before, .running-character::after {
                content: '';
                position: absolute;
                width: 15px;
                height: 15px;
                background: #333;
                border-radius: 50%;
                top: 25px;
            }
            
            .running-character::before { left: 20px; }
            .running-character::after { right: 20px; }
            
            .loading-track {
                width: 300px;
                height: 10px;
                background: #333;
                border-radius: 5px;
                margin: 0 auto;
                overflow: hidden;
            }
            
            .loading-bar {
                height: 100%;
                background: linear-gradient(45deg, #4CAF50, #8BC34A);
                border-radius: 5px;
                width: 0%;
                animation: loading 3s ease-in-out infinite;
            }
            
            @keyframes run {
                0%, 100% { transform: translateX(0) rotate(0deg); }
                25% { transform: translateX(20px) rotate(-5deg); }
                50% { transform: translateX(40px) rotate(0deg); }
                75% { transform: translateX(20px) rotate(5deg); }
            }
            
            @keyframes loading {
                0% { width: 0%; }
                50% { width: 100%; }
                100% { width: 0%; }
            }
            
            .loader-text {
                text-align: center;
                color: white;
                margin-top: 30px;
            }
            
            .loader-message {
                font-size: 1.2rem;
                margin-bottom: 10px;
            }
            
            .loader-tip {
                font-size: 0.8rem;
                opacity: 0.7;
                animation: fadeTip 6s infinite;
            }
            
            @keyframes fadeTip {
                0%, 100% { opacity: 0.7; }
                50% { opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }

    showLoader(message = 'Loading...', type = 'default') {
        const loaderId = `loader-${Date.now()}`;
        
        const loaderData = {
            message: message,
            type: type,
            startTime: Date.now()
        };
        
        this.currentLoaders.set(loaderId, loaderData);
        
        // Update loader content
        this.updateLoaderContent();
        
        // Show loader
        this.loaderElement.style.display = 'flex';
        
        return loaderId;
    }

    hideLoader(loaderId = null) {
        if (loaderId) {
            this.currentLoaders.delete(loaderId);
        } else {
            this.currentLoaders.clear();
        }
        
        if (this.currentLoaders.size === 0) {
            this.loaderElement.style.display = 'none';
        } else {
            this.updateLoaderContent();
        }
    }

    updateLoaderContent() {
        if (this.currentLoaders.size === 0) return;
        
        const latestLoader = Array.from(this.currentLoaders.values()).pop();
        const messageElement = this.loaderElement.querySelector('.loader-message');
        const tipElement = this.loaderElement.querySelector('.loader-tip');
        
        if (messageElement) {
            messageElement.textContent = latestLoader.message;
        }
        
        if (tipElement) {
            tipElement.textContent = this.getRandomTip();
        }
    }

    getRandomTip() {
        const tips = [
            "💡 Tip: Complete daily quests for bonus points!",
            "🌱 Remember: Small actions make big differences!",
            "🎮 Pro tip: Use arrow keys to move and spacebar to jump",
            "🤖 ECO-Bot is always available to help you!",
            "📱 You can play EcoQuest on any device!",
            "🌍 Every point you earn helps the planet!",
            "🏆 Level up to unlock new abilities and areas!",
            "📸 Take photos of real-world actions for bonus points!",
            "🧠 Test your knowledge with environmental quizzes!",
            "⚡ Renewable energy is the future - learn all about it!"
        ];
        
        return tips[Math.floor(Math.random() * tips.length)];
    }

    interceptNavigation() {
        // Intercept all internal navigation to show loader
        const originalPushState = history.pushState;
        const originalReplaceState = history.replaceState;
        
        history.pushState = function() {
            originalPushState.apply(this, arguments);
            window.dispatchEvent(new Event('pushstate'));
        };
        
        history.replaceState = function() {
            originalReplaceState.apply(this, arguments);
            window.dispatchEvent(new Event('replacestate'));
        };
        
        window.addEventListener('popstate', () => {
            this.handleNavigation();
        });
        
        window.addEventListener('pushstate', () => {
            this.handleNavigation();
        });
        
        window.addEventListener('replacestate', () => {
            this.handleNavigation();
        });
        
        // Intercept link clicks
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a');
            if (link && link.href && link.href.startsWith(window.location.origin)) {
                e.preventDefault();
                this.navigateTo(link.href);
            }
        });
    }

    handleNavigation() {
        this.showLoader('Loading new area...', 'navigation');
        
        // Simulate loading time
        setTimeout(() => {
            this.hideLoader();
        }, 2000);
    }

    navigateTo(url) {
        this.showLoader('Traveling to new location...', 'navigation');
        
        setTimeout(() => {
            window.location.href = url;
        }, 1500);
    }

    // Specialized loaders for different game events
    showLevelLoader(levelName) {
        return this.showLoader(`Entering ${levelName}...`, 'level');
    }

    showQuizLoader(quizTopic) {
        return this.showLoader(`Preparing ${quizTopic} quiz...`, 'quiz');
    }

    showTaskLoader() {
        return this.showLoader('Loading quest board...', 'task');
    }

    showAILoader() {
        return this.showLoader('ECO-Bot is thinking...', 'ai');
    }

    // Progress-based loader
    createProgressLoader(message, totalSteps) {
        const loaderId = this.showLoader(message, 'progress');
        let currentStep = 0;
        
        return {
            update: (stepMessage) => {
                currentStep++;
                const progress = Math.round((currentStep / totalSteps) * 100);
                this.showLoader(`${message} (${progress}%)...`, 'progress');
            },
            complete: () => {
                this.hideLoader(loaderId);
            }
        };
    }

    // Celebration loader for achievements
    showCelebrationLoader(message, duration = 3000) {
        const loaderId = this.showLoader(message, 'celebration');
        
        // Add celebration styles
        this.loaderElement.style.background = 'linear-gradient(45deg, #FFD700, #FFA500)';
        
        setTimeout(() => {
            this.hideLoader(loaderId);
            this.loaderElement.style.background = 'linear-gradient(135deg, #0f3460, #1a1a2e)';
        }, duration);
        
        return loaderId;
    }
}

// Global loader instance
let loaderManager;

document.addEventListener('DOMContentLoaded', function() {
    loaderManager = new LoaderManager();
    window.loaderManager = loaderManager;
});

// Utility function to show/hide loaders easily
window.showLoader = (message, type) => {
    if (window.loaderManager) {
        return window.loaderManager.showLoader(message, type);
    }
    return null;
};

window.hideLoader = (loaderId) => {
    if (window.loaderManager) {
        window.loaderManager.hideLoader(loaderId);
    }
};