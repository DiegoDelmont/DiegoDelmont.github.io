const items = [...document.querySelectorAll('.art-item')];
const lightbox = document.querySelector('.lightbox');
const bigImage = lightbox.querySelector('img');
let current = 0;

function show(index) {
  current = (index + items.length) % items.length; // wraps around at both ends
  bigImage.src = items[current].href;
  bigImage.alt = items[current].querySelector('img').alt;
}

items.forEach((item, index) => {
  item.addEventListener('click', (event) => {
    event.preventDefault();
    show(index);
    lightbox.showModal();
  });
});

lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.querySelector('.lightbox-prev').addEventListener('click', () => show(current - 1));
lightbox.querySelector('.lightbox-next').addEventListener('click', () => show(current + 1));

// clicking the dark area around the image closes it
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.close();
});

lightbox.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') show(current - 1);
  if (event.key === 'ArrowRight') show(current + 1);
});