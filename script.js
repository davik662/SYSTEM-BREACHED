'use strict';

// Аудио-движок (WebAudio) для страшных звуков без файлов
const AudioEngine = (() => {
  let ctx; let unlocked = false;
  function ensure() {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (!unlocked) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.connect(g); g.connect(ctx.destination); g.gain.value = 0; o.start(0); setTimeout(() => { o.stop(); }, 0);
      unlocked = true;
    }
    return ctx;
  }
  function buzz(duration = 400, freq = 40) {
    const c = ensure();
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = 'square'; o.frequency.value = freq;
    o.connect(g); g.connect(c.destination);
    g.gain.setValueAtTime(0.0001, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.3, c.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + duration/1000);
    o.start(); o.stop(c.currentTime + duration/1000);
  }
  function screech(duration = 500) {
    const c = ensure();
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(1200, c.currentTime);
    o.frequency.exponentialRampToValueAtTime(140, c.currentTime + duration/1000);
    o.connect(g); g.connect(c.destination);
    g.gain.setValueAtTime(0.0001, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.6, c.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + duration/1000);
    o.start(); o.stop(c.currentTime + duration/1000);
  }
  return { buzz, screech, ensure };
})();

// Матрица
(function initMatrix() {
  const canvas = document.getElementById('matrix-canvas');
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const katakana = 'アカサタナハマヤラワイキシチニヒミリヰウクスツヌフムユルンエケセテネヘメレヱオコソトノホモヨロヲ';
  const latin = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const nums = '0123456789';

  const alphabet = (katakana + latin + nums).split('');
  const fontSize = 16;
  const columns = Math.floor(canvas.width / fontSize);
  const rainDrops = new Array(columns).fill(1);

  function draw() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#0F0';
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < rainDrops.length; i++) {
      const text = alphabet[Math.floor(Math.random() * alphabet.length)];
      ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

      if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        rainDrops[i] = 0;
      }
      rainDrops[i]++;
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

// Терминальный набор текста
(function initTerminalTyping() {
  const lines = [
    'init payload --force',
    'connect darknet://core',
    'upload exploit-kit v3.9',
    'run sudo escalate && inject',
    'trace disabled: true',
    'exfiltrate data --target=/secrets',
  ];

  const out = document.getElementById('terminal-output');
  const input = document.querySelector('.terminal-input .prompt');
  const cursor = document.getElementById('typing-cursor');

  let index = 0;
  function typeNext() {
    if (index >= lines.length) {
      index = 0;
    }
    const line = document.createElement('div');
    line.className = 'line';
    line.textContent = 'root@darkweb:~$ ' + lines[index++];
    out.appendChild(line);
    out.scrollTop = out.scrollHeight;
    setTimeout(typeNext, 800 + Math.random() * 1200);
  }
  setTimeout(typeNext, 1200);
})();

// Счетчики статистики
(function initCounters() {
  const nums = document.querySelectorAll('.number');
  nums.forEach(el => {
    const target = parseInt(el.getAttribute('data-target'), 10) || 0;
    let current = 0;
    const step = Math.max(1, Math.floor(target / 200));
    function tick() {
      current += step;
      if (current >= target) {
        current = target;
      } else {
        requestAnimationFrame(tick);
      }
      el.textContent = current.toLocaleString('ru-RU');
    }
    tick();
  });
})();

// Сканер прогресс
(function initScanner() {
  const bar = document.getElementById('scan-progress');
  let dir = 1;
  let width = 0;
  setInterval(() => {
    width += dir * (2 + Math.random() * 5);
    if (width >= 100) { width = 100; dir = -1; }
    if (width <= 0) { width = 0; dir = 1; }
    bar.style.width = width + '%';
  }, 80);
})();

// Маленькие случайные глитчи экрана
(function initGlitches() {
  const overlay = document.querySelector('.glitch-overlay');
  setInterval(() => {
    overlay.style.opacity = Math.random() > 0.85 ? (0.2 + Math.random() * 0.2) : 0;
  }, 120);
})();

// Фальшивые IP/локация и бан-таймер, джампскеры и звуки
(function initHorror() {
  const ipEl = document.getElementById('fake-ip');
  const locEl = document.getElementById('fake-loc');
  const timerEl = document.getElementById('ban-timer');
  const ignoreBtn = document.getElementById('ignore-btn');
  const jumpscare = document.getElementById('jumpscare');

  // Подделка IP
  function rand255() { return Math.floor(Math.random()*256); }
  const fakeIP = `${rand255()}.${rand255()}.${rand255()}.${rand255()}`;
  if (ipEl) ipEl.textContent = fakeIP;

  // Подделка локации
  const cities = ['Moscow, RU', 'Saint-Petersburg, RU', 'Kazan, RU', 'Novosibirsk, RU', 'Unknown Sector', 'Darknet Node-13'];
  if (locEl) locEl.textContent = cities[Math.floor(Math.random()*cities.length)];

  // Бан-таймер
  let seconds = 30;
  function tick() {
    const mm = String(Math.floor(seconds/60)).padStart(2,'0');
    const ss = String(seconds%60).padStart(2,'0');
    if (timerEl) timerEl.textContent = `${mm}:${ss}`;
    if (seconds <= 0) {
      // финт: встряска, звук и фраза
      document.body.classList.add('shake');
      AudioEngine.buzz(500, 55);
      setTimeout(() => document.body.classList.remove('shake'), 420);
      seconds = 30 + Math.floor(Math.random()*20); // перезапуск для развлечения
    }
    seconds--;
  }
  setInterval(tick, 1000);
  tick();

  // Первый пользовательский интеракт — разблокируем аудио и делаем жуткий звук
  function armAudioOnce() {
    AudioEngine.ensure();
    AudioEngine.buzz(220, 45);
    window.removeEventListener('pointerdown', armAudioOnce);
    window.removeEventListener('keydown', armAudioOnce);
  }
  window.addEventListener('pointerdown', armAudioOnce);
  window.addEventListener('keydown', armAudioOnce);

  // Кнопка "игнорировать" — провоцируем джампскер
  if (ignoreBtn) {
    ignoreBtn.addEventListener('click', () => {
      showJumpscare();
    });
  }

  function showJumpscare() {
    if (!jumpscare) return;
    jumpscare.classList.add('show');
    AudioEngine.screech(700);
    setTimeout(() => { jumpscare.classList.remove('show'); }, 900);
  }

  // Случайные джампскеры
  setInterval(() => {
    if (Math.random() > 0.92) showJumpscare();
  }, 4000);
})();

