'use strict';

document.getElementById('footer-year').textContent = new Date().getFullYear();
const dialog = document.getElementById('image-dialog');
const sticky = document.querySelector('.sticky-cta');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll('.zoom').forEach(button => {
  button.addEventListener('click', () => {
    dialog.querySelector('img').src = button.dataset.image;
    dialog.querySelector('img').alt = button.querySelector('img').alt;
    document.getElementById('image-dialog-title').textContent = button.querySelector('img').alt;
    dialog.showModal();
    document.body.classList.add('modal-open');
    updateSticky();
  });
});
dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  document.body.classList.remove('modal-open');
  updateSticky();
});
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});

document.querySelectorAll('.rail').forEach(rail => {
  const controls = [...document.querySelectorAll(`[data-rail="${rail.id}"]`)];
  const refresh = () => {
    const end = Math.max(0, rail.scrollWidth - rail.clientWidth);
    controls.forEach(button => {
      button.disabled = Number(button.dataset.direction) < 0 ? rail.scrollLeft < 2 : rail.scrollLeft >= end - 2;
    });
  };
  const move = direction => rail.scrollBy({
    left: direction * (rail.firstElementChild.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).gap)),
    behavior: reducedMotion ? 'instant' : 'smooth'
  });
  controls.forEach(button => button.addEventListener('click', () => move(Number(button.dataset.direction))));
  rail.addEventListener('keydown', event => {
    if (event.target !== rail || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    move(event.key === 'ArrowRight' ? 1 : -1);
  });
  rail.addEventListener('scroll', refresh, { passive: true });
  window.addEventListener('resize', refresh);
  refresh();
});

const heroActions = document.querySelector('.hero-actions');
const offers = document.getElementById('precos');
const footer = document.querySelector('footer');
function updateSticky() {
  const hero = heroActions.getBoundingClientRect();
  const price = offers.getBoundingClientRect();
  const end = footer.getBoundingClientRect();
  const offersVisible = price.top < window.innerHeight && price.bottom > 0;
  sticky.dataset.visible = String(hero.bottom < 0 && !offersVisible && end.top >= window.innerHeight && !dialog.open);
}
window.addEventListener('scroll', updateSticky, { passive: true });
window.addEventListener('resize', updateSticky);
updateSticky();
