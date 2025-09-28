// Space Journey Academy System
class SpaceJourney {
    constructor() {
        this.lessons = [];
        this.quizzes = [];
        this.userProgress = this.loadProgress();
        this.videoPlayed = false;
        
        this.init();
    }
    
    init() {
        this.loadLessons();
        this.loadQuizzes();
        this.setupEventListeners();
        this.renderContent();
        this.updateStats();
    }
    
    loadLessons() {
        // Comprehensive space lessons database
        this.allLessons = [
            {
                id: 'solar-system-basics',
                title: 'Solar System Fundamentals',
                description: 'Discover the eight planets and their unique characteristics in our cosmic neighborhood.',
                icon: '🪐',
                difficulty: 'easy',
                points: 50,
                duration: '15 min',
                progress: 0,
                topics: ['Planets', 'Orbits', 'Moons', 'Asteroid Belt']
            },
            {
                id: 'stellar-formation',
                title: 'How Stars Are Born',
                description: 'Journey through stellar nurseries and witness the birth of stars from cosmic dust.',
                icon: '⭐',
                difficulty: 'medium',
                points: 75,
                duration: '20 min',
                progress: 0,
                topics: ['Nebulae', 'Nuclear Fusion', 'Stellar Lifecycle', 'Supernovas']
            },
            {
                id: 'black-holes',
                title: 'Black Hole Mysteries',
                description: 'Explore the most extreme objects in the universe and their mind-bending properties.',
                icon: '🕳️',
                difficulty: 'hard',
                points: 100,
                duration: '25 min',
                progress: 0,
                topics: ['Event Horizon', 'Gravity', 'Time Dilation', 'Hawking Radiation']
            },
            {
                id: 'exoplanets',
                title: 'Worlds Beyond Our Solar System',
                description: 'Hunt for planets orbiting distant stars and search for signs of alien life.',
                icon: '🌍',
                difficulty: 'medium',
                points: 80,
                duration: '18 min',
                progress: 0,
                topics: ['Detection Methods', 'Habitable Zone', 'Kepler Mission', 'TRAPPIST-1']
            },
            {
                id: 'space-missions',
                title: 'Historic Space Missions',
                description: 'Relive humanitys greatest achievements in space exploration and discovery.',
                icon: '🚀',
                difficulty: 'easy',
                points: 60,
                duration: '22 min',
                progress: 0,
                topics: ['Apollo Program', 'Voyager', 'Mars Rovers', 'ISS']
            },
            {
                id: 'cosmic-radiation',
                title: 'Cosmic Rays and Space Weather',
                description: 'Understand the invisible forces that shape space and affect our technology.',
                icon: '⚡',
                difficulty: 'hard',
                points: 90,
                duration: '16 min',
                progress: 0,
                topics: ['Solar Wind', 'Magnetosphere', 'Aurora', 'Radiation Belts']
            },
            {
                id: 'galaxy-structure',
                title: 'Anatomy of the Milky Way',
                description: 'Navigate through our home galaxy and discover its spiral arms and central black hole.',
                icon: '🌌',
                difficulty: 'medium',
                points: 85,
                duration: '19 min',
                progress: 0,
                topics: ['Spiral Arms', 'Galactic Center', 'Dark Matter', 'Star Clusters']
            },
            {
                id: 'space-technology',
                title: 'Spacecraft and Satellites',
                description: 'Learn how we design and build vehicles to survive the harsh environment of space.',
                icon: '🛰️',
                difficulty: 'medium',
                points: 70,
                duration: '17 min',
                progress: 0,
                topics: ['Rocket Propulsion', 'Life Support', 'Communication', 'Navigation']
            },
            {
                id: 'astrobiology',
                title: 'The Search for Life',
                description: 'Explore the possibility of life beyond Earth and what makes a planet habitable.',
                icon: '🧬',
                difficulty: 'hard',
                points: 95,
                duration: '24 min',
                progress: 0,
                topics: ['Biosignatures', 'Extremophiles', 'Drake Equation', 'SETI']
            },
            {
                id: 'solar-flares',
                title: 'Solar Flares and Sun Activity',
                description: 'Investigate the Suns explosive behavior and its impact on Earth and space missions.',
                icon: '☀️',
                difficulty: 'medium',
                points: 88,
                duration: '21 min',
                progress: 0,
                topics: ['Solar Cycle', 'Coronal Mass Ejections', 'Space Weather', 'Magnetic Fields']
            }
        ];
        
        // Shuffle lessons initially
        this.shuffleContent();
    }
    
