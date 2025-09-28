class TaskSystem {
    constructor() {
        this.tasks = this.loadTasks();
        this.currentTask = null;
        this.userTasks = this.loadUserTasks();
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderTaskProgress();
    }

    loadTasks() {
        // Default tasks - in production, this would come from a server
        return [
            {
                id: 1,
                title: "Water Conservation Quest",
                description: "Find and document a leaking water source in your home or community. Fix it if possible, or report it.",
                type: "water",
                points: 100,
                difficulty: "easy",
                duration: "1 day",
                proofRequired: true,
                proofType: "photo",
                category: "conservation",
                tags: ["water", "leak", "fix"],
                steps: [
                    "Look for dripping taps or leaking pipes",
                    "Take a clear photo as evidence",
                    "Fix the leak if possible",
                    "Report to authorities if needed"
                ],
                impact: "Saves up to 20 liters of water daily"
            },
            {
                id: 2,
                title: "Recycling Champion",
                description: "Properly segregate waste into different categories for one week and document your process.",
                type: "waste",
                points: 150,
                difficulty: "medium",
                duration: "7 days",
                proofRequired: true,
                proofType: "photo_series",
                category: "recycling",
                tags: ["waste", "recycle", "segregation"],
                steps: [
                    "Set up separate bins for different waste types",
                    "Learn proper segregation rules",
                    "Document your recycling process daily",
                    "Share your experience with others"
                ],
                impact: "Reduces landfill waste by 50%"
            },
            {
                id: 3,
                title: "Energy Saver Mission",
                description: "Conduct an energy audit of your home and implement energy-saving measures for 2 weeks.",
                type: "energy",
                points: 200,
                difficulty: "hard",
                duration: "14 days",
                proofRequired: true,
                proofType: "photo_log",
                category: "energy",
                tags: ["energy", "saving", "audit"],
                steps: [
                    "Identify energy-wasting appliances",
                    "Implement energy-saving habits",
                    "Track your energy consumption",
                    "Share your savings results"
                ],
                impact: "Reduces carbon footprint by 10%"
            },
            {
                id: 4,
                title: "Plant Guardian",
                description: "Plant a tree or adopt a plant and care for it for one month. Document its growth.",
                type: "climate",
                points: 250,
                difficulty: "medium",
                duration: "30 days",
                proofRequired: true,
                proofType: "photo_diary",
                category: "greening",
                tags: ["plant", "tree", "care"],
                steps: [
                    "Choose a suitable plant for your area",
                    "Plant it properly with care",
                    "Water and maintain regularly",
                    "Document growth weekly"
                ],
                impact: "Absorbs 48 pounds of CO2 annually"
            },
            {
                id: 5,
                title: "Plastic-Free Day",
                description: "Go an entire day without using any single-use plastic items.",
                type: "waste",
                points: 80,
                difficulty: "easy",
                duration: "1 day",
                proofRequired: false,
                category: "reduction",
                tags: ["plastic", "reduction", "challenge"],
                steps: [
                    "Prepare reusable alternatives",
                    "Avoid plastic packaging",
                    "Use reusable bags and containers",
                    "Share your plastic-free experience"
                ],
                impact: "Prevents plastic pollution in oceans"
            }
        ];
    }

    loadUserTasks() {
        const saved = localStorage.getItem('ecoquest-user-tasks');
        return saved ? JSON.parse(saved) : {
            completed: [],
            inProgress: [],
            available: this.tasks.map(task => task.id)
        };
    }

    setupEventListeners() {
        // Task board NPC interaction
        const taskBoard = document.querySelector('.npc[data-npc="tasks"]');
        if (taskBoard) {
            taskBoard.addEventListener('click', () => {
                this.openTaskBoard();
            });
        }
    }

    openTaskBoard() {
        const modalHTML = `
            <div id="taskModal" class="modal">
                <div class="modal-content task-modal">
                    <div class="modal-header">
                        <h3>📜 Quest Board - Real World Missions</h3>
                        <span class="close">&times;</span>
                    </div>
                    <div class="task-board-tabs">
                        <button class="tab-button active" data-tab="available">Available Quests</button>
                        <button class="tab-button" data-tab="inProgress">In Progress</button>
                        <button class="tab-button" data-tab="completed">Completed</button>
                    </div>
                    <div class="task-list" id="taskList">
                        ${this.generateTaskList('available')}
                    </div>
                </div>
            </div>
        `;

        document.body.insertAdjacentHTML('beforeend', modalHTML);
        this.setupTaskModalEvents();
    }

    setupTaskModalEvents() {
        const modal = document.getElementById('taskModal');
        const closeBtn = modal.querySelector('.close');
        const tabButtons = modal.querySelectorAll('.tab-button');

        // Close modal
        closeBtn.addEventListener('click', () => {
            modal.remove();
        });

        // Tab switching
        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                tabButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                const tab = button.dataset.tab;
                this.switchTaskTab(tab);
            });
        });

        // Outside click to close
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }

    switchTaskTab(tab) {
        const taskList = document.getElementById('taskList');
        taskList.innerHTML = this.generateTaskList(tab);
    }

    generateTaskList(tab) {
        let tasks = [];
        
        switch(tab) {
            case 'available':
                tasks = this.tasks.filter(task => 
                    this.userTasks.available.includes(task.id)
                );
                break;
            case 'inProgress':
                tasks = this.tasks.filter(task => 
                    this.userTasks.inProgress.some(t => t.taskId === task.id)
                );
                break;
            case 'completed':
                tasks = this.tasks.filter(task => 
                    this.userTasks.completed.includes(task.id)
                );
                break;
        }

        if (tasks.length === 0) {
            return `<div class="empty-state">No ${tab} quests found.</div>`;
        }

        return tasks.map(task => this.generateTaskCard(task, tab)).join('');
    }

    generateTaskCard(task, tab) {
        const userTask = this.userTasks.inProgress.find(t => t.taskId === task.id);
        const progress = userTask ? this.calculateProgress(userTask) : 0;
        
        return `
            <div class="task-card ${tab}" data-task-id="${task.id}">
                <div class="task-header">
                    <span class="task-icon">${this.getTaskIcon(task.type)}</span>
                    <div class="task-title">
                        <h4>${task.title}</h4>
                        <span class="task-difficulty ${task.difficulty}">${task.difficulty}</span>
                    </div>
                    <div class="task-points">⭐ ${task.points}</div>
                </div>
                
                <div class="task-description">
                    <p>${task.description}</p>
                    <div class="task-meta">
                        <span>⏱️ ${task.duration}</span>
                        <span>📷 ${task.proofRequired ? 'Proof Required' : 'Honor System'}</span>
                    </div>
                </div>

                ${tab === 'inProgress' ? `
                    <div class="task-progress">
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${progress}%"></div>
                        </div>
                        <span>${progress}% complete</span>
                    </div>
                ` : ''}

                <div class="task-actions">
                    ${this.generateTaskActions(task, tab, userTask)}
                </div>

                ${tab === 'available' ? `
                    <div class="task-impact">
                        <strong>Environmental Impact:</strong> ${task.impact}
                    </div>
                ` : ''}
            </div>
        `;
    }

    generateTaskActions(task, tab, userTask) {
        switch(tab) {
            case 'available':
                return `<button class="accept-task" onclick="taskSystem.acceptTask(${task.id})">Accept Quest</button>`;
            
            case 'inProgress':
                return `
                    <button class="update-task" onclick="taskSystem.updateTaskProgress(${task.id})">
                        Update Progress
                    </button>
                    <button class="complete-task" onclick="taskSystem.completeTask(${task.id})">
                        Mark Complete
                    </button>
                `;
            
            case 'completed':
                return `<span class="completed-badge">Completed ✅</span>`;
        }
    }

    getTaskIcon(type) {
        const icons = {
            water: "💧",
            waste: "🗑️",
            energy: "⚡",
            climate: "🌍"
        };
        return icons[type] || "⚔️";
    }

    calculateProgress(userTask) {
        if (!userTask.startDate) return 0;
        
        const startDate = new Date(userTask.startDate);
        const now = new Date();
        const taskDuration = this.getTaskDuration(userTask.taskId);
        const elapsed = now - startDate;
        const totalDuration = taskDuration * 24 * 60 * 60 * 1000; // Convert to milliseconds
        
        return Math.min(Math.floor((elapsed / totalDuration) * 100), 100);
    }

    getTaskDuration(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (!task) return 1;
        
        const match = task.duration.match(/(\d+)/);
        return match ? parseInt(match[1]) : 1;
    }

    acceptTask(taskId) {
        const task = this.tasks.find(t => t.id === taskId);
        if (!task) return;

        this.currentTask = task;
        
        // Update user tasks
        this.userTasks.available = this.userTasks.available.filter(id => id !== taskId);
        this.userTasks.inProgress.push({
            taskId: taskId,
            startDate: new Date().toISOString(),
            progress: 0,
            proof: []
        });
        
        this.saveUserTasks();
        this.showTaskInstructions(task);
    }

    showTaskInstructions(task) {
        const modal = document.getElementById('taskModal');
        modal.querySelector('.modal-content').innerHTML = `
            <div class="modal-header">
                <h3>${task.title} - Mission Briefing</h3>
                <span class="close">&times;</span>
            </div>
            <div class="task-instructions">
                <div class="mission-brief">
                    <h4>🎯 YOUR MISSION:</h4>
                    <p>${task.description}</p>
                </div>

                <div class="task-steps">
                    <h4>📋 Step-by-Step Guide:</h4>
                    <ol>
                        ${task.steps.map(step => `<li>${step}</li>`).join('')}
                    </ol>
                </div>

                ${task.proofRequired ? `
                    <div class="proof-requirements">
                        <h4>📸 Proof Requirements:</h4>
                        <p>You'll need to submit ${this.getProofDescription(task.proofType)} as evidence.</p>
                    </div>
                ` : ''}

                <div class="task-rewards">
                    <h4>🏆 Rewards:</h4>
                    <div class="rewards-list">
                        <div class="reward-item">
                            <span class="reward-icon">⭐</span>
                            <span class="reward-text">${task.points} Eco-Points</span>
                        </div>
                        <div class="reward-item">
                            <span class="reward-icon">📈</span>
                            <span class="reward-text">Progress toward ${task.type} mastery</span>
                        </div>
                        <div class="reward-item">
                            <span class="reward-icon">🎖️</span>
                            <span class="reward-text">"${this.getAchievementName(task.type)}" badge</span>
                        </div>
                    </div>
                </div>

                <div class="task-actions">
                    <button class="start-task" onclick="taskSystem.startTask(${task.id})">
                        Start Mission
                    </button>
                    <button class="back-to-board" onclick="taskSystem.openTaskBoard()">
                        Back to Quest Board
                    </button>
                </div>
            </div>
        `;

        this.setupInstructionModalEvents();
    }

    getProofDescription(proofType) {
        const descriptions = {
            photo: "a clear photo",
            photo_series: "multiple photos showing progress",
            photo_log: "a photo log documenting your journey",
            photo_diary: "a photo diary showing growth over time"
        };
        return descriptions[proofType] || "evidence";
    }

    getAchievementName(type) {
        const achievements = {
            water: "Water Guardian",
            waste: "Recycling Master",
            energy: "Energy Saver",
            climate: "Climate Hero"
        };
        return achievements[type] || "Eco Warrior";
    }

    setupInstructionModalEvents() {
        const modal = document.getElementById('taskModal');
        const closeBtn = modal.querySelector('.close');

        closeBtn.addEventListener('click', () => {
            modal.remove();
            this.openTaskBoard();
        });
    }

    startTask(taskId) {
        // Start the task - in a real app, this might set up reminders, etc.
        if (window.ecoQuestApp) {
            window.ecoQuestApp.showNotification('Quest started! Good luck on your mission! 🌟', 'success');
        }
        
        const modal = document.getElementById('taskModal');
        modal.remove();
    }

    updateTaskProgress(taskId) {
        const userTask = this.userTasks.inProgress.find(t => t.taskId === taskId);
        if (!userTask) return;

        this.showProgressUpdateModal(taskId, userTask);
    }

    showProgressUpdateModal(taskId, userTask) {
        const task = this.tasks.find(t => t.id === taskId);
        const modal = document.getElementById('taskModal');
        
        modal.querySelector('.modal-content').innerHTML = `
            <div class="modal-header">
                <h3>Update Progress - ${task.title}</h3>
                <span class="close">&times;</span>
            </div>
            <div class="progress-update">
                <div class="progress-stats">
                    <div class="stat">
                        <label>Days Elapsed:</label>
                        <span>${this.getDaysElapsed(userTask.startDate)}</span>
                    </div>
                    <div class="stat">
                        <label>Estimated Completion:</label>
                        <span>${this.getEstimatedCompletion(userTask)}</span>
                    </div>
                </div>

                ${task.proofRequired ? `
                    <div class="proof-upload-section">
                        <h4>Upload Progress Proof:</h4>
                        <div class="upload-area" id="uploadArea">
                            <input type="file" id="progressProof" accept="image/*" multiple 
                                   style="display: none;">
                            <div class="upload-prompt">
                                <span class="upload-icon">📸</span>
                                <p>Click to upload photos of your progress</p>
                                <small>Supported formats: JPG, PNG (Max 5MB each)</small>
                            </div>
                        </div>
                        <div class="uploaded-files" id="uploadedFiles"></div>
                    </div>
                ` : ''}

                <div class="progress-notes">
                    <label for="progressNotes">Progress Notes:</label>
                    <textarea id="progressNotes" placeholder="Describe your progress, challenges, and learnings..."></textarea>
                </div>

                <div class="update-actions">
                    <button onclick="taskSystem.saveProgress(${taskId})">Save Progress</button>
                    <button onclick="taskSystem.openTaskBoard()" class="secondary">Cancel</button>
                </div>
            </div>
        `;

        this.setupProgressUpdateEvents(taskId);
    }

    setupProgressUpdateEvents(taskId) {
        const uploadArea = document.getElementById('uploadArea');
        const fileInput = document.getElementById('progressProof');

        uploadArea.addEventListener('click', () => {
            fileInput.click();
        });

        fileInput.addEventListener('change', (e) => {
            this.handleFileUpload(e.target.files, taskId);
        });

        // Drag and drop support
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('drag-over');
        });

        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('drag-over');
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('drag-over');
            this.handleFileUpload(e.dataTransfer.files, taskId);
        });
    }

    handleFileUpload(files, taskId) {
        const uploadedFiles = document.getElementById('uploadedFiles');
        
        Array.from(files).forEach(file => {
            if (file.size > 5 * 1024 * 1024) {
                window.ecoQuestApp?.showNotification('File too large! Max 5MB.', 'error');
                return;
            }

            if (!file.type.startsWith('image/')) {
                window.ecoQuestApp?.showNotification('Please upload image files only.', 'error');
                return;
            }

            const fileItem = document.createElement('div');
            fileItem.className = 'uploaded-file';
            fileItem.innerHTML = `
                <span class="file-name">${file.name}</span>
                <span class="file-size">${this.formatFileSize(file.size)}</span>
                <button class="remove-file" onclick="this.parentElement.remove()">×</button>
            `;
            
            uploadedFiles.appendChild(fileItem);
        });
    }

    formatFileSize(bytes) {
        if (bytes < 1024) return bytes + ' bytes';
        if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
        return (bytes / 1048576).toFixed(1) + ' MB';
    }

    getDaysElapsed(startDate) {
        const start = new Date(startDate);
        const now = new Date();
        return Math.floor((now - start) / (1000 * 60 * 60 * 24));
    }

    getEstimatedCompletion(userTask) {
        const task = this.tasks.find(t => t.id === userTask.taskId);
        const totalDays = this.getTaskDuration(task.id);
        const elapsedDays = this.getDaysElapsed(userTask.startDate);
        const remaining = totalDays - elapsedDays;
        
        return remaining > 0 ? `${remaining} days remaining` : 'Ready to complete';
    }

    saveProgress(taskId) {
        const userTask = this.userTasks.inProgress.find(t => t.taskId === taskId);
        if (!userTask) return;

        const notes = document.getElementById('progressNotes')?.value || '';
        userTask.notes = notes;
        userTask.lastUpdated = new Date().toISOString();

        this.saveUserTasks();
        window.ecoQuestApp?.showNotification('Progress saved successfully!', 'success');
        this.openTaskBoard();
    }

    completeTask(taskId) {
        const userTask = this.userTasks.inProgress.find(t => t.taskId === taskId);
        if (!userTask) return;

        const task = this.tasks.find(t => t.id === taskId);
        this.showCompletionModal(task, userTask);
    }

    showCompletionModal(task, userTask) {
        const modal = document.getElementById('taskModal');
        
        modal.querySelector('.modal-content').innerHTML = `
            <div class="modal-header">
                <h3>Complete Quest - ${task.title}</h3>
                <span class="close">&times;</span>
            </div>
            <div class="completion-form">
                <div class="completion-summary">
                    <p>You've completed this quest! Please provide final details:</p>
                </div>

                ${task.proofRequired ? `
                    <div class="final-proof">
                        <h4>Final Proof Submission:</h4>
                        <div class="upload-area" id="finalUploadArea">
                            <input type="file" id="finalProof" accept="image/*" multiple 
                                   style="display: none;">
                            <div class="upload-prompt">
                                <span class="upload-icon">📸</span>
                                <p>Upload your final proof photos</p>
                            </div>
                        </div>
                    </div>
                ` : ''}

                <div class="completion-reflection">
                    <label for="completionReflection">Reflection:</label>
                    <textarea id="completionReflection" 
                              placeholder="What did you learn? How did this help the environment?"></textarea>
                </div>

                <div class="completion-actions">
                    <button onclick="taskSystem.finalizeCompletion(${task.id})" class="primary">
                        Submit Completion
                    </button>
                    <button onclick="taskSystem.openTaskBoard()" class="secondary">
                        Cancel
                    </button>
                </div>
            </div>
        `;

        this.setupCompletionEvents(task.id);
    }

    finalizeCompletion(taskId) {
        const userTask = this.userTasks.inProgress.find(t => t.taskId === taskId);
        const task = this.tasks.find(t => t.id === taskId);
        
        if (!userTask || !task) return;

        // Award points
        if (window.ecoQuestGame) {
            window.ecoQuestGame.player.points += task.points;
            window.ecoQuestGame.player.stats.tasksCompleted++;
            window.ecoQuestGame.savePlayerData();
            window.ecoQuestGame.checkRankUp();
        }

        // Update task status
        this.userTasks.inProgress = this.userTasks.inProgress.filter(t => t.taskId !== taskId);
        this.userTasks.completed.push(taskId);
        this.saveUserTasks();

        // Show celebration
        this.showCompletionCelebration(task);

        // Notify AI assistant
        if (window.aiAssistant) {
            window.aiAssistant.onGameEvent('task_completed', {
                taskName: task.title,
                points: task.points
            });
        }
    }

    showCompletionCelebration(task) {
        const modal = document.getElementById('taskModal');
        modal.querySelector('.modal-content').innerHTML = `
            <div class="modal-header">
                <h3>🎉 Quest Completed!</h3>
            </div>
            <div class="celebration-screen">
                <div class="celebration-animation">
                    <div class="confetti">🎊</div>
                    <div class="trophy">🏆</div>
                    <div class="confetti">🎊</div>
                </div>
                
                <h2>Mission Accomplished!</h2>
                <p>You've successfully completed: <strong>${task.title}</strong></p>
                
                <div class="rewards-earned">
                    <div class="reward-item large">
                                                <span class="reward-icon">⭐</span>
                        <span class="reward-text">${task.points} Eco-Points Earned!</span>
                    </div>
                    <div class="reward-item">
                        <span class="reward-icon">🌱</span>
                        <span class="reward-text">${task.impact}</span>
                    </div>
                    <div class="reward-item">
                        <span class="reward-icon">🎖️</span>
                        <span class="reward-text">${this.getAchievementName(task.type)} Badge Unlocked!</span>
                    </div>
                </div>

                <div class="environmental-impact">
                    <h4>🌍 Your Environmental Impact:</h4>
                    <p>By completing this quest, you've contributed to a healthier planet!</p>
                    <ul>
                        <li>✅ ${task.impact}</li>
                        <li>✅ Inspired others to take action</li>
                        <li>✅ Helped build sustainable habits</li>
                    </ul>
                </div>

                <div class="completion-actions">
                    <button onclick="taskSystem.openTaskBoard()" class="primary">
                        Back to Quest Board
                    </button>
                    <button onclick="document.getElementById('taskModal').remove();" class="secondary">
                        Continue Adventure
                    </button>
                </div>
            </div>
        `;
    }

    saveUserTasks() {
        localStorage.setItem('ecoquest-user-tasks', JSON.stringify(this.userTasks));
    }

    renderTaskProgress() {
        // Update task progress indicators in the game world
        const completedCount = this.userTasks.completed.length;
        const inProgressCount = this.userTasks.inProgress.length;
        
        // Update UI elements if they exist
        const taskProgress = document.querySelector('.task-progress-indicator');
        if (taskProgress) {
            taskProgress.textContent = `Quests: ${completedCount} completed, ${inProgressCount} in progress`;
        }
    }

    // Method to get tasks for a specific type
    getTasksByType(type) {
        return this.tasks.filter(task => task.type === type);
    }

    // Method to get user's task statistics
    getUserTaskStats() {
        return {
            totalCompleted: this.userTasks.completed.length,
            totalInProgress: this.userTasks.inProgress.length,
            totalAvailable: this.userTasks.available.length,
            totalPoints: this.userTasks.completed.reduce((total, taskId) => {
                const task = this.tasks.find(t => t.id === taskId);
                return total + (task?.points || 0);
            }, 0)
        };
    }
}

// Global task system instance
let taskSystem;

document.addEventListener('DOMContentLoaded', function() {
    taskSystem = new TaskSystem();
    window.taskSystem = taskSystem;
});