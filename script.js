// État de l'application
const state = {
    currentScreen: 'home',
    userLevel: 1,
    totalScore: 0,
    currentLesson: null,
    quizAnswers: [],
    currentQuestionIndex: 0,
    showResult: false
};

// Données des leçons
const lessons = {
    1: {
        title: "Fiarahabana - Les Salutations",
        description: "Mianatra ny fomba fiarahabana amin'ny teny frantsay",
        videoUrl: "https://www.youtube.com/embed/sRGUKE5BdYk",
        explanation: `Fanazavana amin'ny teny Malagasy:

Ny fiarahabana dia tena zava-dehibe amin'ny fiainana andavanandro. 
Eto no hianareo ny fomba fiarahabana mahazatra:

• Bonjour = Miarahaba / Salama (maraina sy tolakandro)
• Bonsoir = Miarahaba (hariva)
• Salut = Akory (tsotra)
• Au revoir = Veloma
• Merci = Misaotra
• S'il vous plaît = Azafady / Aza fady`,
        quiz: [
            {
                question: "Ahoana no fomba filazana 'Miarahaba' amin'ny maraina amin'ny teny frantsay?",
                options: ["Bonsoir", "Bonjour", "Salut", "Merci"],
                correct: 1,
                explanation: "Bonjour = Miarahaba (ampiasaina amin'ny maraina sy tolakandro)"
            },
            {
                question: "Inona no dikan'ny teny hoe 'Merci'?",
                options: ["Veloma", "Misaotra", "Azafady", "Salama"],
                correct: 1,
                explanation: "Merci = Misaotra"
            },
            {
                question: "Raha te-hiarahaba hariva ianao, inona no lazainao?",
                options: ["Bonjour", "Salut", "Bonsoir", "Au revoir"],
                correct: 2,
                explanation: "Bonsoir = Miarahaba (hariva)"
            }
        ]
    },
    2: {
        title: "Isa - Les Nombres",
        description: "Mianatra ny isa amin'ny teny frantsay",
        videoUrl: "https://www.youtube.com/embed/UsEz58fymk8",
        explanation: `Fanazavana amin'ny teny Malagasy:

Ny isa dia ilaina amin'ny fiainana andavanandro (mividy, mijery ora, sns).

Isa 1-10:
• Un = iray (1)
• Deux = roa (2)
• Trois = telo (3)
• Quatre = efatra (4)
• Cinq = dimy (5)
• Six = enina (6)
• Sept = fito (7)
• Huit = valo (8)
• Neuf = sivy (9)
• Dix = folo (10)`,
        quiz: [
            {
                question: "Inona no dikan'ny teny hoe 'Trois'?",
                options: ["Roa", "Telo", "Efatra", "Dimy"],
                correct: 1,
                explanation: "Trois = Telo (3)"
            },
            {
                question: "Ahoana no fomba filazana 'folo' amin'ny teny frantsay?",
                options: ["Cinq", "Sept", "Neuf", "Dix"],
                correct: 3,
                explanation: "Dix = Folo (10)"
            },
            {
                question: "Inona no isa frantsay ho an'ny 'enina'?",
                options: ["Cinq", "Six", "Sept", "Huit"],
                correct: 1,
                explanation: "Six = Enina (6)"
            }
        ]
    },
    3: {
        title: "Loko - Les Couleurs",
        description: "Mianatra ny loko amin'ny teny frantsay",
        videoUrl: "https://www.youtube.com/embed/yXqLJfqxFe4",
        explanation: `Fanazavana amin'ny teny Malagasy:

Ny loko dia manampy antsika hamaritra ny zavatra.

Loko mahazatra:
• Rouge = mena
• Bleu = manga
• Vert = maitso
• Jaune = mavo
• Noir = mainty
• Blanc = fotsy
• Rose = mavokely
• Orange = volomboasary
• Violet = volomparasy
• Marron = volontany`,
        quiz: [
            {
                question: "Inona no loko 'mena' amin'ny teny frantsay?",
                options: ["Bleu", "Rouge", "Vert", "Jaune"],
                correct: 1,
                explanation: "Rouge = Mena"
            },
            {
                question: "Inona no dikan'ny 'Blanc'?",
                options: ["Mainty", "Fotsy", "Mavo", "Manga"],
                correct: 1,
                explanation: "Blanc = Fotsy"
            },
            {
                question: "Ahoana no fomba filazana 'maitso' amin'ny frantsay?",
                options: ["Vert", "Bleu", "Jaune", "Orange"],
                correct: 0,
                explanation: "Vert = Maitso"
            }
        ]
    }
};

