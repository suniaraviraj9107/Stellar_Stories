// Space Learning Module
class SpaceLearning {
    constructor() {
        this.currentPage = 1;
        this.totalPages = 4;
        this.progress = 0;
        this.spacePoints = parseInt(localStorage.getItem('spacePoints') || '0');
        
        this.init();
    }
    
    init() {
        this.handleLessonParameter();
        this.setupNavigation();
        this.setupPageControls();
        this.setupInteractiveElements();
        this.loadProgress();
        this.updateUI();
    }
    
    handleLessonParameter() {
        // Check URL parameters for specific lesson or section
        const urlParams = new URLSearchParams(window.location.search);
        const lesson = urlParams.get('lesson');
        const section = urlParams.get('section');
        
        if (lesson) {
            this.customizeForLesson(lesson);
        }
        
        // Handle direct navigation to a specific section
        if (section) {
            setTimeout(() => {
                const navBtn = document.querySelector(`.nav-btn[data-section="${section}"]`);
                if (navBtn) {
                    navBtn.click();
                }
            }, 100);
        }
    }
    
    customizeForLesson(lessonType) {
        const missionInfo = document.querySelector('.mission-info');
        const questHeader = document.querySelector('.quest-header h2');
        
        switch(lessonType) {
            case 'space-station':
                if (missionInfo) {
                    missionInfo.innerHTML = `
                        <h1>🛸 Space Station Commander</h1>
                        <p>Learn how astronauts live and work in space stations orbiting Earth!</p>
                    `;
                }
                if (questHeader) {
                    questHeader.textContent = '🛸 Life Aboard the Space Station';
                }
                this.updateLessonContent('space-station');
                break;
                
            case 'rocket-engineering':
                if (missionInfo) {
                    missionInfo.innerHTML = `
                        <h1>🚀 Rocket Engineering Academy</h1>
                        <p>Discover how rockets work and what it takes to escape Earth's gravity!</p>
                    `;
                }
                if (questHeader) {
                    questHeader.textContent = '🚀 The Science of Rocket Propulsion';
                }
                this.updateLessonContent('rocket-engineering');
                break;
                
            case 'galaxy-exploration':
                if (missionInfo) {
                    missionInfo.innerHTML = `
                        <h1>🌌 Galaxy Explorer</h1>
                        <p>Journey beyond our solar system to explore distant galaxies and stellar phenomena!</p>
                    `;
                }
                if (questHeader) {
                    questHeader.textContent = '🌌 Exploring the Cosmic Web';
                }
                this.updateLessonContent('galaxy-exploration');
                break;
                
            default:
                // Keep original solar system content
                break;
        }
    }
    
    updateLessonContent(lessonType) {
        const storyPage = document.querySelector('.story-page[data-page="1"]');
        if (!storyPage) return;
        
        const pageContent = storyPage.querySelector('.page-content');
        if (!pageContent) return;
        
        let newContent = '';
        
        switch(lessonType) {
            case 'space-station':
                newContent = `
                    <div class="page-illustration">
                        <div class="space-animation">🛸</div>
                        <div class="illustration-text">International Space Station</div>
                    </div>
                    <div class="page-text">
                        <h3>Welcome to the Space Station!</h3>
                        <p>The International Space Station (ISS) is humanity's home in space, orbiting Earth every 90 minutes at 408 kilometers above our planet.</p>
                        
                        <div class="space-facts">
                            <h4>🌟 Space Station Facts:</h4>
                            <ul>
                                <li>🛸 The ISS is as big as a football field</li>
                                <li>👨‍🚀 Astronauts live there for 6 months at a time</li>
                                <li>🌍 It travels at 28,000 km/h around Earth</li>
                                <li>🔬 Scientists conduct experiments in zero gravity</li>
                                <li>🍽️ Food floats and must be secured or eaten from pouches</li>
                            </ul>
                        </div>
                    </div>
                `;
                break;
                
            case 'rocket-engineering':
                newContent = `
                    <div class="page-illustration">
                        <div class="space-animation">🚀</div>
                        <div class="illustration-text">Rocket Launch Systems</div>
                    </div>
                    <div class="page-text">
                        <h3>How Rockets Work!</h3>
                        <p>Rockets use Newton's Third Law - for every action, there's an equal and opposite reaction. They burn fuel to create hot gas that shoots out the bottom, pushing the rocket up!</p>
                        
                        <div class="space-facts">
                            <h4>🌟 Rocket Engineering Facts:</h4>
                            <ul>
                                <li>🚀 Rockets need to reach 11 km/s to escape Earth's gravity</li>
                                <li>⛽ Most of a rocket's weight is fuel</li>
                                <li>🔥 Rocket engines can reach temperatures of 3,000°C</li>
                                <li>🌌 Multi-stage rockets drop empty fuel tanks to become lighter</li>
                                <li>🛰️ Different rockets are used for different missions</li>
                            </ul>
                        </div>
                    </div>
                `;
                break;
                
            case 'galaxy-exploration':
                newContent = `
                    <div class="page-illustration">
                        <div class="space-animation">🌌</div>
                        <div class="illustration-text">The Milky Way Galaxy</div>
                    </div>
                    <div class="page-text">
                        <h3>Beyond Our Solar System!</h3>
                        <p>Our solar system is just a tiny part of the Milky Way galaxy, which contains over 100 billion stars. And there are billions of other galaxies in the universe!</p>
                        
                        <div class="space-facts">
                            <h4>🌟 Galaxy Facts:</h4>
                            <ul>
                                <li>🌌 The Milky Way is 100,000 light-years across</li>
                                <li>⭐ Stars are born in nebulae (cosmic gas clouds)</li>
                                <li>🌍 Scientists have discovered thousands of exoplanets</li>
                                <li>🔭 The Hubble telescope can see galaxies billions of light-years away</li>
                                <li>🌠 Our galaxy is on a collision course with Andromeda (in 4 billion years!)</li>
                            </ul>
                        </div>
                    </div>
                `;
                break;
        }
        
        if (newContent) {
            pageContent.innerHTML = newContent;
        }
    }
    
