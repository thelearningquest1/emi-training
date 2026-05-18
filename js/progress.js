// EMI Training — progress tracking + audio (no dependencies)
(function () {
  const STORAGE_KEY = 'emi_training_progress_v1';
  const TOTAL_MODULES = 13;

  function getProgress() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
    catch (e) { return {}; }
  }
  function saveProgress(state) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
  }
  function getCompletedCount() {
    return Object.values(getProgress()).filter(v => v === true).length;
  }
  function updatePill() {
    const pill = document.getElementById('progress-pill');
    if (pill) pill.textContent = getCompletedCount() + ' / ' + TOTAL_MODULES + ' modules';
  }
  function markCompletedCards() {
    const progress = getProgress();
    document.querySelectorAll('.module-card[data-module]').forEach(card => {
      const id = card.getAttribute('data-module');
      if (progress[id]) card.classList.add('completed');
    });
  }
  function setupResetBtn() {
    const btn = document.getElementById('reset-btn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      if (confirm('Reset all progress? This cannot be undone.')) {
        localStorage.removeItem(STORAGE_KEY);
        updatePill();
        document.querySelectorAll('.module-card.completed').forEach(c => c.classList.remove('completed'));
        const cb = document.getElementById('module-complete-btn');
        if (cb) { cb.classList.remove('done'); cb.textContent = 'Mark module complete'; }
      }
    });
  }
  function setupCompleteBtn() {
    const btn = document.getElementById('module-complete-btn');
    if (!btn) return;
    const moduleId = btn.getAttribute('data-module');
    const progress = getProgress();
    if (progress[moduleId]) { btn.classList.add('done'); btn.textContent = 'Module complete'; }
    else { btn.textContent = 'Mark module complete'; }
    btn.addEventListener('click', function () {
      const p = getProgress();
      if (!p[moduleId]) {
        p[moduleId] = true;
        saveProgress(p);
        btn.classList.add('done');
        btn.textContent = 'Module complete';
        updatePill();
      }
    });
  }
  function setupQuizzes() {
    document.querySelectorAll('.quiz-q').forEach(qEl => {
      const correctAnswer = qEl.getAttribute('data-correct');
      qEl.querySelectorAll('.quiz-option').forEach(opt => {
        opt.addEventListener('click', function () {
          if (qEl.classList.contains('answered')) return;
          qEl.classList.add('answered');
          const chosen = opt.getAttribute('data-key');
          if (chosen === correctAnswer) opt.classList.add('correct');
          else {
            opt.classList.add('wrong');
            qEl.querySelectorAll('.quiz-option').forEach(o => {
              if (o.getAttribute('data-key') === correctAnswer) o.classList.add('correct');
            });
          }
          const fb = qEl.querySelector('.quiz-feedback');
          if (fb) fb.classList.add('show');
        });
      });
    });
  }

  function setupAudio() {
    const player = document.getElementById('audio-player');
    if (!player) return;
    if (!('speechSynthesis' in window)) {
      player.innerHTML = '<div class="audio-unavail">Audio narration is not supported in this browser. Try Chrome, Edge, or Safari.</div>';
      return;
    }
    const playBtn = document.getElementById('audio-play');
    const stopBtn = document.getElementById('audio-stop');
    const statusEl = document.getElementById('audio-status');
    let paragraphs = [];
    let currentIdx = 0;
    let isPaused = false;

    function gatherText() {
      const out = [];
      const summary = document.querySelector('.module-summary');
      if (summary) out.push(summary.textContent.trim());
      document.querySelectorAll('.step').forEach(step => {
        const t = step.querySelector('.step-title');
        if (t) out.push(t.textContent.trim());
        step.querySelectorAll('.step-content p, .step-content li, .step-content h3, .step-content h4').forEach(el => {
          if (el.closest('.quiz')) return;
          const text = el.textContent.trim();
          if (text.length > 20) out.push(text);
        });
      });
      return out;
    }

    function pickVoice() {
      const voices = window.speechSynthesis.getVoices();
      const prefs = [
        v => v.lang === 'en-GB' && /Google UK English Female|Daniel|Kate/i.test(v.name),
        v => v.lang === 'en-GB',
        v => v.lang === 'en-US' && /Samantha|Google US English|Alex/i.test(v.name),
        v => v.lang && v.lang.startsWith('en'),
      ];
      for (const test of prefs) {
        const found = voices.find(test);
        if (found) return found;
      }
      return voices[0] || null;
    }

    function speakNext() {
      if (currentIdx >= paragraphs.length) {
        statusEl.textContent = 'Finished';
        playBtn.textContent = 'Play';
        playBtn.classList.remove('playing');
        return;
      }
      const u = new SpeechSynthesisUtterance(paragraphs[currentIdx]);
      const v = pickVoice();
      if (v) u.voice = v;
      u.rate = 1.0;
      u.pitch = 1.0;
      u.onend = () => {
        if (!isPaused) {
          currentIdx++;
          statusEl.textContent = 'Playing ' + Math.min(currentIdx + 1, paragraphs.length) + ' of ' + paragraphs.length;
          speakNext();
        }
      };
      u.onerror = () => {
        statusEl.textContent = 'Audio stopped';
        playBtn.textContent = 'Play';
        playBtn.classList.remove('playing');
      };
      window.speechSynthesis.speak(u);
    }

    playBtn.addEventListener('click', function () {
      if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
        window.speechSynthesis.pause();
        isPaused = true;
        playBtn.textContent = 'Resume';
        playBtn.classList.remove('playing');
        statusEl.textContent = 'Paused';
      } else if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
        isPaused = false;
        playBtn.textContent = 'Pause';
        playBtn.classList.add('playing');
        statusEl.textContent = 'Playing ' + (currentIdx + 1) + ' of ' + paragraphs.length;
      } else {
        paragraphs = gatherText();
        currentIdx = 0;
        isPaused = false;
        playBtn.textContent = 'Pause';
        playBtn.classList.add('playing');
        statusEl.textContent = 'Playing 1 of ' + paragraphs.length;
        speakNext();
      }
    });

    stopBtn.addEventListener('click', function () {
      window.speechSynthesis.cancel();
      currentIdx = 0;
      isPaused = false;
      playBtn.textContent = 'Play';
      playBtn.classList.remove('playing');
      statusEl.textContent = 'Ready';
    });

    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = () => {};
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    updatePill();
    markCompletedCards();
    setupResetBtn();
    setupCompleteBtn();
    setupQuizzes();
    setupAudio();
  });

  window.addEventListener('beforeunload', function () {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  });
})();