// Fonctions de rendu
function renderHome() {
    return `
        <div class="container">
            <div class="header">
                <h1>Mianatra Teny Frantsay Isika</h1>
                <p>Fampianarana frantsay ho an'ny rehetra</p>
            </div>

            <div class="stats-grid">
                <div class="stat-card score">
                    <div class="stat-info">
                        <p>Naoty</p>
                        <p>${state.totalScore}</p>
                    </div>
                    <div class="stat-icon">🏆</div>
                </div>
                <div class="stat-card level">
                    <div class="stat-info">
                        <p>Ambaratonga</p>
                        <p>${state.userLevel}</p>
                    </div>
                    <div class="stat-icon">⭐</div>
                </div>
            </div>

            <div class="lessons-section">
                <h2>Lesona:</h2>
                ${Object.entries(lessons).map(([level, lesson]) => {
                    const isLocked = parseInt(level) > state.userLevel;
                    return `
                        <div class="lesson-card ${isLocked ? 'locked' : ''}" 
                             onclick="${!isLocked ? `startLesson(${level})` : ''}">
                            <div class="lesson-content">
                                <div class="lesson-left">
                                    <div class="lesson-number ${isLocked ? 'locked' : 'active'}">
                                        ${level}
                                    </div>
                                    <div class="lesson-info">
                                        <h3>${lesson.title}</h3>
                                        <p>${lesson.description}</p>
                                    </div>
                                </div>
                                ${isLocked 
                                    ? '<div class="lesson-lock">🔒</div>' 
                                    : '<div class="lesson-arrow">→</div>'
                                }
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
}

function renderLesson() {
    return `
        <div class="container">
            <button class="btn btn-back" onclick="goToHome()">← Hiverina</button>

            <div class="lesson-container">
                <h2>${state.currentLesson.title}</h2>

                <div class="video-container">
                    <iframe src="${state.currentLesson.videoUrl}" 
                            title="Lesson Video" 
                            allowfullscreen></iframe>
                </div>

                <div class="explanation-box">
                    <div class="explanation-header">
                        <span style="font-size: 24px;"></span>
                        <h3>Fanazavana</h3>
                    </div>
                    <div class="explanation-content">${state.currentLesson.explanation}</div>
                </div>

                <button class="btn btn-start-quiz" onclick="startQuiz()">
                    <span style="font-size: 24px;">▶</span>
                    <span>Manomboka ny Fanadinana</span>
                </button>
            </div>
        </div>
    `;
}

function renderQuiz() {
    if (state.showResult) {
        return renderResult();
    }

    const currentQuestion = state.currentLesson.quiz[state.currentQuestionIndex];
    const isAnswered = state.quizAnswers[state.currentQuestionIndex] !== undefined;
    const progress = ((state.currentQuestionIndex) / state.currentLesson.quiz.length) * 100;

    return `
        <div class="container">
            <div class="quiz-progress">
                <div class="progress-info">
                    <span class="progress-text">Fanontaniana ${state.currentQuestionIndex + 1}/${state.currentLesson.quiz.length}</span>
                    <span class="progress-percent">${Math.round(progress)}%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${progress}%"></div>
                </div>
            </div>

            <div class="quiz-card">
                <h3 class="question">${currentQuestion.question}</h3>

                <div class="options">
                    ${currentQuestion.options.map((option, idx) => {
                        let optionClass = '';
                        if (isAnswered) {
                            if (idx === currentQuestion.correct) {
                                optionClass = 'correct answered';
                            } else if (state.quizAnswers[state.currentQuestionIndex] === idx) {
                                optionClass = 'incorrect answered';
                            } else {
                                optionClass = 'neutral answered';
                            }
                        }

                        return `
                            <button class="option ${optionClass}" 
                                    onclick="${!isAnswered ? `handleAnswer(${idx})` : ''}"
                                    ${isAnswered ? 'disabled' : ''}>
                                <span class="option-letter">${String.fromCharCode(65 + idx)}</span>
                                ${option}
                            </button>
                        `;
                    }).join('')}
                </div>
            </div>
        </div>
    `;
}

