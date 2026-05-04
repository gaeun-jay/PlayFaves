const $sky = document.querySelector(".sky");

// 브라우저 창 크기에 따른 별 생성
window.onresize = () => {
  makeStars();
}

const makeStars = () => {
  // 별 생성 면적을 가로 2배, 세로 2배로 확장
  const expandedWidth = window.innerWidth * 2;
  const expandedHeight = window.innerHeight * 2;

  // 생성할 별 개수
  const starCount = 800; // 원하는 개수로 설정

  // 랜덤한 X 위치 값 (가로 확장 영역 포함)
  const getRandomX = () => Math.random() * expandedWidth;

  // 랜덤한 Y 위치 값 (세로 확장 영역 포함)
  const getRandomY = () => Math.random() * expandedHeight;

  // 랜덤한 크기 (circle는 반지름이 크기)
  const randomRadius = () => Math.random() * 0.9 + 0.7;

  // SVG 크기 확장
  $sky.style.width = `${expandedWidth}px`;
  $sky.style.height = `${expandedHeight}px`;

  const htmlDummy = new Array(starCount).fill().map(() => {
    return `<circle class='star'
        cx=${getRandomX()}
        cy=${getRandomY()}
        r=${randomRadius()}
        className="star" />`
  }).join('');

  $sky.innerHTML = htmlDummy;
}

window.onload = () => {
  makeStars();
}
