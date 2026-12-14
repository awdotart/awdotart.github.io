const sectionMenus = {
  Home: [
    ['Research interests', 'index.html#research-interests'],
    ['Education', 'index.html#education'],
    ['Why do I study physics?', 'index.html#why-physics'],
  ],
  Publications: [
    ['Publications carousel', 'index.html#papers'],
    ['All publications on INSPIRE', 'https://inspirehep.net/authors/2540791'],
  ],
  Talks: [
    ['Talks and slides', 'index.html#talks'],
    ['Conference posters', 'index.html#posters'],
  ],
  Events: [
    ['Conferences & events', 'index.html#events'],
    ['Conference talks', 'index.html#talks'],
    ['Conference posters', 'index.html#posters'],
  ],
  'Beyond Physics': [
    ['2D Animation Videos', 'beyond-physics.html#videos'],
    ['Art highlights', 'beyond-physics.html#art-general'],
    ['Cycling', 'beyond-physics.html#cycling'],
    ['Photography', 'beyond-physics.html#photography'],
    ['Xima & Books', 'beyond-physics.html#xima'],
    ['Cocktails', 'beyond-physics.html#cocktails'],
  ],
  Art: [
    ['Acrylic', 'arte.html#acrylic'],
    ['Oil', 'arte.html#oil'],
    ['Abstract', 'arte.html#abstract'],
    ['Portraits', 'arte.html#portraits'],
    ['Chiaroscuro', 'arte.html#chiaroscuro'],
    ['Digital 2D', 'arte.html#digital-2d'],
    ['Pastel', 'arte.html#pastel'],
    ['Tattoos', 'arte.html#tattoos'],
    ['Anime', 'arte.html#anime'],
    ['Light Art', 'arte.html#light-art'],
    ['Pen', 'arte.html#pen'],
    ['Watercolors', 'arte.html#watercolors'],
    ['Wall Paintings', 'arte.html#wall-paintings'],
  ],
  'Art Process': [
    ['Acrylic process', 'process.html#acrylic-process'],
    ['Pastel process', 'process.html#pastel-process'],
  ],
};

function setupSectionNav(topbar, index) {
  const menu = topbar.querySelector('.menu');
  if (!menu) return;

  const panel = document.createElement('div');
  panel.className = 'nav-preview';
  panel.id = 'nav-preview-' + index;
  panel.hidden = true;
  topbar.append(panel);

  let active;
  let closeTimer;

  function close() {
    clearTimeout(closeTimer);
    if (!active) return;
    active.toggle.setAttribute('aria-expanded', 'false');
    active = undefined;
    panel.hidden = true;
  }

  function position() {
    if (!active) return;
    const bar = topbar.getBoundingClientRect();
    const item = active.item.getBoundingClientRect();
    const width = panel.offsetWidth;
    const center = item.left - bar.left + (item.width - width) / 2;
    panel.style.left = Math.max(0, Math.min(center, bar.width - width)) + 'px';
    panel.style.maxHeight = Math.max(0, window.innerHeight - bar.bottom - 12) + 'px';
  }

  function open(entry) {
    clearTimeout(closeTimer);
    if (active === entry) return;
    close();
    active = entry;
    entry.toggle.setAttribute('aria-expanded', 'true');
    const heading = document.createElement('p');
    heading.className = 'nav-preview-title';
    heading.textContent = entry.label;
    const links = entry.sections.map(([label, url]) => {
      const link = document.createElement('a');
      link.href = url;
      link.textContent = label;
      return link;
    });
    panel.replaceChildren(heading, ...links);
    panel.hidden = false;
    panel.scrollTop = 0;
    position();
  }

  function scheduleClose(event) {
    if (event.pointerType !== 'mouse') return;
    clearTimeout(closeTimer);
    closeTimer = setTimeout(() => {
      if (!panel.contains(document.activeElement)) close();
    }, 160);
  }

  for (const link of menu.querySelectorAll(':scope > a')) {
    const label = link.textContent.trim();
    const sections = link.getAttribute('href') === 'awart2.html'
      ? [['Learning to look', '#looking'], ['Finding color', '#color'], ['Beyond the canvas', '#beyond-canvas']]
      : sectionMenus[label];
    if (!sections) {
      link.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse') close();
      });
      continue;
    }

    const item = document.createElement('div');
    item.className = 'nav-preview-item';
    const toggle = document.createElement('button');
    toggle.className = 'nav-preview-toggle';
    toggle.type = 'button';
    toggle.setAttribute('aria-label', label + ' sections');
    toggle.setAttribute('aria-controls', panel.id);
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = 'Sections';
    link.before(item);
    item.append(link, toggle);

    const entry = { item, toggle, label, sections };
    item.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') open(entry);
    });
    item.addEventListener('pointerleave', scheduleClose);
    link.addEventListener('click', event => {
      if ((event.pointerType === 'touch' || event.pointerType === 'pen') && active !== entry) {
        event.preventDefault();
        open(entry);
      } else {
        close();
      }
    });
    toggle.addEventListener('click', () => active === entry ? close() : open(entry));
    toggle.addEventListener('keydown', event => {
      if (event.key === 'ArrowDown' || (event.key === 'Tab' && !event.shiftKey && active === entry)) {
        event.preventDefault();
        open(entry);
        panel.querySelector('a').focus();
      }
    });
  }

  panel.addEventListener('pointerenter', () => clearTimeout(closeTimer));
  panel.addEventListener('pointerleave', scheduleClose);
  panel.addEventListener('click', event => {
    if (event.target.closest('a')) close();
  });
  panel.addEventListener('keydown', event => {
    if (!active || event.key !== 'Tab') return;
    const links = panel.querySelectorAll('a');
    if (event.shiftKey && event.target === links[0]) {
      event.preventDefault();
      active.toggle.focus();
    } else if (!event.shiftKey && event.target === links[links.length - 1]) {
      const next = active.item.nextElementSibling;
      const nextLink = next?.matches('a') ? next : next?.querySelector('a');
      if (nextLink) {
        event.preventDefault();
        nextLink.focus();
        close();
      }
    }
  });

  document.addEventListener('pointerdown', event => {
    if (active && !active.item.contains(event.target) && !panel.contains(event.target)) close();
  });
  document.addEventListener('focusin', event => {
    if (active && !active.item.contains(event.target) && !panel.contains(event.target)) close();
  });
  document.addEventListener('keydown', event => {
    if (!active || event.key !== 'Escape') return;
    if (panel.contains(document.activeElement)) active.toggle.focus();
    close();
  });
  menu.addEventListener('scroll', position, { passive: true });
  window.addEventListener('resize', position);
}

document.querySelectorAll('.topbar').forEach(setupSectionNav);