    loadQuizzes() {
        this.allQuizzes = [
            {
                id: 'planets-quiz',
                title: 'Planetary Knowledge Test',
                description: 'Test your knowledge of planets, moons, and celestial mechanics.',
                icon: '🪐',
                difficulty: 'easy',
                questions: 15,
                timeLimit: 20,
                points: 120
            },
            {
                id: 'stars-quiz',
                title: 'Stellar Physics Challenge',
                description: 'Dive deep into the physics of stars and stellar evolution.',
                icon: '⭐',
                difficulty: 'medium',
                questions: 20,
                timeLimit: 25,
                points: 180
            },
            {
                id: 'space-exploration-quiz',
                title: 'Space Mission Mastery',
                description: 'Challenge yourself on historic and current space missions.',
                icon: '🚀',
                difficulty: 'hard',
                questions: 25,
                timeLimit: 30,
                points: 250
            },
            {
                id: 'cosmic-phenomena-quiz',
                title: 'Cosmic Phenomena Expert',
                description: 'Master the most mysterious and extreme phenomena in the universe.',
                icon: '🌌',
                difficulty: 'hard',
                questions: 30,
                timeLimit: 35,
                points: 300
            }
        ];
        
        // Shuffle quizzes
        this.quizzes = [...this.allQuizzes].sort(() => Math.random() - 0.5);
    }
    
    setupEventListeners() {
        // Video play button
        const playBtn = document.getElementById('playVideoBtn');
        if (playBtn) {
            playBtn.addEventListener('click', () => this.playVideo());
        }
        
        // Shuffle button is handled by onclick in HTML
        
        // Window resize for responsive video
        window.addEventListener('resize', () => this.adjustVideoSize());
    }
    
    shuffleContent() {
        // Shuffle lessons array
        this.lessons = [...this.allLessons].sort(() => Math.random() - 0.5);
        
        // Shuffle quizzes array
        this.quizzes = [...this.allQuizzes].sort(() => Math.random() - 0.5);
        
        // Re-render content
        this.renderContent();
        
        // Show shuffle notification
        this.showNotification('🎲 Content Shuffled!', 'Lessons and challenges have been randomized for a fresh experience!');
    }
    
    renderContent() {
        this.renderLessons();
        this.renderQuizzes();
        
        // Add staggered animation
        setTimeout(() => {
            const cards = document.querySelectorAll('.lesson-card, .quiz-card');
            cards.forEach((card, index) => {
                setTimeout(() => {
                    card.classList.add('fade-in');
                }, index * 100);
            });
        }, 100);
    }
    
    renderLessons() {
        const lessonsGrid = document.getElementById('lessonsGrid');
        if (!lessonsGrid) return;
        
        lessonsGrid.innerHTML = '';
        
        this.lessons.forEach((lesson, index) => {
            const progress = this.userProgress.lessons[lesson.id] || 0;
            const isCompleted = progress >= 100;
            
            const lessonCard = document.createElement('div');
            lessonCard.className = `lesson-card ${isCompleted ? 'completed' : ''}`;
            lessonCard.innerHTML = `
                <div class="lesson-icon">${lesson.icon}</div>
                <h3 class="lesson-title">${lesson.title}</h3>
                <p class="lesson-description">${lesson.description}</p>
                
                <div class="lesson-meta">
                    <span class="lesson-difficulty ${lesson.difficulty}">${lesson.difficulty}</span>
                    <span class="lesson-points">⭐ ${lesson.points} pts</span>
                </div>
                
                <div class="lesson-progress">
                    <div class="progress-fill" style="width: ${progress}%"></div>
                </div>
                
                <div class="lesson-topics">
                    ${lesson.topics.map(topic => `<span class="topic-tag">${topic}</span>`).join('')}
                </div>
                
                <button class="start-lesson-btn" onclick="spaceJourney.startLesson('${lesson.id}')">
                    ${isCompleted ? '🔄 Review Lesson' : '🚀 Start Learning'}
                </button>
            `;
            
            lessonsGrid.appendChild(lessonCard);
        });
    }
    
