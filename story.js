(() => {
  'use strict';
  const scenes = Array.from(document.querySelectorAll('[data-scene]'));
  const progress = document.getElementById('progress');
  const back = document.getElementById('back');
  const restart = document.getElementById('restart-small');
  const sky = document.getElementById('ambient');
  if (!scenes.length || !progress || !back || !restart) return;
  let current = 0;
  scenes.forEach(() => progress.appendChild(document.createElement('span')));
  function show(index, focus, updateHash = true) {
    if (!Number.isInteger(index) || index < 0 || index >= scenes.length) return;
    current = index;
    scenes.forEach((section, i) => {
      section.hidden = i !== current;
      section.classList.toggle('current', i === current);
    });
    Array.from(progress.children).forEach((item, i) => {
      item.classList.toggle('active', i === current);
      item.classList.toggle('done', i < current);
    });
    progress.setAttribute('aria-label', 'Escena ' + (current + 1) + ' de ' + scenes.length);
    back.disabled = current === 0;
    if (updateHash) {
      try { history.replaceState(null, '', '#' + scenes[current].id); } catch (_) {}
    }
    window.scrollTo(0, 0);
    if (focus) scenes[current].querySelector('h1,h2')?.focus({preventScroll:true});
  }
  document.querySelectorAll('a[data-next]').forEach(link => {
    link.addEventListener('click', event => {
      const id = link.getAttribute('href').slice(1);
      const index = scenes.findIndex(s => s.id === id);
      if (index >= 0) { event.preventDefault(); show(index, true); }
    });
  });
  back.addEventListener('click', () => show(current - 1, true));
  restart.addEventListener('click', () => show(0, true));
  window.addEventListener('hashchange', () => {
    const i = scenes.findIndex(s => '#' + s.id === location.hash);
    if (i >= 0) show(i, true, false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') show(current + 1, true);
    if (event.key === 'ArrowLeft') show(current - 1, true);
  });
  for (let i = 0; i < 24; i++) {
    const dot = document.createElement('i');
    dot.className = 'mote';
    dot.style.setProperty('--left', (i * 47 % 100) + '%');
    dot.style.setProperty('--top', (i * 61 % 100) + '%');
    dot.style.setProperty('--size', (1 + i % 3) + 'px');
    dot.style.setProperty('--duration', (2 + i % 5) + 's');
    dot.style.setProperty('--delay', (-i * .125) + 's');
    sky?.appendChild(dot);
  }
  document.getElementById('hearts')?.addEventListener('click', event => {
    const rect = event.currentTarget.getBoundingClientRect();
    for (let i = 0; i < 30; i++) {
      const el = document.createElement('span');
      el.className = i % 4 === 0 ? 'flight butterfly-flight' : 'flight';
      el.textContent = i % 4 === 0 ? '' : '♡';
      el.setAttribute('aria-hidden','true');
      const angle = i / 30 * Math.PI * 2;
      const radius = 75 + i % 6 * 23;
      el.style.left = (rect.left + rect.width / 2) + 'px';
      el.style.top = (rect.top + rect.height / 2) + 'px';
      el.style.fontSize = 19 + i % 4 * 4 + 'px';
      el.style.setProperty('--x', Math.cos(angle) * radius + 'px');
      el.style.setProperty('--y', Math.sin(angle) * radius - 45 + 'px');
      el.style.setProperty('--r', (i - 12) * 12 + 'deg');
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 1600);
    }
  });
  const chosen = scenes.findIndex(s => '#' + s.id === location.hash);
  document.documentElement.classList.add('js');
  show(chosen < 0 ? 0 : chosen, false, false);
})();
