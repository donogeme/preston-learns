/*
 * Preston's picture library: every drawing the portal and the games use.
 * All original, drawn as SVG so it stays sharp on any screen.
 *
 *   ART.tile('firetruck')        the picture on a portal tile (200 x 150)
 *   ART.sprite('apple')          one thing to count or show (100 x 100)
 *   ART.scene('fruitStand')      a full background for a story page
 *   ART.face()                   grandma's face, for the language switch
 *   ART.icon('home')             a button icon
 *
 * Light always comes from the top left: each shape has a base colour, a darker
 * shape on its lower right and a small light mark on its upper left.
 * ART.defs() must be in the page once, because the drawings share its gradients.
 */
(function () {
  const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
    <radialGradient id="pa-blush"><stop offset="0" stop-color="#f0694f" stop-opacity=".75"/><stop offset="1" stop-color="#f0694f" stop-opacity="0"/></radialGradient>
    <linearGradient id="pa-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6cc7e8"/><stop offset="1" stop-color="#d3f1f4"/></linearGradient>
    <linearGradient id="pa-night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2f74"/><stop offset="1" stop-color="#7a4fa8"/></linearGradient>
    <linearGradient id="pa-plum" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a3fb0"/><stop offset="1" stop-color="#a977e0"/></linearGradient>
    <linearGradient id="pa-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9a5a"/><stop offset="1" stop-color="#ffd58a"/></linearGradient>
    <linearGradient id="pa-mint" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fd6c2"/><stop offset="1" stop-color="#d8f3dc"/></linearGradient>
    <linearGradient id="pa-rose" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb3a7"/><stop offset="1" stop-color="#ffe3cf"/></linearGradient>
    <linearGradient id="pa-hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ccb6b"/><stop offset="1" stop-color="#3f9a58"/></linearGradient>
    <linearGradient id="pa-hill2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9dd8a"/><stop offset="1" stop-color="#6fc07a"/></linearGradient>
    <linearGradient id="pa-wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9924f"/><stop offset="1" stop-color="#b06a33"/></linearGradient>
    <linearGradient id="pa-red" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff6a55"/><stop offset="1" stop-color="#d8323a"/></linearGradient>
    <linearGradient id="pa-green" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#57c98a"/><stop offset="1" stop-color="#1f8a5e"/></linearGradient>
    <linearGradient id="pa-skin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffdcb4"/><stop offset="1" stop-color="#f2b488"/></linearGradient>
    <linearGradient id="pa-hair" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eef0f2"/><stop offset="1" stop-color="#b3bac4"/></linearGradient>
    <linearGradient id="pa-coat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9536a"/><stop offset="1" stop-color="#a83556"/></linearGradient>
  </defs></svg>`;

  /* ---------- things to show and count (100 x 100) ---------- */
  const S = {
    apple: `<path d="M50 30C41 19 14 20 13 51c0 25 19 43 30 43 4 0 5-2 7-2s3 2 7 2c11 0 30-18 30-43C86 20 59 19 50 30Z" fill="url(#pa-red)"/>
      <path d="M70 25c14 5 17 17 17 26 0 25-19 43-30 43-4 0-5-2-7-2 24-4 37-36 20-67Z" fill="#b8242f" opacity=".55"/>
      <ellipse cx="29" cy="45" rx="6" ry="11" transform="rotate(24 29 45)" fill="#fff" opacity=".6"/>
      <path d="M50 32c-1-9 1-16 7-22" fill="none" stroke="#6b4226" stroke-width="6" stroke-linecap="round"/>
      <path d="M57 20c5-13 19-16 28-11-3 11-15 18-28 11Z" fill="#4fb35f"/><path d="M58 20c10-1 19-4 26-11-3 12-15 18-26 11Z" fill="#2f8f4e"/>`,
    banana: `<path d="M15 20c0 42 27 68 66 62 8-1 9-9 2-11C58 66 38 46 30 17c-3-9-15-7-15 3Z" fill="#ffcf33"/>
      <path d="M15 20c0 42 27 68 66 62 5-1 7-4 7-7-34 5-62-18-71-64-1 2-2 5-2 9Z" fill="#eda417" opacity=".75"/>
      <path d="M32 29c8 19 21 32 39 39" fill="none" stroke="#fff3b0" stroke-width="5" stroke-linecap="round" opacity=".9"/>
      <path d="M15 20c0-6 2-9 4-11l10 3 2 8c-5 3-11 3-16 0Z" fill="#7a5a2b"/><circle cx="85" cy="76" r="5" fill="#7a5a2b"/>`,
    grapes: [[32, 38], [50, 36], [68, 38], [23, 54], [41, 54], [59, 54], [77, 54], [32, 70], [50, 70], [68, 70], [41, 85], [59, 85]]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11.5" fill="#8a4fd0"/><path d="M${x + 4} ${y - 10.8}a11.5 11.5 0 0 1-9 21.6c8-3 13-12 9-21.6Z" fill="#5f2fa6" opacity=".7"/><circle cx="${x - 4}" cy="${y - 4}" r="2.8" fill="#fff" opacity=".7"/>`).join('') +
      `<path d="M50 30c0-8 1-14 5-20" fill="none" stroke="#6b4226" stroke-width="5" stroke-linecap="round"/><path d="M52 24c-9-14-26-12-32-4 7 11 22 13 32 4Z" fill="#4fb35f"/><path d="M52 24c-11 0-21-1-32-4 7 11 22 13 32 4Z" fill="#2f8f4e"/>`,
    strawberry: `<path d="M50 96C30 90 10 62 14 42c3-15 22-17 36-11 14-6 33-4 36 11 4 20-16 48-36 54Z" fill="url(#pa-red)"/>
      <path d="M76 29c6 2 9 7 10 13 4 20-16 48-36 54 22-14 34-42 26-67Z" fill="#b8242f" opacity=".55"/>
      ${[[32, 48], [50, 46], [68, 48], [40, 62], [59, 62], [50, 77], [26, 60], [74, 61]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.4" ry="3.6" fill="#ffe08a"/>`).join('')}
      <path d="M50 34c-8 6-20 5-27-1 6-3 10-6 12-11 6 1 10 1 15-5 5 6 9 6 15 5 2 5 6 8 12 11-7 6-19 7-27 1Z" fill="#4fb35f"/><path d="M50 34c8 6 20 5 27-1-9 1-18 0-27-7-9 7-18 8-27 7 7 6 19 7 27 1Z" fill="#2f8f4e"/>
      <path d="M50 20v-9" stroke="#2f8f4e" stroke-width="5" stroke-linecap="round"/>`,
    blueberry: `<circle cx="50" cy="54" r="38" fill="#4d6fd6"/><path d="M66 20a38 38 0 0 1-32 68c26-4 42-36 32-68Z" fill="#2c479f" opacity=".7"/><path d="M50 30l5 8 9-2-3 9 7 6-9 3-2 9-7-6-7 6-2-9-9-3 7-6-3-9 9 2Z" fill="#26397f"/><ellipse cx="27" cy="44" rx="5" ry="9" transform="rotate(24 27 44)" fill="#fff" opacity=".5"/>`,
    watermelon: `<path d="M6 34h88c0 28-20 48-44 48S6 62 6 34Z" fill="#2f9a57"/><path d="M12 34h76c0 24-17 41-38 41S12 58 12 34Z" fill="#dff5c8"/><path d="M17 34h66c0 21-15 35-33 35S17 55 17 34Z" fill="#ff5a5f"/>
      ${[[34, 45], [50, 43], [66, 45], [42, 57], [58, 57]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.6" ry="4.2" fill="#47222a"/>`).join('')}`,
    star: `<path d="M50 8l12 26 28 4-20 20 5 29-25-14-25 14 5-29L10 38l28-4Z" fill="#ffc62e" stroke="#ffc62e" stroke-width="8" stroke-linejoin="round"/><path d="M50 8l12 26 28 4-20 20 5 29-25-14c14-12 14-40 0-65Z" fill="#f09a13" opacity=".6"/><ellipse cx="36" cy="44" rx="4" ry="8" transform="rotate(30 36 44)" fill="#fff" opacity=".7"/>`
  };

  /* ---------- grandma, from the waist up (240 x 260), same proportions as Preston ---------- */
  const GRANDMA = `<g>
    <circle cx="120" cy="30" r="27" fill="url(#pa-hair)"/><path d="M103 20c10-8 26-7 33 3M100 33c11 6 29 6 40-1" fill="none" stroke="#98a1ae" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M40 260c0-52 30-82 80-82s80 30 80 82Z" fill="url(#pa-coat)"/><path d="M98 178h44l-8 20h-28Z" fill="#7e2446"/>
    <path d="M120 198v62" stroke="#7e2446" stroke-width="3"/><path d="M110 214h20M110 234h20" stroke="#ffc62e" stroke-width="6" stroke-linecap="round"/>
    <path d="M104 160h32v24c0 9-32 9-32 0Z" fill="#e39f74"/>
    <circle cx="36" cy="118" r="17" fill="#f2b488"/><circle cx="204" cy="118" r="17" fill="#eba87b"/><circle cx="36" cy="137" r="4.5" fill="#57c98a"/><circle cx="204" cy="137" r="4.5" fill="#57c98a"/>
    <path d="M40 104c0-42 34-62 80-62s80 20 80 62c0 44-36 68-80 68s-80-24-80-68Z" fill="url(#pa-skin)"/>
    <path d="M34 106C26 54 66 30 120 30s94 24 86 76c-8-22-26-36-46-42-16 10-62 14-82 8-20 6-36 16-44 34Z" fill="url(#pa-hair)"/>
    <path d="M120 32c-20 6-36 20-42 40M128 32c18 6 28 16 32 32M92 36c-20 8-36 22-44 44" fill="none" stroke="#98a1ae" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="66" cy="134" r="20" fill="url(#pa-blush)"/><circle cx="174" cy="134" r="20" fill="url(#pa-blush)"/>
    <path d="M70 112c6-9 20-9 26 0M144 112c6-9 20-9 26 0" fill="none" stroke="#3a2a25" stroke-width="5" stroke-linecap="round"/>
    <circle cx="83" cy="110" r="22" fill="#fff" fill-opacity=".22" stroke="#b9822d" stroke-width="4"/><circle cx="157" cy="110" r="22" fill="#fff" fill-opacity=".22" stroke="#b9822d" stroke-width="4"/><path d="M105 108c8-6 22-6 30 0" fill="none" stroke="#b9822d" stroke-width="4"/>
    <ellipse cx="120" cy="126" rx="9" ry="7" fill="#ee7f63"/>
    <path d="M98 141c8 5 36 5 44 0-2 15-11 21-22 21s-20-6-22-21Z" fill="#7d2a20"/><path d="M102 143c9 3 27 3 36 0l-2 6h-32Z" fill="#fff"/></g>`;

  /* ---------- tile pictures (200 x 150) ---------- */
  const star = (x, y, s) => `<path d="M${x} ${y - s}l${s * .3} ${s * .7} ${s * .7} ${s * .3}-${s * .7} ${s * .3}-${s * .3} ${s * .7}-${s * .3}-${s * .7}-${s * .7}-${s * .3} ${s * .7}-${s * .3}Z" fill="#ffe08a"/>`;
  const cloud = (x, y, k) => `<path transform="translate(${x} ${y}) scale(${k})" d="M8 24a11 11 0 0 1 3-21 16 16 0 0 1 29-1 12 12 0 0 1 8 22Z" fill="#fff" opacity=".9"/>`;
  const put = (name, x, y, s, r = 0) => `<g transform="translate(${x} ${y}) scale(${s / 100}) rotate(${r} 50 50)">${S[name]}</g>`;

  const T = {
    bigtop: `<rect width="200" height="150" fill="url(#pa-night)"/>${star(26, 28, 9)}${star(172, 22, 7)}${star(150, 48, 5)}${star(46, 56, 5)}
      <path d="M0 128c50-14 150-14 200 0v22H0Z" fill="#4a3a8c"/>
      <path d="M100 14v20" stroke="#ffe08a" stroke-width="4" stroke-linecap="round"/><path d="M101 13c12-4 16 6 27 1v13c-11 5-15-5-27-1Z" fill="#ffc62e"/>
      <path d="M44 84h112l8 52H36Z" fill="#fff4e0"/><path d="M44 84h19l-6 52H36ZM82 84h12v52H78ZM106 84h12l4 52h-16ZM137 84h19l8 52h-21Z" fill="#e5404a"/>
      <path d="M100 32c-14 26-38 42-64 52 0 9 13 10 16 1 2 10 16 10 16 1 2 10 16 10 16 1 1 9 15 9 16 0 1 9 15 9 16 0 0 9 14 9 16-1 0 9 14 9 16-1 3 9 16 8 16-1-26-10-50-26-64-52Z" fill="#fff4e0"/>
      <path d="M100 32c-14 26-38 42-64 52 0 9 13 10 16 1 20-14 38-32 48-53ZM100 32c-8 24-18 42-32 54 2 10 16 10 16 1 8-16 14-34 16-55ZM100 32c2 21 8 39 16 55 0 9 14 9 16-1-14-12-24-30-32-54ZM100 32c10 21 28 39 48 53 3 9 16 8 16-1-26-10-50-26-64-52Z" fill="#e5404a"/>
      <path d="M84 136c0-24 6-38 16-38s16 14 16 38Z" fill="#3a2456"/><path d="M100 98c-10 0-16 14-16 38h6c0-20 4-32 10-38ZM100 98c10 0 16 14 16 38h-6c0-20-4-32-10-38Z" fill="#ffc62e"/>`,
    mathpath: `<rect width="200" height="150" fill="url(#pa-sky)"/>${cloud(18, 20, .8)}${cloud(138, 30, .6)}
      <path d="M0 92c44-34 84-30 120-6 30-16 56-14 80 0v64H0Z" fill="url(#pa-hill2)"/><path d="M0 122c40-24 90-46 200-14v42H0Z" fill="url(#pa-hill)"/>
      <path d="M52 150c0-22 70-18 74-36 3-14-34-12-28-26 3-8 20-9 36-12" fill="none" stroke="#fbe6b8" stroke-width="17" stroke-linecap="round"/>
      ${[[66, 130, '#ff6a55', 1, 15], [122, 112, '#ffc62e', 2, 13], [104, 84, '#4d8ff0', 3, 11]].map(([x, y, c, n, r]) => `<ellipse cx="${x}" cy="${y + 4}" rx="${r + 2}" ry="${r - 2}" fill="#2c6b45" opacity=".45"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y + r * .46}" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="${r * 1.35}" fill="#fff">${n}</text>`).join('')}
      <path d="M144 76V34" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/><path d="M146 34c14-6 20 6 36 0v24c-16 6-22-6-36 0Z" fill="url(#pa-red)"/>`,
    magice: `<rect width="200" height="150" fill="url(#pa-plum)"/>${star(24, 30, 9)}${star(96, 22, 6)}${star(182, 70, 7)}${star(66, 44, 4)}
      <path d="M0 124h200v26H0Z" fill="#43308c"/>
      ${[['c', 12, '#4db6e8', '#2b86bd', -4], ['a', 56, '#ffc62e', '#e0950f', 3], ['p', 100, '#57c98a', '#1f8a5e', -2]].map(([l, x, c, d, r]) => `<g transform="rotate(${r} ${x + 20} 104)"><rect x="${x}" y="84" width="41" height="44" rx="10" fill="${d}"/><rect x="${x}" y="80" width="41" height="42" rx="10" fill="${c}"/><text x="${x + 20.5}" y="111" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="34" fill="#fff">${l}</text></g>`).join('')}
      <circle cx="162" cy="92" r="38" fill="#ffe08a" opacity=".22"/><g transform="rotate(8 162 96)"><rect x="142" y="76" width="41" height="44" rx="10" fill="#c93a6e"/><rect x="142" y="72" width="41" height="42" rx="10" fill="#ff6f9c"/><text x="162.5" y="103" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" font-size="34" fill="#fff">e</text></g>
      <path d="M118 62l26-36" stroke="#2c1f63" stroke-width="8" stroke-linecap="round"/><path d="M137 36l7-10" stroke="#fff" stroke-width="8" stroke-linecap="round"/>${star(152, 20, 14)}${star(170, 42, 6)}`,
    storymaker: `<rect width="200" height="150" fill="url(#pa-dusk)"/><circle cx="100" cy="76" r="62" fill="#fff" opacity=".22"/>
      <path d="M66 92c-6-20 2-36 18-44l6 14 14-22 12 22 12-16 4 20c10 8 10 20 4 30Z" fill="#7a5fd0"/><path d="M66 92c-4-14-1-26 7-35 4 8 18 8 24 2 8 8 20 6 28-4l7 11c10 8 10 20 4 30Z" fill="#57c98a"/>
      <path d="M88 92V72h24v20Z" fill="#fff4e0"/><path d="M84 73l16-15 16 15Z" fill="url(#pa-red)"/><rect x="95" y="79" width="10" height="13" rx="4" fill="#7a4a2b"/>
      <circle cx="142" cy="38" r="13" fill="#fff3c4"/><circle cx="148" cy="34" r="11" fill="#ffb368"/>${star(56, 34, 9)}${star(34, 62, 6)}${star(170, 66, 7)}
      <path d="M22 96c26-12 58-10 78 4 20-14 52-16 78-4v40c-26-10-58-8-78 4-20-12-52-14-78-4Z" fill="#a8442f"/>
      <path d="M28 92c24-10 54-8 72 6v36c-18-12-48-14-72-6ZM172 92c-24-10-54-8-72 6v36c18-12 48-14 72-6Z" fill="#fffaf0"/><path d="M100 98c6-5 13-8 20-10v36c-8 2-14 5-20 10Z" fill="#e9dcc4"/>
      <path d="M40 102c14-3 28-2 42 4M40 114c14-3 28-2 42 4M132 103c10-2 20-2 29 0M132 115c10-2 20-2 29 0" fill="none" stroke="#d6c5a8" stroke-width="4" stroke-linecap="round"/>`,
    fruitstand: `<rect width="200" height="150" fill="url(#pa-mint)"/><circle cx="168" cy="30" r="15" fill="#ffd95a"/><path d="M0 120c60-14 140-14 200 0v30H0Z" fill="#f5cf94"/>
      <rect x="36" y="44" width="7" height="82" fill="#a8642f"/><rect x="157" y="44" width="7" height="82" fill="#8a4f24"/>
      <g transform="translate(64 38) scale(.3)">${GRANDMA}</g>
      <rect x="28" y="92" width="144" height="42" rx="7" fill="url(#pa-wood)"/><path d="M28 112h144" stroke="#8a4f24" stroke-width="3" opacity=".6"/>
      ${put('apple', 34, 68, 30)}${put('apple', 54, 70, 28, 8)}${put('banana', 118, 68, 32)}${put('strawberry', 144, 70, 26, -8)}<rect x="28" y="92" width="144" height="8" rx="4" fill="#eab06e"/>
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${22 + i * 22.3} 18h22.3v26a11.15 11.15 0 0 1-22.3 0Z" fill="${i % 2 ? '#fff4e0' : '#e5404a'}"/>`).join('')}<path d="M22 18h156v8H22Z" fill="#000" opacity=".08"/>`,
    firetruck: `<rect width="200" height="150" fill="url(#pa-sky)"/>${cloud(20, 18, .8)}<path d="M128 26h18v68h-18ZM150 44h22v50h-22ZM176 34h20v60h-20Z" fill="#a9d7e4"/><path d="M0 112h200v38H0Z" fill="#5b6478"/><path d="M12 132h28M62 132h28M112 132h28M162 132h28" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
      <ellipse cx="100" cy="122" rx="86" ry="7" fill="#2e3546" opacity=".5"/>
      <path d="M20 62h98V50h34c12 0 18 8 22 22l8 12v28H20Z" fill="url(#pa-red)"/><path d="M20 98h162v14H20Z" fill="#a8212c" opacity=".6"/>
      <path d="M128 58h20c8 0 12 6 15 18h-35Z" fill="#d6f2fb"/><path d="M128 58h9l-4 18h-5Z" fill="#fff"/><path d="M20 84h98" stroke="#fff4e0" stroke-width="6"/>
      <path d="M18 52l112-20M22 62L134 42" stroke="#f2f4f7" stroke-width="5" stroke-linecap="round"/><path d="M36 50l3 9M56 46l3 9M76 43l3 9M96 39l3 9M116 36l3 9" stroke="#c6ced9" stroke-width="4" stroke-linecap="round"/>
      <rect x="134" y="40" width="16" height="11" rx="5" fill="#4d8ff0"/><path d="M152 36l8-6M154 45h10" stroke="#ffe08a" stroke-width="4" stroke-linecap="round"/><circle cx="178" cy="92" r="5" fill="#ffe08a"/>
      ${[50, 144].map(x => `<circle cx="${x}" cy="112" r="17" fill="#262b38"/><circle cx="${x}" cy="112" r="8" fill="#dfe5ec"/><circle cx="${x}" cy="112" r="3" fill="#8f9bab"/>`).join('')}`,
    garbagetruck: `<rect width="200" height="150" fill="url(#pa-mint)"/><path d="M8 54l22-18 22 18v46H8Z" fill="#ffe3cf"/><path d="M4 56l26-22 26 22Z" fill="#ef8a5c"/><path d="M0 112h200v38H0Z" fill="#6a7186"/><path d="M12 132h28M62 132h28M112 132h28M162 132h28" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
      <ellipse cx="104" cy="122" rx="84" ry="7" fill="#2e3546" opacity=".45"/>
      <path d="M34 50c2-10 8-14 18-14h72v76H30Z" fill="url(#pa-green)"/><path d="M30 96h94v16H30Z" fill="#146647" opacity=".6"/><path d="M62 42v50M82 42v50M102 42v50" stroke="#1a7a53" stroke-width="5" stroke-linecap="round" opacity=".6"/>
      <path d="M128 56h26c12 0 16 8 20 20l10 12v24h-56Z" fill="#fff4e0"/><path d="M128 98h56v14h-56Z" fill="#d9c8a8"/><path d="M138 64h16c6 0 9 5 12 15h-28Z" fill="#bfe9f5"/><path d="M138 64h8l-4 15h-4Z" fill="#fff"/><circle cx="178" cy="94" r="5" fill="#ffc62e"/>
      <path d="M8 112c-4-18 4-28 14-30-2-4 0-6 4-6s6 2 4 6c10 2 18 12 14 30Z" fill="#4a5168"/><path d="M16 96c2-5 5-7 8-8" stroke="#8b93ab" stroke-width="4" stroke-linecap="round" fill="none"/>
      ${[62, 150].map(x => `<circle cx="${x}" cy="112" r="17" fill="#262b38"/><circle cx="${x}" cy="112" r="8" fill="#ffc62e"/><circle cx="${x}" cy="112" r="3" fill="#a86f08"/>`).join('')}`,
    mittens: `<rect width="200" height="150" fill="url(#pa-rose)"/><circle cx="100" cy="78" r="66" fill="#fff" opacity=".28"/><path d="M0 126h200v24H0Z" fill="#e88f78"/>
      <path d="M52 150c0-34 16-50 44-50s44 16 44 50Z" fill="#8d97a8"/><path d="M78 150c0-22 6-32 18-32s18 10 18 32Z" fill="#fff"/>
      <path d="M46 62L44 22c0-6 6-7 10-3l22 20ZM146 62l2-40c0-6-6-7-10-3l-22 20Z" fill="#8d97a8"/><path d="M53 48l-1-20 14 12ZM139 48l1-20-14 12Z" fill="#ffb3a7"/>
      <ellipse cx="96" cy="74" rx="54" ry="43" fill="#9aa4b5"/><path d="M128 40c16 8 22 20 22 34 0 24-24 43-54 43 34-10 46-42 32-77Z" fill="#6f798c" opacity=".55"/><path d="M84 33l6 16M96 31v18M108 33l-6 16" stroke="#6f798c" stroke-width="5" stroke-linecap="round"/>
      <ellipse cx="96" cy="92" rx="25" ry="19" fill="#fff"/><circle cx="72" cy="72" r="11" fill="#2b2622"/><circle cx="120" cy="72" r="11" fill="#2b2622"/><circle cx="68" cy="68" r="4" fill="#fff"/><circle cx="116" cy="68" r="4" fill="#fff"/><circle cx="54" cy="88" r="11" fill="url(#pa-blush)"/><circle cx="138" cy="88" r="11" fill="url(#pa-blush)"/>
      <path d="M90 84h12c2 0 2 2 1 3l-5 5c-1 1-3 1-4 0l-5-5c-1-1-1-3 1-3Z" fill="#ef7f6b"/><path d="M96 92v4c-4 6-10 6-13 3M96 96c4 6 10 6 13 3" fill="none" stroke="#2b2622" stroke-width="3" stroke-linecap="round"/>
      <path d="M134 126h56l-8 20h-40Z" fill="#4d8ff0"/><ellipse cx="162" cy="126" rx="28" ry="7" fill="#2f66bd"/><path d="M142 122c8-12 26-12 34 0l9-7v14l-9-4c-8 8-26 8-34-3Z" fill="#ff9a3d"/><circle cx="150" cy="120" r="2.4" fill="#2b2622"/>`,
    baseball: `<rect width="200" height="150" fill="url(#pa-sky)"/>${cloud(14, 16, .8)}${cloud(140, 12, .7)}<path d="M0 72h200v20H0Z" fill="#2f7d5a"/><path d="M0 86c60-10 140-10 200 0v64H0Z" fill="url(#pa-hill)"/><path d="M100 98l92 52H8Z" fill="#e0a468"/><path d="M100 112l44 28-10 10H66l-10-10Z" fill="url(#pa-hill)"/>
      <path d="M150 20l10 7-66 90c-5 7-16 0-12-8Z" fill="url(#pa-wood)"/><path d="M160 27l-66 90c-3 4-8 4-11 0 8-4 12-10 16-16l56-77Z" fill="#8a4f24" opacity=".6"/><circle cx="87" cy="114" r="8" fill="#7a3f1c"/>
      <circle cx="66" cy="74" r="33" fill="#fffaf0"/><path d="M80 44a33 33 0 0 1-28 60c24-4 38-32 28-60Z" fill="#d8cdb8" opacity=".8"/>
      <path d="M44 50c12 12 14 34 2 50M88 50c-12 12-14 34-2 50" fill="none" stroke="#e5404a" stroke-width="3.4" stroke-linecap="round"/><path d="M47 60l7-4M51 70l7-2M51 80l7 2M47 90l7 4M85 60l-7-4M81 70l-7-2M81 80l-7 2M85 90l-7 4" stroke="#e5404a" stroke-width="3" stroke-linecap="round"/>
      <path d="M14 58h14M8 74h16M14 90h14" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".9"/>`
  };
  T.other = `<rect width="200" height="150" fill="url(#pa-plum)"/>${star(40, 40, 10)}${star(160, 50, 8)}${put('star', 60, 34, 84)}`;

  /* ---------- story backgrounds (400 x 400, cropped to fill) ---------- */
  const awning = (y, n, w) => Array.from({ length: n }, (_, i) => `<path d="M${i * w} ${y - 60}h${w}v${60 + 14}a${w / 2} ${w / 2} 0 0 1-${w} 0Z" fill="${i % 2 ? '#fff4e0' : '#e5404a'}"/>`).join('') + `<path d="M0 ${y - 60}h${n * w}v40H0Z" fill="#000" opacity=".07"/>`;
  const SC = {
    // whole stand, grandma behind it
    fruitStand: `<rect width="400" height="400" fill="url(#pa-sky)"/><circle cx="330" cy="70" r="30" fill="#ffd95a"/>${cloud(40, 40, 1.5)}${cloud(230, 84, 1)}
      <path d="M0 230c80-50 160-40 220-8 60-34 120-34 180-6v184H0Z" fill="url(#pa-hill2)"/><path d="M0 290c120-26 280-26 400 0v110H0Z" fill="#f5cf94"/><path d="M0 330c120-20 280-20 400 0v70H0Z" fill="#e9b872"/>
      <rect x="84" y="128" width="13" height="206" fill="#a8642f"/><rect x="303" y="128" width="13" height="206" fill="#8a4f24"/>
      <g transform="translate(112 112) scale(.74)">${GRANDMA}</g>
      <rect x="64" y="250" width="272" height="98" rx="12" fill="url(#pa-wood)"/><path d="M64 296h272" stroke="#8a4f24" stroke-width="4" opacity=".55"/>
      ${put('apple', 70, 200, 56)}${put('apple', 108, 204, 52, 10)}${put('grapes', 228, 196, 58)}${put('banana', 276, 200, 58)}
      <rect x="58" y="248" width="284" height="16" rx="8" fill="#eab06e"/>
      ${put('watermelon', 84, 284, 54)}${put('strawberry', 176, 284, 48)}${put('blueberry', 264, 286, 44)}
      ${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${52 + i * 42.3} 78h42.3v42a21.15 21.15 0 0 1-42.3 0Z" fill="${i % 2 ? '#fff4e0' : '#e5404a'}"/>`).join('')}<path d="M52 78h296v16H52Z" fill="#000" opacity=".08"/>`,
    // close up: the counter, room for big fruit in front
    counter: `<rect width="400" height="400" fill="url(#pa-mint)"/><path d="M0 250c90-60 170-44 230-10 60-30 110-30 170-8v168H0Z" fill="#a9dcb0"/>
      <rect y="296" width="400" height="104" fill="url(#pa-wood)"/><path d="M0 346h400" stroke="#8a4f24" stroke-width="5" opacity=".5"/><rect y="288" width="400" height="20" fill="#eab06e"/>${awning(54, 9, 44.5)}`,
    // close up with grandma behind the counter
    counterGrandma: `<rect width="400" height="400" fill="url(#pa-mint)"/><path d="M0 250c90-60 170-44 230-10 60-30 110-30 170-8v168H0Z" fill="#a9dcb0"/><g transform="translate(92 74) scale(.9)">${GRANDMA}</g>
      <rect y="296" width="400" height="104" fill="url(#pa-wood)"/><path d="M0 346h400" stroke="#8a4f24" stroke-width="5" opacity=".5"/><rect y="288" width="400" height="20" fill="#eab06e"/>${awning(54, 9, 44.5)}`,
    // Preston and grandma together
    together: `<rect width="400" height="400" fill="url(#pa-dusk)"/><circle cx="200" cy="190" r="170" fill="#fff" opacity=".25"/><path d="M0 320c120-36 280-36 400 0v80H0Z" fill="url(#pa-hill)"/><g transform="translate(178 128) scale(1.02)">${GRANDMA}</g>`
  };

  /* ---------- button icons (24 x 24) ---------- */
  const I = {
    home: '<path d="M3.5 11.5L12 4l8.5 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 11v8.5h4.3v-5h3.4v5H18V11l-6-5.2Z" fill="currentColor"/>',
    listen: '<path d="M4 9v6h4l5 4V5L8 9Z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 5.8a9 9 0 0 1 0 12.4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
    next: '<path d="M5 12h13M12.5 5.5L19 12l-6.5 6.5" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>',
    back: '<path d="M19 12H6M11.5 5.5L5 12l6.5 6.5" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>',
    check: '<path d="M5 12.5l4.6 4.6L19.5 7" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
    away: '<path d="M8 16l8-8M9.5 7.5H16.5V14.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'
  };

  const svg = (box, body, extra = '') => `<svg viewBox="${box}" aria-hidden="true" focusable="false" ${extra}>${body}</svg>`;
  window.ART = {
    defs: () => DEFS,
    has: name => !!S[name],
    sprite: name => svg('0 0 100 100', S[name] || S.star),
    tile: name => svg('0 0 200 150', T[name] || T.other, 'preserveAspectRatio="xMidYMid slice"'),
    scene: name => svg('0 0 400 400', SC[name] || SC.counter, 'preserveAspectRatio="xMidYMax slice"'),
    face: () => svg('14 4 212 196', GRANDMA),
    icon: name => svg('0 0 24 24', I[name] || '')
  };
})();
