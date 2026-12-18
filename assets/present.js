// Presentation: arrow keys and buttons move slides; hidden slides are inert;
// captions always show the slide's script; narration uses the browser's voice
// and moves to the next slide when a slide finishes.
(function () {
  var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
  if (!slides.length) return;
  var prev = document.querySelector('[data-prev]');
  var next = document.querySelector('[data-next]');
  var play = document.querySelector('[data-play]');
  var counter = document.querySelector('[data-counter]');
  var cap = document.querySelector('[data-cap-text]');
  var note = document.querySelector('[data-voice-note]');
  var synth = window.speechSynthesis || null;
  var idx = 0, playing = false;

  function render() {
    slides.forEach(function (s, n) {
      s.classList.toggle('current', n === idx);
      s.classList.toggle('before', n < idx);
      var hidden = n !== idx;
      s.setAttribute('aria-hidden', hidden ? 'true' : 'false');
      if (hidden) s.setAttribute('inert', ''); else s.removeAttribute('inert');
    });
    prev.disabled = idx === 0;
    next.disabled = idx === slides.length - 1;
    counter.textContent = 'Slide ' + (idx + 1) + ' of ' + slides.length;
    cap.textContent = slides[idx].getAttribute('data-say');
    if (location.hash !== '#' + (idx + 1)) history.replaceState(null, '', '#' + (idx + 1));
  }

  // Chrome can stop a long utterance after about 15 seconds without firing
  // "end", so each slide is spoken one sentence at a time, and a watchdog moves
  // on if a sentence never reports that it finished.
  var run = 0;
  function sentences(t) { return (t.split(/(?<=[.!?])\s+/) || [t]).map(function (x) { return x.trim(); }).filter(Boolean); }
  function speakCurrent() {
    if (!synth) return;
    synth.cancel();
    var my = ++run, parts = sentences(slides[idx].getAttribute('data-say')), i = 0;
    function nextPart() {
      if (my !== run || !playing) return;
      if (i >= parts.length) {
        if (idx < slides.length - 1) { idx++; render(); speakCurrent(); } else setPlaying(false);
        return;
      }
      var text = parts[i++], done = false;
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US'; u.rate = 1;
      var finish = function () { if (done) return; done = true; clearTimeout(dog); nextPart(); };
      var dog = setTimeout(finish, 2500 + text.split(/\s+/).length * 600);
      u.onend = finish; u.onerror = finish;
      synth.speak(u);
    }
    nextPart();
  }

  function setPlaying(on) {
    playing = on && !!synth;
    play.setAttribute('aria-pressed', playing ? 'true' : 'false');
    play.textContent = playing ? 'Pause narration' : 'Play narration';
    if (playing) speakCurrent(); else { run++; if (synth) synth.cancel(); }
  }

  function go(n) {
    idx = Math.max(0, Math.min(slides.length - 1, n));
    render();
    if (playing) speakCurrent();
  }

  prev.addEventListener('click', function () { go(idx - 1); });
  next.addEventListener('click', function () { go(idx + 1); });
  play.addEventListener('click', function () { setPlaying(!playing); });
  document.addEventListener('keydown', function (e) {
    var t = e.target.tagName;
    if (t === 'INPUT' || t === 'TEXTAREA') return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(idx + 1); }
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(idx - 1); }
    if (e.key === 'Home') { e.preventDefault(); go(0); }
    if (e.key === 'End') { e.preventDefault(); go(slides.length - 1); }
  });
  window.addEventListener('pagehide', function () { if (synth) synth.cancel(); });

  if (!synth) {
    play.disabled = true;
    note.textContent = 'This browser can\u2019t speak, so narration is off; the captions show the full script.';
  }

  // Size the stage to the tallest slide so no slide is clipped or needs its own scrollbar.
  var stage = document.querySelector('.stage');
  function fit() {
    stage.style.height = 'auto';
    var h = 0;
    slides.forEach(function (s) { s.style.position = 'relative'; s.style.inset = 'auto'; });
    slides.forEach(function (s) { h = Math.max(h, s.offsetHeight); });
    slides.forEach(function (s) { s.style.position = ''; s.style.inset = ''; });
    stage.style.height = h + 'px';
  }
  window.addEventListener('resize', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  fit();

  function fromHash() {
    var n = parseInt((location.hash || '').slice(1), 10);
    return n >= 1 && n <= slides.length ? n - 1 : 0;
  }
  window.addEventListener('hashchange', function () { var n = fromHash(); if (n !== idx) go(n); });
  idx = fromHash();
  render();
})();
