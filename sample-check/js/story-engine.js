/*
 * One page-turning engine for the bilingual stories.
 *
 *   PrestonStory.start({ root, mode, base, vocab, numbers, ui, pages, onHome })
 *
 * A page is one of:
 *   { type: 'story' | 'finale', scene, show: ['apple', ...], kid, lines: ['This is {apple}!'], word: 'apple', readAloud }
 *   { type: 'counting', scene, thing: 'apple', count: 3, question, options, correct, readAloud }
 *   { type: 'math', scene, question, sum: '1 + 1 = ?', options, correct, readAloud }
 * {apple} in a line is the word in the language being learned.
 */
(function () {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const cache = {};
  const clip = src => cache[src] || (cache[src] = new Audio(src));

  function say(text, lang, then, rate = .8) {
    if (!('speechSynthesis' in window)) { if (then) then(); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang; u.rate = rate;
    if (then) u.onend = then;
    speechSynthesis.speak(u);
  }

  function start({ root, mode, base = '', vocab, numbers, ui, pages, onHome }) {
    const elder = mode === 'grandparents', spanish = mode === 'spanish';
    const voice = elder ? 'zh-HK' : spanish ? 'es-ES' : 'en-US';
    const kidPic = base + 'assets/images/color/preston-cutout.webp';
    // #page-5 opens the fifth page (one past the last opens the party), so tests/screens.html can show every page at once
    const asked = /^#page-(\d+)$/.exec(location.hash);
    let at = asked ? Math.min(pages.length, Math.max(1, +asked[1])) - 1 : 0;

    const learned = key => elder ? vocab[key].english : vocab[key].chinese;
    const fill = line => esc(line).replace(/\{(\w+)\}/g, (_, k) => `<em>${esc(learned(k))}</em>`);

    // Cantonese (or English for grandparents) from the recording, then the meaning
    function sayWord(key) {
      const w = vocab[key];
      if (elder) {
        const a = clip(`${base}assets/audio/english/${key}.mp3`), plain = () => say(w.english, 'en-US');
        a.onerror = plain; a.play().catch(plain);
        return;
      }
      const meaning = () => setTimeout(() => spanish ? say(w.spanish, 'es-ES') : say(w.english, 'en-US'), 400);
      let fell = false;
      const spoken = () => { if (!fell) { fell = true; say(w.chinese, 'zh-HK', meaning); } };
      const a = clip(`${base}assets/audio/tts/${key}.mp3`);
      a.onended = meaning; a.onerror = spoken; a.play().catch(spoken);
    }

    function sayNumber(n) {
      const w = numbers[n];
      if (!w) return;
      if (elder) say(w.english, 'en-US');
      else if (spanish) say(w.spanish, 'es-ES', () => setTimeout(() => say(w.chinese, 'zh-HK'), 300));
      else say(w.chinese, 'zh-HK', () => setTimeout(() => say(w.english, 'en-US'), 300));
    }

    function wordCard(key) {
      const w = vocab[key];
      const small = elder ? '' : `<small>${esc(w.jyutping)}</small><small>${esc(spanish ? w.spanish : w.english)}</small>`;
      return `<button class="word" data-word="${key}" aria-label="${esc(ui.tapHint)} ${esc(learned(key))}"><span>${ART.icon('listen')}</span><div><b>${esc(learned(key))}</b>${small}</div></button>`;
    }

    function things(name, n, tap) {
      // four or more to count stand on two shelves, so each one stays big enough to tap
      const up = tap && n > 3 ? Math.floor(n / 2) : 0, row = n - up;
      const list = (from, to) => Array.from({ length: to - from }, (_, k) => k + from).map(i => tap
        ? `<button class="thing" style="--i:${i}" aria-label="${i + 1}">${ART.sprite(name)}</button>`
        : `<div class="thing" style="--i:${i}">${ART.sprite(name)}</div>`).join('');
      return `<div class="show${tap ? ' tap' : ''}" style="--row:${Math.max(row, 2)};--rows:${up ? 2 : 1}">${up ? `<div class="shelf">${list(0, up)}</div>` : ''}<div>${list(up, n)}</div></div>`;
    }

    function draw() {
      const p = pages[at], quiz = p.type === 'counting' || p.type === 'math', last = p.type === 'finale';
      const numberName = n => elder ? numbers[n].english : spanish ? numbers[n].spanish : numbers[n].chinese;
      root.innerHTML = `
        <div class="stage">${ART.scene(p.scene)}
          <div class="top"><button class="round" data-home aria-label="${esc(ui.home)}">${ART.icon('home')}</button>
            <div class="bar" role="progressbar" aria-valuemin="1" aria-valuemax="${pages.length}" aria-valuenow="${at + 1}"><i style="width:${(at + 1) / pages.length * 100}%"></i></div>
            <button class="round listen" data-read aria-label="${esc(ui.read)}">${ART.icon('listen')}</button></div>
          ${p.type === 'counting' ? things(p.thing, p.count, true) : p.show ? things(p.show, p.count || 1, false) : ''}
          ${p.kid ? `<img class="kid ${p.kid}" src="${kidPic}" alt="">` : ''}
        </div>
        <div class="sheet">
          ${quiz ? `<p class="say">${esc(p.question)}${p.sum ? `<br><span class="sum">${esc(p.sum)}</span>` : ''}</p>
            <div class="answers">${p.options.map(n => `<button class="answer" data-answer="${n}"><b>${n}</b><small>${esc(numberName(n))}</small></button>`).join('')}</div>`
          : `<p class="say">${p.lines.map(fill).join('<br>')}</p>${p.word ? wordCard(p.word) : ''}`}
          <div class="nav"><button class="press back" data-back aria-label="${esc(ui.back)}" ${at ? '' : 'hidden'}>${ART.icon('back')}</button>
            <button class="press next" data-next ${quiz ? 'disabled' : ''}>${esc(last ? ui.finish : ui.next)}${ART.icon(last ? 'check' : 'next')}</button></div>
        </div>`;
    }

    function readPage(btn) {
      const text = pages[at].readAloud;
      if (!text) return;
      btn.classList.add('speaking');
      say(text, voice, () => btn.classList.remove('speaking'), .85);
    }

    function answer(btn) {
      const p = pages[at], n = +btn.dataset.answer, all = [...root.querySelectorAll('.answer')];
      sayNumber(n);
      all.forEach(b => { b.disabled = true; });
      if (n === p.correct) {
        btn.classList.add('yes');
        setTimeout(() => { const next = root.querySelector('[data-next]'); if (next) { next.disabled = false; next.classList.add('ready'); } }, 500);
      } else {
        btn.classList.add('no');
        setTimeout(() => all.forEach(b => { b.disabled = false; b.classList.remove('no'); }), 1000);
      }
    }

    function party() {
      const box = document.createElement('div');
      box.className = 'party';
      box.innerHTML = `<div class="stars">${ART.sprite('star').repeat(3)}</div><img src="${kidPic}" alt="">
        <div class="card"><h2>${esc(ui.celebration)}</h2><p>${esc(ui.celebrationText)}</p><button class="press next" data-home>${ART.icon('home')}${esc(ui.home)}</button></div>`;
      root.appendChild(box);
    }

    root.className = 'game';
    root.onclick = e => {
      const hit = sel => e.target.closest(sel);
      let b;
      if (hit('[data-home]')) { if ('speechSynthesis' in window) speechSynthesis.cancel(); onHome(); }
      else if ((b = hit('[data-read]'))) readPage(b);
      else if ((b = hit('[data-word]'))) { b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 250); sayWord(b.dataset.word); }
      else if ((b = hit('.thing'))) { b.classList.add('hit'); setTimeout(() => b.classList.remove('hit'), 220); }
      else if ((b = hit('[data-answer]'))) { if (!b.disabled) answer(b); }
      else if (hit('[data-back]')) { if (at) { at--; draw(); } }
      else if ((b = hit('[data-next]'))) { if (b.disabled) return; if (at < pages.length - 1) { at++; draw(); } else party(); }
    };
    draw();
    if (asked && +asked[1] > pages.length) party();
  }

  window.PrestonStory = { start };
})();
