/* =============================================================================
   Photo viewer: click any photo to open it full size.
   Arrows, keyboard (← → Esc) and swipe step through the photos in the same
   group (the gallery, the highlights...). No libraries needed.
   ============================================================================= */
(function () {
  'use strict';

  var ICON_CLOSE = '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var ICON_PREV = '<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
  var ICON_NEXT = '<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';

  var box, img, cap, count, prevBtn, nextBtn;
  var items = [], index = 0, lastFocus = null, touchX = null;

  function build() {
    box = document.createElement('div');
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Photo viewer');
    box.innerHTML =
      '<div class="lb-count" aria-live="polite"></div>' +
      '<button type="button" class="lb-btn lb-close" aria-label="Close">' + ICON_CLOSE + '</button>' +
      '<button type="button" class="lb-btn lb-prev" aria-label="Previous photo">' + ICON_PREV + '</button>' +
      '<figure class="lb-figure"><img class="lb-img" alt=""><figcaption class="lb-cap"></figcaption></figure>' +
      '<button type="button" class="lb-btn lb-next" aria-label="Next photo">' + ICON_NEXT + '</button>';
    document.body.appendChild(box);

    img = box.querySelector('.lb-img');
    cap = box.querySelector('.lb-cap');
    count = box.querySelector('.lb-count');
    prevBtn = box.querySelector('.lb-prev');
    nextBtn = box.querySelector('.lb-next');

    box.querySelector('.lb-close').addEventListener('click', close);
    prevBtn.addEventListener('click', function (e) { e.stopPropagation(); step(-1); });
    nextBtn.addEventListener('click', function (e) { e.stopPropagation(); step(1); });
    // clicking the dark background (not the photo) closes it
    box.addEventListener('click', function (e) {
      if (e.target === box || e.target.classList.contains('lb-figure')) close();
    });
    box.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
    box.addEventListener('touchend', function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      touchX = null;
      if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    });
  }

  // the photos in a group, once each (the gallery carousel repeats some for looping)
  function collect(group) {
    var seen = {}, list = [];
    document.querySelectorAll('img[data-lightbox="' + group + '"]').forEach(function (el) {
      var i = el.getAttribute('data-index') || String(list.length);
      if (seen[i]) return;
      seen[i] = true;
      list.push({
        i: Number(i),
        src: el.getAttribute('data-full') || el.currentSrc || el.getAttribute('src'),
        caption: el.getAttribute('data-caption') || el.alt || '',
        sub: el.getAttribute('data-sub') || ''
      });
    });
    return list.sort(function (a, b) { return a.i - b.i; });
  }

  function render() {
    var it = items[index];
    img.src = it.src;
    img.alt = it.caption;
    cap.innerHTML = '';
    if (it.caption) {
      var t = document.createElement('strong'); t.textContent = it.caption; cap.appendChild(t);
    }
    if (it.sub) {
      var s = document.createElement('span'); s.textContent = it.sub; cap.appendChild(s);
    }
    var many = items.length > 1;
    prevBtn.style.display = nextBtn.style.display = many ? '' : 'none';
    count.textContent = many ? (index + 1) + ' / ' + items.length : '';
    // fetch the neighbours so stepping through feels instant
    [index - 1, index + 1].forEach(function (k) {
      var n = items[(k + items.length) % items.length];
      if (n && many) { var pre = new Image(); pre.src = n.src; }
    });
  }

  function open(el) {
    if (!box) build();
    var group = el.getAttribute('data-lightbox');
    items = collect(group);
    var want = Number(el.getAttribute('data-index') || 0);
    index = Math.max(0, items.findIndex(function (x) { return x.i === want; }));
    render();
    lastFocus = document.activeElement;
    document.documentElement.classList.add('lb-open');
    box.classList.add('open');
    box.querySelector('.lb-close').focus();
  }

  function close() {
    if (!box || !box.classList.contains('open')) return;
    box.classList.remove('open');
    document.documentElement.classList.remove('lb-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function step(d) {
    if (items.length < 2) return;
    index = (index + d + items.length) % items.length;
    render();
  }

  document.addEventListener('click', function (e) {
    var el = e.target.closest ? e.target.closest('img[data-lightbox]') : null;
    if (!el || e.defaultPrevented) return;
    var a = el.closest('a[href]');
    if (a && a.getAttribute('href') !== '#') return;   // photos with their own link keep it
    e.preventDefault();
    open(el);
  });

  document.addEventListener('keydown', function (e) {
    if (!box || !box.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
  });
})();
