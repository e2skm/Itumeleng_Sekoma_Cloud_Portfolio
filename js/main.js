/* Itumeleng Sekoma · Portfolio behaviour
   Vanilla JS, no build step. Each feature degrades gracefully if it fails. */
(function () {
  'use strict';
  document.documentElement.classList.add('js');

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- Mobile navigation ---------- */
  var toggle = $('#navToggle');
  var nav = $('#siteNav');
  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      nav.classList.toggle('open', open);
    };
    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  }

  /* ---------- Scroll-spy: highlight the current section in the nav ---------- */
  var links = $$('.site-nav a');
  var sections = links
    .map(function (a) { return $(a.getAttribute('href')); })
    .filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          var on = a.getAttribute('href') === '#' + entry.target.id;
          a.classList.toggle('active', on);
          if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Reveal sections on scroll ---------- */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('in'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Architecture diagram lightbox ---------- */
  var dialog = $('#diagramDialog');
  var openBtn = $('#diagramBtn');
  if (dialog && openBtn && typeof dialog.showModal === 'function') {
    openBtn.addEventListener('click', function () { dialog.showModal(); });
    dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
  } else if (openBtn) {
    // No <dialog> support: open the SVG in a new tab instead.
    openBtn.addEventListener('click', function () { window.open('assets/img/fintrust-architecture.svg', '_blank', 'noopener'); });
  }


  /* ---------- Certificate slider: steady-speed marquee + lightbox ---------- */
  var track = $('#certTrack');
  var slider = $('#certSlider');
  if (track && slider) {
    var SPEED = 45; // pixels per second, constant regardless of how many certificates there are
    var originals = $$('.cert-item', track);
    originals.forEach(function (li) {
      var clone = li.cloneNode(true);
      clone.classList.add('cert-clone');
      clone.setAttribute('aria-hidden', 'true');
      $$('button', clone).forEach(function (b) { b.tabIndex = -1; });
      track.appendChild(clone);
    });
    var setSpeed = function () {
      var half = track.scrollWidth / 2;
      if (half > 0) track.style.setProperty('--cert-dur', (half / SPEED).toFixed(1) + 's');
    };
    setSpeed();
    window.addEventListener('resize', setSpeed);
    window.addEventListener('load', setSpeed);

    var pauseBtn = $('#certPause');
    if (pauseBtn) {
      pauseBtn.addEventListener('click', function () {
        var p = slider.classList.toggle('paused');
        pauseBtn.setAttribute('aria-pressed', String(p));
        pauseBtn.textContent = p ? 'Resume scrolling' : 'Pause scrolling';
      });
    }

    var cDialog = $('#certDialog');
    var cImg = $('#certDialogImg');
    var cCap = $('#certDialogCap');
    track.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('.cert-open') : null;
      if (!btn) return;
      var title = btn.getAttribute('data-title');
      if (cDialog && typeof cDialog.showModal === 'function') {
        cImg.src = btn.getAttribute('data-full');
        cImg.alt = 'Certificate: ' + title;
        cCap.innerHTML = '';
        var strong = document.createElement('strong'); strong.textContent = title;
        var small = document.createElement('small'); small.textContent = btn.getAttribute('data-meta');
        cCap.appendChild(strong); cCap.appendChild(small);
        cDialog.showModal();
      } else {
        window.open(btn.getAttribute('data-full'), '_blank', 'noopener');
      }
    });
    if (cDialog) cDialog.addEventListener('click', function (e) { if (e.target === cDialog) cDialog.close(); });
  }

  /* ---------- Print / PDF ---------- */
  var printBtn = $('#printBtn');
  if (printBtn) {
    printBtn.addEventListener('click', function () {
      reveals.forEach(function (el) { el.classList.add('in'); });
      window.print();
    });
  }
})();
