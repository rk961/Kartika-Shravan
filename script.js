const intro = document.getElementById("intro");
const content = document.getElementById("content");

const startBtn = document.getElementById("startBtn");
const gameArea = document.getElementById("gameArea");
const balloonArea = document.getElementById("balloonArea");

const scoreText = document.getElementById("score");
const timeText = document.getElementById("time");
const gameResult = document.getElementById("gameResult");

let score = 0;
let timeLeft = 30;
let gameRunning = false;

let gameTimer;
let balloonTimer;


function openMessage() {

    intro.style.display = "none";

    content.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


startBtn.addEventListener("click", startGame);


function startGame() {

    score = 0;
    timeLeft = 30;
    gameRunning = true;

    scoreText.innerText = score;
    timeText.innerText = timeLeft;

    startBtn.classList.add("hidden");
    gameResult.classList.add("hidden");

    balloonArea.innerHTML = "";
    gameArea.classList.remove("hidden");


    gameTimer = setInterval(() => {

        timeLeft--;

        timeText.innerText = timeLeft;

        if (timeLeft <= 0) {
            endGame(false);
        }

    }, 1000);


    balloonTimer = setInterval(() => {

        if (gameRunning) {
            createBalloon();
        }

    }, 700);

}


function createBalloon() {

    const balloon = document.createElement("div");

    balloon.classList.add("balloon");


    const random = Math.random();


    /* 80% Love balloons, 20% Bomb */

    if (random < 0.8) {

        balloon.innerText =
            Math.random() < 0.5 ? "❤️" : "💖";

        balloon.dataset.type = "love";

    } else {

        balloon.innerText = "💣";

        balloon.dataset.type = "bomb";
    }


    const maxLeft =
        balloonArea.clientWidth - 65;

    balloon.style.left =
        Math.random() * maxLeft + "px";


    const duration =
        4 + Math.random() * 3;

    balloon.style.animationDuration =
        duration + "s";


    balloon.addEventListener("click", function () {

        if (!gameRunning) return;


        if (balloon.dataset.type === "love") {

            score++;

            scoreText.innerText = score;

            balloon.style.transform =
                "scale(1.8)";

            balloon.style.opacity = "0";

            setTimeout(() => {
                balloon.remove();
            }, 150);


        } else {

            endGame(true);
        }

    });


    balloonArea.appendChild(balloon);


    setTimeout(() => {

        if (balloon.parentNode) {
            balloon.remove();
        }

    }, duration * 1000);

}


function endGame(hitBomb) {

    if (!gameRunning) return;

    gameRunning = false;

    clearInterval(gameTimer);
    clearInterval(balloonTimer);

    gameArea.classList.add("hidden");

    gameResult.classList.remove("hidden");


    if (hitBomb) {

        gameResult.innerHTML = `
            💣😂 अरेरे श्रवण! Bomb ला touch केलंस!<br>
            Kartika म्हणते: <b>"गेम सोड... आधी मला सांभाळ!"</b> 😜❤️
            <br><br>
            Final Score: <b>${score}</b> ❤️
        `;

    } else {

        let message = "";

        if (score >= 25) {

            message =
                `🏆🔥 वाह! तू तर Love Master निघालास! 😂❤️`;

        } else if (score >= 15) {

            message =
                `😎❤️ मस्त! Kartika खुश होईल बहुतेक!`;

        } else {

            message =
                `😂 अजून practice करावी लागेल भावा!`;
        }


        gameResult.innerHTML = `
            ⏰ Time Up!<br><br>

            ${message}

            <br><br>

            तू <b>${score}</b> Love Balloons फोडलेस! ❤️🎈

            <br><br>

            आणि शेवटी Kartika कडून एवढंच...<br>
            <b>"Game मध्ये score कितीही असो, माझ्यासाठी तू कायम special आहेस." ❤️</b>
        `;
    }


    startBtn.innerText = "पुन्हा खेळ 😜";
    startBtn.classList.remove("hidden");
}
