
/* =========================================
   ROCK PAPER SCISSORS
   PLAYER VS COMPUTER
   3 SECOND COUNTDOWN GAME
========================================= */


// GAME VARIABLES

let playerScore = 0;

let computerScore = 0;

let gameInProgress = false;

let countdownTimer = null;


// AVAILABLE CHOICES

const choices = ["rock", "paper", "scissors"];


// COUNTDOWN ANIMATION DATA

const countdownChoices = {

    3: {
        emoji: "✊",
        name: "ROCK"
    },

    2: {
        emoji: "✋",
        name: "PAPER"
    },

    1: {
        emoji: "✌️",
        name: "SCISSORS"
    }

};


/* =========================================
   START GAME
========================================= */

function playGame(playerChoice) {

    // Prevent clicking multiple times

    if (gameInProgress) {
        return;
    }

    gameInProgress = true;


    // Disable buttons during countdown

    setButtonsDisabled(true);


    // Display player selection

    document.getElementById("player-choice").textContent =
        "Your choice: " + capitalize(playerChoice);


    // Waiting for computer

    document.getElementById("computer-choice").textContent =
        "Computer's choice: Waiting...";


    // Initial result message

    document.getElementById("result").textContent =
        "Get ready!";


    // Begin countdown

    startCountdown(3, playerChoice);

}


/* =========================================
   COUNTDOWN ANIMATION
========================================= */

function startCountdown(number, playerChoice) {

    const icon =
        document.getElementById("countdown-icon");

    const countdownNumber =
        document.getElementById("countdown-number");

    const countdownText =
        document.getElementById("countdown-text");


    // Get current countdown item

    const current = countdownChoices[number];


    // Display emoji

    icon.textContent = current.emoji;


    // Display number and name

    countdownNumber.textContent =
        number + " - " + current.name;


    // Display message

    countdownText.textContent =
        "Get ready...";


    // Restart animation

    icon.classList.remove("countdown-animate");

    void icon.offsetWidth;

    icon.classList.add("countdown-animate");


    // Continue countdown

    if (number > 1) {

        countdownTimer = setTimeout(function () {

            startCountdown(number - 1, playerChoice);

        }, 1000);

    }

    else {

        // Finish after the first-second scissors display

        countdownTimer = setTimeout(function () {

            finishGame(playerChoice);

        }, 1000);

    }

}


/* =========================================
   FINISH GAME
========================================= */

function finishGame(playerChoice) {

    // Computer randomly chooses

    const randomIndex =
        Math.floor(Math.random() * choices.length);

    const computerChoice =
        choices[randomIndex];


    let result = "";


    // CHECK DRAW

    if (playerChoice === computerChoice) {

        result = "IT'S A DRAW!";

    }


    // CHECK PLAYER WIN

    else if (

        (playerChoice === "rock" &&
         computerChoice === "scissors") ||

        (playerChoice === "paper" &&
         computerChoice === "rock") ||

        (playerChoice === "scissors" &&
         computerChoice === "paper")

    ) {

        result = "YOU WIN!";

        playerScore++;

    }


    // COMPUTER WIN

    else {

        result = "COMPUTER WINS!";

        computerScore++;

    }


    // DISPLAY COMPUTER CHOICE

    document.getElementById("computer-choice").textContent =
        "Computer's choice: " + capitalize(computerChoice);


    // DISPLAY RESULT

    document.getElementById("result").textContent =
        result;


    // UPDATE SCORES

    document.getElementById("player-score").textContent =
        playerScore;

    document.getElementById("computer-score").textContent =
        computerScore;


    // UPDATE COUNTDOWN DISPLAY

    document.getElementById("countdown-icon").textContent =
        "🎮";

    document.getElementById("countdown-number").textContent =
        "ROUND COMPLETE!";

    document.getElementById("countdown-text").textContent =
        "Choose again to play another round.";


    // ENABLE BUTTONS AGAIN

    gameInProgress = false;

    setButtonsDisabled(false);

}


/* =========================================
   ENABLE / DISABLE BUTTONS
========================================= */

function setButtonsDisabled(disabled) {

    const buttons =
        document.querySelectorAll(".choice-btn");


    buttons.forEach(function(button) {

        button.disabled = disabled;

    });

}


/* =========================================
   CAPITALIZE FIRST LETTER
========================================= */

function capitalize(word) {

    return word.charAt(0).toUpperCase() +
        word.slice(1);

}


/* =========================================
   RESET GAME
========================================= */

function resetGame() {

    // Stop any active countdown

    clearTimeout(countdownTimer);


    // Reset game status

    gameInProgress = false;


    // Reset scores

    playerScore = 0;

    computerScore = 0;


    // Update scoreboard

    document.getElementById("player-score").textContent =
        0;

    document.getElementById("computer-score").textContent =
        0;


    // Reset player choice

    document.getElementById("player-choice").textContent =
        "Your choice: -";


    // Reset computer choice

    document.getElementById("computer-choice").textContent =
        "Computer's choice: -";


    // Reset result

    document.getElementById("result").textContent =
        "Make your first move!";


    // Reset countdown

    document.getElementById("countdown-icon").textContent =
        "🎮";

    document.getElementById("countdown-number").textContent =
        "READY?";

    document.getElementById("countdown-text").textContent =
        "Choose your move to begin!";


    // Enable all buttons

    setButtonsDisabled(false);

}
