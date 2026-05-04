document.addEventListener('DOMContentLoaded', () => {
    // DOM 요소 가져오기 및 이벤트 리스너 설정
    const menu = document.getElementById('menu');
    const gameArea = document.getElementById('game-area');
    const gameOver = document.getElementById('game-over');
    const wordDisplay = document.getElementById('word-display');
    const wordInput = document.getElementById('word-input');
    const timeDisplay = document.getElementById('time');
    const accuracyDisplay = document.getElementById('accuracy');
    const progressBar = document.getElementById('progress');
    const finalTimeDisplay = document.getElementById('final-time');
    const finalAccuracyDisplay = document.getElementById('final-accuracy');
    const finishSound = new Audio('sound/finish.mp3');

    // 게임 설정
    const WORD_COUNT = 15;
    const words = [
        "int", "string", "vector", "array", "iostream",
        "cout", "cin", "endl", "bool", "return",
        "class", "namespace", "public", "private", "protected",
        "template", "function", "virtual", "override", "static",
        "sizeof", "auto", "nullptr", "if", "else",
        "for", "while", "do", "switch", "case"
    ];

    // 게임 상태
    let currentWord = "";
    let wordIndex = 0;
    let startTime;
    let totalWords = 0;
    let correctWords = 0;
    let gameWords = [];
    let statsInterval;

    // 시간 초기화 함수
    function formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;
        return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    }

    // 게임 초기화
    function initGame() {
        gameWords = [...words]
            .sort(() => Math.random() - 0.5)
            .slice(0, WORD_COUNT);

        wordIndex = 0;
        totalWords = 0;
        correctWords = 0;
        startTime = null;

        currentWord = gameWords[0];
        wordDisplay.textContent = currentWord;
        wordInput.value = "";

        updateProgress();

        if (statsInterval) {
            clearInterval(statsInterval);
        }

        timeDisplay.textContent = '0:00';
        accuracyDisplay.textContent = '100';
    }

    // 게임 시작
    function startGame() {
        menu.classList.add('hidden');
        gameArea.classList.remove('hidden');
        gameOver.classList.add('hidden');

        initGame();
        wordInput.focus();
    }

    // 게임 종료
    function endGame() {
        clearInterval(statsInterval);
        gameArea.classList.add('hidden');
        gameOver.classList.remove('hidden');

        const finalTime = Math.round((Date.now() - startTime) / 1000);
        const finalAccuracy = calculateAccuracy();

        finalTimeDisplay.textContent = formatTime(finalTime);
        finalAccuracyDisplay.textContent = finalAccuracy;

        fetch('update_score.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                time: finalTime,
                accuracy: finalAccuracy
            }),
        })
            .then(response => {
                if (!response.ok) {
                    return response.json().then(errData => {
                        throw new Error(`HTTP error! status: ${response.status}, details: ${JSON.stringify(errData)}`);
                    });
                }
                return response.json();
            })
            .then(data => {
                console.log('Server response:', data);
            })
            .catch(error => {
                console.error('Error updating score:', error);
            });
        
    }

    // 정확도 계산
    function calculateAccuracy() {
        if (totalWords === 0) return 100;
        return Math.round((correctWords / totalWords) * 100);
    }

    // 진행 상황 업데이트
    function updateProgress() {
        const progress = (wordIndex / WORD_COUNT) * 100;
        progressBar.style.width = `${progress}%`;
    }

    // 통계 업데이트
    function updateStats() {
        const currentTime = Math.round((Date.now() - startTime) / 1000);
        timeDisplay.textContent = formatTime(currentTime);
        accuracyDisplay.textContent = calculateAccuracy();
    }

    function handleBackButton() {
        if (statsInterval) {
            clearInterval(statsInterval);
        }
        history.back();
    }

    // 타이핑 처리 부분
    wordInput.addEventListener('input', () => {
        if (!startTime) {
            startTime = Date.now();
            statsInterval = setInterval(updateStats, 1000);
        }

        const inputValue = wordInput.value;

        if (inputValue.endsWith(' ') || inputValue.endsWith('\n')) {
            const typedWord = inputValue.trim();
            totalWords++;

            if (typedWord === currentWord) {
                correctWords++;
            }

            wordInput.value = "";
            wordIndex++;

            if (wordIndex === WORD_COUNT) {
                finishSound.play();  // 모든 단어를 입력 완료했을 때 소리 재생
                endGame();
            } else {
                currentWord = gameWords[wordIndex];
                wordDisplay.textContent = currentWord;
                updateProgress();
            }
        }
    });

    // 버튼 이벤트 리스너 설정
    document.getElementById('start-button').addEventListener('click', startGame);
    document.getElementById('restart-button').addEventListener('click', startGame);
    document.getElementById('back-button').addEventListener('click', handleBackButton);
});
