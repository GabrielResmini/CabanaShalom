const header = document.querySelector('[data-header]');
const menuToggle = document.querySelector('[data-menu-toggle]');
const navigation = document.querySelector('[data-navigation]');
const backToTop = document.querySelector('[data-back-to-top]');
const whatsappUrl = document.querySelector('.whatsapp-float')?.href;

if (whatsappUrl) document.querySelectorAll('a[href^="https://wa.me/5549999288001"]').forEach((link) => { link.href = whatsappUrl; });
const conversion = document.querySelector('.experience-closing');

if (conversion) {
  conversion.classList.add('experience-closing--final');
  document.querySelector('main')?.append(conversion);
}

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

const gallery = document.querySelector('[data-gallery]');

if (gallery) {
  const galleryButtons = [...gallery.querySelectorAll('[data-gallery-open]')];
  const galleryLightbox = gallery.querySelector('[data-gallery-lightbox]');
  const galleryImage = gallery.querySelector('[data-gallery-lightbox-image]');
  const galleryCaption = gallery.querySelector('[data-gallery-lightbox-caption]');
  const closeGallery = gallery.querySelector('[data-gallery-close]');
  let galleryIndex = 0;
  let galleryTrigger;
  let touchStartX = 0;

  const showGalleryImage = (index) => {
    galleryIndex = (index + galleryButtons.length) % galleryButtons.length;
    const image = galleryButtons[galleryIndex].querySelector('img');
    galleryImage.src = image.currentSrc || image.src;
    galleryImage.alt = image.alt;
    galleryCaption.textContent = `${galleryIndex + 1} / ${galleryButtons.length} · ${image.alt}`;
  };
  const openGallery = (index) => {
    galleryTrigger = galleryButtons[index];
    showGalleryImage(index);
    galleryLightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    closeGallery.focus();
  };
  const hideGallery = () => {
    galleryLightbox.hidden = true;
    galleryImage.src = '';
    document.body.style.overflow = '';
    galleryTrigger?.focus();
  };

  galleryButtons.forEach((button, index) => button.addEventListener('click', () => openGallery(index)));
  closeGallery?.addEventListener('click', hideGallery);
  gallery.querySelector('[data-gallery-prev]')?.addEventListener('click', () => showGalleryImage(galleryIndex - 1));
  gallery.querySelector('[data-gallery-next]')?.addEventListener('click', () => showGalleryImage(galleryIndex + 1));
  galleryLightbox?.addEventListener('click', (event) => { if (event.target === galleryLightbox) hideGallery(); });
  galleryLightbox?.addEventListener('touchstart', (event) => { touchStartX = event.changedTouches[0].screenX; }, { passive: true });
  galleryLightbox?.addEventListener('touchend', (event) => { const delta = event.changedTouches[0].screenX - touchStartX; if (Math.abs(delta) > 45) showGalleryImage(galleryIndex + (delta > 0 ? -1 : 1)); }, { passive: true });
  document.addEventListener('keydown', (event) => {
    if (galleryLightbox.hidden) return;
    if (event.key === 'Escape') hideGallery();
    if (event.key === 'ArrowLeft') showGalleryImage(galleryIndex - 1);
    if (event.key === 'ArrowRight') showGalleryImage(galleryIndex + 1);
  });
}
