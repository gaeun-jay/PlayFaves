const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const menu = document.getElementById('menu');
const restartMenu = document.getElementById('restart-menu');
const startButton = document.getElementById('start-button');
const restartButton = document.getElementById('restart-button');
const backButtons = document.querySelectorAll('#back-button');
const messageDisplay = document.querySelector('#restart-menu .message');
const greatSound = new Audio('sound/great.mp3');
const gameOverSound = new Audio('sound/game-over.mp3');

// 기본 캔버스 크기
const baseWidth = 800;
const baseHeight = 600;

// 스케일링 비율
let scaleX = 1;
let scaleY = 1;

// 게임 요소 정의
let currentRound = 1;
const totalRounds = 3;
let gameRunning = false;
let shape = null;
let gameVersion = null;
let currentGradient = null;
greatSound.volume = 0.5;    // 0.0 ~ 1.0 볼륨조절
gameOverSound.volume = 0.5; // 0.0 ~ 1.0

// 도형 정의
const shapes = ['circle', 'square', 'triangle', 'star', 'heart'];
let shapeSize = 30;
let targetSize = 100;
let position = { x: baseWidth / 2, y: baseHeight / 2 };

// 속도 
let speed = 2;
let velocity = { x: speed, y: speed };
let movementAxis = null;

// 도형 그라데이션 정의
const gradients = {
    purple: {
        colors: [
            { color: '#E9CDFF', stop: 0.2 },
            { color: '#8215ff', stop: 0.94 }
        ]
    },
    lime: {
        colors: [
            { color: '#FFFFFF', stop: 0.2 },
            { color: '#C4FF00', stop: 0.94 }
        ]
    }
};

// 윈도우 크기 변화에 맞게 게임 캔버스 변경
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    scaleX = canvas.width / baseWidth;
    scaleY = canvas.height / baseHeight;
}

// 랜덤 도형 및 게임 버전(채우기 vs 모양에 맞추기) 선택
function getRandomShape() {
    return shapes[Math.floor(Math.random() * shapes.length)];
}

function getRandomGameVersion() {
    return Math.random() > 0.5 ? 1 : 2;
}

// 랜덤 그라데이션 선택
function getRandomGradient() {
    const gradientsList = [gradients.purple, gradients.lime];
    return gradientsList[Math.floor(Math.random() * gradientsList.length)];
}

// 도형 생성
function drawShape(type, x, y, size, gradient = currentGradient, outline = false) {
    ctx.beginPath();

    if (outline) {
        ctx.strokeStyle = '#FFFFFF';
        ctx.shadowColor = '#FFFFFF';
        ctx.shadowBlur = 10;
        ctx.lineWidth = 3;
    } else {
        if (gradient && gradient.colors) {
            const gradientFill = ctx.createLinearGradient(
                x * scaleX,
                (y - size / 2) * scaleY,
                x * scaleX,
                (y + size / 2) * scaleY
            );
            gradient.colors.forEach(({ color, stop }) => {
                gradientFill.addColorStop(stop, color);
            });
            ctx.fillStyle = gradientFill;
        } else {
            ctx.fillStyle = 'purple';
        }

        ctx.shadowColor = 'transparent';
        ctx.shadowBlur = 0;
    }

    // 크기 조절: 600px 이하면 200px, 초과면 300px -> 모바일용
    const baseShapeSize = window.innerWidth > 600 ? 300 : 200;
    const scaledSize = (size / 100) * baseShapeSize * Math.min(scaleX, scaleY);

    switch (type) {
        case 'circle':
            ctx.arc(x * scaleX, y * scaleY, scaledSize / 2, 0, Math.PI * 2);
            break;
        case 'square':
            const halfSize = scaledSize / 2;
            ctx.rect(
                x * scaleX - halfSize,  
                y * scaleY - halfSize,  
                scaledSize,             
                scaledSize              
            );
            break;
        case 'triangle':
            ctx.moveTo(x * scaleX, (y - scaledSize / 2) * scaleY);
            ctx.lineTo((x - scaledSize / 2) * scaleX, (y + scaledSize / 2) * scaleY);
            ctx.lineTo((x + scaledSize / 2) * scaleX, (y + scaledSize / 2) * scaleY);
            ctx.closePath();
            break;
        case 'star':
            const outerRadius = scaledSize / 2;
            const innerRadius = scaledSize * 0.2;
            for (let i = 0; i < 10; i++) {
                const radius = i % 2 === 0 ? outerRadius : innerRadius;
                const angle = (Math.PI / 5) * i;
                const px = x * scaleX + radius * Math.cos(angle);
                const py = y * scaleY + radius * Math.sin(angle);

                if (i === 0) {
                    ctx.moveTo(px, py);
                } else {
                    ctx.lineTo(px, py);
                }
            }
            ctx.closePath();
            break;
        case 'heart':
            const width = scaledSize * 1.2;
            const height = scaledSize * 1.0;

            ctx.moveTo(x * scaleX, (y - height * 0.2) * scaleY);
            ctx.bezierCurveTo(
                x * scaleX - width * 0.6, (y - height * 0.5) * scaleY,
                x * scaleX - width * 0.6, (y + height * 0.1) * scaleY,
                x * scaleX, (y + height * 0.5) * scaleY
            );

            ctx.moveTo(x * scaleX, (y - height * 0.2) * scaleY);
            ctx.bezierCurveTo(
                x * scaleX + width * 0.6, (y - height * 0.5) * scaleY,
                x * scaleX + width * 0.6, (y + height * 0.1) * scaleY,
                x * scaleX, (y + height * 0.5) * scaleY
            );
            break;
    }

    if (outline) {
        ctx.stroke();
    } else {
        ctx.fill();
    }
}

