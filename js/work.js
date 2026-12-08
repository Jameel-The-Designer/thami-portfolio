document.addEventListener('DOMContentLoaded', () => {

  // ===== BACK TO HOME BUTTON =====
  const strip = document.querySelector('.work-cat-strip');
  if (strip) {
    const homeBtn = document.createElement('a');
    homeBtn.href = '/';
    homeBtn.className = 'work-back-home';
    homeBtn.setAttribute('aria-label', 'Back to home');
    homeBtn.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M8 2L2 8l6 6M2 8h12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      Home
    `;
    strip.insertAdjacentElement('beforebegin', homeBtn);
  }

  // ===== PROJECT CARD ACCORDION =====
  document.querySelectorAll('.project-card__toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.project-card');
      const detail = card.querySelector('.project-card__detail');
      const icon = btn.querySelector('.project-card__expand-icon');
      const isOpen = card.classList.contains('is-open');

      if (!isOpen) {
        card.classList.add('is-open');
        detail.style.maxHeight = detail.scrollHeight + 'px';
        if (icon) icon.textContent = '\u2212';
      } else {
        card.classList.remove('is-open');
        detail.style.maxHeight = '0';
        if (icon) icon.textContent = '+';
      }
    });
  });

  // ===== WEB DEV SHOW / HIDE TOGGLE =====
  const webdevBtn = document.getElementById('webdevToggleBtn');
  const webdevList = document.getElementById('webdevList');
  if (webdevBtn && webdevList) {
    webdevBtn.addEventListener('click', () => {
      const isOpen = webdevList.classList.toggle('is-open');
      webdevBtn.textContent = isOpen ? 'Hide' : 'Show';
    });
  }

  // ===== LIGHTBOX =====
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.setAttribute('aria-hidden', 'true');
  lb.innerHTML = `
    <div class="lightbox__backdrop"></div>
    <button class="lightbox__chevron lightbox__chevron--prev" aria-label="Previous image">
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path d="M22 7L11 18l11 11" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </button>
    <img class="lightbox__img" src="" alt="">
    <button class="lightbox__chevron lightbox__chevron--next" aria-label="Next image">
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <path d="M14 7l11 11-11 11" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    </button>
    <button class="lightbox__close" aria-label="Close">&times;</button>
  `;
  document.body.appendChild(lb);

  const lbImg    = lb.querySelector('.lightbox__img');
  const lbPrev   = lb.querySelector('.lightbox__chevron--prev');
  const lbNext   = lb.querySelector('.lightbox__chevron--next');
  const lbClose  = lb.querySelector('.lightbox__close');
  const lbBack   = lb.querySelector('.lightbox__backdrop');

  let gallery = [];
  let idx = 0;

  function openLightbox(images, startIndex) {
    gallery = images;
    idx = startIndex;
    loadImage();
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    syncChevrons();
  }

  function closeLightbox() {
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    setTimeout(() => { lbImg.src = ''; }, 220);
  }

  function loadImage() {
    lbImg.src = gallery[idx].src;
    lbImg.alt = gallery[idx].alt || '';
  }

  function go(dir) {
    const next = idx + dir;
    if (next < 0 || next >= gallery.length) return;
    idx = next;
    lbImg.classList.add('lightbox__img--switching');
    setTimeout(() => {
      loadImage();
      lbImg.classList.remove('lightbox__img--switching');
    }, 120);
    syncChevrons();
  }

  function syncChevrons() {
    lbPrev.style.opacity = idx === 0 ? '0.25' : '1';
    lbNext.style.opacity = idx === gallery.length - 1 ? '0.25' : '1';
    lbPrev.style.pointerEvents = idx === 0 ? 'none' : '';
    lbNext.style.pointerEvents = idx === gallery.length - 1 ? 'none' : '';
  }

  lbPrev.addEventListener('click', (e) => { e.stopPropagation(); go(-1); });
  lbNext.addEventListener('click', (e) => { e.stopPropagation(); go(1); });
  lbClose.addEventListener('click', closeLightbox);
  lbBack.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape')     closeLightbox();
    if (e.key === 'ArrowLeft')  go(-1);
    if (e.key === 'ArrowRight') go(1);
  });

  document.addEventListener('click', (e) => {
    const img = e.target.closest('.project-card__gallery-img');
    if (!img) return;
    const container = img.closest('.project-card__gallery');
    const images    = Array.from(container.querySelectorAll('.project-card__gallery-img'));
    openLightbox(images, images.indexOf(img));
  });

});
