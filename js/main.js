// 원래 페이지 들어가기만 해도 자동 재생되게끔 설정해 놓았는데 디버깅 중에 브라우저에서 자동 재생을 제한해 놓은 것을 알게 되어서 클릭 등의 사용자 이벤트가 있을 경우 재생하게끔 변경함

const backgroundMusic = new Audio('sound/back.mp3');
backgroundMusic.loop = true;
backgroundMusic.volume = 0.3;

let hasInteracted = false;

function playBackgroundMusic() {
    if (!hasInteracted) return;
    
    backgroundMusic.play().catch(function(error) {
        console.log("음악 재생 중 오류 발생:", error);
    });
}

// 사용자 이벤트 감지
function handleFirstInteraction() {
    hasInteracted = true;
    playBackgroundMusic();
    // 이벤트 리스너 제거
    document.removeEventListener('click', handleFirstInteraction);
    document.removeEventListener('keydown', handleFirstInteraction);
    document.removeEventListener('touchstart', handleFirstInteraction);
}

// 사용자 상호작용 이벤트 리스너 추가
document.addEventListener('click', handleFirstInteraction);
document.addEventListener('keydown', handleFirstInteraction);
document.addEventListener('touchstart', handleFirstInteraction);

// 페이지 숨김/표시될 때 음악 제어
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        backgroundMusic.pause();
    } else if (hasInteracted) {
        playBackgroundMusic();
    }
});

// 페이지 언로드 시 음악 정지
window.addEventListener('beforeunload', function() {
    backgroundMusic.pause();
    backgroundMusic.currentTime = 0;
});