// 게임 시작
function startGame() {
    menu.classList.add('hidden');
    restartMenu.classList.add('hidden');
    canvas.classList.remove('hidden');
    gameRunning = true;
    currentRound = 1;
    startRound();
}

// 라운드 시작
function startRound() {
    if (currentRound > totalRounds) {
        endGame('You Win!');
        return;
    }

    shape = getRandomShape();
    gameVersion = getRandomGameVersion();
    shapeSize = 30;
    position = { x: baseWidth / 2, y: baseHeight / 2 };
    currentGradient = getRandomGradient();

    velocity = {
        x: Math.random() > 0.5 ? speed : -speed,
        y: Math.random() > 0.5 ? speed : -speed,
    };
    movementAxis = Math.random() > 0.5 ? 'horizontal' : 'vertical';

    gameLoop();
}


function gameLoop() {
    if (!gameRunning) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (gameVersion === 1) {
        drawShape(shape, position.x, position.y, targetSize, 'transparent', true);

        if (shapeSize > targetSize * 1.5) {
            endGame('You Lose!');
            return;
        }

        shapeSize += 0.1 * speed;
        drawShape(shape, position.x, position.y, shapeSize);
    } else if (gameVersion === 2) {
        if (movementAxis === 'horizontal') {
            position.x += velocity.x;
            if (position.x < 0 || position.x > baseWidth) velocity.x *= -1;
        } else {
            position.y += velocity.y;
            if (position.y < 0 || position.y > baseHeight) velocity.y *= -1;
        }

        drawShape(shape, position.x, position.y, targetSize);
        drawShape(shape, baseWidth / 2, baseHeight / 2, targetSize, 'transparent', true);
    }

    requestAnimationFrame(gameLoop);
}

// 게임 종료
function endGame(message) {
    gameRunning = false;
    if (messageDisplay) messageDisplay.textContent = message;
    
    // 게임 성공 실패에 따른 사운드 재생
    if (message === 'You Win!') {
        greatSound.play();
    } else if (message === 'You Lose!') {
        gameOverSound.play();
    }
    
    canvas.classList.add('hidden');
    restartMenu.classList.remove('hidden');
}
 
canvas.addEventListener('click', () => {
    if (!gameRunning) return;

    if (gameVersion === 1) {
        if (Math.abs(shapeSize - targetSize) <= 5) {
            currentRound++;
            startRound();
        } else {
            endGame('You Lose!');
        }
    } else if (gameVersion === 2) {
        const dx = position.x - baseWidth / 2;
        const dy = position.y - baseHeight / 2;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance <= 10) {
            currentRound++;
            startRound();
        } else {
            endGame('You Lose!');
        }
    }
});

startButton.addEventListener('click', startGame);
restartButton.addEventListener('click', startGame);
backButtons.forEach(button => {
    button.addEventListener('click', () => history.back());
});

// 초기화
resizeCanvas();
window.addEventListener('resize', resizeCanvas);
canvas.classList.add('hidden');
menu.classList.remove('hidden');
restartMenu.classList.add('hidden');