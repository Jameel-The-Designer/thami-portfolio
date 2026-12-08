/* Content Creation showcase: renders cards + filters from window.CC_SHOWCASE (js/content-showcase-data.js). */
(function () {
  'use strict';

  var data = window.CC_SHOWCASE;
  var root = document.getElementById('ccShowcase');
  if (!data || !root) return;

  var MEDIA = '/assets/content-creation/';
  var SWITCH_MS = 220;
  var motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var reduceMotion = motionQuery.matches;

  var ICON_PAUSE = '<svg class="cc-icon-pause" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><rect x="3" y="2" width="3" height="10" rx="1" fill="currentColor"/><rect x="8" y="2" width="3" height="10" rx="1" fill="currentColor"/></svg>';
  var ICON_PLAY = '<svg class="cc-icon-play" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M4 2.5v9a.5.5 0 0 0 .76.43l7.2-4.5a.5.5 0 0 0 0-.86l-7.2-4.5A.5.5 0 0 0 4 2.5z" fill="currentColor"/></svg>';

  var catById = {};
  data.categories.forEach(function (c) { catById[c.id] = c; });
  var items = data.items.filter(function (it) { return catById[it.category]; });

  var grid = root.querySelector('[data-cc-grid]');
  var filterList = root.querySelector('[data-cc-filters]');
  var live = root.querySelector('[data-cc-live]');
  var modalOpen = false;

  /* ---------- Filters ---------- */
  var counts = {};
  items.forEach(function (it) { counts[it.category] = (counts[it.category] || 0) + 1; });
  var filters = [{ id: 'all', label: 'All', count: items.length }];
  data.categories.forEach(function (c) {
    if (counts[c.id]) filters.push({ id: c.id, label: c.label, count: counts[c.id] });
  });

  var filterBtns = filters.map(function (f, i) {
    var li = document.createElement('li');
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cc-filter__btn';
    btn.dataset.filter = f.id;
    btn.setAttribute('aria-pressed', 'false');
    btn.innerHTML = '<span class="cc-filter__num" aria-hidden="true"></span><span class="cc-filter__label"></span><span class="cc-filter__count"></span>';
    btn.querySelector('.cc-filter__num').textContent = i === 0 ? '' : String(i).padStart(2, '0');
    btn.querySelector('.cc-filter__label').textContent = f.label;
    btn.querySelector('.cc-filter__count').textContent = f.count;
    btn.addEventListener('click', function () { selectFilter(f.id, true); });
    li.appendChild(btn);
    filterList.appendChild(li);
    return btn;
  });

  /* ---------- Cards ---------- */
  var cards = items.map(function (it) {
    var cat = catById[it.category];
    var li = document.createElement('li');
    li.className = 'cc-card';
    li.dataset.category = it.category;
    li.dataset.id = it.id;
    li.innerHTML =
      '<div class="cc-card__media">' +
        '<video class="cc-card__video" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>' +
        '<span class="cc-card__pill"></span>' +
        '<button type="button" class="cc-card__pause">' + ICON_PAUSE + ICON_PLAY + '</button>' +
      '</div>' +
      '<div class="cc-card__meta">' +
        '<h3 class="cc-card__title"><button type="button" class="cc-card__open" aria-haspopup="dialog"></button></h3>' +
        '<span class="cc-card__brand"></span>' +
      '</div>';

    var video = li.querySelector('video');
    video.poster = MEDIA + it.id + '.webp';
    video.muted = true; // property, not just attribute, so autoplay is allowed
    li.querySelector('.cc-card__pill').textContent = cat.label;
    li.querySelector('.cc-card__open').textContent = it.title;
    var brand = li.querySelector('.cc-card__brand');
    if (it.brand) brand.textContent = it.brand; else brand.remove();

    li._item = it;
    li._video = video;
    li._inView = false;
    li._paused = reduceMotion;

    li.querySelector('.cc-card__pause').addEventListener('click', function () {
      li._paused = !li._paused;
      syncCard(li);
    });
    li.querySelector('.cc-card__open').addEventListener('click', function () { openModal(it.id); });
    li.querySelector('.cc-card__media').addEventListener('click', function (e) {
      if (e.target.closest('.cc-card__pause')) return;
      openModal(it.id);
    });

    grid.appendChild(li);
    return li;
  });

  function syncCard(card) {
    var paused = card._paused;
    var btn = card.querySelector('.cc-card__pause');
    card.classList.toggle('is-paused', paused);
    btn.setAttribute('aria-label', (paused ? 'Play preview: ' : 'Pause preview: ') + card._item.title);

    var v = card._video;
    var shouldPlay = card._inView && !card.hidden && !paused && !modalOpen && !document.hidden;
    if (shouldPlay) {
      if (!v.getAttribute('src')) { v.src = MEDIA + card._item.id + '-loop.mp4'; }
      var p = v.play();
      if (p && p.catch) p.catch(function () {});
    } else if (!v.paused) {
      v.pause();
    }
  }
  function syncAll() { cards.forEach(syncCard); }

  /* Play loops only while in view */
  var playObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      e.target._inView = e.isIntersecting;
      syncCard(e.target);
    });
  }, { threshold: 0.35 });

  /* Scroll reveal (reuses site .reveal / .is-visible) */
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('is-visible');
        revealObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

  cards.forEach(function (card) {
    if (!reduceMotion) card.classList.add('reveal');
    revealObserver.observe(card);
    playObserver.observe(card);
    syncCard(card);
  });

  document.addEventListener('visibilitychange', syncAll);
  var onMotionChange = function (e) {
    reduceMotion = e.matches;
    cards.forEach(function (c) {
      c._paused = reduceMotion;
      if (reduceMotion) c.classList.remove('reveal');
    });
    syncAll();
  };
  if (motionQuery.addEventListener) motionQuery.addEventListener('change', onMotionChange);
  else if (motionQuery.addListener) motionQuery.addListener(onMotionChange);

  /* ---------- Filtering ---------- */
  var current = null;
  var switchTimer = null;

  function visibleCards() { return cards.filter(function (c) { return !c.hidden; }); }

  function layout(id) {
    var n = 0;
    cards.forEach(function (c) {
      var show = id === 'all' || c.dataset.category === id;
      c.hidden = !show;
      c.classList.toggle('is-offset', show && n % 2 === 1);
      if (show) n++;
    });
    if (announce) {
      var label = id === 'all' ? 'all categories' : catById[id].label;
      live.textContent = 'Showing ' + n + (n === 1 ? ' piece' : ' pieces') + ' in ' + label + '.';
    }
    syncAll();
  }
  var announce = false;

  function selectFilter(id, fromUser) {
    if (!filters.some(function (f) { return f.id === id; })) id = 'all';
    if (id === current) return;
    var first = current === null;
    announce = !first;
    current = id;

    filterBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.filter === id)); });

    if (fromUser) {
      var url = id === 'all' ? location.pathname + location.search : '#' + id;
      history.replaceState(null, '', url);
      if (root.getBoundingClientRect().top < 0) {
        root.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      }
    }

    clearTimeout(switchTimer);
    if (first || reduceMotion) { layout(id); return; }
    grid.classList.add('is-switching');
    switchTimer = setTimeout(function () {
      layout(id);
      requestAnimationFrame(function () { grid.classList.remove('is-switching'); });
    }, SWITCH_MS);
  }

  function filterFromHash() { return decodeURIComponent(location.hash.replace(/^#/, '')) || 'all'; }
  window.addEventListener('hashchange', function () { selectFilter(filterFromHash(), false); });
  selectFilter(filterFromHash(), false);

  /* ---------- Modal ---------- */
  var modal = document.createElement('div');
  modal.className = 'cc-modal';
  modal.hidden = true;
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'ccModalTitle');
  modal.innerHTML =
    '<div class="cc-modal__backdrop" data-cc-close></div>' +
    '<div class="cc-modal__panel">' +
      '<button type="button" class="cc-modal__close" data-cc-close aria-label="Close">&times;</button>' +
      '<div class="cc-modal__media"><video class="cc-modal__video" controls playsinline preload="metadata"></video></div>' +
      '<div class="cc-modal__body">' +
        '<span class="cc-modal__pill"></span>' +
        '<span class="cc-modal__brand"></span>' +
        '<h2 class="cc-modal__title" id="ccModalTitle"></h2>' +
        '<p class="cc-modal__role"><span class="cc-modal__role-label">Role</span> <span class="cc-modal__role-text"></span></p>' +
        '<div class="detail-section"><span class="detail-section__label">What it is</span><p class="detail-text" data-cc-field="whatItIs"></p></div>' +
        '<div class="detail-section"><span class="detail-section__label">What we did</span><p class="detail-text" data-cc-field="whatWeDid"></p></div>' +
        '<div class="detail-section"><span class="detail-section__label">Why it works</span><p class="detail-text" data-cc-field="whyItWorks"></p></div>' +
        '<p class="cc-modal__note" hidden>This piece has no audio.</p>' +
        '<div class="cc-modal__nav">' +
          '<button type="button" class="btn btn--ghost cc-modal__step" data-cc-step="-1"><span aria-hidden="true">&larr;</span> Previous</button>' +
          '<span class="cc-modal__count" aria-live="polite"></span>' +
          '<button type="button" class="btn btn--ghost cc-modal__step" data-cc-step="1">Next <span aria-hidden="true">&rarr;</span></button>' +
        '</div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);

  var mVideo = modal.querySelector('.cc-modal__video');
  var mPanel = modal.querySelector('.cc-modal__panel');
  var mClose = modal.querySelector('.cc-modal__close');
  var navList = items;
  var navIndex = 0;
  var lastFocus = null;
  var closeTimer = null;

  function fill(it) {
    var cat = catById[it.category];
    modal.querySelector('.cc-modal__pill').textContent = cat.label;
    var brand = modal.querySelector('.cc-modal__brand');
    brand.textContent = it.brand || '';
    brand.hidden = !it.brand;
    modal.querySelector('.cc-modal__title').textContent = it.title;
    modal.querySelector('.cc-modal__role-text').textContent = it.role || cat.defaultRole || '';
    modal.querySelectorAll('[data-cc-field]').forEach(function (el) {
      el.textContent = it[el.getAttribute('data-cc-field')] || '';
    });
    modal.querySelector('.cc-modal__note').hidden = it.hasAudio !== false;
    modal.querySelector('.cc-modal__count').textContent = (navIndex + 1) + ' / ' + navList.length;
    modal.querySelector('.cc-modal__body').scrollTop = 0;

    mVideo.pause();
    mVideo.poster = MEDIA + it.id + '.webp';
    mVideo.src = MEDIA + it.id + '.mp4';
    mVideo.muted = false;
    if (!reduceMotion) {
      var p = mVideo.play();
      if (p && p.catch) p.catch(function () {});
    }
  }

  function openModal(id) {
    var visible = visibleCards().map(function (c) { return c._item; });
    var it = items.filter(function (x) { return x.id === id; })[0];
    if (!it) return;
    navList = visible.indexOf(it) !== -1 ? visible : items;
    navIndex = navList.indexOf(it);

    if (!modalOpen) {
      lastFocus = document.activeElement;
      modalOpen = true;
      clearTimeout(closeTimer);
      syncAll(); // pauses card loops
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(function () { modal.classList.add('is-open'); });
    }
    fill(it);
    mClose.focus();
  }

  function closeModal() {
    if (!modalOpen) return;
    modalOpen = false;
    mVideo.pause();
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    var finish = function () {
      modal.hidden = true;
      mVideo.removeAttribute('src');
      mVideo.load();
    };
    if (reduceMotion) finish(); else closeTimer = setTimeout(finish, 200);

    // Return focus to the card that is now current (prev/next may have moved it)
    var currentId = navList[navIndex] && navList[navIndex].id;
    var card = cards.filter(function (c) { return c.dataset.id === currentId && !c.hidden; })[0];
    var target = card ? card.querySelector('.cc-card__open') : lastFocus;
    if (target && target.focus) target.focus();
    syncAll();
  }

  function step(dir) {
    navIndex = (navIndex + dir + navList.length) % navList.length;
    fill(navList[navIndex]);
  }

  modal.addEventListener('click', function (e) {
    if (e.target.closest('[data-cc-close]')) { closeModal(); return; }
    var s = e.target.closest('[data-cc-step]');
    if (s) step(Number(s.getAttribute('data-cc-step')));
  });

  function focusables() {
    return Array.prototype.filter.call(
      mPanel.querySelectorAll('button, [href], video[controls], [tabindex]:not([tabindex="-1"])'),
      function (el) { return !el.disabled && !el.hidden && el.offsetParent !== null; }
    );
  }

  document.addEventListener('keydown', function (e) {
    if (!modalOpen) return;
    if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
    if (e.key === 'Tab') {
      var f = focusables();
      if (!f.length) return;
      var firstEl = f[0], lastEl = f[f.length - 1];
      if (!mPanel.contains(document.activeElement)) { e.preventDefault(); firstEl.focus(); }
      else if (e.shiftKey && document.activeElement === firstEl) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); firstEl.focus(); }
      return;
    }
    // Arrow keys step between pieces, unless the video player has focus (it uses arrows to seek)
    if (document.activeElement === mVideo) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
  });

  /* Links elsewhere on the page (e.g. reel thumbnails in the Freckle case study) */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-cc-open]');
    if (!t || modal.contains(t)) return;
    e.preventDefault();
    openModal(t.getAttribute('data-cc-open'));
  });
})();
