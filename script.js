// --- BANCO DE PERGUNTAS ---
// Pode colocar suas 100 perguntas aqui!
const questions = [
    {
        question: "Ipanema é o que?",
        options: ["Praia", "Cidade", "Pessoa histórica", "Comida"],
        answer: "Praia"
    },
    {
        question: "Quantos filhos a Virginia Fonseca tem?",
        options: ["5", "6", "2", "3"],
        answer: "3"
    },
    {
        question: "Qual planeta é conhecido como 'Planeta Vermelho'?",
        options: ["Vênus", "Marte", "Júpiter", "Saturno"],
        answer: "Marte"
    },
    {
        question: "Qual destes animais é um mamífero?",
        options: ["Tubarão", "Pinguim", "Crocodilo", "Baleia"],
        answer: "Baleia"
    },
    {
        question: "Quem é o namorado da Barbie?",
        options: ["Ken", "Ryan", "Miguel", "William"],
        answer: "Ken"
    },
    {
        question: "Qual é o maior oceano da Terra?",
        options: ["Atlântico", "Índico", "Pacífico", "Ártico"],
        answer: "Pacífico"
    },
    {
        question: "Quem pintou a 'Mona Lisa'?",
        options: ["Michelangelo", "Leonardo da Vinci", "Donatello", "Rafael"],
        answer: "Leonardo da Vinci"
    },
    {
        question: "Qual princesa da Disney beija um sapo e se transforma numa rã",
        options: ["Tiana", "Cinderela", "Branca de Neve", "Aurora"],
        answer: "Tiana"
    },
    {
        question: "Qual o país mais poluído do mundo?",
        options: ["EUA", "China", "Chade", "Bangladesh"],
        answer: "Chade"
    },
    {
        question: "Como é o nome do gênero literário usado para instruir passo a passo de um bolo?",
        options: ["Bula", "Manual de instruções", "Receita", "Poema"],
        answer: "Receita"
    },
    {
        question: "É correto afirmar que 'A Itália tem a maior posse do número de Patrimônios Mundiais da UNESCO",
        options: ["Sim", "Não"],
        answer: "Sim"
    },
    {
        question: "Qual a tradução do nome Melissa?",
        options: ["Chocolate", "Mel", "Abelha", "Coméia"],
        answer: "Abelha"
    },

    // Adicione quantas perguntas quiser...
];

// --- REFERÊNCIAS DO DOM ---
const mainBody = document.getElementById('main-body'); // 💡 NOVO: Referência ao Body para trocar o fundo
const nameContainer = document.getElementById('name-container');
const gameContainer = document.getElementById('game-container');
const resultContainer = document.getElementById('result-container');

const startGameBtn = document.getElementById('start-game-btn');
const playerNameInput = document.getElementById('player-name-input');
const playerNameDisplay = document.getElementById('player-name-display');

const scoreDisplay = document.getElementById('score-display');
const questionTitle = document.getElementById('question-title');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');

const finalScoreText = document.getElementById('final-score-text');
const playAgainBtn = document.getElementById('play-again-btn');

const highScoreList = document.getElementById('high-score-list');
const clearScoresBtn = document.getElementById('clear-scores-btn');

// --- ESTADO DO JOGO ---
let highScores = [];
let currentPlayerName = "";
let score = 0;
let currentQuestionIndex = 0;
let questionsShuffled = []; // Array das 5 perguntas do jogo

// MODIFICADO: Define o número de perguntas por jogo
const QUESTIONS_PER_GAME = 5;

// --- INICIALIZAÇÃO E EVENTOS ---
document.addEventListener('DOMContentLoaded', initializePage);
startGameBtn.addEventListener('click', handleStartGame);
playAgainBtn.addEventListener('click', showNameScreen); // 💡 NOVO: Botão Tentar Novamente
clearScoresBtn.addEventListener('click', clearHighScores);

// --- FUNÇÕES DE CONTROLE DO JOGO ---

function initializePage() {
    const storedScores = localStorage.getItem('quizHighScores');
    if (storedScores) {
        highScores = JSON.parse(storedScores);
    }
    renderHighScores();
    showNameScreen();
}

/** 💡 NOVO: Função para gerenciar as classes de fundo no Body */
function setBodyBackground(className) {
    // Remove todas as classes de fundo existentes
    mainBody.classList.remove('initial-background', 'game-background', 'result-background');
    
    // Adiciona a nova classe de fundo
    mainBody.classList.add(className);
}