    renderQuizzes() {
        const quizGrid = document.getElementById('quizGrid');
        if (!quizGrid) return;
        
        quizGrid.innerHTML = '';
        
        this.quizzes.forEach((quiz, index) => {
            const isCompleted = this.userProgress.quizzes[quiz.id] || false;
            
            const quizCard = document.createElement('div');
            quizCard.className = `quiz-card ${isCompleted ? 'completed' : ''}`;
            quizCard.innerHTML = `
                <div class="quiz-icon" style="font-size: 36px; margin-bottom: 15px;">${quiz.icon}</div>
                <h3 style="color: #9C27B0; font-family: 'Press Start 2P', cursive; font-size: 12px; margin: 0 0 10px 0;">${quiz.title}</h3>
                <p style="color: #ccc; font-family: 'Press Start 2P', cursive; font-size: 8px; line-height: 1.4; margin: 0 0 15px 0;">${quiz.description}</p>
                
                <div style="display: flex; justify-content: space-between; margin-bottom: 15px; font-size: 7px; font-family: 'Press Start 2P', cursive;">
                    <span class="lesson-difficulty ${quiz.difficulty}">${quiz.difficulty}</span>
                    <span style="color: #FFD700;">📋 ${quiz.questions} questions</span>
                </div>
                
                <div style="display: flex; justify-content: space-between; margin-bottom: 20px; font-size: 7px; font-family: 'Press Start 2P', cursive; color: #ccc;">
                    <span>⏱️ ${quiz.timeLimit} min</span>
                    <span>⭐ ${quiz.points} pts</span>
                </div>
                
                <button class="start-lesson-btn" onclick="spaceJourney.startQuiz('${quiz.id}')" 
                    style="background: linear-gradient(145deg, #9C27B0, #7B1FA2);">
                    ${isCompleted ? '🔄 Retake Quiz' : '🧠 Start Challenge'}
                </button>
            `;
            
            quizCard.addEventListener('click', () => this.startQuiz(quiz.id));
            quizGrid.appendChild(quizCard);
        });
    }
    
    playVideo() {
        const placeholder = document.getElementById('videoPlaceholder');
        const actualVideo = document.getElementById('actualVideo');
        const playBtn = document.getElementById('playVideoBtn');
        
        // Check if video file exists by trying to load it
        const videoTest = new Image();
        const videoSrc = 'assets/videos/solar-flare-challenge.mp4';
        
        // Test if video file exists
        fetch(videoSrc, { method: 'HEAD' })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Video file not found');
                }
                
