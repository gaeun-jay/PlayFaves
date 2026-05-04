// JQuery 사용해서 슬라이드 구현 
$(document).ready(function () {
    const images = [
      '../img/s1.jpg',
      '../img/s2.jpg',
      '../img/s3.jpg',
      '../img/s4.jpg'
    ];
    let currentIndex = 0;

    function changeBackground() {
      $('.section2').fadeOut(500, function () {
        $(this).css('background-image', `url(${images[currentIndex]})`).fadeIn(500);
      });
      currentIndex = (currentIndex + 1) % images.length;
    }

    // 3초 간격 슬라이드 이미지 변경
    setInterval(changeBackground, 3000);
    changeBackground();
  });