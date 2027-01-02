/*
 * Preston's game list — the portal home page draws one tile per entry.
 *
 * To add a new game or app, copy one entry and change it:
 *   title     what the tile says
 *   art       the tile's picture: a name from the tile pictures in js/art.js
 *             (leave it out and the tile gets a plain star picture)
 *   blurb     one short line about it, read out by screen readers
 *   link      a path in this repo (e.g. "games/new-game/index.html")
 *             or a full https:// address for a game hosted somewhere else
 *   section   "math", "reading" or "stories" (add a new one in SECTIONS below)
 *   isNew     true shows a "NEW" badge (optional)
 *   useMode   true passes the chosen language (?mode=…) to the game (optional)
 *   titles / blurbs   optional translations for the grandparents / spanish modes
 *
 * Tiles show in the order they appear here, inside their section.
 */

// color: the band behind the tiles, then the darker edge under each tile
window.PRESTON_SECTIONS = [
  { id: "math",    color: ["#ffd166", "#dfa32c"], label: { preston: "Math games",        grandparents: "數學遊戲",  spanish: "Juegos de mate" } },
  { id: "reading", color: ["#c3b0f7", "#9179d6"], label: { preston: "Reading and words", grandparents: "讀書識字",  spanish: "Leer y palabras" } },
  { id: "stories", color: ["#86d7a4", "#4fa873"], label: { preston: "Stories",           grandparents: "故事",      spanish: "Cuentos" } }
];

window.PRESTON_GAMES = [
  {
    title: "Big Top Brain Games",
    blurb: "12 circus math games with stars to win!",
    link: "https://claude.ai/artifact/L1GEcHuHRikQrUzQkBz7qJ",
    art: "bigtop",
    section: "math",
    isNew: true,
    titles: { grandparents: "馬戲團數學" },
    blurbs: { grandparents: "十二個馬戲團數學遊戲!", spanish: "¡12 juegos de mate en el circo!" }
  },
  {
    title: "Learning Math Path",
    blurb: "Math lessons, one step at a time!",
    link: "https://learning-math-path.vercel.app",
    art: "mathpath",
    section: "math",
    isNew: true,
    titles: { grandparents: "數學之路" },
    blurbs: { grandparents: "一步一步學數學!", spanish: "¡Mate paso a paso!" }
  },
  {
    title: "Magic E Adventure",
    blurb: "Learn how E changes words!",
    link: "https://preston-learns.vercel.app/games/vowel-sort/index.html",
    art: "magice",
    section: "reading",
    blurbs: { grandparents: "學 E 點樣改變個字!", spanish: "¡Cómo la E cambia las palabras!" }
  },
  {
    title: "Story Maker",
    blurb: "Make a brand new story to read!",
    link: "https://preston-learns.vercel.app/stories/story-maker/index.html",
    art: "storymaker",
    section: "reading",
    useMode: true,
    titles: { grandparents: "故事機" },
    blurbs: { grandparents: "整一個新故事!", spanish: "¡Crea un cuento nuevo!" }
  },
  {
    title: "嫲嫲's Fruit Stand",
    blurb: "Learn fruit names in Cantonese!",
    link: "#fruit-stand",
    art: "fruitstand",
    section: "stories",
    useMode: true,
    titles: { grandparents: "生果檔", spanish: "El Puesto de Fruta" },
    blurbs: { grandparents: "學生果嘅英文!", spanish: "¡Aprende frutas en cantonés!" }
  },
  {
    title: "Firetruck Rescue",
    blurb: "Count and learn Cantonese!",
    link: "https://preston-learns.vercel.app/stories/firetruck/index.html",
    art: "firetruck",
    section: "stories",
    useMode: true,
    titles: { grandparents: "消防車救援", spanish: "Rescate de Bomberos" },
    blurbs: { grandparents: "數數同學英文!", spanish: "¡Cuenta y aprende cantonés!" }
  },
  {
    title: "Garbage Truck Day",
    blurb: "Math + Cantonese!",
    link: "https://preston-learns.vercel.app/stories/garbage-truck/index.html",
    art: "garbagetruck",
    section: "stories",
    useMode: true,
    titles: { grandparents: "垃圾車日", spanish: "Día del Camión de Basura" },
    blurbs: { grandparents: "數學同英文!", spanish: "¡Matemáticas + cantonés!" }
  },
  {
    title: "Feeding Mittens",
    blurb: "Learn what cats can eat!",
    link: "https://preston-learns.vercel.app/stories/feeding-mittens/index.html",
    art: "mittens",
    section: "stories",
    useMode: true,
    titles: { grandparents: "餵貓仔", spanish: "Dando de Comer a Mittens" },
    blurbs: { grandparents: "學貓可以食咩!", spanish: "¡Aprende qué comen los gatos!" }
  },
  {
    title: "Baseball Adventure",
    blurb: "Baseball words in Cantonese!",
    link: "https://preston-learns.vercel.app/stories/baseball/index.html",
    art: "baseball",
    section: "stories",
    useMode: true,
    titles: { grandparents: "棒球大冒險", spanish: "Aventura de Béisbol" },
    blurbs: { grandparents: "學棒球英文!", spanish: "¡Palabras de béisbol en cantonés!" }
  }
];
