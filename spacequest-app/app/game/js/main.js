// Main application initialization
class SpaceQuestApp {
    constructor() {
        this.currentUser = null;
        this.languageManager = null;
        this.init();
    }

    init() {
        this.checkAuthentication();
        this.initLanguageManager();
        this.setupNavigation();
        this.setupEventListeners();
    }

    checkAuthentication() {
        const userData = localStorage.getItem('spacequest-user');
        if (userData && window.location.pathname.includes('index.html')) {
            window.location.href = 'dashboard.html';
        } else if (!userData && (window.location.pathname.includes('dashboard.html') || window.location.pathname.includes('learning-space.html'))) {
            window.location.href = 'index.html';
        }
        
        if (userData) {
            this.currentUser = JSON.parse(userData);
        }
    }

    initLanguageManager() {
        this.languageManager = new LanguageManager();
    }

    setupNavigation() {
        // Login/Signup buttons
        const loginBtn = document.getElementById('loginBtn');
        const signupBtn = document.getElementById('signupBtn');
        
        if (loginBtn) {
            loginBtn.addEventListener('click', () => {
                window.location.href = 'auth.html';
            });
        }
        
        if (signupBtn) {
            signupBtn.addEventListener('click', () => {
                window.location.href = 'auth.html';
            });
        }

        // Play Now button - direct access to game hub
        const playNowBtn = document.getElementById('playNowBtn');
        if (playNowBtn) {
            playNowBtn.addEventListener('click', () => {
                window.location.href = 'game-hub.html';
            });
        }

        // Logout functionality
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                this.logout();
            });
        }
    }

    setupEventListeners() {
        // Global keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.key === 'h') {
                e.preventDefault();
                if (window.aiAssistant) {
                    window.aiAssistant.openModal();
                }
            }
            
            if (e.key === 'Escape') {
                this.closeAllModals();
            }
        });

        // Prevent right-click context menu in game areas
        document.addEventListener('contextmenu', (e) => {
            if (e.target.closest('.game-world') || e.target.closest('.quiz-container')) {
                e.preventDefault();
            }
        });
    }

    closeAllModals() {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            modal.style.display = 'none';
        });
    }

    logout() {
        localStorage.removeItem('spacequest-user');
        localStorage.removeItem('spacequest-game-progress');
        window.location.href = 'index.html';
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <span class="notification-icon">${this.getNotificationIcon(type)}</span>
            <span class="notification-message">${message}</span>
            <button class="notification-close">&times;</button>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${this.getNotificationColor(type)};
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            z-index: 10000;
            display: flex;
            align-items: center;
            gap: 10px;
            animation: slideInRight 0.3s ease;
            max-width: 300px;
        `;
        
        document.body.appendChild(notification);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            notification.remove();
        }, 5000);
        
        // Close button
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.remove();
        });
    }

    getNotificationIcon(type) {
        const icons = {
            success: '✅',
            error: '❌',
            warning: '⚠️',
            info: 'ℹ️'
        };
        return icons[type] || 'ℹ️';
    }

    getNotificationColor(type) {
        const colors = {
            success: 'linear-gradient(45deg, #4CAF50, #45a049)',
            error: 'linear-gradient(45deg, #f44336, #d32f2f)',
            warning: 'linear-gradient(45deg, #ff9800, #f57c00)',
            info: 'linear-gradient(45deg, #2196F3, #1976D2)'
        };
        return colors[type] || colors.info;
    }

    // Utility function for making API calls
    async apiCall(endpoint, options = {}) {
        const baseURL = 'https://your-api-domain.com/api';
        const defaultOptions = {
            headers: {
                'Content-Type': 'application/json',
            }
        };
        
        try {
            const response = await fetch(`${baseURL}${endpoint}`, {
                ...defaultOptions,
                ...options
            });
            
            if (!response.ok) {
                throw new Error(`API error: ${response.status}`);
            }
            
            return await response.json();
        } catch (error) {
            console.error('API call failed:', error);
            this.showNotification('Connection error. Please try again.', 'error');
            throw error;
        }
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.spaceQuestApp = new SpaceQuestApp();
});

// Utility functions for game
class GameUtils {
    static formatNumber(num) {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        }
        if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    }

    static getRandomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    static shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    static debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    static playSound(soundName) {
        // Simple sound system - would be expanded with Web Audio API
        const audio = new Audio(`assets/audio/${soundName}.mp3`);
        audio.volume = 0.3;
        audio.play().catch(e => console.log('Audio play failed:', e));
    }
}