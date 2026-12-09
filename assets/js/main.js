const header = document.querySelector('[data-header]');
const menuToggle = document.querySelector('[data-menu-toggle]');
const navigation = document.querySelector('[data-navigation]');
const backToTop = document.querySelector('[data-back-to-top]');

const setHeaderState = () => {
  header?.classList.toggle('is-scrolled', window.scrollY > 24);
  backToTop?.classList.toggle('is-visible', window.scrollY > 500);
};
setHeaderState();
window.addEventListener('scroll', setHeaderState, { passive: true });

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.querySelector('.sr-only').textContent = isOpen ? 'Abrir menu' : 'Fechar menu';
  navigation.classList.toggle('is-open', !isOpen);
});

navigation?.addEventListener('click', (event) => {
  if (event.target.matches('a') && navigation.classList.contains('is-open')) menuToggle.click();
});

backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

document.querySelector('[data-current-year]')?.replaceChildren(String(new Date().getFullYear()));
