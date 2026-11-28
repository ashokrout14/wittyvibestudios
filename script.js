// script.js — WittyVibe Studios
(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rand = arr => arr[Math.floor(Math.random() * arr.length)];

  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem(key); return v === null ? fallback : JSON.parse(v); }
      catch { return fallback; }
    },
    set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ } }
  };

  /* ---------- Jokes ---------- */
  const jokes = [
    "Why don't filmmakers get lost? Because they always follow the script! 🎬",
    "What’s a director’s favorite type of tea? Reality! ☕",
    "Why did the actor break up with the actress? Too much drama. 🎭",
    "Our camera once laughed so hard, it shot itself! 📸😂",
    "Why did the tomato blush? Because it saw the salad dressing! 🥗",
    "I told my editor a joke about timing… they cut it. ✂️",
    "Why do musicians make great comedians? They know all the right notes to hit. 🎵",
    "Our green screen is so good, even our budget disappeared. 🟩",
    "What do you call a tomato that sings? A ketch-up artist! 🎤",
    "Why was the film reel so calm? It had already been through a lot of takes. 🎞️",
    "We tried method acting as a potato. It was a real couch commitment. 🥔",
    "Why did the microphone go to therapy? Too much feedback. 🎙️",
    "Vibey once auditioned for a horror film. He was too saucy to be scary. 🍅",
    "What’s a comedian’s favourite exercise? Running gags. 🏃",
  ];
  let jokeBag = [];
  const nextJoke = () => {
    if (!jokeBag.length) jokeBag = [...jokes].sort(() => Math.random() - 0.5);
    return jokeBag.pop();
  };

  /* ---------- Toast ---------- */
  const toastEl = $('#toast');
  let toastTimer;
  const toast = msg => {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  };

  /* ---------- Emoji burst ---------- */
  const burst = (x, y, emojis, count = 8) => {
    if (reduceMotion) return;
    for (let i = 0; i < count; i++) {
      const s = document.createElement('span');
      s.className = 'burst';
      s.textContent = rand(emojis);
      s.style.left = `${x - 12}px`;
      s.style.top = `${y - 12}px`;
      s.style.setProperty('--dx', `${(Math.random() - 0.5) * 160}px`);
      s.style.setProperty('--rot', `${(Math.random() - 0.5) * 120}deg`);
      s.style.animationDelay = `${Math.random() * 0.15}s`;
      document.body.appendChild(s);
      s.addEventListener('animationend', () => s.remove());
    }
  };

  /* ---------- Loader: hide as soon as the page is ready ---------- */
  const loader = $('#loader');
  const hideLoader = () => loader && loader.classList.add('done');
  const start = performance.now();
  window.addEventListener('load', () => {
    const wait = Math.max(0, 900 - (performance.now() - start));
    setTimeout(hideLoader, wait);
  });
  loader?.addEventListener('click', hideLoader);

  /* ---------- Footer year ---------- */
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Reveal on scroll ---------- */
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0, rootMargin: '0px 0px -8% 0px' });
  $$('.fade-in').forEach(el => revealObserver.observe(el));

  /* ---------- Scroll progress + sticky bar ---------- */
  const progress = $('#progress');
  const topbar = $('#topbar');
  const header = $('header');
  let ticking = false;
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    topbar.classList.toggle('show', window.scrollY > header.offsetHeight - 80);
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  // Active section highlight
  const navLinks = $$('.topbar-links a');
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  navLinks.forEach(a => {
    const target = $(a.getAttribute('href'));
    if (target) sectionObserver.observe(target);
  });

  // Mobile menu
  const menuToggle = $('#menuToggle');
  const links = $('#topbarLinks');
  const setMenu = open => {
    links.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.textContent = open ? '✕' : '☰';
  };
  menuToggle.addEventListener('click', () => setMenu(!links.classList.contains('open')));
  navLinks.forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ---------- Rotating header title ---------- */
  const funnyJokes = [
    "We Make Funny Look Easy... But It's Not 😅🎬",
    "Lights. Camera. LOL! 🎥😂",
    "Our Scripts Are 90% Chaos, 10% Genius 📝🔥",
    "Warning: Extreme Laughter Ahead 🚧🤣",
    "WittyVibe Studios: Now 20% Funnier!™",
    "We Film the Fun. You Blame the Laugh Lines. 😆📸"
  ];
  const title = $('#funny-title');
  let titleIndex = 0;
  setInterval(() => {
    if (document.hidden) return;
    title.classList.add('fade-out');
    setTimeout(() => {
      titleIndex = (titleIndex + 1) % funnyJokes.length;
      title.textContent = funnyJokes[titleIndex];
      title.classList.remove('fade-out');
    }, 500);
  }, 4000);

  /* ---------- Logo spin ---------- */
  const logo = $('#logo');
  logo.addEventListener('click', e => {
    e.stopPropagation();
    logo.classList.remove('spin');
    void logo.offsetWidth; // restart animation
    logo.classList.add('spin');
    burst(e.clientX, e.clientY, ['🎬', '🎤', '😂', '✨']);
  });

  /* ---------- Throw tomatoes at the header ---------- */
  let splatCount = 0;
  const splatLines = [
    'Splat! 🍅', 'Rude. But fair. 🍅', 'Our critics have great aim 🎯',
    'That one was personal 😤', 'Stop! Vibey has family in there! 😱'
  ];
  header.addEventListener('click', e => {
    if (e.target.closest('a, button, img')) return;
    const rect = header.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const finish = () => {
      const splat = document.createElement('span');
      splat.className = 'splat';
      splat.style.left = `${x}px`;
      splat.style.top = `${y}px`;
      header.appendChild(splat);
      splat.addEventListener('animationend', () => splat.remove());
    };

    if (reduceMotion) { finish(); return; }
    const t = document.createElement('span');
    t.className = 'thrown-tomato';
    t.textContent = '🍅';
    t.style.left = `${x}px`;
    t.style.top = `${y}px`;
    t.style.setProperty('--fx', `${(Math.random() - 0.5) * 200}px`);
    header.appendChild(t);
    t.addEventListener('animationend', () => { t.remove(); finish(); });

    splatCount++;
    if (splatCount % 5 === 0) toast(rand(splatLines));
  });

  /* ---------- Joke machine ---------- */
  const jokeDisplay = $('#jokeDisplay');
  const jokeBtn = $('#jokeBtn');
  const reactions = $('#reactions');
  const machine = $('.joke-machine');
  const laughCountEl = $('#laughCount');
  let laughs = store.get('wv-laughs', 0);
  laughCountEl.textContent = laughs;
  let typing = null;

  // Time-based typewriter: always finishes in ~1.5s even if timers are throttled
  const typeOut = (el, text) => new Promise(resolve => {
    cancelAnimationFrame(typing);
    if (reduceMotion) { el.textContent = text; resolve(); return; }
    const chars = [...text];
    const duration = Math.min(1500, chars.length * 28);
    el.innerHTML = '<span class="typed"></span><span class="caret">▌</span>';
    const typed = $('.typed', el);
    const t0 = performance.now();
    const step = now => {
      const n = Math.min(chars.length, Math.ceil(((now - t0) / duration) * chars.length));
      typed.textContent = chars.slice(0, n).join('');
      if (n < chars.length) { typing = requestAnimationFrame(step); return; }
      setTimeout(() => { $('.caret', el)?.remove(); }, 600);
      resolve();
    };
    typing = requestAnimationFrame(step);
  });

  jokeBtn.addEventListener('click', async () => {
    machine.classList.remove('shake');
    void machine.offsetWidth;
    machine.classList.add('shake');
    reactions.hidden = true;
    $$('.react').forEach(b => b.classList.remove('picked'));
    jokeBtn.disabled = true;
    await typeOut(jokeDisplay, nextJoke());
    jokeBtn.disabled = false;
    jokeBtn.textContent = 'Another one! 🔁';
    reactions.hidden = false;
  });

  const reactLines = {
    lol: ['Vibey is blushing (more than usual) 🍅', 'Ha! Told you we were funny 😎', 'Laugh logged. You’re officially a fan.'],
    meh: ['Tough crowd… 😬', 'We’ll workshop it. Probably.', 'Noted. Vibey is rewriting it now ✍️'],
    groan: ['A groan is just a laugh in disguise 🙃', 'Dad-joke detector triggered 🚨', 'Ouch. Vibey felt that. 🥲'],
  };
  const reactEmoji = { lol: ['😂', '🤣', '🍅'], meh: ['😐', '🤷'], groan: ['🙄', '😩', '🍅'] };
  $$('.react').forEach(btn => btn.addEventListener('click', e => {
    if (btn.classList.contains('picked')) return;
    $$('.react').forEach(b => b.classList.remove('picked'));
    btn.classList.add('picked');
    const kind = btn.dataset.react;
    burst(e.clientX, e.clientY, reactEmoji[kind], kind === 'lol' ? 12 : 6);
    toast(rand(reactLines[kind]));
    if (kind === 'lol') {
      laughs++;
      store.set('wv-laughs', laughs);
      laughCountEl.textContent = laughs;
      laughCountEl.classList.remove('bump');
      void laughCountEl.offsetWidth;
      laughCountEl.classList.add('bump');
    }
  }));

  // Poke Vibey in the Meet Vibey section
  const vibeyPoke = $('#vibeyPoke');
  const pokeLines = ['Hey! That tickles! 🍅', 'Careful, I bruise easily!', 'I’m ripe for comedy, not for poking 😤', 'Poke count rising… my lawyer is a cucumber 🥒'];
  vibeyPoke.addEventListener('click', e => {
    vibeyPoke.classList.remove('squish');
    void vibeyPoke.offsetWidth;
    vibeyPoke.classList.add('squish');
    burst(e.clientX, e.clientY, ['🍅', '💦', '✨'], 6);
    toast(rand(pokeLines));
  });

  /* ---------- Coming soon status ---------- */
  const cookingStatus = $('#cookingStatus');
  const cookingSteps = [
    'Chopping punchlines…', 'Simmering the plot twist…', 'Adding a pinch of chaos…',
    'Taste-testing jokes on the intern…', 'Waiting for the sauce to get saucy…', 'Burning the first draft (on purpose)…'
  ];
  let cookIndex = 0;
  if (cookingStatus) setInterval(() => {
    if (document.hidden) return;
    cookingStatus.style.opacity = 0;
    setTimeout(() => {
      cookIndex = (cookIndex + 1) % cookingSteps.length;
      cookingStatus.textContent = cookingSteps[cookIndex];
      cookingStatus.style.opacity = 1;
    }, 300);
  }, 2800);

  /* ---------- Stat counters ---------- */
  const countObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.count);
      countObserver.unobserve(el);
      if (reduceMotion) { el.textContent = target; return; }
      const duration = 1200;
      const t0 = performance.now();
      const step = now => {
        const p = Math.min(1, (now - t0) / duration);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: 0.6 });
  $$('.stat-num[data-count]').forEach(el => countObserver.observe(el));

  /* ---------- Flip cards ---------- */
  $$('.card.flip').forEach(card => {
    const toggle = () => card.classList.toggle('flipped');
    card.addEventListener('click', e => {
      if (e.target.closest('a')) return; // let the YouTube link work
      toggle();
    });
    card.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target === card) { e.preventDefault(); toggle(); }
    });
  });

  /* ---------- Team roles (tap support for touch) ---------- */
  $$('.roles li').forEach(li => li.addEventListener('click', () => {
    const wasOpen = li.classList.contains('open');
    $$('.roles li').forEach(x => x.classList.remove('open'));
    if (!wasOpen) li.classList.add('open');
  }));

  /* ---------- Copy buttons ---------- */
  $$('.copy-btn').forEach(btn => btn.addEventListener('click', async () => {
    const text = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = 'Copied!';
      toast(`Copied ${text} 📋`);
    } catch {
      toast(text);
    }
    setTimeout(() => { btn.textContent = 'Copy'; }, 1800);
  }));

  /* ---------- Contact form → email app ---------- */
  $('#contactForm').addEventListener('submit', e => {
    e.preventDefault();
    const data = new FormData(e.target);
    const name = data.get('name').trim();
    const topic = data.get('topic');
    const message = data.get('message').trim();
    const subject = `${topic} — from ${name}`;
    const body = `${message}\n\n— ${name}`;
    window.location.href = `mailto:contact@wittyvibestudios.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    toast('Opening your email app… 🚀');
  });

  /* ---------- Mascot ---------- */
  const mascot = $('#mascot');
  const mascotMessage = $('#mascotMessage');
  let talkTimer;
  mascot.addEventListener('click', () => {
    mascot.classList.remove('clicked');
    void mascot.offsetWidth;
    mascot.classList.add('clicked');
    mascotMessage.textContent = nextJoke();
    mascot.classList.add('talking');
    clearTimeout(talkTimer);
    talkTimer = setTimeout(() => {
      mascot.classList.remove('talking');
      setTimeout(() => { mascotMessage.textContent = 'Click me for another! 🍅'; }, 300);
    }, 6000);
  });
  // Say hello once, shortly after load
  setTimeout(() => {
    if (mascot.classList.contains('talking')) return;
    mascot.classList.add('talking');
    talkTimer = setTimeout(() => mascot.classList.remove('talking'), 3500);
  }, 2500);

  /* ---------- Videos: tabs + click-to-play ---------- */
  const embed = (host, src, label) => {
    const f = document.createElement('iframe');
    f.src = src;
    f.title = label;
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    f.allowFullscreen = true;
    host.replaceWith(f);
  };
  $$('.yt[data-id]').forEach(btn => btn.addEventListener('click', () =>
    embed(btn, `https://www.youtube-nocookie.com/embed/${btn.dataset.id}?autoplay=1&rel=0`, btn.getAttribute('aria-label'))));
  $$('.yt-frame').forEach(frame => {
    const btn = $('.yt', frame);
    btn.addEventListener('click', () =>
      embed(btn, `https://www.youtube-nocookie.com/embed/videoseries?list=${frame.dataset.playlist}&autoplay=1&rel=0`, 'Latest uploads'));
  });
  const tabs = $$('.tabs [role="tab"]');
  tabs.forEach(tab => tab.addEventListener('click', () => {
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
  }));

  /* ---------- Easter egg: type "vibey" ---------- */
  const secret = 'vibey';
  let typedKeys = '';
  document.addEventListener('keydown', e => {
    if (e.target.closest('input, textarea, select')) return;
    if (e.key.length !== 1) return;
    typedKeys = (typedKeys + e.key.toLowerCase()).slice(-secret.length);
    if (typedKeys === secret) {
      typedKeys = '';
      tomatoRain();
    }
  });
  const tomatoRain = () => {
    toast('🍅 IT’S RAINING TOMATOES! 🍅');
    if (reduceMotion) return;
    for (let i = 0; i < 40; i++) {
      const d = document.createElement('span');
      d.className = 'rain-drop';
      d.textContent = Math.random() < 0.85 ? '🍅' : rand(['🎬', '🎤', '😂']);
      d.style.left = `${Math.random() * 100}vw`;
      d.style.fontSize = `${1.4 + Math.random() * 1.8}rem`;
      d.style.animationDuration = `${1.8 + Math.random() * 1.8}s`;
      d.style.animationDelay = `${Math.random() * 1.2}s`;
      document.body.appendChild(d);
      d.addEventListener('animationend', () => d.remove());
    }
  };
})();
