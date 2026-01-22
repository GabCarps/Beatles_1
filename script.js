// Gestione Audio Sequenziale
const playlist = ['btl_1.mp3', 'btl_2.mp3', 'btl_3.mp3', 'btl_4.mp3', 'btl_5.mp3',
                  'btl_6.mp3', 'btl_7.mp3', 'btl_8.mp3', 'btl_9.mp3', 'btl_10.mp3',
                  'btl_11.mp3', 'btl_12.wav', 'btl_13.mp3', 'btl_14.mp3', 'btl_15.mp3',
                  'btl_16.mp3', 'btl_17.mp3', 'btl_18.mp3', 'btl_19.mp3', 'btl_20.mp3'
];

const START_TIME = 30;
let timeLeft = START_TIME;
let score = 0;
let timerInterval = null;

let currentSongIndex = 0; 
let currentAudio = new Audio();
let isNewSongNeeded = true; 

const timerDisplay = document.getElementById('timer-display');
const scoreDisplay = document.getElementById('score-count');
const songNumberDisplay = document.getElementById('song-number');
const timerBtn = document.getElementById('timer-button');
const scoreBtn = document.getElementById('score-button');
const skipBtn = document.getElementById('skip-button');
const hint = document.getElementById('hint');

function updateDisplay() {
    timerDisplay.textContent = timeLeft;
}

// Mostra solo il numero pulito
function updateSongNumberDisplay() {
    if (currentSongIndex < playlist.length) {
        songNumberDisplay.textContent = `CANZONE: ${currentSongIndex + 1}`;
    } else {
        songNumberDisplay.textContent = `FINE CANZONI`;
    }
}

function endGame() {
    clearInterval(timerInterval);
    timerInterval = null;
    currentAudio.pause();
    currentAudio.currentTime = 0;
    
    hint.textContent = "TEMPO SCADUTO!";
    hint.style.color = "#e94560";
    alert(`Gara finita! Punteggio finale: ${score}`);
    
    timeLeft = START_TIME;
    score = 0;
    currentSongIndex = 0;
    scoreDisplay.textContent = score;
    isNewSongNeeded = true;
    updateDisplay();
    songNumberDisplay.textContent = "CANZONE: -";
    
    timerBtn.textContent = "START";
    timerBtn.className = "btn-start";
    scoreBtn.disabled = true;
    skipBtn.disabled = true;
}

timerBtn.addEventListener('click', () => {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
        currentAudio.pause();
        
        timerBtn.textContent = "CONTINUA";
        timerBtn.className = "btn-start";
        scoreBtn.disabled = false;
        skipBtn.disabled = false;
        
        hint.textContent = "TEMPO FERMO: RISPONDI!";
        hint.style.color = "#f1c40f";
    } else {
        if (isNewSongNeeded) {
            if (currentSongIndex < playlist.length) {
                currentAudio.src = playlist[currentSongIndex];
                currentAudio.play();
                isNewSongNeeded = false;
                updateSongNumberDisplay(); 
            } else {
                alert("NON CI SONO PIÙ CANZONI!");
                endGame();
                return;
            }
        } else {
            currentAudio.play();
        }

        timerBtn.textContent = "MI PRENOTO!";
        timerBtn.className = "btn-stop";
        scoreBtn.disabled = true;
        skipBtn.disabled = true;

        hint.textContent = "ASCOLTA LA CANZONE...";
        hint.style.color = "#00d2ff";

        timerInterval = setInterval(() => {
            timeLeft--;
            updateDisplay();
            if (timeLeft <= 0) endGame();
        }, 1000);
    }
});

scoreBtn.addEventListener('click', () => {
    score++;
    scoreDisplay.textContent = score;
    scoreBtn.disabled = true;
    skipBtn.disabled = true;
    currentSongIndex++;
    isNewSongNeeded = true; 
    hint.textContent = "PUNTO ASSEGNATO!";
    hint.style.color = "#2ecc71";
});

skipBtn.addEventListener('click', () => {
    scoreBtn.disabled = true;
    skipBtn.disabled = true;
    currentSongIndex++;
    isNewSongNeeded = true;
    hint.textContent = "CANZONE SALTATA!";
    hint.style.color = "#95a5a6";
});