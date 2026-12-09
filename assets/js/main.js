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

const carousel = document.querySelector('[data-carousel]');

if (carousel) {
  const track = carousel.querySelector('[data-carousel-track]');
  const slides = [...carousel.querySelectorAll('[data-carousel-slide]')];
  const dots = [...carousel.querySelectorAll('[data-carousel-dot]')];
  const lightbox = carousel.querySelector('[data-lightbox]');
  const lightboxImage = carousel.querySelector('[data-lightbox-image]');
  const lightboxCaption = carousel.querySelector('[data-lightbox-caption]');
  let activeIndex = 0;

  const setActive = (index, scroll = false) => {
    activeIndex = (index + slides.length) % slides.length;
    dots.forEach((dot, dotIndex) => dot.setAttribute('aria-current', String(dotIndex === activeIndex)));
    if (scroll) slides[activeIndex].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  };

  carousel.querySelector('[data-carousel-prev]')?.addEventListener('click', () => setActive(activeIndex - 1, true));
  carousel.querySelector('[data-carousel-next]')?.addEventListener('click', () => setActive(activeIndex + 1, true));
  dots.forEach((dot, index) => dot.addEventListener('click', () => setActive(index, true)));

  track?.addEventListener('scroll', () => {
    const center = track.scrollLeft + track.clientWidth / 2;
    const closest = slides.reduce((best, slide, index) => Math.abs(slide.offsetLeft + slide.offsetWidth / 2 - center) < Math.abs(slides[best].offsetLeft + slides[best].offsetWidth / 2 - center) ? index : best, activeIndex);
    if (closest !== activeIndex) setActive(closest);
  }, { passive: true });

  carousel.querySelectorAll('[data-carousel-open]').forEach((button) => {
    button.addEventListener('click', () => {
      const image = button.querySelector('img');
      lightboxImage.src = image.currentSrc || image.src;
      lightboxImage.alt = image.alt;
      lightboxCaption.textContent = image.alt;
      lightbox.hidden = false;
      carousel.querySelector('[data-lightbox-close]')?.focus();
    });
  });

  const closeLightbox = () => { lightbox.hidden = true; lightboxImage.src = ''; };
  carousel.querySelector('[data-lightbox-close]')?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (event) => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && !lightbox.hidden) closeLightbox(); });
}
