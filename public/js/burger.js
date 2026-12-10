const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav__list');

if (burger && nav) {
  burger.addEventListener('click', () => {
    const expanded = burger.getAttribute('aria-expanded') === 'true';
    nav.classList.toggle('active');
    burger.setAttribute('aria-expanded', String(!expanded));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('active')) {
      nav.classList.remove('active');
      burger.setAttribute('aria-expanded', 'false');
      burger.focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) && !burger.contains(e.target) && nav.classList.contains('active')) {
      nav.classList.remove('active');
      burger.setAttribute('aria-expanded', 'false');
    }
  });
}