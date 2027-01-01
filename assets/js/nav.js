const header = document.querySelector('.site-header');
let lastY = window.scrollY;

window.addEventListener('scroll', () => {
  const y = Math.max(window.scrollY, 0);
  if (Math.abs(y - lastY) < 8) return; // ignore tiny movements

  const scrollingDown = y > lastY;
  header.classList.toggle('is-hidden', scrollingDown && y > header.offsetHeight);
  lastY = y;
}, { passive: true });