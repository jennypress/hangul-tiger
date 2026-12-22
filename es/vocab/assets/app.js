/* Palabras cotidianas en coreano con el Tigre (Libro Dos, es) — Centro de audio */
(function () {
  'use strict';

  /* ------------------------------------------------------------ hub filter */
  var filter = document.getElementById('trackFilter');
  if (filter) {
    var rows = Array.prototype.slice.call(document.querySelectorAll('.trow'));
    var count = document.getElementById('filterCount');
    var nores = document.getElementById('noResults');
    var parts = Array.prototype.slice.call(document.querySelectorAll('.part'));
    var apply = function () {
      var terms = filter.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      var shown = 0;
      rows.forEach(function (r) {
        var hay = r.getAttribute('data-search') || '';
        var ok = terms.every(function (t) { return hay.indexOf(t) !== -1; });
        if (ok) { r.removeAttribute('hidden'); shown++; } else { r.setAttribute('hidden', ''); }
      });
      parts.forEach(function (p) {
        var vis = p.querySelectorAll('.trow:not([hidden])').length;
        if (vis === 0) { p.setAttribute('hidden', ''); } else { p.removeAttribute('hidden'); }
      });
      if (count) count.textContent = shown + ' pista' + (shown === 1 ? '' : 's');
      if (nores) { if (shown === 0) nores.removeAttribute('hidden'); else nores.setAttribute('hidden', ''); }
    };
    filter.addEventListener('input', apply);
    filter.addEventListener('search', apply);
    apply();
  }

  /* ------------------------------------------------------------ audio player */
  var audio = document.getElementById('audio');
  if (!audio) return;

  var toggleBtns = Array.prototype.slice.call(document.querySelectorAll('[data-action="toggle"]'));
  var rateBtns = Array.prototype.slice.call(document.querySelectorAll('.seg-btn[data-rate]'));
  var dockRate = document.querySelector('[data-action="rate"]');
  var seek = document.getElementById('seek');
  var curEl = document.getElementById('cur');
  var durEl = document.getElementById('dur');
  var dragging = false;

  var rate = 1;
  try {
    var saved = parseFloat(localStorage.getItem('hangul-tiger-rate') || '1');
    if (saved === 0.75 || saved === 1) rate = saved;
  } catch (e) { /* ignore */ }

  function fmt(sec) {
    if (!isFinite(sec) || sec < 0) sec = 0;
    var s = Math.floor(sec);
    return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
  }

  function duration() {
    if (isFinite(audio.duration) && audio.duration > 0) return audio.duration;
    var d = parseFloat(audio.getAttribute('data-duration') || '0');
    return isFinite(d) ? d : 0;
  }

  function refreshTime() {
    var d = duration();
    var c = audio.currentTime || 0;
    if (curEl) curEl.textContent = fmt(c);
    if (durEl) durEl.textContent = fmt(d);
    if (seek && !dragging) {
      var v = d > 0 ? Math.round((c / d) * 1000) : 0;
      seek.value = v;
      seek.style.setProperty('--pct', (v / 10) + '%');
    }
  }

  function applyRate(r) {
    rate = r;
    audio.defaultPlaybackRate = r;
    audio.playbackRate = r;
    try { audio.preservesPitch = true; audio.mozPreservesPitch = true; audio.webkitPreservesPitch = true; } catch (e) { /* ignore */ }
    rateBtns.forEach(function (b) {
      var on = parseFloat(b.getAttribute('data-rate')) === r;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (dockRate) {
      dockRate.textContent = r === 0.75 ? '0.75×' : '1×';
      dockRate.setAttribute('aria-label', r === 0.75 ? 'Velocidad lenta activada. Cambiar a velocidad normal' : 'Velocidad normal activada. Cambiar a velocidad lenta 0.75');
      dockRate.classList.toggle('is-slow', r === 0.75);
    }
    try { localStorage.setItem('hangul-tiger-rate', String(r)); } catch (e) { /* ignore */ }
  }

  function setPlaying(flag) {
    document.body.classList.toggle('is-playing', flag);
    toggleBtns.forEach(function (b) {
      b.setAttribute('aria-label', flag ? 'Pausar pista' : 'Reproducir pista');
      b.setAttribute('data-state', flag ? 'playing' : 'paused');
    });
  }

  function toggle() {
    if (audio.paused) {
      var p = audio.play();
      if (p && p.catch) { p.catch(function () { setPlaying(false); }); }
    } else {
      audio.pause();
    }
  }

  toggleBtns.forEach(function (b) { b.addEventListener('click', toggle); });

  rateBtns.forEach(function (b) {
    b.addEventListener('click', function () { applyRate(parseFloat(b.getAttribute('data-rate'))); });
  });
  if (dockRate) {
    dockRate.addEventListener('click', function () { applyRate(rate === 0.75 ? 1 : 0.75); });
  }

  if (seek) {
    seek.addEventListener('input', function () {
      dragging = true;
      var d = duration();
      var t = (parseInt(seek.value, 10) / 1000) * d;
      if (curEl) curEl.textContent = fmt(t);
      seek.style.setProperty('--pct', (parseInt(seek.value, 10) / 10) + '%');
    });
    var commit = function () {
      if (!dragging) return;
      dragging = false;
      var d = duration();
      audio.currentTime = (parseInt(seek.value, 10) / 1000) * d;
    };
    seek.addEventListener('change', commit);
    seek.addEventListener('pointerup', commit);
    seek.addEventListener('touchend', commit);
  }

  audio.addEventListener('loadedmetadata', function () {
    refreshTime();
    applyRate(rate);
  });
  audio.addEventListener('durationchange', refreshTime);
  audio.addEventListener('timeupdate', refreshTime);
  audio.addEventListener('play', function () { setPlaying(true); });
  audio.addEventListener('playing', function () { setPlaying(true); });
  audio.addEventListener('pause', function () { setPlaying(false); });
  audio.addEventListener('ended', function () { setPlaying(false); refreshTime(); });

  document.addEventListener('keydown', function (e) {
    var tag = (e.target && e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || tag === 'button' || tag === 'a') return;
    if (e.code === 'Space' || e.key === ' ') { e.preventDefault(); toggle(); }
    else if (e.key === 'ArrowRight') { audio.currentTime = Math.min(duration(), (audio.currentTime || 0) + 5); refreshTime(); }
    else if (e.key === 'ArrowLeft') { audio.currentTime = Math.max(0, (audio.currentTime || 0) - 5); refreshTime(); }
    else if (e.key === 's' || e.key === 'S') { applyRate(rate === 0.75 ? 1 : 0.75); }
  });

  /* ------------------------------------------------------------ media session */
  try {
    if ('mediaSession' in navigator && window.MediaMetadata) {
      var heading = document.querySelector('.hero-glyph');
      var titleEl = document.querySelector('.hero-title');
      var pageTitle = document.title.replace(/\s+—\s+Palabras cotidianas en coreano con el Tigre.*$/, '');
      navigator.mediaSession.metadata = new MediaMetadata({
        title: pageTitle,
        artist: 'Palabras cotidianas en coreano con el Tigre · Jenny Press',
        album: titleEl ? titleEl.textContent : (heading ? heading.textContent : '')
      });
      navigator.mediaSession.setActionHandler('play', function () { audio.play(); });
      navigator.mediaSession.setActionHandler('pause', function () { audio.pause(); });
      var navBtns = document.querySelectorAll('.dock a.dock-btn');
      if (navBtns.length >= 2) {
        navigator.mediaSession.setActionHandler('previoustrack', function () { location.href = navBtns[0].href; });
        navigator.mediaSession.setActionHandler('nexttrack', function () { location.href = navBtns[1].href; });
      }
    }
  } catch (e) { /* media session is a bonus */ }

  applyRate(rate);
  refreshTime();
})();
