const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('navigation');
const narrow = matchMedia('(max-width: 900px)');

function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  nav.toggleAttribute('data-collapsed', narrow.matches && !open);
}

function syncMenu() {
  toggle.hidden = !narrow.matches;
  setMenu(false);
}

syncMenu();
narrow.addEventListener('change', syncMenu);
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') === 'false'));
nav.addEventListener('click', event => {
  if (narrow.matches && event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});
document.querySelector('[data-year]').textContent = new Date().getFullYear();
