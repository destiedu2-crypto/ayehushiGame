
const holes = document.querySelectorAll(".hole");

const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");
const bestDisplay = document.getElementById("best");
const message = document.getElementById("message");

const startBtn = document.getElementById("startBtn");
const difficulty = document.getElementById("difficulty");

let score = 0;
let timeLeft = 30;
let best = Number(localStorage.getItem("moleBest")) || 0;

let activeHole = -1;
let gameRunning = false;

let moleTimer;
let countdownTimer;

bestDisplay.textContent = best;

// Start game
function startGame() {
    if (gameRunning) return;

    score = 0;
    timeLeft = 30;
    gameRunning = true;

    scoreDisplay.textContent = score;
    timeDisplay.textContent = timeLeft;

    message.textContent = "Catch them! 🐹";
    startBtn.disabled = true;
    startBtn.textContent = "Game in progress...";

    holes.forEach(hole => {
        hole.classList.remove("active");
        hole.disabled = false;
    });

    showMole();

    moleTimer = setInterval(showMole, Number(difficulty.value));

    countdownTimer = setInterval(() => {
        timeLeft--;
        timeDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);
}

// Show a random mole
function showMole() {
    if (!gameRunning) return;

    holes.forEach(hole => hole.classList.remove("active"));

    let randomIndex;

    do {
        randomIndex = Math.floor(Math.random() * holes.length);
    } while (randomIndex === activeHole && holes.length > 1);

    activeHole = randomIndex;

    const mole = holes[activeHole];

    mole.querySelector("span").textContent = "🐹";
    mole.classList.add("active");
}

// Whack a mole
holes.forEach((hole, index) => {
    hole.addEventListener("click", () => {
        if (!gameRunning || index !== activeHole) return;

        score++;
        scoreDisplay.textContent = score;

        hole.querySelector("span").textContent = "💥";
        hole.classList.remove("active");

        activeHole = -1;

        if (score > best) {
            best = score;
            bestDisplay.textContent = best;
            localStorage.setItem("moleBest", best);
        }
    });
});

// End game
function endGame() {
    gameRunning = false;

    clearInterval(moleTimer);
    clearInterval(countdownTimer);

    holes.forEach(hole => {
        hole.classList.remove("active");
        hole.disabled = true;
    });

    activeHole = -1;

    message.textContent = `Game over! You scored ${score} 🎉`;

    startBtn.disabled = false;
    startBtn.textContent = "Play Again ♡";
}

// Start button
startBtn.addEventListener("click", startGame);

// Change difficulty during a game
difficulty.addEventListener("change", () => {
    if (gameRunning) {
        clearInterval(moleTimer);
        moleTimer = setInterval(showMole, Number(difficulty.value));
    }
});
