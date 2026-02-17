// Quiz Application Logic
class QuizApp {
    constructor() {
        this.currentCategory = null;
        this.questions = [];
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.timePerQuestion = 30;
        this.timeRemaining = this.timePerQuestion;
        this.timerInterval = null;
        this.startTime = null;
        this.endTime = null;
        this.userAnswers = [];

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.showScreen('welcomeScreen');
    }

    setupEventListeners() {
        // Category selection
        document.querySelectorAll('.category-card').forEach(card => {
            card.addEventListener('click', async (e) => {
                const category = e.currentTarget.dataset.category;
                await this.startQuiz(category);
            });
        });

        // Results screen buttons
        document.getElementById('playAgainBtn').addEventListener('click', async () => {
            await this.startQuiz(this.currentCategory);
        });

        document.getElementById('changeCategory').addEventListener('click', () => {
            this.showScreen('welcomeScreen');
            this.resetQuiz();
        });
    }


    async startQuiz(category) {
        this.currentCategory = category;

        // Use static questions from questions.js
        if (!quizData[category] || !quizData[category].questions || quizData[category].questions.length === 0) {
            alert('No questions available for this category.');
            return;
        }

        this.questions = this.shuffleArray([...quizData[category].questions]);
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.userAnswers = [];
        this.startTime = new Date();

        // Update UI
        const categoryName = quizData[category].name;
        document.getElementById('currentCategory').textContent = categoryName;
        const categoryStyle = quizData[category].color;
        if (categoryStyle.includes('gradient')) {
            document.getElementById('currentCategory').style.background = categoryStyle;
        } else {
            document.getElementById('currentCategory').style.background = categoryStyle;
        }
        document.getElementById('totalQuestions').textContent = this.questions.length;

        this.showScreen('quizScreen');
        this.loadQuestion();
    }


    loadQuestion() {
        if (this.currentQuestionIndex >= this.questions.length) {
            this.showResults();
            return;
        }

        const question = this.questions[this.currentQuestionIndex];

        // Update question number
        document.getElementById('currentQuestion').textContent = this.currentQuestionIndex + 1;

        // Update progress bar
        const progress = ((this.currentQuestionIndex + 1) / this.questions.length) * 100;
        document.getElementById('progressBar').style.width = progress + '%';

        // Display question
        document.getElementById('questionText').textContent = question.question;

        // Display difficulty
        const difficultyBadge = document.getElementById('currentDifficulty');
        difficultyBadge.textContent = question.difficulty.toUpperCase();
        difficultyBadge.className = 'difficulty-badge difficulty-' + question.difficulty;

        // Display options
        const optionsContainer = document.getElementById('optionsContainer');
        optionsContainer.innerHTML = '';

        question.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'option-btn';
            button.innerHTML = `
        <span class="option-letter">${String.fromCharCode(65 + index)}</span>
        <span class="option-text">${option}</span>
      `;
            button.addEventListener('click', () => this.selectAnswer(index));
            optionsContainer.appendChild(button);
        });

        // Start timer
        this.startTimer();
    }

    startTimer() {
        this.timeRemaining = this.timePerQuestion;
        this.updateTimerDisplay();

        if (this.timerInterval) {
            clearInterval(this.timerInterval);
        }

        this.timerInterval = setInterval(() => {
            this.timeRemaining--;
            this.updateTimerDisplay();

            if (this.timeRemaining <= 0) {
                clearInterval(this.timerInterval);
                this.selectAnswer(-1); // Time's up, no answer selected
            }
        }, 1000);
    }

    updateTimerDisplay() {
        document.getElementById('timer').textContent = this.timeRemaining;

        // Update circular timer
        const circle = document.getElementById('timerCircle');
        const circumference = 2 * Math.PI * 45;
        const offset = circumference - (this.timeRemaining / this.timePerQuestion) * circumference;
        circle.style.strokeDashoffset = offset;

        // Change color based on time remaining
        if (this.timeRemaining <= 5) {
            circle.style.stroke = '#FF6B6B';
        } else if (this.timeRemaining <= 10) {
            circle.style.stroke = '#FFD93D';
        } else {
            circle.style.stroke = '#4ECDC4';
        }
    }

    selectAnswer(selectedIndex) {
        clearInterval(this.timerInterval);

        const question = this.questions[this.currentQuestionIndex];
        const isCorrect = selectedIndex === question.correct;

        // Store user answer
        this.userAnswers.push({
            question: question.question,
            selected: selectedIndex,
            correct: question.correct,
            isCorrect: isCorrect
        });

        if (isCorrect) {
            this.score++;
        }

        // Visual feedback
        const options = document.querySelectorAll('.option-btn');
        options.forEach((option, index) => {
            option.disabled = true;
            if (index === question.correct) {
                option.classList.add('correct');
            } else if (index === selectedIndex && !isCorrect) {
                option.classList.add('incorrect');
            }
        });

        // Move to next question after delay
        setTimeout(() => {
            this.currentQuestionIndex++;
            this.loadQuestion();
        }, 1500);
    }

    showResults() {
        this.endTime = new Date();
        const timeTaken = Math.floor((this.endTime - this.startTime) / 1000);

        this.showScreen('resultsScreen');

        // Animate score
        const scorePercentage = Math.round((this.score / this.questions.length) * 100);
        document.getElementById('scoreNumber').textContent = scorePercentage + '%';

        // Animate score circle
        const scoreCircle = document.getElementById('scoreCircle');
        const circumference = 2 * Math.PI * 90;
        const offset = circumference - (scorePercentage / 100) * circumference;
        setTimeout(() => {
            scoreCircle.style.strokeDashoffset = offset;
        }, 100);

        // Update stats
        document.getElementById('correctAnswers').textContent = this.score;
        document.getElementById('incorrectAnswers').textContent = this.questions.length - this.score;
        document.getElementById('totalTime').textContent = this.formatTime(timeTaken);

        // Display message based on performance
        const message = this.getResultsMessage(scorePercentage);
        document.getElementById('resultsMessage').textContent = message;
    }

    getResultsMessage(scorePercentage) {
        if (scorePercentage === 100) {
            return "🎉 Perfect Score! You're a true Quiz Master!";
        } else if (scorePercentage >= 80) {
            return "🌟 Excellent work! You really know your stuff!";
        } else if (scorePercentage >= 60) {
            return "👏 Good job! You're on the right track!";
        } else if (scorePercentage >= 40) {
            return "📚 Not bad! Keep learning and try again!";
        } else {
            return "💪 Keep practicing! Every expert was once a beginner!";
        }
    }

    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
    }

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
    }

    resetQuiz() {
        this.currentCategory = null;
        this.questions = [];
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.userAnswers = [];
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
        }
    }

    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new QuizApp();
});
