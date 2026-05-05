let seconds = 0;
let minutes = 0;
let hours = 0;
let timerInterval = null;

const timerDisplay = document.getElementById("timer");
const statusDisplay = document.getElementById("status");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");

// Update Timer Display
function updateDisplay() {
    let formattedHours = String(hours).padStart(2, '0');
    let formattedMinutes = String(minutes).padStart(2, '0');
    let formattedSeconds = String(seconds).padStart(2, '0');

    timerDisplay.textContent = `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;
}

// Start Timer
function startTimer() {
    if (timerInterval !== null) return; // Prevent multiple intervals

    timerInterval = setInterval(function () {
        seconds++;

        if (seconds === 60) {
            seconds = 0;
            minutes++;
        }

        if (minutes === 60) {
            minutes = 0;
            hours++;
        }

        updateDisplay();
    }, 1000);

    statusDisplay.textContent = "Status: Running";
}

// Pause Timer
function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    statusDisplay.textContent = "Status: Paused";
}

// Reset Timer
function resetTimer() {
    clearInterval(timerInterval);
    timerInterval = null;

    seconds = 0;
    minutes = 0;
    hours = 0;

    updateDisplay();
    statusDisplay.textContent = "Status: Reset";
}

// Button Event Listeners
startBtn.addEventListener("click", function () {
    startTimer();
});

pauseBtn.addEventListener("click", function () {
    pauseTimer();
});

resetBtn.addEventListener("click", function () {
    resetTimer();
});

// Keyboard Shortcuts
window.addEventListener("keydown", function (event) {
    const key = event.key.toLowerCase();

    if (key === "s") {
        startTimer();
    } else if (key === "p") {
        pauseTimer();
    } else if (key === "r") {
        resetTimer();
    }
});

// Initialize Display
updateDisplay();