                // Video exists, proceed to play
                actualVideo.src = videoSrc;
                this.startVideoPlayback(placeholder, actualVideo);
            })
            .catch(error => {
                // Show file path information
                this.showNotification('📹 Video Setup Required', 
                    'Please add your video file to: assets/videos/solar-flare-challenge.mp4\\n\\nSupported formats: MP4, WebM, OGV\\nRecommended: 16:9 aspect ratio (1920x1080 or 1280x720)\\n\\nSee VIDEO_SETUP_README.txt for detailed instructions', 
                    'info', 10000);
                return;
            });
    }
    
    startVideoPlayback(placeholder, actualVideo) {
        // Hide placeholder and show video
        placeholder.style.display = 'none';
        actualVideo.style.display = 'block';
        
        // Play the video
        actualVideo.play().then(() => {
            this.videoPlayed = true;
            this.updateProgress('video-watched', 100);
            
            // Track video completion
            actualVideo.addEventListener('ended', () => {
                this.completeVideoWatching();
            });
            
            // Show video started notification
            this.showNotification('🎬 Video Started!', 'Enjoy learning about solar flares and space phenomena!', 'success');
            
        }).catch(error => {
            console.error('Error playing video:', error);
            this.showNotification('❌ Video Error', 'Unable to play video. Please check the file format and path.', 'error');
            
            // Show placeholder again
            placeholder.style.display = 'flex';
            actualVideo.style.display = 'none';
        });
    }
    
    completeVideoWatching() {
        const points = 150;
        this.updateStats(points);
        
        this.showProgressModal('🎬 Video Completed!', `
            <div style="text-align: center;">
                <div style="font-size: 48px; margin-bottom: 20px;">🏆</div>
                <p>Congratulations! You've completed the Solar Flare Challenge video.</p>
                <div style="background: rgba(76, 175, 80, 0.1); padding: 15px; border-radius: 10px; margin: 20px 0;">
                    <p style="color: #4CAF50; margin: 0;">⭐ ${points} points earned!</p>
                </div>
                <p>Continue exploring to unlock more space mysteries!</p>
            </div>
        `);
    }
    
    startLesson(lessonId) {
        const lesson = this.lessons.find(l => l.id === lessonId);
        if (!lesson) return;
        
        // Simulate lesson progression
        let currentProgress = this.userProgress.lessons[lessonId] || 0;
        
        if (currentProgress >= 100) {
            // Already completed, show review option
            this.showProgressModal('📚 Lesson Review', `
                <div style="text-align: center;">
                    <div style="font-size: 48px; margin-bottom: 20px;">${lesson.icon}</div>
                    <h3>${lesson.title}</h3>
                    <p>You've already mastered this lesson! Would you like to:</p>
                    <div style="display: flex; gap: 10px; justify-content: center; margin-top: 20px;">
                        <button onclick="spaceJourney.reviewLesson('${lessonId}')" 
                            style="padding: 10px 15px; background: #2196F3; color: white; border: none; border-radius: 15px; font-family: 'Press Start 2P', cursive; font-size: 8px; cursor: pointer;">
                            📖 Quick Review
                        </button>
                        <button onclick="spaceJourney.startQuiz('related')" 
                            style="padding: 10px 15px; background: #9C27B0; color: white; border: none; border-radius: 15px; font-family: 'Press Start 2P', cursive; font-size: 8px; cursor: pointer;">
                            🧠 Take Quiz
                        </button>
                    </div>
                </div>
            `);
        } else {
            // Start new lesson or continue
            this.progressLesson(lessonId);
        }
    }
    
    progressLesson(lessonId) {
        const lesson = this.lessons.find(l => l.id === lessonId);
        let progress = this.userProgress.lessons[lessonId] || 0;
        
        // Simulate lesson progression (25% increments)
        progress = Math.min(progress + 25, 100);
        this.updateProgress('lessons', lessonId, progress);
        
        if (progress >= 100) {
            // Lesson completed
            this.completeLesson(lesson);
        } else {
            // Show progress update
            this.showNotification('📈 Progress Updated', 
                `${lesson.title}: ${progress}% complete`, 'success');
        }
        
        // Update display
        this.renderLessons();
    }
    
    completeLesson(lesson) {
        this.updateStats(lesson.points);
        
        this.showProgressModal('🎓 Lesson Completed!', `
            <div style="text-align: center;">
                <div style="font-size: 48px; margin-bottom: 20px;">${lesson.icon}</div>
                <h3>${lesson.title}</h3>
                <p>Excellent work! You've mastered this lesson.</p>
                <div style="background: rgba(76, 175, 80, 0.1); padding: 15px; border-radius: 10px; margin: 20px 0;">
                    <p style="color: #4CAF50; margin: 5px 0;">⭐ ${lesson.points} points earned!</p>
                    <p style="color: #FFD700; margin: 5px 0;">🏆 New achievement unlocked!</p>
                </div>
                <p>Ready for the next challenge?</p>
            </div>
        `);
    }
    
    reviewLesson(lessonId) {
        const lesson = this.lessons.find(l => l.id === lessonId);
        
        this.showNotification('📖 Quick Review', 
            `Reviewing: ${lesson.title}\\nKey topics: ${lesson.topics.join(', ')}`, 'info', 5000);
        
        this.closeModal();
    }
    
    startQuiz(quizId) {
        if (quizId === 'related') {
            // Start a random quiz
            const randomQuiz = this.quizzes[Math.floor(Math.random() * this.quizzes.length)];
            window.location.href = `space-quiz.html?topic=${randomQuiz.id}`;
        } else {
            // Redirect to specific quiz
            window.location.href = `space-quiz.html?topic=${quizId}`;
        }
    }
    
    updateProgress(type, id, value) {
        if (type === 'lessons') {
            this.userProgress.lessons[id] = value;
        } else if (type === 'quizzes') {
            this.userProgress.quizzes[id] = value;
        } else {
            this.userProgress[type] = value;
        }
        
        this.saveProgress();
    }
    
    updateStats(pointsToAdd = 0) {
        // Update points
        this.userProgress.totalPoints += pointsToAdd;
        
        // Calculate completed lessons
        const completedCount = Object.values(this.userProgress.lessons).filter(progress => progress >= 100).length;
        
        // Calculate level (every 500 points = 1 level)
        const currentLevel = Math.floor(this.userProgress.totalPoints / 500) + 1;
        
        // Update display
        document.getElementById('completedLessons').textContent = completedCount;
        document.getElementById('totalPoints').textContent = this.userProgress.totalPoints;
        document.getElementById('currentLevel').textContent = currentLevel;
        
        // Save to localStorage for main game integration
        localStorage.setItem('spacePoints', this.userProgress.totalPoints);
    }
    
    adjustVideoSize() {
        const videoPlayer = document.querySelector('.video-player');
        if (videoPlayer && window.innerWidth <= 768) {
            videoPlayer.style.height = '250px';
        } else if (videoPlayer) {
            videoPlayer.style.height = '400px';
        }
    }
    
    showProgressModal(title, content) {
        const modal = document.getElementById('progressModal');
        const modalBody = document.getElementById('modalBody');
        
        modal.querySelector('.modal-header h3').innerHTML = title;
        modalBody.innerHTML = content;
        
        modal.style.display = 'flex';
        
        // Auto-close after 10 seconds
        setTimeout(() => {
            if (modal.style.display === 'flex') {
                this.closeModal();
            }
        }, 10000);
    }
    
    closeModal() {
        const modal = document.getElementById('progressModal');
        modal.style.display = 'none';
    }
    
    showNotification(title, message, type = 'success', duration = 4000) {
        const notification = document.createElement('div');
        notification.className = `space-notification notification-${type}`;
        
        let bgColor, iconColor;
        switch (type) {
            case 'success':
                bgColor = 'linear-gradient(145deg, #4CAF50, #45a049)';
                iconColor = '#4CAF50';
                break;
            case 'error':
                bgColor = 'linear-gradient(145deg, #F44336, #D32F2F)';
                iconColor = '#F44336';
                break;
            case 'info':
                bgColor = 'linear-gradient(145deg, #2196F3, #1976D2)';
                iconColor = '#2196F3';
                break;
            default:
                bgColor = 'linear-gradient(145deg, #FF9800, #F57C00)';
                iconColor = '#FF9800';
        }
        
        notification.innerHTML = `
            <div class="notification-content">
                <div class="notification-header">
                    <h4>${title}</h4>
                </div>
                <p>${message}</p>
            </div>
        `;
        
        notification.style.cssText = `
            position: fixed; top: 20px; right: 20px; z-index: 10001;
            background: ${bgColor}; color: white; padding: 20px;
            border-radius: 15px; font-family: 'Press Start 2P', cursive;
            max-width: 350px; box-shadow: 0 8px 25px rgba(0,0,0,0.4);
            animation: slideInRight 0.5s ease-out;
        `;
        
        // Add notification styles
        const style = document.createElement('style');
        style.textContent = `
            .notification-content h4 {
                font-size: 10px; margin: 0 0 10px 0; color: white;
            }
            .notification-content p {
                font-size: 8px; margin: 0; line-height: 1.4; white-space: pre-line;
            }
        `;
        
        if (!document.querySelector('#notification-styles')) {
            style.id = 'notification-styles';
            document.head.appendChild(style);
        }
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.5s ease-in forwards';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 500);
        }, duration);
    }
    
    loadProgress() {
        const saved = localStorage.getItem('spaceJourneyProgress');
        return saved ? JSON.parse(saved) : {
            lessons: {},
            quizzes: {},
            totalPoints: parseInt(localStorage.getItem('spacePoints') || '0'),
            videoWatched: false
        };
    }
    
    saveProgress() {
        localStorage.setItem('spaceJourneyProgress', JSON.stringify(this.userProgress));
    }
}

// Initialize Space Journey when page loads
let spaceJourney;
document.addEventListener('DOMContentLoaded', function() {
    spaceJourney = new SpaceJourney();
    
    // Add CSS animations if not already added
    if (!document.querySelector('#journey-animations')) {
        const style = document.createElement('style');
        style.id = 'journey-animations';
        style.textContent = `
            .topic-tag {
                background: rgba(33, 150, 243, 0.1);
                color: #2196F3;
                padding: 4px 8px;
                border-radius: 8px;
                font-family: 'Press Start 2P', cursive;
                font-size: 6px;
                margin: 2px;
                display: inline-block;
                border: 1px solid rgba(33, 150, 243, 0.3);
            }
            
            .lesson-topics {
                margin-bottom: 15px;
                display: flex;
                flex-wrap: wrap;
                gap: 5px;
            }
        `;
        document.head.appendChild(style);
    }
});

// Global functions for HTML onclick events
function startLesson(lessonId) {
    spaceJourney.startLesson(lessonId);
}

function startQuiz(quizId) {
    spaceJourney.startQuiz(quizId);
}