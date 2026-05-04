const menu = document.getElementById("menu");
const gameArea = document.getElementById("game-area");
const restartMenu = document.getElementById("restart-menu");
const startButton = document.getElementById("start-button");
const restartButton = document.getElementById("restart-button");
const greatSound = new Audio('sound/great.mp3'); //게임 성공 및 실패 오디오
const boomSound = new Audio('sound/boom.mp3');

const shape = document.getElementById("shape");
const shapeImg = shape.querySelector("img");
const numberOverlay = shape.querySelector(".number-overlay");
const message = document.getElementById("message");

// 이미지 경로 설정
const images = ["img/p1.png", "img/p2.png", "img/p3.png", "img/p4.png", "img/p5.png"];

let targetClicks = 0;
let clickCount = 0;
let timer = null;
let isGameRunning = false;
greatSound.volume = 0.5; // 0.0 ~ 1.0 -> 사운드 볼륨 조절 
boomSound.volume = 0.5; // 0.0 ~ 1.0

function debugState() {
    console.log("menu.classList:", menu.classList);
    console.log("gameArea.classList:", gameArea.classList);
    console.log("restartMenu.classList:", restartMenu.classList);
}

function getRandomNumber() {
    return Math.floor(Math.random() * 50) + 1;
}

function getRandomImage() {
    const randomIndex = Math.floor(Math.random() * images.length);
    return images[randomIndex];
}

function resetGame() {
    if (isGameRunning) return;

    isGameRunning = true;
    targetClicks = getRandomNumber();
    clickCount = 0;

    shapeImg.src = getRandomImage();
    shapeImg.classList.add("glow");
    shapeImg.style.filter = ""; // 필터 초기화

    numberOverlay.textContent = targetClicks;

    shape.style.transform = "scale(1)";
    clearTimeout(timer);
}

function showRestartMenu() {
    gameArea.classList.add("hidden");
    restartMenu.classList.remove("hidden");
    debugState();
}

function handleSuccess() {
    numberOverlay.textContent = "Great!";
    shapeImg.style.filter = "brightness(1.2) drop-shadow(0 0 15px rgba(0, 0, 255, 0.8))";
    greatSound.play(); // 성공 효과음 재생

    setTimeout(() => {
        shape.style.transform = "scale(0)";
        isGameRunning = false;
        showRestartMenu(); // Restart 메뉴 표시
    }, 2000); // 2초 -> 사운드 재생 시간에 맞췄음, 사운드 변경 시 변경해야 함
}

function handleFailure() {
    numberOverlay.textContent = "Boom";
    shapeImg.style.filter = "brightness(0.8) drop-shadow(0 0 15px rgba(255, 0, 0, 0.8))";
    boomSound.play(); // 실패 효과음 재생

    setTimeout(() => {
        isGameRunning = false;
        showRestartMenu(); // Restart 메뉴 표시
    }, 2000); // 이하 동일
}

shape.addEventListener("click", () => {
    if (!isGameRunning) return;

    clearTimeout(timer);

    clickCount++;

    shape.style.transform = "scale(0.9)";
    setTimeout(() => {
        shape.style.transform = "scale(1)";
    }, 100);

    const remainingClicks = targetClicks - clickCount;
    numberOverlay.textContent = remainingClicks;

    if (remainingClicks < 0) {
        handleFailure();
        return;
    }

    if (remainingClicks === 0) { //1초 뒤 성공 여부 판단
        timer = setTimeout(handleSuccess, 1000);
    }
});

// 게임 시작 버튼 클릭 여부 
startButton.addEventListener("click", () => {
    menu.classList.add("hidden");
    gameArea.classList.remove("hidden");
    restartMenu.classList.add("hidden"); // Restart 메뉴 숨김
    resetGame();
});

// Restart 버튼 클릭 여부
restartButton.addEventListener("click", () => {
    restartMenu.classList.add("hidden");
    gameArea.classList.remove("hidden");
    resetGame();
});
