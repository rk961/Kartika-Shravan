const BASE_URL = "https://cute-sisters.free.beeceptor.com";


// ==============================
// API TESTING
// ==============================

async function callAPI(type) {

    const status = document.getElementById("status");

    const responseBox = document.getElementById("response");

    status.innerText = "⏳ Calling API...";

    responseBox.innerText = "";


    const startTime = performance.now();


    try {

        const response = await fetch(`${BASE_URL}/${type}`);


        const endTime = performance.now();

        const responseTime =
            Math.round(endTime - startTime);


        const data = await response.json();


        status.innerText =
            `✅ Status: ${response.status} | ⏱️ ${responseTime} ms`;


        responseBox.innerText =
            JSON.stringify(data, null, 2);


    } catch (error) {

        status.innerText = "❌ API Failed";

        responseBox.innerText =
            error.message;

    }

}



// ==============================
// ❤️ CLICKING GAME
// ==============================

let clickScore = 0;

let timeLeft = 20;

let gameTimer;

let gameRunning = false;



function startClickGame() {

    clickScore = 0;

    timeLeft = 20;

    gameRunning = true;


    document.getElementById("clickScore").innerText =
        clickScore;


    document.getElementById("timer").innerText =
        timeLeft;


    document.getElementById("gameResult").innerText =
        "";


    document.getElementById("startClickGame").style.display =
        "none";


    const heart =
        document.getElementById("heart");


    heart.style.display =
        "block";


    moveHeart();


    gameTimer = setInterval(() => {

        timeLeft--;


        document.getElementById("timer").innerText =
            timeLeft;


        if (timeLeft <= 0) {

            endClickGame();

        }

    }, 1000);

}



// HEART CLICK

function catchHeart() {

    if (!gameRunning) return;


    clickScore++;


    document.getElementById("clickScore").innerText =
        clickScore;


    moveHeart();

}



// MOVE HEART RANDOMLY

function moveHeart() {

    const area =
        document.getElementById("gameArea");


    const heart =
        document.getElementById("heart");


    const maxX =
        area.clientWidth - 60;


    const maxY =
        area.clientHeight - 60;


    const randomX =
        Math.floor(Math.random() * maxX);


    const randomY =
        Math.floor(Math.random() * maxY);


    heart.style.left =
        randomX + "px";


    heart.style.top =
        randomY + "px";

}



// GAME OVER

function endClickGame() {

    gameRunning = false;


    clearInterval(gameTimer);


    document.getElementById("heart").style.display =
        "none";


    const startButton =
        document.getElementById("startClickGame");


    startButton.style.display =
        "inline-block";


    startButton.innerText =
        "🔄 Play Again";


    let result;


    if (clickScore >= 25) {

        result =
            "👑 CLICK QUEEN! तू भारीच आहेस!";

    }

    else if (clickScore >= 15) {

        result =
            "🔥 Sister Click Master!";

    }

    else if (clickScore >= 8) {

        result =
            "😂 Not Bad Sister!";

    }

    else {

        result =
            "😭 Bhava जिंकला! Practice कर!";

    }


    document.getElementById("gameResult").innerHTML =

        `🏆 Final Score: ${clickScore}<br><br>${result}`;

}