    setupNavigation() {
        const navButtons = document.querySelectorAll('.nav-btn');
        const sections = document.querySelectorAll('.content-section');
        
        navButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const targetSection = btn.getAttribute('data-section');
                
                // Update active nav button
                navButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // Update active section
                sections.forEach(s => s.classList.remove('active'));
                const targetElement = document.getElementById(targetSection + 'Section');
                if (targetElement) {
                    targetElement.classList.add('active');
                }
                
                // Special handling for sections
                if (targetSection === 'animation') {
                    // Animation video section - make sure video is visible
                    const videoSection = document.getElementById('solarFlareVideoSection');
                    if (videoSection) {
                        videoSection.style.height = 'auto';
                        videoSection.style.overflow = 'visible';
                    }
                } else if (targetSection === 'game') {
                    // Game section - start game if video has been watched
                    setTimeout(() => {
                        if (typeof startSolarFlareGame === 'function') {
                            if (localStorage.getItem('solarFlareVideoWatched') === 'true') {
                                startSolarFlareGame();
                            } else {
                                // Prompt user to watch video first
                                alert('Please watch the educational video in the Animation Video section before playing the game!');
                                // Switch back to animation section
                                navButtons.forEach(b => {
                                    b.classList.remove('active');
                                    if (b.getAttribute('data-section') === 'animation') {
                                        b.classList.add('active');
                                    }
                                });
                                sections.forEach(s => s.classList.remove('active'));
                                document.getElementById('animationSection').classList.add('active');
                            }
                        }
                    }, 200);
                }
            });
        });
    }
    
    setupPageControls() {
        const prevBtn = document.getElementById('prevPage');
        const nextBtn = document.getElementById('nextPage');
        const startGameBtn = document.getElementById('startGame');
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => this.previousPage());
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.nextPage());
        }
        
        if (startGameBtn) {
            startGameBtn.addEventListener('click', () => this.startGame());
        }
    }
    
    setupInteractiveElements() {
        // Setup answer buttons for interactive questions
        const answerButtons = document.querySelectorAll('.answer-btn');
        
        answerButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const button = e.target;
                const isCorrect = button.getAttribute('data-answer') === 'correct';
                const feedbackId = 'feedback' + this.currentPage;
                const feedback = document.getElementById(feedbackId);
                
                // Disable all buttons in this question
                const questionButtons = button.parentNode.querySelectorAll('.answer-btn');
                questionButtons.forEach(qBtn => {
                    qBtn.disabled = true;
                    if (qBtn.getAttribute('data-answer') === 'correct') {
                        qBtn.classList.add('correct');
                    } else {
                        qBtn.classList.add('wrong');
                    }
                });
                
                // Show feedback
                if (feedback) {
                    if (isCorrect) {
                        feedback.textContent = "🎉 Excellent! You're becoming a space expert!";
                        feedback.className = "feedback correct";
                        this.addSpacePoints(25);
                    } else {
                        feedback.textContent = "🤔 Not quite right, but keep learning! The correct answer is highlighted.";
                        feedback.className = "feedback wrong";
                        this.addSpacePoints(10); // Participation points
                    }
                    feedback.style.display = 'block';
                    
                    // Auto-advance after correct answer
                    if (isCorrect) {
                        setTimeout(() => {
                            this.nextPage();
                        }, 2000);
                    }
                }
            });
        });
        
        // Setup mission submission
        this.setupMissionSubmission();
    }
    
    setupMissionSubmission() {
        const submitBtn = document.getElementById('submitSpaceMission');
        const fileInput = document.getElementById('spaceTaskProof');
        const notesTextarea = document.getElementById('spaceMissionNotes');
        const previewArea = document.getElementById('spacePreviewArea');
        
        if (fileInput) {
            fileInput.addEventListener('change', (e) => {
                this.handleFileUpload(e.target.files, previewArea);
            });
        }
        
        if (submitBtn) {
            submitBtn.addEventListener('click', () => {
                this.submitMission(fileInput, notesTextarea);
            });
        }
    }
    
    handleFileUpload(files, previewArea) {
        if (!previewArea) return;
        
        previewArea.innerHTML = '';
        
        Array.from(files).forEach(file => {
            if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    const imgContainer = document.createElement('div');
                    imgContainer.className = 'preview-image';
                    imgContainer.innerHTML = `
                        <img src="${e.target.result}" alt="Space observation" style="max-width: 200px; max-height: 150px; border-radius: 8px;">
                        <p>${file.name}</p>
                    `;
                    previewArea.appendChild(imgContainer);
                };
                reader.readAsDataURL(file);
            }
        });
    }
    
    submitMission(fileInput, notesTextarea) {
        const files = fileInput ? fileInput.files : null;
        const notes = notesTextarea ? notesTextarea.value : '';
        
        if (!files || files.length === 0) {
            alert('Please upload at least one photo of your space observations!');
            return;
        }
        
        if (!notes || notes.trim().length < 10) {
            alert('Please share your experience in at least 10 characters!');
            return;
        }
        
        // Simulate mission submission
        this.addSpacePoints(75);
        
        // Show success message
        const successMessage = document.createElement('div');
        successMessage.className = 'mission-success';
        successMessage.innerHTML = `
            <h3>🚀 Mission Completed Successfully!</h3>
            <p>Your space observations have been recorded. You've earned 75 Space Points!</p>
            <p>Keep exploring the cosmos, young astronomer!</p>
        `;
        successMessage.style.cssText = `
            background: linear-gradient(145deg, #004400, #006600);
            color: white;
            padding: 20px;
            border-radius: 10px;
            margin: 20px 0;
            text-align: center;
            border: 2px solid #00AA00;
        `;
        
        // Insert success message
        const submitBtn = document.getElementById('submitSpaceMission');
        if (submitBtn) {
            submitBtn.parentNode.insertBefore(successMessage, submitBtn);
            submitBtn.style.display = 'none';
        }
        
        // Save mission completion
        const completedMissions = JSON.parse(localStorage.getItem('completedSpaceMissions') || '[]');
        completedMissions.push({
            type: 'moon_observation',
            date: new Date().toISOString(),
            notes: notes,
            filesCount: files.length
        });
        localStorage.setItem('completedSpaceMissions', JSON.stringify(completedMissions));
        
        // Auto-scroll to success message
        successMessage.scrollIntoView({ behavior: 'smooth' });
    }
    
    previousPage() {
        if (this.currentPage > 1) {
            this.currentPage--;
            this.updatePageDisplay();
            this.updateProgress();
        }
    }
    
    nextPage() {
        if (this.currentPage < this.totalPages) {
            this.currentPage++;
            this.updatePageDisplay();
            this.updateProgress();
            
            // Award points for reading each chapter
            this.addSpacePoints(20);
        } else {
            // Finished all chapters, show game button
            this.showGameButton();
        }
    }
    
    updatePageDisplay() {
        // Hide all pages
        const pages = document.querySelectorAll('.story-page');
        pages.forEach(page => page.classList.remove('active'));
        
        // Show current page
        const currentPageElement = document.querySelector(`[data-page="${this.currentPage}"]`);
        if (currentPageElement) {
            currentPageElement.classList.add('active');
        }
        
        // Update page indicator
        const currentPageSpan = document.getElementById('currentPage');
        if (currentPageSpan) {
            currentPageSpan.textContent = this.currentPage;
        }
        
        // Update navigation buttons
        const prevBtn = document.getElementById('prevPage');
        const nextBtn = document.getElementById('nextPage');
        
        if (prevBtn) {
            prevBtn.disabled = this.currentPage === 1;
        }
        
        if (nextBtn) {
            nextBtn.textContent = this.currentPage === this.totalPages ? 'Complete Learning →' : 'Next Chapter →';
        }
    }
    
    showGameButton() {
        const nextBtn = document.getElementById('nextPage');
        const gameBtn = document.getElementById('startGame');
        
        if (nextBtn) nextBtn.style.display = 'none';
        if (gameBtn) {
            gameBtn.style.display = 'inline-block';
            this.addSpacePoints(50); // Completion bonus
        }
    }
    
    startGame() {
        // Switch to challenges tab
        const challengesBtn = document.querySelector('[data-section="challenges"]');
        if (challengesBtn) {
            challengesBtn.click();
        }
    }
    
    addSpacePoints(points) {
        this.spacePoints += points;
        localStorage.setItem('spacePoints', this.spacePoints);
        this.updateUI();
        
        // Show points notification
        this.showPointsNotification(points);
    }
    
    showPointsNotification(points) {
        const notification = document.createElement('div');
        notification.textContent = `+${points} Space Points!`;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(145deg, #0066FF, #0044AA);
            color: white;
            padding: 10px 20px;
            border-radius: 25px;
            border: 2px solid #00AAFF;
            font-weight: bold;
            z-index: 1000;
            animation: slideIn 0.5s ease-out;
            box-shadow: 0 0 20px rgba(0, 170, 255, 0.5);
        `;
        
        // Add animation keyframes if not already added
        if (!document.getElementById('pointsAnimation')) {
            const style = document.createElement('style');
            style.id = 'pointsAnimation';
            style.textContent = `
                @keyframes slideIn {
                    from { transform: translateX(300px); opacity: 0; }
                    to { transform: translateX(0); opacity: 1; }
                }
                @keyframes slideOut {
                    from { transform: translateX(0); opacity: 1; }
                    to { transform: translateX(300px); opacity: 0; }
                }
            `;
            document.head.appendChild(style);
        }
        
        document.body.appendChild(notification);
        
        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.5s ease-out';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 500);
        }, 2500);
    }
    
    updateProgress() {
        this.progress = Math.round((this.currentPage / this.totalPages) * 100);
        
        // Update progress displays
        const progressFill = document.getElementById('spaceProgress');
        const progressPercent = document.getElementById('progressPercent');
        const footerProgress = document.getElementById('footerProgress');
        
        if (progressFill) {
            progressFill.style.width = this.progress + '%';
        }
        
        if (progressPercent) {
            progressPercent.textContent = this.progress;
        }
        
        if (footerProgress) {
            footerProgress.textContent = this.progress + '%';
        }
    }
    
    updateUI() {
        // Update points displays
        const pointsElements = document.querySelectorAll('#spacePoints, #footerPoints');
        pointsElements.forEach(element => {
            if (element) element.textContent = this.spacePoints;
        });
        
        // Update rank based on points
        let rank = 'Space Cadet';
        if (this.spacePoints >= 500) rank = 'Cosmic Explorer';
        if (this.spacePoints >= 1000) rank = 'Stellar Navigator';
        if (this.spacePoints >= 2000) rank = 'Galaxy Guardian';
        if (this.spacePoints >= 3000) rank = 'Universe Master';
        
        const rankElement = document.getElementById('footerRank');
        if (rankElement) {
            rankElement.textContent = rank;
        }
    }
    
    loadProgress() {
        const savedProgress = localStorage.getItem('spaceProgress');
        if (savedProgress) {
            const progressData = JSON.parse(savedProgress);
            this.currentPage = progressData.currentPage || 1;
            this.progress = progressData.progress || 0;
        }
        
        this.updatePageDisplay();
        this.updateProgress();
    }
    
    saveProgress() {
        const progressData = {
            currentPage: this.currentPage,
            progress: this.progress,
            lastVisited: new Date().toISOString()
        };
        localStorage.setItem('spaceProgress', JSON.stringify(progressData));
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    const spaceLearning = new SpaceLearning();
    
    // Handle hash navigation (for direct access to challenges)
    if (window.location.hash === '#challenges') {
        setTimeout(() => {
            const challengesBtn = document.querySelector('[data-section="challenges"]');
            if (challengesBtn) {
                challengesBtn.click();
            }
        }, 500);
    }
    
    // Save progress when page unloads
    window.addEventListener('beforeunload', function() {
        spaceLearning.saveProgress();
    });
    
    // Add some interactive animations
    const spaceAnimations = document.querySelectorAll('.space-animation');
    spaceAnimations.forEach(animation => {
        animation.addEventListener('click', function() {
            this.style.animation = 'none';
            setTimeout(() => {
                this.style.animation = 'spaceFloat 1s ease-in-out';
            }, 10);
        });
    });
});

// Export for potential use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SpaceLearning;
}