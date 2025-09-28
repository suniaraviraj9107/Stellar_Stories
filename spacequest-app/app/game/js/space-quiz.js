// Space Quiz Game System
class SpaceQuiz {
    constructor() {
        this.currentQuiz = null;
        this.currentQuestionIndex = 0;
        this.selectedAnswers = [];
        this.score = 0;
        this.timeLeft = 30;
        this.timer = null;
        this.questions = [];
        
        this.init();
    }
    
    init() {
        this.loadQuestions();
        this.setupEventListeners();
        this.showTopicSelection();
    }
    
    loadQuestions() {
        // Space Quiz Questions Database
        this.questionBank = {
            "solar-system": [
                {
                    question: "Which planet is known as the Red Planet?",
                    options: ["Venus", "Mars", "Jupiter", "Saturn"],
                    correct: 1,
                    difficulty: "easy",
                    points: 10,
                    explanation: "Mars is called the Red Planet because of iron oxide (rust) on its surface, giving it a reddish appearance."
                },
                {
                    question: "How many planets are in our solar system?",
                    options: ["7", "8", "9", "10"],
                    correct: 1,
                    difficulty: "easy",
                    points: 10,
                    explanation: "There are 8 planets in our solar system: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, and Neptune."
                },
                {
                    question: "Which planet has the most moons?",
                    options: ["Jupiter", "Saturn", "Earth", "Mars"],
                    correct: 1,
                    difficulty: "medium",
                    points: 15,
                    explanation: "Saturn has the most moons with over 80 confirmed natural satellites, including its famous moon Titan."
                },
                {
                    question: "What is the largest planet in our solar system?",
                    options: ["Saturn", "Jupiter", "Neptune", "Earth"],
                    correct: 1,
                    difficulty: "easy",
                    points: 10,
                    explanation: "Jupiter is the largest planet in our solar system, with a mass greater than all other planets combined."
                },
                {
                    question: "Which planet is closest to the Sun?",
                    options: ["Venus", "Mercury", "Earth", "Mars"],
                    correct: 1,
                    difficulty: "easy",
                    points: 10,
                    explanation: "Mercury is the closest planet to the Sun, with an average distance of about 58 million kilometers."
                }
            ],
            "space-exploration": [
                {
                    question: "Who was the first person to walk on the Moon?",
                    options: ["Buzz Aldrin", "Neil Armstrong", "John Glenn", "Alan Shepard"],
                    correct: 1,
                    difficulty: "easy",
                    points: 10,
                    explanation: "Neil Armstrong was the first human to walk on the Moon during the Apollo 11 mission on July 20, 1969."
                },
                {
                    question: "What does NASA stand for?",
                    options: ["National Aeronautics and Space Administration", "National Aerospace and Science Agency", "North American Space Alliance", "National Aviation and Satellite Association"],
                    correct: 0,
                    difficulty: "medium",
                    points: 15,
                    explanation: "NASA stands for National Aeronautics and Space Administration, established in 1958."
                },
                {
                    question: "Which space mission first landed humans on the Moon?",
                    options: ["Apollo 10", "Apollo 11", "Apollo 12", "Apollo 13"],
                    correct: 1,
                    difficulty: "medium",
                    points: 15,
                    explanation: "Apollo 11 was the first mission to successfully land humans on the Moon in July 1969."
                },
                {
                    question: "What is the name of NASA's most famous space telescope?",
                    options: ["Kepler", "Hubble", "Spitzer", "James Webb"],
                    correct: 1,
                    difficulty: "medium",
                    points: 15,
                    explanation: "The Hubble Space Telescope has been one of NASA's most successful and famous space telescopes since 1990."
                }
            ],
            "stars-galaxies": [
                {
                    question: "What is the closest star to Earth (besides the Sun)?",
                    options: ["Alpha Centauri", "Proxima Centauri", "Sirius", "Betelgeuse"],
                    correct: 1,
                    difficulty: "medium",
                    points: 15,
                    explanation: "Proxima Centauri is the closest star to Earth at about 4.24 light-years away."
                },
                {
                    question: "What type of star is our Sun?",
                    options: ["Red Giant", "White Dwarf", "Yellow Dwarf", "Blue Giant"],
                    correct: 2,
                    difficulty: "medium",
                    points: 15,
                    explanation: "Our Sun is classified as a Yellow Dwarf star, also known as a G-type main-sequence star."
                },
                {
                    question: "What is the name of our galaxy?",
                    options: ["Andromeda", "Milky Way", "Whirlpool", "Sombrero"],
                    correct: 1,
                    difficulty: "easy",
                    points: 10,
                    explanation: "Our galaxy is called the Milky Way, and it contains over 100 billion stars."
                }
            ],
            "physics": [
                {
                    question: "What is the speed of light in space?",
                    options: ["186,000 miles per second", "300,000 kilometers per second", "Both A and B", "Neither A nor B"],
                    correct: 2,
                    difficulty: "hard",
                    points: 20,
                    explanation: "The speed of light is approximately 186,000 miles per second or 300,000 kilometers per second."
                },
                {
                    question: "What force keeps planets in orbit around the Sun?",
                    options: ["Magnetism", "Gravity", "Solar Wind", "Centrifugal Force"],
                    correct: 1,
                    difficulty: "medium",
                    points: 15,
                    explanation: "Gravity is the fundamental force that keeps planets in orbit around the Sun."
                }
            ],
            "astrobiology": [
                {
                    question: "What do scientists look for when searching for life on other planets?",
                    options: ["Water", "Oxygen", "Organic compounds", "All of the above"],
                    correct: 3,
                    difficulty: "medium",
                    points: 15,
                    explanation: "Scientists look for water, oxygen, and organic compounds as indicators of potential life on other planets."
                },
                {
                    question: "Which planet is most likely to have had life in the past?",
                    options: ["Venus", "Mars", "Jupiter", "Mercury"],
                    correct: 1,
                    difficulty: "medium",
                    points: 15,
                    explanation: "Mars is considered most likely to have had life in the past due to evidence of ancient water activity."
                }
            ]
        };
    }
    
