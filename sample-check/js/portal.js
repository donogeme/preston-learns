/* Draws the portal: a language switch, then one band of tiles per section of games.js */
(function () {
  const TEXT = {
    preston:      { title: "Preston's Games!",   subtitle: 'Pick a game to play', newBadge: 'New',   lang: 'en',    group: 'Story language' },
    grandparents: { title: 'Preston 嘅遊戲!',     subtitle: '揀一個遊戲玩',         newBadge: '新',    lang: 'zh-HK', group: '故事語言' },
    spanish:      { title: '¡Juegos de Preston!', subtitle: 'Elige un juego',      newBadge: 'Nuevo', lang: 'es',    group: 'Idioma' }
  };
  // Languages shown on this page. Spanish hidden 2026-12-28 at Donnie's ask: to bring it back,
  // add { mode: 'spanish', label: 'Español' } here.
  const OFFERED = [
    { mode: 'preston', label: 'Preston', face: '<img src="assets/images/color/preston-cutout.webp" alt="">' },
    { mode: 'grandparents', label: '嫲嫲 / 爺爺', face: () => ART.face() }
  ];
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };

  function currentMode() {
    let saved = new URLSearchParams(location.search).get('mode');
    try { saved = saved || localStorage.getItem('learningMode'); } catch (e) { /* storage can be off */ }
    return OFFERED.some(o => o.mode === saved) ? saved : 'preston';
  }
  function remember(mode) { try { localStorage.setItem('learningMode', mode); } catch (e) { /* storage can be off */ } }

  function href(game, mode) {
    if (!game.useMode) return game.link;
    return `${game.link}${game.link.includes('?') ? '&' : '?'}mode=${encodeURIComponent(mode)}`;
  }

  function tile(game, mode, t) {
    const a = el('a', 'tile');
    const title = (game.titles && game.titles[mode]) || game.title;
    const blurb = (game.blurbs && game.blurbs[mode]) || game.blurb || '';
    a.href = href(game, mode);
    a.setAttribute('aria-label', blurb ? `${title}. ${blurb}` : title);
    if (/^https?:\/\//.test(game.link)) { a.target = '_blank'; a.rel = 'noopener'; }
    if (game.isNew) a.appendChild(el('span', 'badge', t.newBadge));
    const pic = el('div', 'pic');
    pic.innerHTML = ART.tile(game.art);
    a.append(pic, el('b', '', title));
    return a;
  }

  function switcher(mode, t) {
    const row = el('div', 'langs');
    row.setAttribute('role', 'group');
    row.setAttribute('aria-label', t.group);
    OFFERED.forEach(o => {
      const b = el('button', 'lang-btn' + (o.mode === mode ? ' active' : ''));
      b.setAttribute('aria-pressed', o.mode === mode);
      const face = el('i');
      face.innerHTML = typeof o.face === 'function' ? o.face() : o.face || '';
      b.append(face, document.createTextNode(o.label));
      b.onclick = () => { remember(o.mode); render(o.mode); };
      row.appendChild(b);
    });
    return row;
  }

  function render(mode) {
    const t = TEXT[mode];
    document.documentElement.lang = t.lang;
    document.getElementById('title').textContent = t.title;
    document.getElementById('subtitle').textContent = t.subtitle;

    document.getElementById('langs').replaceChildren(switcher(mode, t));

    const sections = window.PRESTON_SECTIONS || [], games = window.PRESTON_GAMES || [];
    const known = new Set(sections.map(s => s.id));
    // Games with a section that isn't listed still show, under "More games"
    const all = sections.map(s => ({ ...s, list: games.filter(g => g.section === s.id) }))
      .concat({ color: ['#ffb3a7', '#db7f70'], label: { preston: 'More games', grandparents: '更多遊戲', spanish: 'Más juegos' }, list: games.filter(g => !known.has(g.section)) })
      .filter(s => s.list.length);

    const root = document.getElementById('sections');
    root.replaceChildren(...all.map(s => {
      const band = el('section', 'band'), inner = el('div', 'band-in'), grid = el('div', 'tiles');
      band.style.setProperty('--band', s.color[0]);
      band.style.setProperty('--band-deep', s.color[1]);
      inner.appendChild(el('h2', '', s.label[mode] || s.label.preston));
      grid.append(...s.list.map(g => tile(g, mode, t)));
      inner.appendChild(grid);
      band.appendChild(inner);
      return band;
    }));
  }

  document.body.insertAdjacentHTML('afterbegin', ART.defs());
  const mode = currentMode();
  remember(mode);
  render(mode);
})();