function handleStartGame() {
    const name = playerNameInput.value.trim();
    if (name === "") {
        alert("Por favor, digite seu nome para começar.");
        return;
    }
    currentPlayerName = name;
    playerNameDisplay.textContent = currentPlayerName;
    
    // Reseta o estado do jogo
    score = 0;
    currentQuestionIndex = 0;
    scoreDisplay.textContent = score;
    
    // 1. Embaralha TODAS as perguntas do banco de dados
    let allQuestionsShuffled = [...questions].sort(() => Math.random() - 0.5);
    
    // 2. Garante que não tentamos pegar mais perguntas do que existem
    const numQuestions = Math.min(QUESTIONS_PER_GAME, allQuestionsShuffled.length);

    // 3. Pega apenas as primeiras 5 (ou menos, se não houver 5)
    questionsShuffled = allQuestionsShuffled.slice(0, numQuestions);

    // Muda as telas
    nameContainer.style.display = 'none';
    resultContainer.style.display = 'none';
    gameContainer.style.display = 'block';

    // 💡 CHAMADA: Mudar o fundo para a tela do jogo
    setBodyBackground('game-background');
    
    // Carrega a primeira das 5 perguntas selecionadas
    loadQuestion();
}

function loadQuestion() {
    // Se não houver perguntas (ex: array 'questions' vazio), termina o jogo
    if (questionsShuffled.length === 0) {
        alert("Erro: Nenhuma pergunta encontrada no banco de dados!");
        showNameScreen();
        return;
    }

    optionsContainer.innerHTML = "";
    const q = questionsShuffled[currentQuestionIndex];
    
    // Atualiza o título (ex: "Pergunta 1 / 5")
    questionTitle.textContent = `Pergunta ${currentQuestionIndex + 1} / ${questionsShuffled.length}`;
    questionText.textContent = q.question;
    
    q.options.forEach(option => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add('btn', 'btn-outline-primary', 'btn-lg', 'option-btn');
        button.addEventListener('click', () => selectAnswer(option, q.answer, button));
        optionsContainer.appendChild(button);
    });
}

function selectAnswer(selectedOption, correctAnswer, button) {
    const buttons = optionsContainer.querySelectorAll('button');
    buttons.forEach(btn => btn.disabled = true);

    if (selectedOption === correctAnswer) {
        score++;
        scoreDisplay.textContent = score;
        button.classList.remove('btn-outline-primary');
        button.classList.add('btn-success');
    } else {
        button.classList.remove('btn-outline-primary');
        button.classList.add('btn-danger');
        buttons.forEach(btn => {
            if (btn.textContent === correctAnswer) {
                btn.classList.remove('btn-outline-primary');
                btn.classList.add('btn-success');
            }
        });
    }

    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questionsShuffled.length) {
            loadQuestion();
        } else {
            endGame();
        }
    }, 1500);
}

function endGame() {
    gameContainer.style.display = 'none';
    resultContainer.style.display = 'block';
    
    // 💡 CHAMADA: Mudar o fundo para a tela final
    setBodyBackground('result-background');

    // Atualiza o texto final (ex: "Você acertou 4 de 5 perguntas")
    finalScoreText.textContent = `Você acertou ${score} de ${questionsShuffled.length} perguntas.`;
    
    saveScore(currentPlayerName, score);
}

function showNameScreen() {
    nameContainer.style.display = 'block';
    gameContainer.style.display = 'none';
    resultContainer.style.display = 'none';
    playerNameInput.value = "";
    currentPlayerName = "";
    
    // 💡 CHAMADA: Mudar o fundo para a tela inicial
    setBodyBackground('initial-background');
}


// --- FUNÇÕES DE PONTUAÇÃO (localStorage) ---

function saveScore(name, finalScore) {
    if (finalScore === 0) return; // Não salva quem zerou

    const newScore = { name: name, score: finalScore };
    highScores.push(newScore);
    
    // Ordena do MAIOR para o MENOR
    highScores.sort((a, b) => b.score - a.score);
    
    highScores = highScores.slice(0, 3); // Mantém apenas o Top 3
    
    localStorage.setItem('quizHighScores', JSON.stringify(highScores));
    renderHighScores();
}

function renderHighScores() {
    highScoreList.innerHTML = "";
    
    if (highScores.length === 0) {
         highScoreList.innerHTML = '<tr><td colspan="3" class="text-center text-muted">Nenhum placar registrado.</td></tr>';
         return;
    }

    highScores.forEach((score, index) => {
        const row = document.createElement('tr');
        row.classList.add('text-center');
        row.innerHTML = `
            <th scope="row">
                ${index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
            </th>
            <td>${score.name}</td>
            <td>${score.score}</td>
        `;
        highScoreList.appendChild(row);
    });
}

function clearHighScores() {
    if (confirm("Tem certeza que deseja limpar todo o histórico de pontuação?")) {
        highScores = [];
        localStorage.removeItem('quizHighScores');
        renderHighScores();
    }
}