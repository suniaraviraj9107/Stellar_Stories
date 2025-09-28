class AuthManager {
    constructor() {
        this.currentTab = this.getInitialTab();
        this.init();
    }

    init() {
        this.checkExistingAuth();
        this.setupTabSwitching();
        this.setupFormSubmissions();
        this.setupPasswordVisibility();
    }

    getInitialTab() {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get('type') === 'signup' ? 'signup' : 'login';
    }

    checkExistingAuth() {
        const user = localStorage.getItem('spacequest-user');
        if (user) {
            window.location.href = 'dashboard.html';
        } else {
            // Set initial tab based on URL parameter
            this.switchTab(this.currentTab);
        }
    }

    setupTabSwitching() {
        const tabButtons = document.querySelectorAll('.tab-btn');
        
        tabButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                const tab = e.target.dataset.tab;
                this.switchTab(tab);
            });
        });
    }

    switchTab(tab) {
        // Update tab buttons
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-tab="${tab}"]`).classList.add('active');

        // Update forms
        document.querySelectorAll('.auth-form').forEach(form => {
            form.classList.remove('active');
        });
        document.getElementById(`${tab}Form`).classList.add('active');

        this.currentTab = tab;
    }

    setupFormSubmissions() {
        const loginForm = document.getElementById('loginForm');
        const signupForm = document.getElementById('signupForm');

        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSignup();
        });
    }

    async handleLogin() {
        this.hideMessages();
        
        const formData = new FormData(document.getElementById('loginForm'));
        const username = formData.get('username').trim();
        const password = formData.get('password');

        // Basic validation
        if (!username || !password) {
            this.showError('Please fill in all fields');
            return;
        }

        this.showLoading('Logging in...');

        try {
            // Simulate API call delay
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Check if user exists (simple demo validation)
            const existingUser = localStorage.getItem('spacequest-user');
            if (existingUser) {
                const userData = JSON.parse(existingUser);
                
                // Simple demo authentication (in real app, use proper auth)
                if ((userData.username === username || userData.email === username) && password === 'demo123') {
                    this.loginSuccess(userData);
                } else {
                    throw new Error('Invalid credentials');
                }
            } else {
                // Create demo user for first-time login
                const userData = this.createUserData(username, username.includes('@') ? username : `${username}@spacequest.com`);
                this.loginSuccess(userData);
            }
        } catch (error) {
            this.hideLoading();
            this.showError(error.message || 'Login failed. Please try again.');
        }
    }

    async handleSignup() {
        this.hideMessages();
        
        const formData = new FormData(document.getElementById('signupForm'));
        const fullname = formData.get('fullname').trim();
        const email = formData.get('email').trim();
        const password = formData.get('password');
        const confirmPassword = formData.get('confirm_password');

        // Validation
        if (!fullname || !email || !password || !confirmPassword) {
            this.showError('Please fill in all fields');
            return;
        }

        if (password !== confirmPassword) {
            this.showError('Passwords do not match');
            return;
        }

        if (password.length < 6) {
            this.showError('Password must be at least 6 characters long');
            return;
        }

        if (!this.isValidEmail(email)) {
            this.showError('Please enter a valid email address');
            return;
        }

        this.showLoading('Creating your account...');

        try {
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Check if email already exists (simple demo)
            const existingUsers = this.getExistingUsers();
            if (existingUsers.some(user => user.email === email)) {
                throw new Error('An account with this email already exists');
            }

            const userData = this.createUserData(fullname, email);
            this.loginSuccess(userData);

        } catch (error) {
            this.hideLoading();
            this.showError(error.message || 'Signup failed. Please try again.');
        }
    }

    createUserData(username, email) {
        return {
            id: Date.now(),
            username: username,
            email: email,
            points: 100, // Starting bonus
            level: 1,
            rank: 'Eco Beginner',
            joinDate: new Date().toISOString(),
            completedTopics: [],
            achievements: ['welcome'],
            stats: {
                lessonsCompleted: 0,
                gamesPlayed: 0,
                tasksCompleted: 0,
                totalPoints: 100
            }
        };
    }

    loginSuccess(userData) {
        // Save user data
        localStorage.setItem('spacequest-user', JSON.stringify(userData));
        localStorage.setItem('spacequest-last-login', new Date().toISOString());

        this.showSuccess('Welcome to SpaceQuest!');
        
        // Redirect after short delay
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    }

    getExistingUsers() {
        const users = [];
        // In a real app, this would check a database
        // For demo, we'll check localStorage
        const userData = localStorage.getItem('spacequest-user');
        if (userData) {
            users.push(JSON.parse(userData));
        }
        return users;
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    setupPasswordVisibility() {
        // Add toggle password visibility buttons
        const passwordInputs = document.querySelectorAll('input[type="password"]');
        
        passwordInputs.forEach(input => {
            const wrapper = document.createElement('div');
            wrapper.className = 'password-wrapper';
            wrapper.style.position = 'relative';
            
            input.parentNode.insertBefore(wrapper, input);
            wrapper.appendChild(input);
            
            const toggle = document.createElement('button');
            toggle.type = 'button';
            toggle.innerHTML = '👁️';
            toggle.className = 'password-toggle';
            toggle.style.cssText = `
                position: absolute;
                right: 10px;
                top: 50%;
                transform: translateY(-50%);
                background: none;
                border: none;
                cursor: pointer;
                font-size: 1rem;
                padding: 5px;
            `;
            
            toggle.addEventListener('click', () => {
                const type = input.type === 'password' ? 'text' : 'password';
                input.type = type;
                toggle.innerHTML = type === 'password' ? '👁️' : '🔒';
            });
            
            wrapper.appendChild(toggle);
        });
    }

    showLoading(message) {
        const overlay = document.getElementById('loadingOverlay');
        const loader = overlay.querySelector('p');
        loader.textContent = message;
        overlay.style.display = 'flex';
    }

    hideLoading() {
        document.getElementById('loadingOverlay').style.display = 'none';
    }

    showError(message) {
        this.showMessage(message, 'error');
    }

    showSuccess(message) {
        this.showMessage(message, 'success');
    }

    showMessage(message, type) {
        // Remove existing messages
        this.hideMessages();
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `${type}-message`;
        messageDiv.textContent = message;
        messageDiv.style.display = 'block';
        
        // Insert at the beginning of the auth form
        const currentForm = document.querySelector('.auth-form.active');
        currentForm.insertBefore(messageDiv, currentForm.firstChild);
        
        // Auto-remove after 5 seconds
        setTimeout(() => {
            messageDiv.remove();
        }, 5000);
    }

    hideMessages() {
        document.querySelectorAll('.error-message, .success-message').forEach(msg => {
            msg.remove();
        });
    }
}

// Initialize auth manager when page loads
document.addEventListener('DOMContentLoaded', function() {
    new AuthManager();
});