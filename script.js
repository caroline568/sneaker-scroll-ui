const track = document.querySelector('.carousel-track');
const leftBtn = document.querySelector('.arrow.left');
const rightBtn = document.querySelector('.arrow.right');

let scrollPosition = 0;
let isPaused = false;

function autoScroll() {
  if (!isPaused) {
    const scrollSpeed = 1.2; // pixels per frame
    const cardWidth = track.children[0].offsetWidth + 30; // include gap
    const totalCards = track.children.length;
    const maxScroll = cardWidth * totalCards - track.clientWidth;

    scrollPosition += scrollSpeed;

    if (scrollPosition >= maxScroll) {
      scrollPosition = 0;
    }

    track.style.transform = `translateX(-${scrollPosition}px)`;
  }

  requestAnimationFrame(autoScroll);
}

// Start auto scroll
autoScroll();

// Pause on hover
track.addEventListener('mouseenter', () => isPaused = true);
track.addEventListener('mouseleave', () => isPaused = false);

// Manual arrows
rightBtn.addEventListener('click', () => {
  const cardWidth = track.children[0].offsetWidth + 30;
  scrollPosition += cardWidth * 2; // move by 2 cards
  track.style.transform = `translateX(-${scrollPosition}px)`;
});

leftBtn.addEventListener('click', () => {
  const cardWidth = track.children[0].offsetWidth + 30;
  scrollPosition -= cardWidth * 2;
  if (scrollPosition < 0) scrollPosition = 0;
  track.style.transform = `translateX(-${scrollPosition}px)`;
});