    setupEventListeners() {
        // Topic selection
        document.querySelectorAll('.topic-card').forEach(card => {
            card.addEventListener('click', () => {
                const topic = card.dataset.topic;
                this.startQuiz(topic);
            });
        });
        
        // Quiz navigation
        document.getElementById('nextQuestion').addEventListener('click', () => this.nextQuestion());
        document.getElementById('prevQuestion').addEventListener('click', () => this.prevQuestion());
        document.getElementById('skipQuestion').addEventListener('click', () => this.skipQuestion());
    }
    
    startQuiz(topic) {
        this.currentQuiz = topic;
        this.currentQuestionIndex = 0;
        this.selectedAnswers = [];
        this.score = 0;
        
        // Load questions for topic
        if (topic === 'mixed') {
            this.questions = this.getMixedQuestions();
        } else {
            this.questions = [...this.questionBank[topic]] || [];
        }
        
        // Shuffle questions
        this.shuffleArray(this.questions);
        
        // Show quiz screen
        this.showSection('quizGame');
        this.displayQuestion();
        this.startTimer();
    }
    
    getMixedQuestions() {
        const allQuestions = [];
        Object.values(this.questionBank).forEach(topicQuestions => {
            allQuestions.push(...topicQuestions);
        });
        
        // Select random 10 questions
        this.shuffleArray(allQuestions);
        return allQuestions.slice(0, 10);
    }
    
    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }
    
    displayQuestion() {
        const question = this.questions[this.currentQuestionIndex];
        if (!question) return;
        
        // Update progress
        document.getElementById('currentQuestion').textContent = this.currentQuestionIndex + 1;
        document.getElementById('totalQuestions').textContent = this.questions.length;
        
        const progress = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
        document.getElementById('progressFill').style.width = progress + '%';
        
        // Update question content
        document.getElementById('questionText').textContent = question.question;
        document.getElementById('questionTopic').textContent = this.getTopicName(this.currentQuiz);
        document.getElementById('questionDifficulty').textContent = question.difficulty;
        document.getElementById('questionDifficulty').className = `difficulty-badge ${question.difficulty}`;
        
        // Create answer options
        const answersGrid = document.getElementById('answersGrid');
        answersGrid.innerHTML = '';
        
        question.options.forEach((option, index) => {
            const answerBtn = document.createElement('button');
            answerBtn.className = 'answer-option';
            answerBtn.innerHTML = `
                <span class="option-letter">${String.fromCharCode(65 + index)}</span>
                <span class="option-text">${option}</span>
            `;
            
            answerBtn.addEventListener('click', () => this.selectAnswer(index, answerBtn));
            answersGrid.appendChild(answerBtn);
        });
        
        // Reset timer
        this.resetTimer();
        
        // Update navigation buttons
        document.getElementById('prevQuestion').disabled = this.currentQuestionIndex === 0;
        document.getElementById('nextQuestion').disabled = !this.selectedAnswers[this.currentQuestionIndex];
    }
    
    selectAnswer(answerIndex, buttonElement) {
        // Remove previous selections
        document.querySelectorAll('.answer-option').forEach(btn => {
            btn.classList.remove('selected');
        });
        
        // Mark current selection
        buttonElement.classList.add('selected');
        this.selectedAnswers[this.currentQuestionIndex] = answerIndex;
        
        // Enable next button
        document.getElementById('nextQuestion').disabled = false;
        
        // Show explanation after short delay
        setTimeout(() => {
            this.showExplanation(answerIndex);
        }, 500);
    }
    
    showExplanation(selectedAnswer) {
        const question = this.questions[this.currentQuestionIndex];
        const isCorrect = selectedAnswer === question.correct;
        
        // Update answer options appearance
        document.querySelectorAll('.answer-option').forEach((btn, index) => {
            if (index === question.correct) {
                btn.classList.add('correct');
            } else if (index === selectedAnswer && !isCorrect) {
                btn.classList.add('wrong');
            }
            btn.disabled = true;
        });
        
        // Show explanation
        const explanationDiv = document.getElementById('questionExplanation');
        explanationDiv.innerHTML = `
            <div class="explanation-content ${isCorrect ? 'correct' : 'wrong'}">
                <div class="explanation-header">
                    <span class="explanation-icon">${isCorrect ? '✅' : '❌'}</span>
                    <span class="explanation-result">${isCorrect ? 'Correct!' : 'Incorrect'}</span>
                    <span class="explanation-points">+${isCorrect ? question.points : 0} points</span>
                </div>
                <div class="explanation-text">${question.explanation}</div>
            </div>
        `;
        explanationDiv.style.display = 'block';
        
        // Update score
        if (isCorrect) {
            this.score += question.points;
        }
        
        // Stop timer
        clearInterval(this.timer);
    }
    
    nextQuestion() {
        if (this.currentQuestionIndex < this.questions.length - 1) {
            this.currentQuestionIndex++;
            this.displayQuestion();
        } else {
            this.finishQuiz();
        }
    }
    
    prevQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.displayQuestion();
        }
    }
    
    skipQuestion() {
        this.selectedAnswers[this.currentQuestionIndex] = -1; // Mark as skipped
        this.nextQuestion();
    }
    
    startTimer() {
        this.timeLeft = 30;
        this.updateTimerDisplay();
        
        this.timer = setInterval(() => {
            this.timeLeft--;
            this.updateTimerDisplay();
            
            if (this.timeLeft <= 0) {
                this.skipQuestion();
            }
        }, 1000);
    }
    
    resetTimer() {
        clearInterval(this.timer);
        this.startTimer();
    }
    
    updateTimerDisplay() {
        const timerElement = document.getElementById('timeLeft');
        timerElement.textContent = this.timeLeft;
        
        if (this.timeLeft <= 10) {
            timerElement.style.color = '#FF4444';
        } else {
            timerElement.style.color = '#FFD700';
        }
    }
    
    finishQuiz() {
        clearInterval(this.timer);
        
        // Calculate results
        const correctAnswers = this.selectedAnswers.filter((answer, index) => {
            return answer === this.questions[index].correct;
        }).length;
        
        const totalQuestions = this.questions.length;
        const accuracy = Math.round((correctAnswers / totalQuestions) * 100);
        
        // Update results display
        document.getElementById('correctCount').textContent = correctAnswers;
        document.getElementById('totalCount').textContent = totalQuestions;
        document.getElementById('accuracyPercent').textContent = accuracy + '%';
        document.getElementById('pointsEarned').textContent = this.score;
        
        // Update results message
        let resultsIcon, resultsTitle, resultsMessage;
        
        if (accuracy >= 90) {
            resultsIcon = '🏆';
            resultsTitle = 'Cosmic Master!';
            resultsMessage = 'Outstanding! You have mastered the cosmos!';
        } else if (accuracy >= 75) {
            resultsIcon = '⭐';
            resultsTitle = 'Space Explorer!';
            resultsMessage = 'Excellent work! You know your way around space!';
        } else if (accuracy >= 50) {
            resultsIcon = '🚀';
            resultsTitle = 'Space Cadet!';
            resultsMessage = 'Good job! Keep learning about the universe!';
        } else {
            resultsIcon = '🌍';
            resultsTitle = 'Earth Explorer!';
            resultsMessage = 'Keep studying! The universe has much to teach!';
        }
        
        document.getElementById('resultsIcon').textContent = resultsIcon;
        document.getElementById('resultsTitle').textContent = resultsTitle;
        document.getElementById('resultsMessage').textContent = resultsMessage;
        
        // Save score
        this.saveScore();
        
        // Show results
        this.showSection('quizResults');
        
        // Show share dialog after a short delay
        setTimeout(() => {
            this.showShareDialog(correctAnswers, totalQuestions, accuracy);
        }, 1500);
    }
    
    showShareDialog(correct, total, accuracy) {
        const shareText = `🚀 I just completed a Space Quiz in SpaceQuest!\\n\\n✅ Score: ${correct}/${total} (${accuracy}%)\\n⭐ Points: ${this.score}\\n🏆 Topic: ${this.getTopicName(this.currentQuiz)}\\n🌟 Level: ${this.getPerformanceLevel(accuracy)}\\n\\nTest your cosmic knowledge too! 🌌\\n\\n#SpaceQuest #SpaceEducation #Quiz`;
        
        // Create share dialog with enhanced design
        const dialog = document.createElement('div');
        dialog.className = 'share-dialog';
        dialog.innerHTML = `
            <div class="share-content">
                <div class="share-particles">
                    <div class="particle">⭐</div>
                    <div class="particle">🌟</div>
                    <div class="particle">✨</div>
                    <div class="particle">💫</div>
                    <div class="particle">🌠</div>
                </div>
                <div class="share-header">
                    <h3>🎉 Quiz Completed!</h3>
                    <button class="close-share" onclick="this.parentElement.parentElement.parentElement.remove()" title="Close">&times;</button>
                </div>
                <div class="share-body">
                    <div class="share-score">
                        <div class="score-display">
                            <span class="score-number">${accuracy}%</span>
                            <span class="score-label">Accuracy Achievement</span>
                        </div>
                        <div class="score-details">
                            <p><span class="detail-icon">🎯</span> ${correct} out of ${total} questions correct</p>
                            <p><span class="detail-icon">⭐</span> ${this.score} cosmic points earned</p>
                            <p><span class="detail-icon">🚀</span> ${this.getTopicName(this.currentQuiz)} mastery</p>
                            <p><span class="detail-icon">🏆</span> ${this.getPerformanceLevel(accuracy)}</p>
                        </div>
                    </div>
                    <div class="share-buttons">
                        <button class="share-btn whatsapp" onclick="window.open('https://wa.me/?text=${encodeURIComponent(shareText)}', '_blank')" title="Share on WhatsApp">
                            <span class="share-icon">📱</span>
                            <div class="btn-text">
                                <span class="btn-title">Share on WhatsApp</span>
                                <span class="btn-subtitle">Tell your friends!</span>
                            </div>
                        </button>
                        <button class="share-btn download" onclick="spaceQuiz.downloadScore(${correct}, ${total}, ${accuracy})" title="Download detailed results">
                            <span class="share-icon">💾</span>
                            <div class="btn-text">
                                <span class="btn-title">Download Results</span>
                                <span class="btn-subtitle">Save your achievement</span>
                            </div>
                        </button>
                        <button class="share-btn copy" onclick="spaceQuiz.copyScore('${shareText.replace(/'/g, "\\'")}', this)" title="Copy to clipboard">
                            <span class="share-icon">📋</span>
                            <div class="btn-text">
                                <span class="btn-title">Copy to Clipboard</span>
                                <span class="btn-subtitle">Share anywhere</span>
                            </div>
                        </button>
                    </div>
                    <div class="share-footer">
                        <p>🌌 Continue your space journey in SpaceQuest!</p>
                    </div>
                </div>
            </div>
            <div class="share-overlay" onclick="this.parentElement.remove()"></div>
        `;
        
        // Add particle animation styles
        const particleStyles = `
            .share-particles {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                pointer-events: none;
                overflow: hidden;
                border-radius: 25px;
            }
            
            .particle {
                position: absolute;
                font-size: 12px;
                animation: float 6s infinite ease-in-out;
                opacity: 0.7;
            }
            
            .particle:nth-child(1) {
                top: 10%;
                left: 10%;
                animation-delay: -1s;
            }
            
            .particle:nth-child(2) {
                top: 20%;
                right: 15%;
                animation-delay: -2s;
            }
            
            .particle:nth-child(3) {
                top: 60%;
                left: 5%;
                animation-delay: -3s;
            }
            
            .particle:nth-child(4) {
                bottom: 30%;
                right: 10%;
                animation-delay: -4s;
            }
            
            .particle:nth-child(5) {
                bottom: 10%;
                left: 20%;
                animation-delay: -5s;
            }
            
            @keyframes float {
                0%, 100% { transform: translateY(0) rotate(0deg); }
                25% { transform: translateY(-10px) rotate(90deg); }
                50% { transform: translateY(-5px) rotate(180deg); }
                75% { transform: translateY(-8px) rotate(270deg); }
            }
            
            .btn-text {
                display: flex;
                flex-direction: column;
                align-items: flex-start;
                text-align: left;
            }
            
            .btn-title {
                font-size: 10px;
                line-height: 1.2;
            }
            
            .btn-subtitle {
                font-size: 7px;
                opacity: 0.8;
                margin-top: 3px;
            }
            
            .share-footer {
                text-align: center;
                margin-top: 20px;
                padding-top: 15px;
                border-top: 1px solid rgba(76, 175, 80, 0.3);
            }
            
            .share-footer p {
                font-size: 9px;
                color: #ccc;
                margin: 0;
                animation: pulse 2s infinite;
            }
            
            .detail-icon {
                display: inline-block;
                width: 16px;
                margin-right: 4px;
            }
            
            @media (max-width: 480px) {
                .share-content {
                    max-width: 95%;
                    padding: 25px;
                }
                
                .btn-text {
                    align-items: center;
                    text-align: center;
                }
                
                .share-btn {
                    padding: 12px 20px;
                }
            }
        `;
        
        // Add styles if not already added
        if (!document.querySelector('#share-particle-styles')) {
            const styleSheet = document.createElement('style');
            styleSheet.id = 'share-particle-styles';
            styleSheet.textContent = particleStyles;
            document.head.appendChild(styleSheet);
        }
        
        document.body.appendChild(dialog);
    }
    
    downloadScore(correct, total, accuracy) {
        const now = new Date();
        const scoreData = {
            "🚀 SpaceQuest Quiz Results 🚀": "=====================================",
            "Player Achievement Report": {
                "Quiz Topic": this.getTopicName(this.currentQuiz),
                "Score": `${correct} out of ${total} questions correct`,
                "Accuracy Rate": `${accuracy}%`,
                "Points Earned": `⭐ ${this.score} points`,
                "Performance Level": this.getPerformanceLevel(accuracy),
                "Completion Date": now.toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                }),
                "Completion Time": now.toLocaleTimeString('en-US', { 
                    hour: '2-digit', 
                    minute: '2-digit', 
                    second: '2-digit' 
                })
            },
            "Question Breakdown": this.getQuestionBreakdown(),
            "Achievements Unlocked": this.getAchievements(accuracy, correct),
            "Next Steps": this.getRecommendations(accuracy),
            "Generated by": "SpaceQuest - Space Education Platform",
            "Visit us": "🌌 Continue your space journey at SpaceQuest!"
        };
        
        // Create formatted text version
        const formatData = (obj, indent = 0) => {
            let result = '';
            const indentStr = '  '.repeat(indent);
            
            for (const [key, value] of Object.entries(obj)) {
                if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
                    result += `${indentStr}${key}:\\n`;
                    result += formatData(value, indent + 1);
                } else if (Array.isArray(value)) {
                    result += `${indentStr}${key}:\\n`;
                    value.forEach(item => {
                        result += `${indentStr}  • ${item}\\n`;
                    });
                } else {
                    result += `${indentStr}${key}: ${value}\\n`;
                }
            }
            return result;
        };
        
        const formattedText = formatData(scoreData);
        
        // Create both JSON and text versions
        const jsonBlob = new Blob([JSON.stringify(scoreData, null, 2)], {type: 'application/json'});
        const textBlob = new Blob([formattedText], {type: 'text/plain'});
        
        // Download text version (more readable)
        const textUrl = URL.createObjectURL(textBlob);
        const textLink = document.createElement('a');
        textLink.href = textUrl;
        textLink.download = `SpaceQuest_Quiz_Result_${this.currentQuiz}_${now.toISOString().split('T')[0]}.txt`;
        textLink.click();
        URL.revokeObjectURL(textUrl);
        
        // Also create JSON version
        const jsonUrl = URL.createObjectURL(jsonBlob);
        const jsonLink = document.createElement('a');
        jsonLink.href = jsonUrl;
        jsonLink.download = `SpaceQuest_Quiz_Data_${this.currentQuiz}_${Date.now()}.json`;
        
        // Show download options in toast
        this.showEnhancedToast('📥 Quiz results downloaded!', 'Both readable (.txt) and data (.json) versions saved', 'success');
    }
    
    getPerformanceLevel(accuracy) {
        if (accuracy >= 95) return "🏆 Cosmic Master - Outstanding!";
        if (accuracy >= 85) return "⭐ Space Expert - Excellent!";
        if (accuracy >= 75) return "🚀 Space Explorer - Great job!";
        if (accuracy >= 60) return "🌍 Space Cadet - Good effort!";
        if (accuracy >= 45) return "🛸 Space Trainee - Keep learning!";
        return "👨‍🚀 Space Rookie - Practice more!";
    }
    
    getQuestionBreakdown() {
        const breakdown = [];
        this.selectedAnswers.forEach((answer, index) => {
            const question = this.questions[index];
            const isCorrect = answer === question.correct;
            const status = answer === -1 ? "⏭️ Skipped" : (isCorrect ? "✅ Correct" : "❌ Incorrect");
            breakdown.push(`Question ${index + 1}: ${status} (${question.difficulty} - ${question.points}pts)`);
        });
        return breakdown;
    }
    
    getAchievements(accuracy, correct) {
        const achievements = [];
        if (accuracy === 100) achievements.push("🏆 Perfect Score - Flawless Victory!");
        if (accuracy >= 90) achievements.push("⭐ Excellence Award - 90%+ Accuracy");
        if (correct >= 10) achievements.push("🎯 Double Digits - 10+ Correct Answers");
        if (this.score >= 200) achievements.push("💎 High Scorer - 200+ Points");
        if (achievements.length === 0) achievements.push("� Quiz Completed - Keep exploring!");
        return achievements;
    }
    
    getRecommendations(accuracy) {
        const recommendations = [];
        if (accuracy < 60) {
            recommendations.push("📚 Review space science fundamentals");
            recommendations.push("🎮 Try easier quiz topics to build confidence");
            recommendations.push("📖 Read our space learning materials");
        } else if (accuracy < 80) {
            recommendations.push("🌟 Great progress! Try more challenging topics");
            recommendations.push("🚀 Explore advanced space concepts");
        } else {
            recommendations.push("🏆 Outstanding! Challenge yourself with expert topics");
            recommendations.push("👨‍🏫 Consider helping others learn space science");
            recommendations.push("🌌 Explore our premium space content");
        }
        return recommendations;
    }
    
    copyScore(shareText, buttonElement) {
        navigator.clipboard.writeText(shareText).then(() => {
            // Update button temporarily
            const originalHTML = buttonElement.innerHTML;
            buttonElement.innerHTML = `
                <span class="share-icon">✅</span>
                <div class="btn-text">
                    <span class="btn-title">Copied!</span>
                    <span class="btn-subtitle">Ready to paste</span>
                </div>
            `;
            buttonElement.style.background = 'linear-gradient(145deg, #4CAF50, #45a049, #388E3C)';
            
            setTimeout(() => {
                buttonElement.innerHTML = originalHTML;
                buttonElement.style.background = 'linear-gradient(145deg, #FF9800, #F57C00, #E65100)';
            }, 2000);
            
            this.showEnhancedToast('📋 Copied!', 'Quiz results copied to clipboard successfully', 'success');
        }).catch(() => {
            // Fallback method
            const textArea = document.createElement('textarea');
            textArea.value = shareText;
            document.body.appendChild(textArea);
            textArea.select();
            
            try {
                document.execCommand('copy');
                this.showEnhancedToast('📋 Copied!', 'Results copied using fallback method', 'success');
            } catch (err) {
                this.showEnhancedToast('❌ Copy Failed', 'Please copy manually from the text below', 'error');
                
                // Show text in a popup for manual copy
                const copyDialog = document.createElement('div');
                copyDialog.style.cssText = `
                    position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);
                    background: rgba(0, 0, 0, 0.9); color: white; padding: 20px;
                    border-radius: 10px; border: 2px solid #4CAF50; z-index: 10002;
                    max-width: 400px; font-family: monospace;
                `;
                copyDialog.innerHTML = `
                    <h3>📋 Copy This Text:</h3>
                    <textarea readonly style="width: 100%; height: 150px; padding: 10px; 
                        background: rgba(255,255,255,0.1); color: white; border: 1px solid #ccc; 
                        border-radius: 5px; font-family: monospace; font-size: 10px;">
                        ${shareText}
                    </textarea>
                    <button onclick="this.parentElement.remove()" 
                        style="margin-top: 10px; padding: 8px 16px; background: #4CAF50; 
                        color: white; border: none; border-radius: 5px; cursor: pointer;">
                        Close
                    </button>
                `;
                document.body.appendChild(copyDialog);
            }
            
            document.body.removeChild(textArea);
        });
    }
    
    showToast(message) {
        this.showEnhancedToast(message, '', 'info');
    }
    
    showEnhancedToast(title, subtitle = '', type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast-message toast-${type}`;
        
        let bgGradient, iconColor;
        switch (type) {
            case 'success':
                bgGradient = 'linear-gradient(145deg, #4CAF50, #45a049, #388E3C)';
                iconColor = '#4CAF50';
                break;
            case 'error':
                bgGradient = 'linear-gradient(145deg, #F44336, #D32F2F, #B71C1C)';
                iconColor = '#F44336';
                break;
            case 'info':
                bgGradient = 'linear-gradient(145deg, #2196F3, #1976D2, #0D47A1)';
                iconColor = '#2196F3';
                break;
            default:
                bgGradient = 'linear-gradient(145deg, #FF9800, #F57C00, #E65100)';
                iconColor = '#FF9800';
        }
        
        toast.innerHTML = `
            <div class="toast-content">
                <div class="toast-header">
                    <span class="toast-icon">${title.split(' ')[0]}</span>
                    <div class="toast-text">
                        <div class="toast-title">${title.substring(title.indexOf(' ') + 1)}</div>
                        ${subtitle ? `<div class="toast-subtitle">${subtitle}</div>` : ''}
                    </div>
                </div>
                <div class="toast-progress"></div>
            </div>
        `;
        
        toast.style.cssText = `
            position: fixed; top: 20px; right: 20px; z-index: 10001;
            background: ${bgGradient};
            color: white; padding: 0; border-radius: 15px;
            font-family: 'Press Start 2P', cursive;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4), 0 4px 16px rgba(${iconColor.substring(1)}, 0.3);
            animation: slideInRight 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
            min-width: 300px; max-width: 400px;
            border: 2px solid rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(10px);
        `;
        
        // Add internal styles for toast components
        const toastStyles = document.createElement('style');
        toastStyles.textContent = `
            .toast-content { padding: 20px; position: relative; }
            .toast-header { display: flex; align-items: flex-start; gap: 15px; }
            .toast-icon { font-size: 20px; margin-top: 2px; }
            .toast-title { font-size: 10px; line-height: 1.4; margin-bottom: 5px; }
            .toast-subtitle { font-size: 8px; opacity: 0.9; line-height: 1.3; }
            .toast-progress { 
                position: absolute; bottom: 0; left: 0; right: 0; 
                height: 3px; background: rgba(255, 255, 255, 0.3);
                border-radius: 0 0 13px 13px; overflow: hidden;
            }
            .toast-progress::after {
                content: ''; position: absolute; top: 0; left: 0; height: 100%;
                background: rgba(255, 255, 255, 0.8); width: 100%;
                animation: toastProgress 4s linear forwards;
            }
            @keyframes toastProgress {
                from { width: 100%; }
                to { width: 0%; }
            }
        `;
        
        if (!document.querySelector('#toast-styles')) {
            toastStyles.id = 'toast-styles';
            document.head.appendChild(toastStyles);
        }
        
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.style.animation = 'slideOutRight 0.5s ease-in forwards';
            setTimeout(() => {
                if (document.body.contains(toast)) {
                    document.body.removeChild(toast);
                }
            }, 500);
        }, 4000);
    }
    
    saveScore() {
        const scores = JSON.parse(localStorage.getItem('spacequest-quiz-scores') || '[]');
        scores.push({
            topic: this.currentQuiz,
            score: this.score,
            correct: this.selectedAnswers.filter((answer, index) => answer === this.questions[index].correct).length,
            total: this.questions.length,
            date: new Date().toISOString()
        });
        
        localStorage.setItem('spacequest-quiz-scores', JSON.stringify(scores));
        
        // Update total space points
        const currentPoints = parseInt(localStorage.getItem('spacePoints') || '0');
        localStorage.setItem('spacePoints', currentPoints + this.score);
    }
    
    getTopicName(topicKey) {
        const names = {
            'solar-system': 'Solar System',
            'space-exploration': 'Space Exploration',
            'stars-galaxies': 'Stars & Galaxies',
            'physics': 'Space Physics',
            'astrobiology': 'Astrobiology',
            'mixed': 'Cosmic Challenge'
        };
        return names[topicKey] || 'Unknown Topic';
    }
    
    showSection(sectionId) {
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        document.getElementById(sectionId).classList.add('active');
    }
}

// Global functions for buttons
function retryQuiz() {
    spaceQuiz.startQuiz(spaceQuiz.currentQuiz);
}

function selectNewTopic() {
    spaceQuiz.showSection('topicSelection');
}

function returnToHub() {
    window.location.href = 'game-hub.html';
}

// Initialize quiz when page loads
let spaceQuiz;
document.addEventListener('DOMContentLoaded', function() {
    spaceQuiz = new SpaceQuiz();
    
    // Add CSS for animations and share dialog
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        
        .share-dialog {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            z-index: 9999;
            display: flex;
            justify-content: center;
            align-items: center;
            backdrop-filter: blur(8px);
        }
        
        .share-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: radial-gradient(ellipse at center, rgba(26, 26, 62, 0.9) 0%, rgba(0, 0, 17, 0.95) 70%, rgba(0, 0, 0, 0.98) 100%);
        }
        
        .share-content {
            position: relative;
            background: linear-gradient(145deg, #1a1a3e, #2d1b69);
            border: 3px solid transparent;
            border-image: linear-gradient(45deg, #4CAF50, #FFD700, #2196F3, #4CAF50) 1;
            border-radius: 25px;
            padding: 35px;
            max-width: 550px;
            width: 90%;
            animation: sharePopIn 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.8), 0 0 40px rgba(76, 175, 80, 0.2);
            position: relative;
        }
        
        .share-content::before {
            content: '';
            position: absolute;
            top: -3px;
            left: -3px;
            right: -3px;
            bottom: -3px;
            background: linear-gradient(45deg, #4CAF50, #FFD700, #2196F3, #4CAF50);
            border-radius: 25px;
            z-index: -1;
            animation: borderGlow 3s linear infinite;
        }
        
        @keyframes sharePopIn {
            0% { 
                transform: scale(0.3) rotate(-10deg); 
                opacity: 0; 
            }
            50% { 
                transform: scale(1.05) rotate(2deg); 
                opacity: 0.8; 
            }
            100% { 
                transform: scale(1) rotate(0deg); 
                opacity: 1; 
            }
        }
        
        @keyframes borderGlow {
            0% { filter: hue-rotate(0deg) brightness(1); }
            25% { filter: hue-rotate(90deg) brightness(1.2); }
            50% { filter: hue-rotate(180deg) brightness(1.4); }
            75% { filter: hue-rotate(270deg) brightness(1.2); }
            100% { filter: hue-rotate(360deg) brightness(1); }
        }
        
        @keyframes sparkle {
            0%, 100% { transform: scale(0) rotate(0deg); opacity: 0; }
            50% { transform: scale(1) rotate(180deg); opacity: 1; }
        }
        
        .share-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 25px;
            padding-bottom: 15px;
            border-bottom: 2px solid rgba(76, 175, 80, 0.3);
            position: relative;
        }
        
        .share-header::after {
            content: '✨';
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            font-size: 12px;
            opacity: 0.6;
            animation: sparkle 2s infinite;
        }
        
        .share-header h3 {
            color: #4CAF50;
            font-size: 18px;
            margin: 0;
            text-shadow: 0 2px 10px rgba(76, 175, 80, 0.5);
            position: relative;
        }
        
        .close-share {
            background: linear-gradient(145deg, rgba(244, 67, 54, 0.2), rgba(244, 67, 54, 0.1));
            border: 2px solid rgba(244, 67, 54, 0.3);
            color: #F44336;
            font-size: 24px;
            cursor: pointer;
            padding: 8px 12px;
            border-radius: 50%;
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
        }
        
        .close-share:hover {
            background: linear-gradient(145deg, rgba(244, 67, 54, 0.4), rgba(244, 67, 54, 0.2));
            transform: rotate(90deg) scale(1.1);
            box-shadow: 0 5px 15px rgba(244, 67, 54, 0.4);
        }
        
        .share-score {
            text-align: center;
            margin-bottom: 30px;
            position: relative;
        }
        
        .score-display {
            background: linear-gradient(145deg, #4CAF50, #45a049, #66BB6A);
            border-radius: 20px;
            padding: 25px;
            margin-bottom: 20px;
            position: relative;
            overflow: hidden;
            box-shadow: 0 10px 30px rgba(76, 175, 80, 0.4), inset 0 2px 10px rgba(255, 255, 255, 0.2);
        }
        
        .score-display::before {
            content: '';
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent);
            animation: shimmer 3s infinite;
        }
        
        @keyframes shimmer {
            0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
            100% { transform: translateX(100%) translateY(100%) rotate(45deg); }
        }
        
        .score-number {
            display: block;
            font-size: 42px;
            color: white;
            font-weight: bold;
            text-shadow: 0 3px 15px rgba(0, 0, 0, 0.5);
            position: relative;
            z-index: 2;
        }
        
        .score-label {
            display: block;
            font-size: 14px;
            color: rgba(255,255,255,0.95);
            margin-top: 8px;
            text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
            position: relative;
            z-index: 2;
        }
        
        .score-details {
            color: #e0e0e0;
            font-size: 11px;
            line-height: 1.8;
            background: rgba(0, 0, 0, 0.2);
            padding: 15px;
            border-radius: 12px;
            border: 1px solid rgba(76, 175, 80, 0.3);
        }
        
        .score-details p {
            margin: 5px 0;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
        }
        
        .share-buttons {
            display: grid;
            grid-template-columns: 1fr;
            gap: 15px;
        }
        
        .share-btn {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 12px;
            padding: 15px 25px;
            border: none;
            border-radius: 30px;
            font-family: 'Press Start 2P', cursive;
            font-size: 10px;
            cursor: pointer;
            transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            position: relative;
            overflow: hidden;
        }
        
        .share-btn::before {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            width: 0;
            height: 0;
            background: rgba(255, 255, 255, 0.2);
            border-radius: 50%;
            transform: translate(-50%, -50%);
            transition: all 0.4s ease;
        }
        
        .share-btn:hover::before {
            width: 200%;
            height: 200%;
        }
        
        .share-btn.whatsapp {
            background: linear-gradient(145deg, #25D366, #128C7E, #0D7377);
            color: white;
            box-shadow: 0 5px 20px rgba(37, 211, 102, 0.3);
        }
        
        .share-btn.download {
            background: linear-gradient(145deg, #2196F3, #1976D2, #0D47A1);
            color: white;
            box-shadow: 0 5px 20px rgba(33, 150, 243, 0.3);
        }
        
        .share-btn.copy {
            background: linear-gradient(145deg, #FF9800, #F57C00, #E65100);
            color: white;
            box-shadow: 0 5px 20px rgba(255, 152, 0, 0.3);
        }
        
        .share-btn:hover {
            transform: translateY(-4px) scale(1.02);
            box-shadow: 0 10px 30px rgba(0,0,0,0.4);
        }
        
        .share-btn:active {
            transform: translateY(-2px) scale(0.98);
        }
        
        .share-icon {
            font-size: 14px;
            z-index: 2;
            position: relative;
        }
        
        .answer-option {
            background: linear-gradient(145deg, rgba(33, 150, 243, 0.1), rgba(33, 150, 243, 0.05));
            border: 2px solid rgba(33, 150, 243, 0.3);
            border-radius: 12px;
            padding: 15px;
            cursor: pointer;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            gap: 15px;
            text-align: left;
            color: white;
            font-family: 'Press Start 2P', cursive;
            font-size: 10px;
        }
        
        .answer-option:hover {
            border-color: #2196F3;
            transform: translateY(-2px);
        }
        
        .answer-option.selected {
            border-color: #4CAF50;
            background: linear-gradient(145deg, rgba(76, 175, 80, 0.2), rgba(76, 175, 80, 0.1));
        }
        
        .answer-option.correct {
            border-color: #4CAF50;
            background: linear-gradient(145deg, rgba(76, 175, 80, 0.3), rgba(76, 175, 80, 0.2));
        }
        
        .answer-option.wrong {
            border-color: #F44336;
            background: linear-gradient(145deg, rgba(244, 67, 54, 0.3), rgba(244, 67, 54, 0.2));
        }
        
        .option-letter {
            background: #2196F3;
            color: white;
            width: 30px;
            height: 30px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 12px;
            font-weight: bold;
        }
        
        .explanation-content {
            background: rgba(0, 0, 0, 0.3);
            padding: 15px;
            border-radius: 10px;
            margin-top: 15px;
            border-left: 4px solid #4CAF50;
        }
        
        .explanation-content.wrong {
            border-left-color: #F44336;
        }
        
        .explanation-header {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 10px;
            font-size: 10px;
        }
        
        .explanation-text {
            font-size: 9px;
            line-height: 1.5;
            color: #ccc;
        }
    `;
    document.head.appendChild(style);
});