function renderResult() {
    const score = state.quizAnswers.reduce((acc, answer, idx) => {
        return acc + (answer === state.currentLesson.quiz[idx].correct ? 1 : 0);
    }, 0);
    const percentage = (score / state.currentLesson.quiz.length) * 100;
    const isSuccess = percentage >= 70;

    return `
        <div class="result-container">
            <div class="result-card">
                <div class="result-icon ${isSuccess ? 'success' : 'fail'}">
                    <svg class="result-icon-svg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        ${isSuccess 
                            ? '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>'
                            : '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>'
                        }
                    </svg>
                </div>

                <h2 class="result-title">${isSuccess ? 'Bravo! ' : 'Andramo indray! '}</h2>

                <div class="result-stats">
                    <p class="result-score">${score}/${state.currentLesson.quiz.length}</p>
                    <p class="result-label">Valiny marina</p>
                    <p class="result-points">+${Math.round(percentage * 10)}</p>
                    <p class="result-label">Isa</p>
                </div>

                <div class="answers-summary">
                    ${state.currentLesson.quiz.map((q, idx) => {
                        const isCorrect = state.quizAnswers[idx] === q.correct;
                        return `
                            <div class="answer-item ${isCorrect ? 'correct-answer' : 'wrong-answer'}">
                                <p class="answer-question">${q.question}</p>
                                <p class="answer-details">
                                    <span class="answer-your ${isCorrect ? '' : 'wrong'}">
                                        Nadiniky: ${q.options[state.quizAnswers[idx]]}
                                    </span>
                                    ${!isCorrect ? `<span class="answer-correct">Marina: ${q.options[q.correct]}</span>` : ''}
                                </p>
                                <p class="answer-explanation">${q.explanation}</p>
                            </div>
                        `;
                    }).join('')}
                </div>

                <button class="btn btn-home" onclick="goToHome()">
                    Hiverina any amin'ny Fandraisana
                </button>
            </div>
        </div>
    `;
}

// Fonctions d'action
function startLesson(level) {
    state.currentLesson = lessons[level];
    state.currentScreen = 'lesson';
    state.quizAnswers = [];
    state.currentQuestionIndex = 0;
    state.showResult = false;
    render();
}

function startQuiz() {
    state.currentScreen = 'quiz';
    state.quizAnswers = [];
    state.currentQuestionIndex = 0;
    state.showResult = false;
    render();
}

function handleAnswer(answerIndex) {
    state.quizAnswers[state.currentQuestionIndex] = answerIndex;

    if (state.currentQuestionIndex < state.currentLesson.quiz.length - 1) {
        setTimeout(() => {
            state.currentQuestionIndex++;
            render();
        }, 500);
    } else {
        setTimeout(() => {
            const score = state.quizAnswers.reduce((acc, answer, idx) => {
                return acc + (answer === state.currentLesson.quiz[idx].correct ? 1 : 0);
            }, 0);
            
            const percentage = (score / state.currentLesson.quiz.length) * 100;
            const points = Math.round(percentage * 10);
            state.totalScore += points;
            
            // Débloquer le niveau suivant si réussite
            const currentLessonLevel = parseInt(Object.keys(lessons).find(key => lessons[key] === state.currentLesson));
            if (percentage >= 70 && state.userLevel === currentLessonLevel) {
                state.userLevel = Math.min(state.userLevel + 1, Object.keys(lessons).length);
            }
            
            state.showResult = true;
            render();
        }, 500);
    }
}

function goToHome() {
    state.currentScreen = 'home';
    render();
}

// Fonction de rendu principale
function render() {
    const app = document.getElementById('app');
    
    if (state.currentScreen === 'home') {
        app.innerHTML = renderHome();
    } else if (state.currentScreen === 'lesson') {
        app.innerHTML = renderLesson();
    } else if (state.currentScreen === 'quiz') {
        app.innerHTML = renderQuiz();
    }
}

// Initialisation
render();