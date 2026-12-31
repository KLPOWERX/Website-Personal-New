(() => {
  const FUN_BASE = (() => {
    const s = document.currentScript;
    return s && s.src ? s.src.replace(/fun\.js(\?.*)?$/i, '') : '';
  })();
  const GAMES = [
    {
      id: 'mario',
      title: 'Super Cosmic Runner',
      genre: 'Platformer',
      href: 'mario.html',
      scoreKey: 'marioHighScore',
      scoreLabel: 'Best',
      suffix: ''
    },
    {
      id: 'orb',
      title: 'Cosmic Orb Catcher',
      genre: 'Arcade Reflex',
      href: 'game.html',
      scoreKey: 'cosmicHighScore',
      scoreLabel: 'Best',
      suffix: ''
    },
    {
      id: 'elden',
      title: 'Elden Cosmic',
      genre: 'Boss Duel',
      href: 'elden.html',
      scoreKey: 'eldenWins',
      scoreLabel: 'Wins',
      suffix: ''
    },
    {
      id: 'surfers',
      title: 'Cosmic Surfers',
      genre: 'Endless Runner',
      href: 'surfers.html',
      scoreKey: 'surfersHighScore',
      scoreLabel: 'Best',
      suffix: ''
    },
    {
      id: 'volleyball',
      title: 'Cosmic Spike',
      genre: 'Volleyball',
      href: 'volleyball.html',
      scoreKey: 'volleyWins',
      scoreLabel: 'Wins',
      suffix: ''
    },
    {
      id: 'valley',
      title: 'Cosmic Valley',
      genre: 'Farm Sim',
      href: 'stardew.html',
      scoreKey: 'valleyGold',
      scoreLabel: 'Gold',
      suffix: 'g',
      fallback: '120'
    },
    {
      id: 'kitty',
      title: 'Cosmic Kitty Cafe',
      genre: 'Bakery Sim',
      href: 'hellokitty.html',
      scoreKey: 'kittyCafeBest',
      scoreLabel: 'Best',
      suffix: ''
    },
    {
      id: 'fruits',
      title: 'Tangkap Buah',
      genre: 'Fruit Catcher',
      href: 'tangkap-buah/index.html',
      scoreKey: 'tangkapBuahBest',
      scoreLabel: 'Best',
      suffix: ''
    },
    {
      id: 'snake',
      title: 'Cosmic Snake',
      genre: 'Classic Arcade',
      href: 'snake.html',
      scoreKey: 'cosmicSnakeBest',
      scoreLabel: 'Best',
      suffix: ''
    },
    {
      id: 'memory',
      title: 'Cosmic Memory',
      genre: 'Card Puzzle',
      href: 'memory.html',
      scoreKey: 'cosmicMemoryBest',
      scoreLabel: 'Best',
      suffix: ''
    }
  ];

  const TRIVIA = [
    {
      q: 'Where does Syahmi currently study?',
      options: ['Politeknik METrO Kuala Lumpur', 'Universiti Malaya', 'UiTM Shah Alam', 'MMU Cyberjaya'],
      answer: 0,
      fact: 'Diploma of Information Technology, Politeknik METrO Kuala Lumpur (2026 - Present).'
    },
    {
      q: 'Which city in Malaysia is listed as Syahmi’s home base?',
      options: ['Penang', 'Putrajaya', 'Johor Bahru', 'Melaka'],
      answer: 1,
      fact: 'Putrajaya, Malaysia — right next door to Kuala Lumpur!'
    },
    {
      q: 'How many members make up The Cosmic Guys?',
      options: ['4', '5', '7', '9'],
      answer: 2,
      fact: 'Syahmi, Rayyan, Luqman, Alif, Muaz, Taib, and Zahin make up the 7-member crew.'
    },
    {
      q: 'Who are the four members of Swagilicious?',
      options: [
        'Fira, Sarveena, Mellyza, and Aliah',
        'Aina, Bella, Sara, and Hannah',
        'Nadia, Faridah, Lina, and Mei',
        'Syazwani, Alia, Nurin, and Huda'
      ],
      answer: 0,
      fact: 'Fira (Talker), Sarveena (Power Girl), Mellyza (Media), and Aliah (Sub Web Lead).'
    },
    {
      q: 'Which course code covers Web Design in the assignments section?',
      options: ['DFC1023', 'DBM2023', 'DFT3013', 'DFC2043'],
      answer: 2,
      fact: 'DFT3013 is Web Design, alongside Programming (DFC1023) and Database Systems (DFC2043).'
    },
    {
      q: 'In Tangkap Buah, what should you avoid catching?',
      options: ['Apples', 'Bananas', 'Watermelons', 'Bombs'],
      answer: 3,
      fact: 'Catch the fruit to build your score and dodge the bombs to protect your 3 lives!'
    }
  ];

  const MOODS = {
    emerald: { name: 'Emerald', accent: '#009c49', dark: '#007d3a', fill: '#009c49', fillHover: '#007d3a', soft: 'rgba(0, 156, 73, 0.12)', glow: 'rgba(0, 156, 73, 0.25)' },
    coral: { name: 'Coral', accent: '#e11d48', dark: '#be123c', fill: '#e11d48', fillHover: '#be123c', soft: 'rgba(225, 29, 72, 0.12)', glow: 'rgba(225, 29, 72, 0.25)' },
    cobalt: { name: 'Cobalt', accent: '#2563eb', dark: '#1d4ed8', fill: '#2563eb', fillHover: '#1d4ed8', soft: 'rgba(37, 99, 235, 0.12)', glow: 'rgba(37, 99, 235, 0.25)' },
    berry: { name: 'Berry', accent: '#7c3aed', dark: '#6d28d9', fill: '#7c3aed', fillHover: '#6d28d9', soft: 'rgba(124, 58, 237, 0.12)', glow: 'rgba(124, 58, 237, 0.25)' }
  };

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- Sound Engine (Web Audio API, user-opt-in) ---
  let audioCtx = null;
  let soundEnabled = localStorage.getItem('funSound') === 'on';

  function playTone(freq = 520, duration = 0.08, type = 'triangle', endFreq = null) {
    if (!soundEnabled) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      const now = audioCtx.currentTime;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + duration);
    } catch {
      // Ignore audio errors on restricted devices
    }
  }

  function playSuccessChord() {
    playTone(523.25, 0.12, 'triangle', 659.25);
    setTimeout(() => playTone(659.25, 0.14, 'triangle', 783.99), 65);
    setTimeout(() => playTone(783.99, 0.22, 'sine', 1046.5), 130);
  }

  function playOopsTone() {
    playTone(260, 0.16, 'sawtooth', 165);
  }

  // --- Toast Helper ---
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('theme-toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2400);
  }

  // --- Confetti Engine (Canvas overlay, compositor-friendly) ---
  let confettiCanvas = null;
  let confettiCtx = null;
  let particles = [];
  let confettiRaf = null;

  function ensureConfettiCanvas() {
    if (confettiCanvas) return;
    confettiCanvas = document.createElement('canvas');
    confettiCanvas.id = 'confetti-canvas';
    confettiCanvas.setAttribute('aria-hidden', 'true');
    confettiCanvas.style.cssText =
      'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9998;';
    document.body.appendChild(confettiCanvas);
    confettiCtx = confettiCanvas.getContext('2d');
    const resize = () => {
      confettiCanvas.width = window.innerWidth;
      confettiCanvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);
  }

  function launchConfetti(originX, originY, count = 42, rainbow = false) {
    if (prefersReducedMotion()) return;
    ensureConfettiCanvas();
    const mood = MOODS[localStorage.getItem('siteMood') || 'emerald'] || MOODS.emerald;
    const palette = rainbow
      ? ['#e11d48', '#f59e0b', '#009c49', '#2563eb', '#7c3aed', '#ec4899']
      : [mood.accent, '#f59e0b', '#38bdf8', '#f472b6', '#22c55e'];

    const cx = originX ?? window.innerWidth / 2;
    const cy = originY ?? window.innerHeight * 0.38;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 7.5;
      particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4.5,
        size: 5 + Math.random() * 6,
        color: palette[Math.floor(Math.random() * palette.length)],
        rotation: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 14,
        life: 1,
        decay: 0.012 + Math.random() * 0.012,
        shape: Math.random() > 0.45 ? 'rect' : 'circle'
      });
    }

    if (!confettiRaf) {
      const tick = () => {
        confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        particles = particles.filter((p) => p.life > 0);
        for (const p of particles) {
          p.vy += 0.22;
          p.vx *= 0.99;
          p.x += p.vx;
          p.y += p.vy;
          p.rotation += p.vRot;
          p.life -= p.decay;

          confettiCtx.save();
          confettiCtx.globalAlpha = Math.max(0, p.life);
          confettiCtx.translate(p.x, p.y);
          confettiCtx.rotate((p.rotation * Math.PI) / 180);
          confettiCtx.fillStyle = p.color;
          if (p.shape === 'rect') {
            confettiCtx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
          } else {
            confettiCtx.beginPath();
            confettiCtx.arc(0, 0, p.size / 2.2, 0, Math.PI * 2);
            confettiCtx.fill();
          }
          confettiCtx.restore();
        }
        if (particles.length > 0) {
          confettiRaf = requestAnimationFrame(tick);
        } else {
          confettiRaf = null;
          confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        }
      };
      confettiRaf = requestAnimationFrame(tick);
    }
  }

  // --- Mood / Accent Switcher ---
  function applyMood(moodKey) {
    const mood = MOODS[moodKey] || MOODS.emerald;
    const root = document.documentElement;
    root.style.setProperty('--accent', mood.accent);
    root.style.setProperty('--accent-dark', mood.dark);
    root.style.setProperty('--accent-fill', mood.fill);
    root.style.setProperty('--accent-fill-hover', mood.fillHover);
    root.style.setProperty('--accent-soft', mood.soft);
    root.style.setProperty('--accent-glow', mood.glow);
    document.querySelectorAll('[data-mood]').forEach((btn) => {
      const active = btn.getAttribute('data-mood') === moodKey;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  // --- Malaysia Greeting ---
  function getGreeting() {
    const hour = Number(
      new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit',
        hour12: false,
        timeZone: 'Asia/Kuala_Lumpur'
      }).format(new Date())
    );
    if (hour >= 5 && hour < 12) return 'Selamat pagi from Kuala Lumpur';
    if (hour >= 12 && hour < 18) return 'Good afternoon from Putrajaya';
    if (hour >= 18 && hour < 22) return 'Good evening — time for a game?';
    return 'Late-night coding session? Welcome in';
  }

  // --- Initialize Everything on DOMContentLoaded ---
  document.addEventListener('DOMContentLoaded', () => {
    // 1. Saved Theme & Dark Mode Toggle (single-bind guard)
    const themeBtn = document.getElementById('theme-btn');
    const isSavedDark = localStorage.getItem('theme') === 'dark';
    if (isSavedDark) {
      document.body.classList.add('dark-mode');
      if (themeBtn) themeBtn.textContent = 'Light Mode';
    }
    if (themeBtn && !themeBtn.dataset.stdBound) {
      themeBtn.dataset.stdBound = 'true';
      themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        themeBtn.textContent = isDark ? 'Light Mode' : 'Dark Mode';
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        playTone(isDark ? 360 : 580, 0.09, 'sine');
        showToast(isDark ? 'Dark mode enabled' : 'Light mode enabled');
      });
    }

    // 1b. Mobile Drawer Toggle
    const menuToggle = document.querySelector('.std-menu-toggle');
    const mobileDrawer = document.querySelector('.std-mobile-drawer');
    if (menuToggle && mobileDrawer) {
      menuToggle.addEventListener('click', () => {
        const open = mobileDrawer.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        menuToggle.textContent = open ? 'Close' : 'Menu';
      });
      mobileDrawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          mobileDrawer.classList.remove('open');
          menuToggle.setAttribute('aria-expanded', 'false');
          menuToggle.textContent = 'Menu';
        });
      });
    }

    // 1c. Desktop Dropdown Keyboard & Touch Support
    const dropdowns = document.querySelectorAll('.std-dropdown');
    if (dropdowns.length > 0) {
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          dropdowns.forEach((d) => d.classList.remove('open'));
          if (document.activeElement && document.activeElement.closest('.std-dropdown')) {
            document.activeElement.blur();
          }
        }
      });
      document.addEventListener('click', (e) => {
        if (!e.target.closest('.std-dropdown')) {
          dropdowns.forEach((d) => d.classList.remove('open'));
        }
      });
    }

    // 1d. Copy Email Button
    document.querySelectorAll('.contact-copy-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const value = btn.getAttribute('data-copy');
        if (!value) return;
        try {
          await navigator.clipboard.writeText(value);
          playTone(620, 0.08, 'triangle', 780);
          showToast(`Copied: ${value}`);
        } catch {
          showToast(value);
        }
      });
    });

    // 2. Saved Accent Mood
    const savedMood = localStorage.getItem('siteMood') || 'emerald';
    applyMood(savedMood);
    document.querySelectorAll('[data-mood]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const key = btn.getAttribute('data-mood');
        localStorage.setItem('siteMood', key);
        applyMood(key);
        const rect = e.currentTarget.getBoundingClientRect();
        launchConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 18);
        playTone(640, 0.08, 'triangle', 760);
        showToast(`Accent changed to ${MOODS[key].name}`);
      });
    });

    // 3. Sound Toggle
    const soundBtn = document.getElementById('sound-toggle');
    const syncSoundBtn = () => {
      if (!soundBtn) return;
      soundBtn.textContent = soundEnabled ? 'Sound: On' : 'Sound: Off';
      soundBtn.setAttribute('aria-pressed', soundEnabled ? 'true' : 'false');
      soundBtn.classList.toggle('active', soundEnabled);
    };
    syncSoundBtn();
    if (soundBtn) {
      soundBtn.addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        localStorage.setItem('funSound', soundEnabled ? 'on' : 'off');
        syncSoundBtn();
        if (soundEnabled) {
          playSuccessChord();
          showToast('Fun sound effects enabled');
        } else {
          showToast('Sound effects muted');
        }
      });
    }

    // 4. Interactive Live Malaysia Clock & Popover
    const liveClock = document.getElementById('live-clock');
    if (liveClock) {
      let use24Hour = localStorage.getItem('clock24h') === '1';

      const TIME_ICONS = {
        morning: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" y1="2" x2="6" y2="4"/><line x1="10" y1="2" x2="10" y2="4"/><line x1="14" y1="2" x2="14" y2="4"/></svg>',
        day: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
        evening: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 10V2"/><path d="m4.93 10.93 1.41 1.41"/><path d="M2 18h2"/><path d="M20 18h2"/><path d="m19.07 10.93-1.41 1.41"/><path d="M22 22H2"/><path d="m16 6-4 4-4-4"/><path d="M16 18a4 4 0 0 0-8 0"/></svg>',
        night: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>'
      };

      const CAKE_ICON = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8"/><path d="M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1"/><path d="M2 21h20"/><path d="M7 8v3"/><path d="M12 8v3"/><path d="M17 8v3"/><path d="M7 4h.01"/><path d="M12 4h.01"/><path d="M17 4h.01"/></svg>';

      const getTimeMeta = (hour) => {
        if (hour >= 5 && hour < 12) {
          return { key: 'morning', label: 'Morning Vibe', mood: 'Fresh morning in Malaysia — grab a teh tarik.' };
        }
        if (hour >= 12 && hour < 17) {
          return { key: 'day', label: 'Afternoon Energy', mood: 'Sunny midday hours — stay hydrated & keep building.' };
        }
        if (hour >= 17 && hour < 20) {
          return { key: 'evening', label: 'Golden Hour', mood: 'Sunset vibes in Putrajaya — great time for a game.' };
        }
        return { key: 'night', label: 'Late Night Mode', mood: 'Quiet night skies — cozy coding & arcade hours.' };
      };

      const getZoneParts = (date, timeZone) => {
        const parts = new Intl.DateTimeFormat('en-GB', {
          timeZone,
          year: 'numeric',
          month: 'numeric',
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hourCycle: 'h23'
        }).formatToParts(date);
        const map = {};
        for (const p of parts) map[p.type] = p.value;
        return {
          year: Number(map.year),
          month: Number(map.month),
          day: Number(map.day),
          hour: Number(map.hour),
          minute: Number(map.minute),
          second: Number(map.second)
        };
      };

      const pad2 = (n) => String(n).padStart(2, '0');

      const formatClockParts = (h24, min, sec, is24) => {
        if (is24) {
          return { h: pad2(h24), m: pad2(min), s: pad2(sec), suffix: '' };
        }
        const suffix = h24 >= 12 ? 'PM' : 'AM';
        const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
        return { h: pad2(h12), m: pad2(min), s: pad2(sec), suffix };
      };

      const getBirthdayCountdown = (now) => {
        // Syahmi's DOB: 17 September (Malaysia time, UTC+8)
        const my = getZoneParts(now, 'Asia/Kuala_Lumpur');
        const isBirthday = my.month === 9 && my.day === 17;
        if (isBirthday) {
          return { isBirthday: true, text: 'Happy Birthday, Syahmi! Tap to celebrate' };
        }
        let targetYear = my.year;
        if (my.month > 9 || (my.month === 9 && my.day > 17)) {
          targetYear += 1;
        }
        const targetUtc = Date.UTC(targetYear, 8, 17, -8, 0, 0);
        const diffMs = Math.max(0, targetUtc - now.getTime());
        const totalMins = Math.floor(diffMs / 60000);
        const days = Math.floor(totalMins / (60 * 24));
        const hours = Math.floor((totalMins % (60 * 24)) / 60);
        const mins = totalMins % 60;
        return { isBirthday: false, text: `${days}d ${hours}h ${mins}m · 17 Sep ${targetYear}` };
      };

      // Make navbar clock accessible & interactive
      liveClock.setAttribute('role', 'button');
      liveClock.setAttribute('tabindex', '0');
      liveClock.setAttribute('aria-haspopup', 'dialog');
      liveClock.setAttribute('aria-expanded', 'false');
      liveClock.setAttribute('aria-controls', 'clock-popover');
      liveClock.title = 'Click for world clocks, day progress & birthday countdown';

      // Create popover once on document body
      let popover = document.getElementById('clock-popover');
      if (!popover) {
        popover = document.createElement('div');
        popover.id = 'clock-popover';
        popover.className = 'clock-popover';
        popover.setAttribute('role', 'dialog');
        popover.setAttribute('aria-label', 'Live Malaysia Time and Date Details');
        popover.setAttribute('aria-hidden', 'true');
        popover.innerHTML = [
          '<div class="clock-pop-head">',
          '  <span class="clock-pop-badge" id="clock-pop-badge"></span>',
          '  <button type="button" class="clock-format-btn" id="clock-format-btn" aria-label="Switch between 12-hour and 24-hour time">12H</button>',
          '</div>',
          '<p class="clock-big-time" id="clock-big-time"></p>',
          '<p class="clock-full-date" id="clock-full-date"></p>',
          '<p class="clock-mood" id="clock-mood"></p>',
          '<div class="clock-progress-wrap">',
          '  <div class="clock-progress-meta">',
          '    <span>Day Progress (Malaysia)</span>',
          '    <strong id="clock-progress-pct">0%</strong>',
          '  </div>',
          '  <div class="clock-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" id="clock-progress-track">',
          '    <div class="clock-progress-fill" id="clock-progress-fill"></div>',
          '  </div>',
          '</div>',
          '<p class="clock-section-label">World Clocks</p>',
          '<div class="clock-world-list">',
          '  <div class="clock-world-row"><span class="clock-world-city">Kuala Lumpur <span class="clock-world-zone">MYT</span></span><span class="clock-world-time" id="cw-my"></span></div>',
          '  <div class="clock-world-row"><span class="clock-world-city">Tokyo <span class="clock-world-zone">JST</span></span><span class="clock-world-time" id="cw-jp"></span></div>',
          '  <div class="clock-world-row"><span class="clock-world-city">London <span class="clock-world-zone">UK</span></span><span class="clock-world-time" id="cw-uk"></span></div>',
          '</div>',
          '<button type="button" class="clock-bday-box" id="clock-bday-btn">',
          '  <span class="clock-bday-left">',
          '    <span class="clock-bday-title" id="clock-bday-title">Next Birthday</span>',
          '    <span class="clock-bday-sub" id="clock-bday-sub"></span>',
          '  </span>',
          `  <span class="clock-bday-icon">${CAKE_ICON}</span>`,
          '</button>'
        ].join('');
        document.body.appendChild(popover);
      }

      const popBadge = popover.querySelector('#clock-pop-badge');
      const formatBtn = popover.querySelector('#clock-format-btn');
      const bigTimeEl = popover.querySelector('#clock-big-time');
      const fullDateEl = popover.querySelector('#clock-full-date');
      const moodEl = popover.querySelector('#clock-mood');
      const progressPctEl = popover.querySelector('#clock-progress-pct');
      const progressTrackEl = popover.querySelector('#clock-progress-track');
      const progressFillEl = popover.querySelector('#clock-progress-fill');
      const cwMy = popover.querySelector('#cw-my');
      const cwJp = popover.querySelector('#cw-jp');
      const cwUk = popover.querySelector('#cw-uk');
      const bdayBtn = popover.querySelector('#clock-bday-btn');
      const bdayTitle = popover.querySelector('#clock-bday-title');
      const bdaySub = popover.querySelector('#clock-bday-sub');

      const updateClock = () => {
        const now = new Date();
        const my = getZoneParts(now, 'Asia/Kuala_Lumpur');
        const jp = getZoneParts(now, 'Asia/Tokyo');
        const uk = getZoneParts(now, 'Europe/London');
        const meta = getTimeMeta(my.hour);
        const iconSvg = TIME_ICONS[meta.key];
        const t = formatClockParts(my.hour, my.minute, my.second, use24Hour);

        const shortDate = now.toLocaleDateString('en-MY', {
          timeZone: 'Asia/Kuala_Lumpur',
          weekday: 'short',
          day: 'numeric',
          month: 'short'
        });

        liveClock.innerHTML =
          `<span class="clock-icon">${iconSvg}</span>` +
          `<span class="clock-date-part">${shortDate}</span>` +
          '<span class="clock-sep" aria-hidden="true">·</span>' +
          `<span class="clock-time-part">${t.h}<span class="clock-colon">:</span>${t.m}<span class="clock-sec"><span class="clock-colon">:</span>${t.s}</span>` +
          (t.suffix ? `<span class="clock-ampm">${t.suffix}</span>` : '') +
          '</span>';

        if (formatBtn) formatBtn.textContent = use24Hour ? '24H' : '12H';

        if (popover.classList.contains('open')) {
          if (popBadge) popBadge.innerHTML = `${iconSvg}<span>${meta.label}</span>`;
          if (bigTimeEl) {
            bigTimeEl.innerHTML =
              `${t.h}<span class="clock-colon">:</span>${t.m}<span class="clock-colon">:</span>${t.s}` +
              (t.suffix ? `<span class="clock-big-ampm">${t.suffix}</span>` : '');
          }
          if (fullDateEl) {
            fullDateEl.textContent = now.toLocaleDateString('en-MY', {
              timeZone: 'Asia/Kuala_Lumpur',
              weekday: 'long',
              day: 'numeric',
              month: 'long',
              year: 'numeric'
            });
          }
          if (moodEl) moodEl.textContent = meta.mood;

          const secToday = my.hour * 3600 + my.minute * 60 + my.second;
          const pct = Math.min(100, Math.max(0, (secToday / 86400) * 100));
          const pctRounded = pct.toFixed(1);
          if (progressPctEl) progressPctEl.textContent = `${pctRounded}%`;
          if (progressFillEl) progressFillEl.style.width = `${pctRounded}%`;
          if (progressTrackEl) progressTrackEl.setAttribute('aria-valuenow', String(Math.round(pct)));

          const fmtWorld = (p) => {
            const w = formatClockParts(p.hour, p.minute, p.second, use24Hour);
            return `${w.h}:${w.m}${w.suffix ? ` ${w.suffix}` : ''}`;
          };
          if (cwMy) cwMy.textContent = fmtWorld(my);
          if (cwJp) cwJp.textContent = fmtWorld(jp);
          if (cwUk) cwUk.textContent = fmtWorld(uk);

          const bday = getBirthdayCountdown(now);
          if (bdayTitle) bdayTitle.textContent = bday.isBirthday ? 'Birthday Today' : 'Next Birthday';
          if (bdaySub) bdaySub.textContent = bday.text;
        }
      };

      const positionPopover = () => {
        if (window.innerWidth <= 600) {
          const nav = document.querySelector('.std-navbar');
          const navBottom = nav ? Math.round(nav.getBoundingClientRect().bottom) : 56;
          popover.style.top = `${navBottom + 8}px`;
          popover.style.right = '12px';
          popover.style.left = '12px';
          return;
        }
        popover.style.left = '';
        const rect = liveClock.getBoundingClientRect();
        if (rect.width > 0) {
          const rightOffset = Math.max(14, window.innerWidth - rect.right);
          popover.style.top = `${Math.round(rect.bottom + 10)}px`;
          popover.style.right = `${Math.round(rightOffset)}px`;
        }
      };

      const setClockOpen = (open) => {
        if (open) positionPopover();
        popover.classList.toggle('open', open);
        popover.setAttribute('aria-hidden', open ? 'false' : 'true');
        liveClock.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (open) {
          updateClock();
          playTone(560, 0.06, 'sine', 700);
        }
      };

      const toggleClock = () => setClockOpen(!popover.classList.contains('open'));

      liveClock.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleClock();
      });

      liveClock.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggleClock();
        }
      });

      if (formatBtn) {
        formatBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          use24Hour = !use24Hour;
          localStorage.setItem('clock24h', use24Hour ? '1' : '0');
          updateClock();
          playTone(use24Hour ? 620 : 480, 0.06, 'triangle');
          showToast(`Clock switched to ${use24Hour ? '24-hour' : '12-hour'} format`);
        });
      }

      if (bdayBtn) {
        bdayBtn.addEventListener('click', (e) => {
          const rect = bdayBtn.getBoundingClientRect();
          const bday = getBirthdayCountdown(new Date());
          launchConfetti(rect.left + rect.width / 2, rect.top, bday.isBirthday ? 85 : 32, bday.isBirthday);
          playSuccessChord();
          showToast(bday.isBirthday ? 'Happy Birthday, Syahmi!' : `Birthday countdown: ${bday.text}`);
        });
      }

      document.addEventListener('click', (e) => {
        if (
          popover.classList.contains('open') &&
          !popover.contains(e.target) &&
          !liveClock.contains(e.target)
        ) {
          setClockOpen(false);
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && popover.classList.contains('open')) {
          setClockOpen(false);
          liveClock.focus();
        }
      });

      window.addEventListener('resize', () => {
        if (popover.classList.contains('open')) positionPopover();
      });

      updateClock();
      setInterval(updateClock, 1000);
    }

    // 5. Dynamic Greeting
    const greetingEl = document.getElementById('dynamic-greeting');
    if (greetingEl) greetingEl.textContent = getGreeting();

    // 6. Send a Smile Counter + Confetti
    const smileBtn = document.getElementById('smile-btn');
    const smileCountEl = document.getElementById('smile-count');
    let smileCount = Number(localStorage.getItem('smileCount')) || 0;
    const renderSmile = () => {
      if (smileCountEl) smileCountEl.textContent = smileCount;
    };
    renderSmile();
    if (smileBtn) {
      smileBtn.addEventListener('click', (e) => {
        smileCount += 1;
        localStorage.setItem('smileCount', smileCount);
        renderSmile();
        const rect = e.currentTarget.getBoundingClientRect();
        launchConfetti(rect.left + rect.width / 2, rect.top, smileCount % 10 === 0 ? 75 : 28, smileCount % 10 === 0);
        if (smileCount % 10 === 0) {
          playSuccessChord();
          showToast(`Milestone! ${smileCount} smiles dropped`);
        } else {
          playTone(460 + Math.min(smileCount * 10, 260), 0.08, 'triangle', 740);
        }
        smileBtn.classList.remove('pop-bounce');
        void smileBtn.offsetWidth;
        smileBtn.classList.add('pop-bounce');
      });
    }

    // 7. Surprise Me / Spin a Random Game (works on both index.html and arcade.html)
    const spinBtn = document.getElementById('spin-game-btn');
    const spinResult = document.getElementById('spin-result');
    if (spinBtn) {
      let spinning = false;
      spinBtn.addEventListener('click', () => {
        if (spinning) return;
        spinning = true;
        spinBtn.disabled = true;
        let ticks = 0;
        const maxTicks = 12;
        const interval = setInterval(() => {
          const sample = GAMES[Math.floor(Math.random() * GAMES.length)];
          if (spinResult) {
            spinResult.innerHTML = `<span class="spin-rolling">Picking: ${sample.title}</span>`;
          }
          playTone(300 + ticks * 26, 0.04, 'square');
          ticks += 1;
          if (ticks >= maxTicks) {
            clearInterval(interval);
            const chosen = GAMES[Math.floor(Math.random() * GAMES.length)];
            spinning = false;
            spinBtn.disabled = false;
            playSuccessChord();
            const rect = spinBtn.getBoundingClientRect();
            launchConfetti(rect.left + rect.width / 2, rect.top, 26);

            if (spinResult) {
              spinResult.innerHTML = `Up next: <strong>${chosen.title}</strong> (${chosen.genre}) &nbsp;<a href="${chosen.href}" class="inline-play-link">Play now &rarr;</a>`;
            }

            // Highlight matching card on arcade.html if present
            const cards = document.querySelectorAll('.game-card');
            if (cards.length > 0) {
              cards.forEach((c) => c.classList.remove('picked-highlight'));
              const match = document.querySelector(`.game-card a[href="${chosen.href}"]`);
              if (match) {
                const card = match.closest('.game-card');
                if (card) {
                  card.classList.add('picked-highlight');
                  card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
              }
            }
          }
        }, 70);
      });
    }

    // 8. Populate Live Arcade High Scores (both index.html and arcade.html)
    const idMap = {
      mario: 'mario-best',
      orb: 'orb-best',
      elden: 'elden-wins',
      surfers: 'surfers-best',
      volleyball: 'volley-wins',
      valley: 'valley-gold',
      kitty: 'kitty-best',
      fruits: 'fruits-best',
      snake: 'snake-best',
      memory: 'memory-best'
    };
    GAMES.forEach((g) => {
      const el = document.getElementById(idMap[g.id]);
      if (el) {
        const val = localStorage.getItem(g.scoreKey) || g.fallback || '0';
        el.textContent = `${val}${g.suffix}`;
      }
    });

    // Optional compact scoreboard strip on homepage
    const arcadeStrip = document.getElementById('arcade-quick-grid');
    if (arcadeStrip) {
      arcadeStrip.innerHTML = GAMES.map((g) => {
        const val = localStorage.getItem(g.scoreKey) || g.fallback || '0';
        return `
          <a href="${g.href}" class="quick-game-card">
            <span class="quick-game-meta">${g.genre}</span>
            <strong class="quick-game-title">${g.title}</strong>
            <span class="quick-game-score">${g.scoreLabel}: ${val}${g.suffix}</span>
          </a>
        `;
      }).join('');
    }

    // 9. Arcade Category Filter Buttons (arcade.html)
    const filterButtons = document.querySelectorAll('[data-game-filter]');
    if (filterButtons.length > 0) {
      filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const cat = btn.getAttribute('data-game-filter');
          filterButtons.forEach((b) => b.classList.toggle('active', b === btn));
          playTone(540, 0.05, 'triangle');
          document.querySelectorAll('.game-card[data-category]').forEach((card) => {
            const match = cat === 'all' || card.getAttribute('data-category') === cat;
            card.style.display = match ? 'flex' : 'none';
          });
        });
      });
    }

    // 10. Quick Trivia Mini-Quiz (index.html)
    const quizBox = document.getElementById('trivia-quiz');
    if (quizBox) {
      let currentIdx = 0;
      let score = 0;
      let streak = 0;
      let answered = false;
      let bestQuiz = Number(localStorage.getItem('triviaBest')) || 0;

      const renderQuiz = () => {
        if (currentIdx >= TRIVIA.length) {
          if (score > bestQuiz) {
            bestQuiz = score;
            localStorage.setItem('triviaBest', bestQuiz);
          }
          const perfect = score === TRIVIA.length;
          if (perfect) launchConfetti(window.innerWidth / 2, window.innerHeight * 0.4, 90, true);
          quizBox.innerHTML = `
            <div class="quiz-finish">
              <p class="quiz-kicker">Quiz Complete</p>
              <h3>You scored ${score} / ${TRIVIA.length}</h3>
              <p class="quiz-fact">${perfect ? 'Perfect run! You officially know the whole squad.' : `Best score saved: ${bestQuiz} / ${TRIVIA.length}. Want another shot?`}</p>
              <button type="button" id="quiz-restart-btn" class="action-btn">Play Again</button>
            </div>
          `;
          document.getElementById('quiz-restart-btn').addEventListener('click', () => {
            currentIdx = 0;
            score = 0;
            streak = 0;
            answered = false;
            playTone(520, 0.07, 'triangle');
            renderQuiz();
          });
          return;
        }

        const item = TRIVIA[currentIdx];
        quizBox.innerHTML = `
          <div class="quiz-top">
            <span class="quiz-meta">Question ${currentIdx + 1} of ${TRIVIA.length}</span>
            <span class="quiz-meta tabular">Score: ${score} · Streak: ${streak} · Best: ${bestQuiz}</span>
          </div>
          <h3 class="quiz-question">${item.q}</h3>
          <div class="quiz-options">
            ${item.options
              .map(
                (opt, i) =>
                  `<button type="button" class="quiz-option" data-opt="${i}">${opt}</button>`
              )
              .join('')}
          </div>
          <div class="quiz-feedback" id="quiz-feedback" aria-live="polite"></div>
        `;

        quizBox.querySelectorAll('.quiz-option').forEach((btn) => {
          btn.addEventListener('click', () => {
            if (answered) return;
            answered = true;
            const pick = Number(btn.getAttribute('data-opt'));
            const feedback = document.getElementById('quiz-feedback');
            quizBox.querySelectorAll('.quiz-option').forEach((b, i) => {
              b.disabled = true;
              if (i === item.answer) b.classList.add('correct');
            });

            if (pick === item.answer) {
              score += 1;
              streak += 1;
              playSuccessChord();
              const rect = btn.getBoundingClientRect();
              launchConfetti(rect.left + rect.width / 2, rect.top, 24);
              feedback.innerHTML = `<p class="quiz-fact"><strong>Spot on.</strong> ${item.fact}</p><button type="button" class="action-btn quiz-next-btn" id="quiz-next">Next Question &rarr;</button>`;
            } else {
              streak = 0;
              btn.classList.add('wrong');
              playOopsTone();
              feedback.innerHTML = `<p class="quiz-fact"><strong>Close!</strong> ${item.fact}</p><button type="button" class="action-btn quiz-next-btn" id="quiz-next">Next Question &rarr;</button>`;
            }

            document.getElementById('quiz-next').addEventListener('click', () => {
              currentIdx += 1;
              answered = false;
              playTone(480, 0.06, 'triangle');
              renderQuiz();
            });
          });
        });
      };

      renderQuiz();
    }

    // 11. Photo Lightbox (index.html)
    const lightbox = document.getElementById('photo-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCap = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');

    const closeLightbox = () => {
      if (!lightbox) return;
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
    };

    if (lightbox && lightboxImg) {
      document.querySelectorAll('.lightbox-trigger').forEach((img) => {
        img.setAttribute('tabindex', '0');
        img.setAttribute('role', 'button');
        const open = () => {
          lightboxImg.src = img.currentSrc || img.src;
          lightboxImg.alt = img.alt || 'Gallery photo';
          if (lightboxCap) lightboxCap.textContent = img.getAttribute('data-caption') || img.alt || '';
          lightbox.classList.add('open');
          lightbox.setAttribute('aria-hidden', 'false');
          playTone(540, 0.06, 'sine');
        };
        img.addEventListener('click', open);
        img.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            open();
          }
        });
      });

      if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeLightbox();
      });
    }

    // 12. Easter Egg #1: Click profile photo 5 times
    const profilePic = document.querySelector('.profile-pic');
    if (profilePic) {
      let picClicks = 0;
      let picTimer = null;
      profilePic.addEventListener('click', () => {
        picClicks += 1;
        clearTimeout(picTimer);
        picTimer = setTimeout(() => {
          picClicks = 0;
        }, 2000);
        if (picClicks === 5) {
          picClicks = 0;
          const rect = profilePic.getBoundingClientRect();
          launchConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 70, true);
          playSuccessChord();
          showToast('Secret unlocked! Thanks for exploring');
          profilePic.classList.remove('egg-spin');
          void profilePic.offsetWidth;
          profilePic.classList.add('egg-spin');
        }
      });
    }

    // 13. Easter Egg #2: Konami Code
    const konami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIdx = 0;
    document.addEventListener('keydown', (e) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (key === konami[konamiIdx]) {
        konamiIdx += 1;
        if (konamiIdx === konami.length) {
          konamiIdx = 0;
          launchConfetti(window.innerWidth / 2, window.innerHeight * 0.35, 110, true);
          playSuccessChord();
          showToast('Konami code unlocked! Cosmic mode celebrating');
        }
      } else {
        konamiIdx = key === konami[0] ? 1 : 0;
      }
    });

    // 14. Scroll-reveal helper (keeps primary content immediately visible above fold)
    const revealEls = document.querySelectorAll('.reveal-card, .feature-row');
    if ('IntersectionObserver' in window && !prefersReducedMotion()) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('active');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('active'));
    }

    // 15. Fade-in hero text on load
    const fadeElements = document.querySelectorAll('.fade-text');
    setTimeout(() => {
      fadeElements.forEach((el) => el.classList.add('visible'));
    }, 60);

    // 16. Feedback Button & Modal (GitHub Issues + Google Form)
    const REPO_ISSUES = 'https://github.com/KLPOWERX/Website-Personal-New/issues';
    // Paste your real Google Form link below (e.g. https://forms.gle/... or https://docs.google.com/forms/d/e/.../viewform)
    const GOOGLE_FORM_URL = 'https://forms.gle/bmHY9capkSYcMziC7';
    const FEEDBACK_EMAIL = 'syahmihakimi1503@gmail.com';
    const isValidGoogleForm = /^https:\/\/(docs\.google\.com\/forms\/|forms\.gle\/)/i.test(GOOGLE_FORM_URL.trim());
    const embedGoogleFormUrl = (() => {
      const trimmed = GOOGLE_FORM_URL.trim();
      if (/^https:\/\/docs\.google\.com\/forms\/.*\/viewform/i.test(trimmed)) {
        return trimmed.includes('?') ? `${trimmed}&embedded=true` : `${trimmed}?embedded=true`;
      }
      return '';
    })();

    if (!document.getElementById('fb-backdrop')) {
      const fab = document.createElement('button');
      fab.type = 'button';
      fab.className = 'fb-fab';
      fab.setAttribute('aria-label', 'Open feedback form');
      fab.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg><span>Feedback</span>';

      const googleFormPanelHtml = isValidGoogleForm
        ? `
          ${embedGoogleFormUrl ? `<iframe class="fb-gform-frame" src="${embedGoogleFormUrl}" title="Google Form Feedback" loading="lazy">Loading form&hellip;</iframe>` : ''}
          <div class="fb-gform-card">
            <h3>Submit via Google Form</h3>
            <p>No GitHub account needed! Send your feedback, rating, or game suggestions straight to my Google Form.</p>
            <div class="fb-gform-actions">
              <a href="${GOOGLE_FORM_URL.trim()}" class="std-btn" id="fb-gform-link" target="_blank" rel="noopener noreferrer">Open Google Form &rarr;</a>
            </div>
          </div>
        `
        : `
          <div class="fb-gform-card">
            <h3>Google Form Link Not Added Yet</h3>
            <p>Paste your Google Form URL into <strong>GOOGLE_FORM_URL</strong> in <code>fun.js</code> to activate it here. In the meantime, you can send feedback via GitHub or email.</p>
            <div class="fb-gform-actions">
              <button type="button" class="std-btn-outline" id="fb-switch-gh">Use GitHub Instead</button>
              <a href="mailto:${FEEDBACK_EMAIL}?subject=${encodeURIComponent('Website Feedback')}" class="std-btn">Email Me &rarr;</a>
            </div>
          </div>
        `;

      const backdrop = document.createElement('div');
      backdrop.id = 'fb-backdrop';
      backdrop.className = 'fb-backdrop';
      backdrop.setAttribute('role', 'dialog');
      backdrop.setAttribute('aria-modal', 'true');
      backdrop.setAttribute('aria-hidden', 'true');
      backdrop.setAttribute('aria-labelledby', 'fb-modal-title');
      backdrop.innerHTML = `
        <div class="fb-modal">
          <div class="fb-modal-head">
            <div>
              <h2 id="fb-modal-title">Send Feedback</h2>
              <p>Choose GitHub Issues or Google Form.</p>
            </div>
            <button type="button" class="fb-close" id="fb-close" aria-label="Close feedback modal">&times;</button>
          </div>
          <div class="fb-tabs" role="tablist" aria-label="Feedback destination">
            <button type="button" class="fb-tab active" id="fb-tab-github" role="tab" aria-selected="true" aria-controls="fb-pane-github" data-fb-tab="github">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13v3.16c0 .3.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>
              <span>GitHub</span>
            </button>
            <button type="button" class="fb-tab" id="fb-tab-gform" role="tab" aria-selected="false" aria-controls="fb-pane-gform" data-fb-tab="gform">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><line x1="8" y1="8" x2="16" y2="8"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="8" y1="16" x2="12" y2="16"/></svg>
              <span>Google Form</span>
            </button>
          </div>
          <div id="fb-pane-github" class="fb-pane" role="tabpanel" aria-labelledby="fb-tab-github">
            <div class="fb-cats" role="group" aria-label="Feedback category">
              <button type="button" class="fb-cat active" data-fb-cat="Idea">Idea</button>
              <button type="button" class="fb-cat" data-fb-cat="Bug">Bug</button>
              <button type="button" class="fb-cat" data-fb-cat="Compliment">Compliment</button>
              <button type="button" class="fb-cat" data-fb-cat="Game">Game</button>
            </div>
            <div class="fb-field">
              <label for="fb-name">Your name (optional)</label>
              <input id="fb-name" type="text" placeholder="e.g. Rayyan or Anonymous">
            </div>
            <div class="fb-field">
              <label for="fb-title">Short title</label>
              <input id="fb-title" type="text" placeholder="Quick summary of your feedback">
            </div>
            <div class="fb-field">
              <label for="fb-comment">Comment</label>
              <textarea id="fb-comment" placeholder="Share your thoughts, bug details, or game ideas..."></textarea>
            </div>
            <div class="fb-actions">
              <a href="${REPO_ISSUES}" class="fb-view-link" target="_blank" rel="noopener noreferrer">View all comments &rarr;</a>
              <a id="fb-submit-link" href="${REPO_ISSUES}/new" class="std-btn" target="_blank" rel="noopener noreferrer">Post on GitHub &rarr;</a>
            </div>
            <div class="fb-alt-row">
              <span>No GitHub account?</span>
              <button type="button" class="fb-view-link" id="fb-switch-gform">Use Google Form instead &rarr;</button>
            </div>
          </div>
          <div id="fb-pane-gform" class="fb-pane" role="tabpanel" aria-labelledby="fb-tab-gform" hidden>
            ${googleFormPanelHtml}
          </div>
        </div>
      `;

      document.body.appendChild(fab);
      document.body.appendChild(backdrop);

      let selectedCat = 'Idea';
      const nameInput = document.getElementById('fb-name');
      const titleInput = document.getElementById('fb-title');
      const commentInput = document.getElementById('fb-comment');
      const submitLink = document.getElementById('fb-submit-link');
      const closeBtn = document.getElementById('fb-close');
      const tabBtns = backdrop.querySelectorAll('.fb-tab');
      const paneGithub = document.getElementById('fb-pane-github');
      const paneGform = document.getElementById('fb-pane-gform');

      const setFbTab = (tab) => {
        const isGh = tab === 'github';
        tabBtns.forEach((b) => {
          const active = b.getAttribute('data-fb-tab') === tab;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        paneGithub.hidden = !isGh;
        paneGform.hidden = isGh;
        playTone(isGh ? 520 : 600, 0.05, 'triangle');
      };

      const updateIssueUrl = () => {
        const rawTitle = (titleInput.value || '').trim() || 'Website feedback';
        const fullTitle = `[${selectedCat}] ${rawTitle}`;
        const author = (nameInput.value || '').trim() || 'Anonymous visitor';
        const comment = (commentInput.value || '').trim() || '(Write your comment here)';
        const body = [
          `**Category:** ${selectedCat}`,
          `**From:** ${author}`,
          `**Page:** ${window.location.pathname}`,
          '',
          comment
        ].join('\n');
        submitLink.href = `${REPO_ISSUES}/new?title=${encodeURIComponent(fullTitle)}&body=${encodeURIComponent(body)}`;
      };

      const openFb = () => {
        updateIssueUrl();
        backdrop.classList.add('open');
        backdrop.setAttribute('aria-hidden', 'false');
        if (!paneGithub.hidden) titleInput.focus();
        playTone(540, 0.06, 'sine');
      };

      const closeFb = () => {
        backdrop.classList.remove('open');
        backdrop.setAttribute('aria-hidden', 'true');
      };

      fab.addEventListener('click', openFb);
      document.querySelectorAll('.js-open-feedback').forEach((el) => {
        el.addEventListener('click', (e) => {
          e.preventDefault();
          openFb();
        });
      });

      tabBtns.forEach((b) => {
        b.addEventListener('click', () => setFbTab(b.getAttribute('data-fb-tab')));
      });
      const switchGform = document.getElementById('fb-switch-gform');
      if (switchGform) switchGform.addEventListener('click', () => setFbTab('gform'));
      const switchGh = document.getElementById('fb-switch-gh');
      if (switchGh) switchGh.addEventListener('click', () => setFbTab('github'));

      const gformLink = document.getElementById('fb-gform-link');
      if (gformLink) {
        gformLink.addEventListener('click', () => {
          showToast('Opening Google Form');
          setTimeout(closeFb, 200);
        });
      }

      closeBtn.addEventListener('click', closeFb);
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeFb();
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && backdrop.classList.contains('open')) closeFb();
      });

      backdrop.querySelectorAll('.fb-cat').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedCat = btn.getAttribute('data-fb-cat') || 'Idea';
          backdrop.querySelectorAll('.fb-cat').forEach((b) => b.classList.toggle('active', b === btn));
          updateIssueUrl();
          playTone(580, 0.05, 'triangle');
        });
      });

      [nameInput, titleInput, commentInput].forEach((input) => {
        input.addEventListener('input', updateIssueUrl);
      });

      submitLink.addEventListener('click', () => {
        updateIssueUrl();
        showToast('Opening GitHub to post your feedback');
        setTimeout(closeFb, 200);
      });

      updateIssueUrl();
    }

    // 17. Floating Bottom-Right Listening to Music Playlist Widget
    const PLAYLIST = [
      {
        num: '01',
        title: 'Golden Hour',
        artist: 'JVKE',
        src: `${FUN_BASE}music/golden-hour.mp3`,
        fileLabel: 'music/golden-hour.mp3',
        ytUrl: 'https://youtube.com'
      },
      {
        num: '02',
        title: 'Stop The Wedding',
        artist: 'ASHE',
        src: `${FUN_BASE}music/stop-the-wedding.mp3`,
        fileLabel: 'music/stop-the-wedding.mp3',
        ytUrl: 'https://youtube.com'
      },
      {
        num: '03',
        title: 'putih-putih',
        artist: 'ST-12',
        src: `${FUN_BASE}music/putih-putih.mp3`,
        fileLabel: 'music/putih-putih.mp3',
        ytUrl: 'https://youtube.com'
      },
      {
        num: '04',
        title: 'Tomboy',
        artist: 'I-dle',
        src: `${FUN_BASE}music/tomboy.mp3`,
        fileLabel: 'music/tomboy.mp3',
        ytUrl: 'https://youtube.com'
      },
      {
        num: '05',
        title: 'Die With A Smile',
        artist: 'Lady Gaga & Bruno Mars',
        src: `${FUN_BASE}music/die-with-a-smile.mp3`,
        fileLabel: 'music/die-with-a-smile.mp3',
        ytUrl: 'https://youtube.com'
      },
      {
        num: '06',
        title: 'Memori Tercipta ',
        artist: 'Shila Amzah',
        src: `${FUN_BASE}music/memori-tercipta.mp3`,
        fileLabel: 'music/memori-tercipta.mp3',
        ytUrl: 'https://youtube.com'
      },
      {
        num: '07',
        title: 'What is love?',
        artist: 'TWICE',
        src: `${FUN_BASE}music/what-is-love.mp3`,
        fileLabel: 'music/what-is-love.mp3',
        ytUrl: 'https://youtube.com'
      },
      {
        num: '08',
        title: 'Low Cortisol',
        artist: 'Agnes Tycon',
        src: `${FUN_BASE}music/low-cortisol.mp3`,
        fileLabel: 'music/low-cortisol.mp3',
        ytUrl: 'https://youtube.com'
      }
    ];

    if (!document.getElementById('music-widget-styles')) {
      const mStyle = document.createElement('style');
      mStyle.id = 'music-widget-styles';
      mStyle.textContent = `
        .music-widget {
          position: fixed;
          bottom: 24px;
          right: 24px;
          left: auto;
          z-index: 1500;
          font-family: Georgia, 'Times New Roman', serif;
        }
        .music-fab {
          display: flex;
          align-items: center;
          gap: 14px;
          background-color: #ebe3d5;
          border: 1.5px solid #c9bea9;
          border-radius: 18px;
          padding: 12px 18px;
          cursor: pointer;
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.22);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .music-fab:hover {
          transform: translateY(-3px);
        }
        .music-widget.open .music-fab {
          display: none;
        }
        .music-panel {
          display: none;
          width: 350px;
          max-height: 78vh;
          overflow-y: auto;
          background-color: #ebe3d5;
          border: 1.5px solid #c9bea9;
          border-radius: 18px;
          padding: 18px 20px;
          box-shadow: 0 16px 36px rgba(0, 0, 0, 0.28);
        }
        .music-widget.open .music-panel {
          display: block;
        }
        @keyframes noteIdleFloat {
          0%, 100% { transform: translateY(0) rotate(-6deg); }
          50% { transform: translateY(-4px) rotate(6deg); }
        }
        @keyframes noteDanceBeat {
          0%, 100% { transform: translateY(0) scale(1) rotate(-12deg); }
          25% { transform: translateY(-6px) scale(1.16) rotate(10deg); }
          50% { transform: translateY(0) scale(0.95) rotate(-8deg); }
          75% { transform: translateY(-5px) scale(1.14) rotate(12deg); }
        }
        @keyframes miniNoteRise {
          0% { opacity: 1; transform: translate(0, 0) scale(0.85); }
          100% { opacity: 0; transform: translate(var(--dx, 14px), -38px) scale(1.3); }
        }
        .music-vinyl {
          position: relative;
          width: 44px;
          height: 44px;
          border-radius: 14px;
          background: linear-gradient(135deg, #009c49, #10b981);
          color: #ffffff;
          font-size: 24px;
          font-weight: bold;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: 0 4px 12px rgba(0, 156, 73, 0.35);
          animation: noteIdleFloat 2.4s ease-in-out infinite;
        }
        .music-vinyl-lg {
          width: 50px;
          height: 50px;
          font-size: 27px;
        }
        .music-widget.is-playing .music-vinyl {
          animation: noteDanceBeat 0.75s ease-in-out infinite;
          background: linear-gradient(135deg, #009c49, #34d399);
          box-shadow: 0 0 16px rgba(52, 211, 153, 0.65);
        }

        /* Sync Main Music Badge with Active Page Theme Vibe */
        body[data-vibe="coral"] .music-vinyl {
          background: linear-gradient(135deg, #e11d48, #fb7185);
          box-shadow: 0 4px 12px rgba(225, 29, 72, 0.35);
        }
        body[data-vibe="cobalt"] .music-vinyl {
          background: linear-gradient(135deg, #2563eb, #38bdf8);
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.35);
        }
        body[data-vibe="berry"] .music-vinyl {
          background: linear-gradient(135deg, #9333ea, #c084fc);
          box-shadow: 0 4px 12px rgba(147, 51, 234, 0.35);
        }

        .mini-floating-note {
          position: absolute;
          top: 4px;
          left: 50%;
          font-size: 15px;
          font-weight: bold;
          pointer-events: none;
          animation: miniNoteRise 1.2s ease-out forwards;
        }
        .music-fab-copy {
          text-align: left;
        }
        .music-fab-title, .music-panel-title {
          display: block;
          font-size: 19px;
          font-weight: 400;
          color: #1c1917;
          margin: 0;
        }
        .music-fab-sub, .music-panel-sub {
          display: block;
          font-family: 'Segoe UI', sans-serif;
          font-size: 10px;
          letter-spacing: 1.4px;
          text-transform: uppercase;
          color: #78716c;
          margin: 3px 0 0;
        }
        .music-panel-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 12px;
          border-bottom: 1px solid #c9bea9;
          margin-bottom: 12px;
        }
        .music-panel-title-wrap {
          display: flex;
          align-items: center;
          gap: 14px;
        }
        .music-close {
          background: none;
          border: none;
          font-size: 24px;
          color: #78716c;
          cursor: pointer;
          line-height: 1;
        }
        .music-playlist-heading {
          font-style: italic;
          font-size: 16px;
          color: #1c1917;
          margin: 0 0 10px;
        }
        .music-track {
          background-color: #f3ede2;
          border: 1px solid #d6cbb8;
          border-radius: 12px;
          padding: 10px 12px;
          margin-bottom: 10px;
        }
        .music-track.is-playing {
          border-color: #009c49;
        }
        .music-track-title {
          font-size: 13.5px;
          color: #1c1917;
          margin: 0 0 6px;
        }
        .music-audio {
          width: 100%;
          height: 32px;
        }
        .music-track-hint {
          display: none;
          justify-content: space-between;
          align-items: center;
          font-family: 'Segoe UI', sans-serif;
          font-size: 11px;
          color: #78716c;
          margin: 6px 0 0;
        }
        .music-track.is-missing .music-track-hint {
          display: flex;
        }
        .music-yt-link {
          color: #009c49;
          font-weight: 600;
          text-decoration: none;
        }

        /* Dark Mode Support */
        body.dark-mode .music-fab,
        body.dark-mode .music-panel {
          background-color: #1e293b;
          border-color: #334155;
        }
        body.dark-mode .music-fab-title,
        body.dark-mode .music-panel-title,
        body.dark-mode .music-playlist-heading,
        body.dark-mode .music-track-title {
          color: #f1f5f9;
        }
        body.dark-mode .music-fab-sub,
        body.dark-mode .music-panel-sub,
        body.dark-mode .music-close,
        body.dark-mode .music-track-hint {
          color: #94a3b8;
        }
        body.dark-mode .music-panel-head {
          border-bottom-color: #334155;
        }
        body.dark-mode .music-track {
          background-color: #0f172a;
          border-color: #334155;
        }

        @media (max-width: 480px) {
          .music-widget {
            right: 12px;
            left: 12px;
          }
          .music-panel {
            width: auto;
          }
        }
      `;
      document.head.appendChild(mStyle);
    }

    if (!document.getElementById('music-widget')) {
      const widget = document.createElement('aside');
      widget.id = 'music-widget';
      widget.className = 'music-widget';
      widget.setAttribute('aria-label', 'Music playlist');

      const tracksHtml = PLAYLIST.map(
        (t, idx) => `
          <div class="music-track" data-track-idx="${idx}">
            <p class="music-track-title">${t.num}. ${t.title} ( ${t.artist} )</p>
            <audio class="music-audio" controls preload="metadata" data-track-idx="${idx}">
              <source src="${t.src}" type="audio/mpeg">
              Your browser does not support audio playback.
            </audio>
            <p class="music-track-hint">
              <span>Add MP3: <code>${t.fileLabel}</code></span>
              <a class="music-yt-link" href="${t.ytUrl}" target="_blank" rel="noopener noreferrer">YouTube &rarr;</a>
            </p>
          </div>
        `
      ).join('');

      widget.innerHTML = `
        <div class="music-panel" id="music-panel" role="region" aria-label="My Favourite Playlist" aria-hidden="true">
          <div class="music-panel-head">
            <div class="music-panel-title-wrap">
              <div class="music-vinyl music-vinyl-lg" aria-hidden="true">♫</div>
              <div>
                <h2 class="music-panel-title">Listening to Music</h2>
                <p class="music-panel-sub">✧ Click to discover ✧</p>
              </div>
            </div>
            <button type="button" class="music-close" id="music-close" aria-label="Minimize music player">&times;</button>
          </div>
          <p class="music-playlist-heading">My Favourite Playlist</p>
          <div class="music-track-list">${tracksHtml}</div>
        </div>
        <button type="button" class="music-fab" id="music-fab" aria-expanded="false" aria-controls="music-panel">
          <span class="music-vinyl" aria-hidden="true">♫</span>
          <span class="music-fab-copy">
            <span class="music-fab-title">Listening to Music</span>
            <span class="music-fab-sub">✧ Click to discover ✧</span>
          </span>
        </button>
      `;

      document.body.appendChild(widget);

      const fabBtn = document.getElementById('music-fab');
      const closeMusicBtn = document.getElementById('music-close');
      const musicPanel = document.getElementById('music-panel');
      const audioEls = Array.from(widget.querySelectorAll('.music-audio'));
      const STORAGE_KEY = 'cosmicMusicPlayerState';

      const saveMusicState = () => {
        const activeIdx = audioEls.findIndex((a) => !a.paused && !a.ended);
        let savedTrack = activeIdx;
        let savedTime = 0;

        if (activeIdx !== -1) {
          savedTime = audioEls[activeIdx].currentTime || 0;
        } else {
          const pausedIdx = audioEls.findIndex((a) => a.currentTime > 0);
          if (pausedIdx !== -1) {
            savedTrack = pausedIdx;
            savedTime = audioEls[pausedIdx].currentTime;
          }
        }

        sessionStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            isOpen: widget.classList.contains('open'),
            trackIdx: savedTrack,
            currentTime: savedTime,
            isPlaying: activeIdx !== -1
          })
        );
      };

      const setMusicOpen = (isOpen) => {
        widget.classList.toggle('open', isOpen);
        fabBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        musicPanel.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
        if (isOpen && typeof playTone === 'function') playTone(560, 0.05, 'sine');
        saveMusicState();
      };

      const syncPlayingState = () => {
        const anyPlaying = audioEls.some((a) => !a.paused && !a.ended);
        widget.classList.toggle('is-playing', anyPlaying);
      };

      // Spawn colorful glowing mini music notes while playing
      const noteColors = ['#34d399', '#fbbf24', '#f472b6', '#38bdf8', '#c084fc', '#fb7185'];

      setInterval(() => {
        if (!widget.classList.contains('is-playing')) return;
        const activeIcon = widget.classList.contains('open')
          ? widget.querySelector('.music-vinyl-lg')
          : widget.querySelector('.music-fab .music-vinyl');
        if (!activeIcon) return;

        const note = document.createElement('span');
        const randomColor = noteColors[Math.floor(Math.random() * noteColors.length)];
        note.className = 'mini-floating-note';
        note.textContent = Math.random() > 0.5 ? '♪' : '♫';
        note.style.color = randomColor;
        note.style.textShadow = `0 0 8px ${randomColor}`;
        note.style.setProperty('--dx', `${(Math.random() - 0.5) * 42}px`);
        activeIcon.appendChild(note);
        setTimeout(() => note.remove(), 1200);
      }, 480);

      fabBtn.addEventListener('click', () => {
        setMusicOpen(!widget.classList.contains('open'));
      });
      closeMusicBtn.addEventListener('click', () => setMusicOpen(false));
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && widget.classList.contains('open')) setMusicOpen(false);
      });

      audioEls.forEach((audio, idx) => {
        const card = widget.querySelector(`.music-track[data-track-idx="${idx}"]`);
        const srcEl = audio.querySelector('source');

        const markMissing = () => {
          if (card) card.classList.add('is-missing');
        };
        if (srcEl) srcEl.addEventListener('error', markMissing);
        audio.addEventListener('error', markMissing);
        audio.addEventListener('loadedmetadata', () => {
          if (card) card.classList.remove('is-missing');
        });

        audio.addEventListener('play', () => {
          audioEls.forEach((other) => {
            if (other !== audio && !other.paused) other.pause();
          });
          widget.querySelectorAll('.music-track').forEach((el) => el.classList.remove('is-playing'));
          if (card) card.classList.add('is-playing');
          syncPlayingState();
          saveMusicState();
        });

        audio.addEventListener('pause', () => {
          if (card) card.classList.remove('is-playing');
          syncPlayingState();
          saveMusicState();
        });

        audio.addEventListener('timeupdate', () => {
          if (!audio.paused) saveMusicState();
        });

        audio.addEventListener('ended', () => {
          if (card) card.classList.remove('is-playing');
          const nextAudio = audioEls[idx + 1];
          if (nextAudio) {
            nextAudio.play();
          } else {
            syncPlayingState();
            saveMusicState();
          }
        });
      });

      window.addEventListener('beforeunload', saveMusicState);

      try {
        const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY));
        if (saved) {
          if (saved.isOpen) setMusicOpen(true);

          if (saved.trackIdx !== null && saved.trackIdx >= 0 && audioEls[saved.trackIdx]) {
            const targetAudio = audioEls[saved.trackIdx];
            const targetCard = widget.querySelector(`.music-track[data-track-idx="${saved.trackIdx}"]`);
            if (targetCard) targetCard.classList.add('is-playing');

            const resumePlayback = () => {
              if (saved.currentTime > 0 && isFinite(targetAudio.duration)) {
                targetAudio.currentTime = Math.min(saved.currentTime, targetAudio.duration - 0.2);
              }
              if (saved.isPlaying) {
                targetAudio.play().catch(() => {
                  const unlockPlay = () => {
                    targetAudio.play();
                    document.removeEventListener('click', unlockPlay);
                  };
                  document.addEventListener('click', unlockPlay, { once: true });
                });
              }
            };

            if (targetAudio.readyState >= 1) {
              resumePlayback();
            } else {
              targetAudio.addEventListener('loadedmetadata', resumePlayback, { once: true });
            }
          }
        }
      } catch (e) {}
    }

  });
})();
