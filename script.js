document.addEventListener('DOMContentLoaded', () => {

    // Éléments du DOM 
    const screens = document.querySelectorAll('.screen');
    const menuScreen = document.getElementById('menu-screen');
    const gameScreen = document.getElementById('game-screen');
    const endScreen = document.getElementById('end-screen');
    const adminScreen = document.getElementById('admin-screen');

    const themeSelect = document.getElementById('theme-select');
    const startGameBtn = document.getElementById('start-game-btn');
    const adminBtn = document.getElementById('admin-btn');
    const bestScoreValue = document.getElementById('best-score-value');

    const questionCounter = document.getElementById('question-counter');
    const currentScoreSpan = document.getElementById('current-score');
    const questionTheme = document.getElementById('question-theme');
    const questionText = document.getElementById('question-text');
    const modeSelectionDiv = document.getElementById('mode-selection');
    const answersContainer = document.getElementById('answers-container');
    const feedbackP = document.getElementById('feedback');

    const finalScoreSpan = document.getElementById('final-score');
    const newRecordMessage = document.getElementById('new-record-message');
    const playAgainBtn = document.getElementById('play-again-btn');
    const backToMenuBtn = document.getElementById('back-to-menu-btn');
    const backToMenuFromAdminBtn = document.getElementById('back-to-menu-from-admin-btn');

    const addQuestionForm = document.getElementById('add-question-form');
    const questionsList = document.getElementById('questions-list');

    //État du jeu 
    let allQuestions = [];
    let gameQuestions = [];
    let currentQuestionIndex = 0;
    let score = 0;
    let bestScore = 0;
    let selectedMode = '';
    const QUESTION_COUNT = 10; // Nombre de questions par partie

    //Points par mode 
    const POINTS = {
        CASH: 30,
        CARRE: 20,
        DOUBLE: 10
    };

    // Fonctions de gestion des écrans
    function showScreen(screenId) {
        screens.forEach(screen => screen.classList.remove('active'));
        document.getElementById(screenId).classList.add('active');
    }

    // Gestion des données (LocalStorage) 
    function saveQuestions() {
        localStorage.setItem('quizQuestions', JSON.stringify(allQuestions));
    }

    function loadQuestions() {
        const storedQuestions = localStorage.getItem('quizQuestions');
        if (storedQuestions) {
            allQuestions = JSON.parse(storedQuestions);
        } else {
            // Questions par défaut 
            allQuestions = [
                { id: 1, theme: 'Histoire', question: 'Qui a peint la Joconde ?', reponseCorrecte: 'Léonard de Vinci', reponsesIncorrectes: ['Pablo Picasso', 'Vincent van Gogh', 'Claude Monet'] },
                { id: 2, theme: 'Sciences', question: 'Quelle est la planète la plus proche du Soleil ?', reponseCorrecte: 'Mercure', reponsesIncorrectes: ['Vénus', 'Terre', 'Mars'] },
                { id: 3, theme: 'Géographie', question: 'Quelle est la capitale du Japon ?', reponseCorrecte: 'Tokyo', reponsesIncorrectes: ['Kyoto', 'Osaka', 'Séoul'] },
                { id: 4, theme: 'Cinéma', question: 'Dans quel film trouve-t-on le personnage de Forrest Gump ?', reponseCorrecte: 'Forrest Gump', reponsesIncorrectes: ['Le Parrain', 'Titanic', 'Gladiator'] },
                { id: 5, theme: 'Histoire', question: 'En quelle année a commencé la Révolution française ?', reponseCorrecte: '1789', reponsesIncorrectes: ['1515', '1815', '1914'] },
                { id: 6, theme: 'Sciences', question: 'Quelle est la formule chimique de l\'eau ?', reponseCorrecte: 'H2O', reponsesIncorrectes: ['CO2', 'O2', 'NaCl'] },
                { id: 7, theme: 'Géographie', question: 'Quel est le plus long fleuve du monde ?', reponseCorrecte: 'Le Nil', reponsesIncorrectes: ['L\'Amazone', 'Le Mississippi', 'Le Danube'] },
                { id: 8, theme: 'Cinéma', question: 'Qui a réalisé le film "Inception" ?', reponseCorrecte: 'Christopher Nolan', reponsesIncorrectes: ['Steven Spielberg', 'Quentin Tarantino', 'Martin Scorsese'] },
            ];
            saveQuestions();
        }
    }

    function loadBestScore() {
        bestScore = parseInt(localStorage.getItem('quizBestScore') || '0');
        bestScoreValue.textContent = bestScore;
    }

    function saveBestScore() {
        localStorage.setItem('quizBestScore', bestScore.toString());
    }

    //Logique du menu 
    function populateThemeSelect() {
        const themes = [...new Set(allQuestions.map(q => q.theme))];
        themeSelect.innerHTML = ''; // Vider la liste
        const defaultOption = document.createElement('option');
        defaultOption.value = 'all';
        defaultOption.textContent = 'Culture Générale';
        themeSelect.appendChild(defaultOption);

        themes.forEach(theme => {
            const option = document.createElement('option');
            option.value = theme;
            option.textContent = theme;
            themeSelect.appendChild(option);
        });
    }

    // Logique du jeu 
    function startGame() {
        const selectedTheme = themeSelect.value;
        
        if (selectedTheme === 'all') {
            gameQuestions = [...allQuestions];
        } else {
            gameQuestions = allQuestions.filter(q => q.theme === selectedTheme);
        }
        
        // Mélanger les questions et en prendre un nombre défini
        gameQuestions = shuffleArray(gameQuestions).slice(0, QUESTION_COUNT);
        
        if (gameQuestions.length === 0) {
            alert("Aucune question disponible pour cette thématique. Veuillez en ajouter dans le panneau d'administration.");
            return;
        }

        currentQuestionIndex = 0;
        score = 0;
        updateScore();
        showScreen('game-screen');
        showQuestion();
    }

    function showQuestion() {
        if (currentQuestionIndex >= gameQuestions.length) {
            endGame();
            return;
        }

        const currentQuestion = gameQuestions[currentQuestionIndex];
        questionTheme.textContent = `Thème : ${currentQuestion.theme}`;
        questionText.textContent = currentQuestion.question;
        questionCounter.textContent = `Question ${currentQuestionIndex + 1} / ${gameQuestions.length}`;
        
        // Réinitialiser la zone de réponse
        selectedMode = '';
        answersContainer.innerHTML = '';
        answersContainer.className = '';
        feedbackP.textContent = '';
        feedbackP.className = '';
        
        // Réafficher les boutons de mode
        modeSelectionDiv.style.display = 'block';
        document.querySelectorAll('.mode-btn').forEach(btn => btn.disabled = false);
    }

    function selectMode(mode) {
        selectedMode = mode;
        modeSelectionDiv.style.display = 'none'; 
        
        const currentQuestion = gameQuestions[currentQuestionIndex];
        let answersHtml = '';

        if (mode === 'cash') {
            answersContainer.className = 'cash-mode';
            answersHtml = `<input type="text" id="cash-answer" placeholder="Tapez votre réponse...">`;
        } else {
            const incorrectAnswers = shuffleArray([...currentQuestion.reponsesIncorrectes]);
            const answers = [currentQuestion.reponseCorrecte];
            
            if (mode === 'double') {
                answers.push(incorrectAnswers[0]);
                answersContainer.className = 'double-mode';
            } else if (mode === 'carre') {
                answers.push(...incorrectAnswers.slice(0, 3));
                answersContainer.className = 'carre-mode';
            }
            
            shuffleArray(answers).forEach(answer => {
                answersHtml += `<button class="answer-btn">${answer}</button>`;
            });
        }
        
        answersContainer.innerHTML = answersHtml;

        // Attacher les écouteurs d'événements
        if (mode === 'cash') {
            document.getElementById('cash-answer').focus();
            document.getElementById('cash-answer').addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    checkAnswer();
                }
            });
        } else {
            document.querySelectorAll('.answer-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    checkAnswer(btn.textContent);
                });
            });
        }
    }

    function checkAnswer(answer = null) {
        const currentQuestion = gameQuestions[currentQuestionIndex];
        const userAnswer = answer || document.getElementById('cash-answer').value.trim();
        
        if (!userAnswer) {
            feedbackP.textContent = 'Veuillez donner une réponse !';
            feedbackP.className = 'feedback-incorrect';
            return;
        }

        const isCorrect = userAnswer.toLowerCase() === currentQuestion.reponseCorrecte.toLowerCase();
        
        if (isCorrect) {
            score += POINTS[selectedMode.toUpperCase()];
            feedbackP.textContent = `Correct ! +${POINTS[selectedMode.toUpperCase()]} points`;
            feedbackP.className = 'feedback-correct';
        } else {
            feedbackP.textContent = `Dommage ! La bonne réponse était : ${currentQuestion.reponseCorrecte}`;
            feedbackP.className = 'feedback-incorrect';
        }
        
        updateScore();

        // Passer a laquestion suivante
        setTimeout(() => {
            currentQuestionIndex++;
            showQuestion();
        }, 2000);
    }

    function updateScore() {
        currentScoreSpan.textContent = score;
    }

    function endGame() {
        finalScoreSpan.textContent = score;
        if (score > bestScore) {
            bestScore = score;
            saveBestScore();
            bestScoreValue.textContent = bestScore; 
            newRecordMessage.classList.remove('hidden');
        } else {
            newRecordMessage.classList.add('hidden');
        }
        showScreen('end-screen');
    }

    // --- Logique d'Administration ---
    function showAdminPanel() {
        showScreen('admin-screen');
        displayQuestionsList();
    }

    function displayQuestionsList() {
        questionsList.innerHTML = '';
        allQuestions.forEach(q => {
            const li = document.createElement('li');
            li.innerHTML = `
                <div>
                    <div class="question-text">${q.question}</div>
                    <div class="question-theme">Thème: ${q.theme}</div>
                </div>
                <button class="delete-btn" data-id="${q.id}">Supprimer</button>
            `;
            questionsList.appendChild(li);
        });
    }

    function addQuestion(event) {
        event.preventDefault();
        const newQuestion = {
            id: Date.now(), 
            theme: document.getElementById('q-theme').value,
            question: document.getElementById('q-text').value,
            reponseCorrecte: document.getElementById('q-correct').value,
            reponsesIncorrectes: [
                document.getElementById('q-incorrect1').value,
                document.getElementById('q-incorrect2').value,
                document.getElementById('q-incorrect3').value
            ]
        };
        allQuestions.push(newQuestion);
        saveQuestions();
        populateThemeSelect(); 
        displayQuestionsList();
        addQuestionForm.reset();
        alert('Question ajoutée avec succès !');
    }
    
    function deleteQuestion(event) {
        if (event.target.classList.contains('delete-btn')) {
            const idToDelete = parseInt(event.target.dataset.id);
            allQuestions = allQuestions.filter(q => q.id !== idToDelete);
            saveQuestions();
            populateThemeSelect();
            displayQuestionsList();
        }
    }


    // --- Fonctions utilitaires ---
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    // --- Écouteurs d'événements ---
    startGameBtn.addEventListener('click', startGame);
    adminBtn.addEventListener('click', showAdminPanel);
    playAgainBtn.addEventListener('click', startGame);
    backToMenuBtn.addEventListener('click', () => showScreen('menu-screen'));
    backToMenuFromAdminBtn.addEventListener('click', () => showScreen('menu-screen'));

    document.getElementById('mode-double').addEventListener('click', () => selectMode('double'));
    document.getElementById('mode-carre').addEventListener('click', () => selectMode('carre'));
    document.getElementById('mode-cash').addEventListener('click', () => selectMode('cash'));

    addQuestionForm.addEventListener('submit', addQuestion);
    questionsList.addEventListener('click', deleteQuestion); // Délégation d'événement

    // --- Initialisation ---
    loadQuestions();
    loadBestScore();
    populateThemeSelect();
    showScreen('menu-screen');
});