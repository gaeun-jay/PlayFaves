const gameArea = document.getElementById("game-area");
const menu = document.getElementById("menu");
const startButton = document.getElementById("start-button");
const scoreDisplay = document.getElementById("score");
const restartMenu = document.getElementById("restart-menu");
const restartButton = document.getElementById("restart-button");
const backButtons = document.querySelectorAll('#back-button');
const messageDisplay = document.querySelector('#restart-menu p');
const greatSound = new Audio('sound/great.mp3');
const gameOverSound = new Audio('sound/game-over.mp3');

let blocks = [];
let currentBlock = null;
let currentScore = 0;
let gameRunning = false;
let animationFrameId = null;
let lastTimestamp = 0;
const FPS = 60;
const frameInterval = 1000 / FPS;

// 화면 크기에 따른 설정을 상수로 정의 -> 오류 안 나게..
const BLOCK_CONFIG = {
    desktop: {
        width: 200,
        height: 70,
        speed: 5
    },
    mobile: {
        width: 70,
        height: 70,
        speed: 3
    }
};

// 현재 화면 크기에 따른 블록 설정 가져오기
function getCurrentBlockConfig() {
    return window.innerWidth <= 600 ? BLOCK_CONFIG.mobile : BLOCK_CONFIG.desktop;
}

function initializeGame() {
    gameArea.classList.add('hidden');
    menu.classList.remove('hidden');
    restartMenu.classList.add('hidden');
    
    // 게임 영역 크기 초기화
    updateGameAreaDimensions();
}

function updateGameAreaDimensions() {
    const blockConfig = getCurrentBlockConfig();
    maxRight = gameArea.offsetWidth - blockConfig.width;
    direction = blockConfig.speed * (Math.random() > 0.5 ? 1 : -1); // 랜덤한 초기 방향
}

function startGame() {
    blocks = [];
    currentScore = 0;
    scoreDisplay.textContent = currentScore;
    
    // 기존 블록 제거
    const blocksContainer = gameArea.querySelectorAll('.block');
    blocksContainer.forEach(block => block.remove());
    
    menu.classList.add('hidden');
    restartMenu.classList.add('hidden');
    gameArea.classList.remove('hidden');
    gameRunning = true;

    updateGameAreaDimensions();
    createMovingBlock();
}

function createMovingBlock() {
    const blockConfig = getCurrentBlockConfig();
    const movingBlock = document.createElement("div");
    movingBlock.classList.add("block");
    
    // 블록 크기 설정
    movingBlock.style.width = `${blockConfig.width}px`;
    movingBlock.style.height = `${blockConfig.height}px`;
    
    // 시작 위치 설정 (랜덤)
    const startX = Math.random() > 0.5 ? 0 : maxRight;
    movingBlock.style.left = `${startX}px`;
    movingBlock.style.top = "0px";
    
    gameArea.appendChild(movingBlock);
    currentBlock = { 
        x: startX, 
        element: movingBlock,
        lastUpdate: performance.now()
    };

    // requestAnimationFrame 사용하여 움직임 최적화
    animateBlock();
}

function animateBlock(timestamp) {
    if (!gameRunning) return;
    
    if (!lastTimestamp) lastTimestamp = timestamp;
    const elapsed = timestamp - lastTimestamp;

    if (elapsed >= frameInterval) {
        const blockConfig = getCurrentBlockConfig();
        
        currentBlock.x += direction;
        
        // 경계 확인 및 방향 전환 -> 오른쪽에 가까우면 오른쪽, 왼쪽에 가까우면 왼쪽으로 설정해서 재미요소 추가
        if (currentBlock.x <= 0) {
            currentBlock.x = 0;
            direction = Math.abs(direction);
        } else if (currentBlock.x >= maxRight) {
            currentBlock.x = maxRight;
            direction = -Math.abs(direction);
        }
        
        currentBlock.element.style.left = `${currentBlock.x}px`;
        lastTimestamp = timestamp;
    }
    
    animationFrameId = requestAnimationFrame(animateBlock);
}

function animateDrop() {
    if (!gameRunning) return;
    
    cancelAnimationFrame(animationFrameId);
    const blockConfig = getCurrentBlockConfig();
    let y = 0;
    const targetY = window.innerHeight - (blocks.length + 1) * blockConfig.height;
    
    function drop(timestamp) {
        if (!lastTimestamp) lastTimestamp = timestamp;
        const elapsed = timestamp - lastTimestamp;
        
        if (elapsed >= frameInterval) {
            y += 10; // 떨어지는 속도
            if (y >= targetY) {
                currentBlock.element.style.top = `${targetY}px`;
                checkPlacement(targetY);
                return;
            }
            currentBlock.element.style.top = `${y}px`;
            lastTimestamp = timestamp;
        }
        
        requestAnimationFrame(drop);
    }
    
    requestAnimationFrame(drop);
}

function checkPlacement(targetY) {
    const blockConfig = getCurrentBlockConfig();
    const lastBlock = blocks.length > 0 ? blocks[blocks.length - 1] : null;
    const maxAllowedOffset = blockConfig.width / 2;
    const overlap = lastBlock ? Math.abs(currentBlock.x - lastBlock.x) : 0;

    if (lastBlock && overlap > maxAllowedOffset) {
        endGame('You Lose!');
        return;
    }

    blocks.push({ x: currentBlock.x, y: targetY, element: currentBlock.element });
    currentScore++;
    scoreDisplay.textContent = currentScore;

    if (currentScore === 10) {
        endGame('You Win!');
    } else {
        createMovingBlock();
    }
}

function endGame(message) {
    gameRunning = false;
    cancelAnimationFrame(animationFrameId);
    
    if (message === 'You Win!') {
        greatSound.play();
    } else {
        gameOverSound.play();
    }
    
    messageDisplay.textContent = message;
    gameArea.classList.add('hidden');
    restartMenu.classList.remove('hidden');
}

// 이벤트
window.addEventListener("resize", updateGameAreaDimensions);

gameArea.addEventListener("click", () => {
    if (gameRunning && currentBlock) {
        animateDrop();
    }
});

startButton.addEventListener('click', startGame);
restartButton.addEventListener('click', startGame);
backButtons.forEach(button => {
    button.addEventListener('click', () => history.back());
});

window.addEventListener('load', initializeGame);