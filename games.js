/*
 * Preston's game list — the portal home page draws one tile per entry.
 *
 * To add a new game or app, copy one entry and change it:
 *   title     what the tile says
 *   emoji     the tile's picture (1–3 emoji)
 *   blurb     one short line under the title
 *   link      a path in this repo (e.g. "games/new-game/index.html")
 *             or a full https:// address for a game hosted somewhere else
 *   section   "math", "reading" or "stories" (add a new one in SECTIONS below)
 *   color     tile colour (any CSS colour)
 *   isNew     true shows a "NEW" badge (optional)
 *   useMode   true passes the chosen language (?mode=…) to the game (optional)
 *   titles / blurbs   optional translations for the grandparents / spanish modes
 *
 * Tiles show in the order they appear here, inside their section.
 */

window.PRESTON_SECTIONS = [
  { id: "math",    emoji: "🔢", label: { preston: "Math games",        grandparents: "數學遊戲",  spanish: "Juegos de mate" } },
  { id: "reading", emoji: "🔤", label: { preston: "Reading and words", grandparents: "讀書識字",  spanish: "Leer y palabras" } },
  { id: "stories", emoji: "📚", label: { preston: "Stories",           grandparents: "故事",      spanish: "Cuentos" } }
];

window.PRESTON_GAMES = [
  {
    title: "Big Top Brain Games",
    emoji: "🎪🤡🔢",
    blurb: "12 circus math games with stars to win!",
    link: "https://claude.ai/artifact/L1GEcHuHRikQrUzQkBz7qJ",
    section: "math",
    color: "#E94B6A",
    isNew: true,
    titles: { grandparents: "馬戲團數學" },
    blurbs: { grandparents: "十二個馬戲團數學遊戲!", spanish: "¡12 juegos de mate en el circo!" }
  },
  {
    title: "Learning Math Path",
    emoji: "🧮🗺️",
    blurb: "Math lessons, one step at a time!",
    link: "https://learning-math-path.vercel.app",
    section: "math",
    color: "#2E86DE",
    isNew: true,
    titles: { grandparents: "數學之路" },
    blurbs: { grandparents: "一步一步學數學!", spanish: "¡Mate paso a paso!" }
  },
  {
    title: "Magic E Adventure",
    emoji: "🪄✨",
    blurb: "Learn how E changes words!",
    link: "games/vowel-sort/index.html",
    section: "reading",
    color: "#9B59D0",
    blurbs: { grandparents: "學 E 點樣改變個字!", spanish: "¡Cómo la E cambia las palabras!" }
  },
  {
    title: "Story Maker",
    emoji: "✨📖✨",
    blurb: "Make a brand new story to read!",
    link: "stories/story-maker/index.html",
    section: "reading",
    color: "#F5A623",
    useMode: true,
    titles: { grandparents: "故事機" },
    blurbs: { grandparents: "整一個新故事!", spanish: "¡Crea un cuento nuevo!" }
  },
  {
    title: "嫲嫲's Fruit Stand",
    emoji: "🍎🍇🍌",
    blurb: "Learn fruit names in Cantonese!",
    link: "stories/fruit-stand/index.html",
    section: "stories",
    color: "#E8743B",
    useMode: true,
    titles: { grandparents: "生果檔", spanish: "El Puesto de Fruta" },
    blurbs: { grandparents: "學生果嘅英文!", spanish: "¡Aprende frutas en cantonés!" }
  },
  {
    title: "Firetruck Rescue",
    emoji: "🚒🔥🐱",
    blurb: "Count and learn Cantonese!",
    link: "stories/firetruck/index.html",
    section: "stories",
    color: "#D63B3B",
    useMode: true,
    titles: { grandparents: "消防車救援", spanish: "Rescate de Bomberos" },
    blurbs: { grandparents: "數數同學英文!", spanish: "¡Cuenta y aprende cantonés!" }
  },
  {
    title: "Garbage Truck Day",
    emoji: "🚛♻️📦",
    blurb: "Math + Cantonese!",
    link: "stories/garbage-truck/index.html",
    section: "stories",
    color: "#3FA34D",
    useMode: true,
    titles: { grandparents: "垃圾車日", spanish: "Día del Camión de Basura" },
    blurbs: { grandparents: "數學同英文!", spanish: "¡Matemáticas + cantonés!" }
  },
  {
    title: "Feeding Mittens",
    emoji: "🐱🐟🍗",
    blurb: "Learn what cats can eat!",
    link: "stories/feeding-mittens/index.html",
    section: "stories",
    color: "#4A90D9",
    useMode: true,
    titles: { grandparents: "餵貓仔", spanish: "Dando de Comer a Mittens" },
    blurbs: { grandparents: "學貓可以食咩!", spanish: "¡Aprende qué comen los gatos!" }
  },
  {
    title: "Baseball Adventure",
    emoji: "⚾🧢🏃",
    blurb: "Baseball words in Cantonese!",
    link: "stories/baseball/index.html",
    section: "stories",
    color: "#2E8B9A",
    useMode: true,
    titles: { grandparents: "棒球大冒險", spanish: "Aventura de Béisbol" },
    blurbs: { grandparents: "學棒球英文!", spanish: "¡Palabras de béisbol en cantonés!" }
  }
];
