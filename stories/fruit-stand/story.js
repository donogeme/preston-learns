// 嫲嫲's Fruit Stand: the words and pages. js/story-engine.js draws and runs them.
// Bilingual: Preston learns Cantonese, Grandparents learn English

window.FRUIT_STAND = function (mode) {
  // pick(english, cantonese, spanish): the line for the language in use
  const pick = (en, zh, es) => mode === 'spanish' ? es : mode === 'grandparents' ? zh : en;

  const vocab = {
    apple: { english: 'Apple', chinese: '蘋果', jyutping: 'ping4 gwo2', spanish: 'Manzana' },
    grapes: { english: 'Grapes', chinese: '提子', jyutping: 'tai4 zi2', spanish: 'Uvas' },
    banana: { english: 'Banana', chinese: '香蕉', jyutping: 'hoeng1 ziu1', spanish: 'Plátano' },
    strawberry: { english: 'Strawberry', chinese: '士多啤梨', jyutping: 'si6 do1 be1 lei2', spanish: 'Fresa' },
    grandma: { english: 'Grandma', chinese: '嫲嫲', jyutping: 'maa4 maa4', spanish: 'Abuelita' },
    thankyou: { english: 'Thank you', chinese: '多謝', jyutping: 'do1 ze6', spanish: 'Gracias' },
    goodboy: { english: 'Good job', chinese: '叻仔', jyutping: 'lek1 zai2', spanish: '¡Buen trabajo!' }
  };

  const numbers = {
    1: { english: 'One', chinese: '一', spanish: 'Uno' },
    2: { english: 'Two', chinese: '二', spanish: 'Dos' },
    3: { english: 'Three', chinese: '三', spanish: 'Tres' },
    4: { english: 'Four', chinese: '四', spanish: 'Cuatro' },
    5: { english: 'Five', chinese: '五', spanish: 'Cinco' },
    6: { english: 'Six', chinese: '六', spanish: 'Seis' }
  };

  const ui = {
    tapHint: pick('Tap the word to hear it!', '撳個字聽發音!', '¡Toca la palabra para oírla!'),
    next: pick('Next', '下一頁', 'Siguiente'),
    back: pick('Back', '返回', 'Atrás'),
    finish: pick('Finish!', '完成!', '¡Terminar!'),
    home: pick('Home', '主頁', 'Inicio'),
    read: pick('Read this page to me', '讀出呢一頁', 'Léeme esta página'),
    celebration: pick('叻仔! Good job!', 'Good job! 好叻!', '¡Buen trabajo! 叻仔!'),
    celebrationText: pick('You learned fruits with 嫲嫲!', '你學識咗生果嘅英文!', '¡Aprendiste frutas con 嫲嫲!')
  };

  const pages = [
    {
      type: 'story', scene: 'fruitStand', kid: 'front', word: 'grandma',
      lines: pick(["One sunny day, Preston visited {grandma}'s fruit stand!"], ['有一日，Preston 嚟到 {grandma} 嘅生果檔!'], ['¡Un día soleado, Preston visitó el puesto de fruta de {grandma}!']),
      readAloud: pick("One sunny day, Preston visited Grandma's fruit stand! Tap the words to hear them in Cantonese.", '有一日，Preston 嚟到嫲嫲嘅生果檔!', '¡Un día soleado, Preston visitó el puesto de fruta de la abuelita! Toca las palabras para oírlas en cantonés.')
    },
    {
      type: 'story', scene: 'counterGrandma', show: 'apple', count: 3, word: 'apple',
      lines: pick(['嫲嫲 shows Preston some apples.', '“This is {apple}!”'], ['嫲嫲畀 Preston 睇蘋果。', '「呢個係 {apple}!」'], ['La abuelita le enseña manzanas a Preston.', '“¡Esto es {apple}!”']),
      readAloud: pick('Grandma shows Preston some apples. This is apple in Cantonese!', '嫲嫲畀 Preston 睇蘋果。呢個係 apple!', 'La abuelita le enseña manzanas a Preston. ¡Esto es manzana en cantonés!')
    },
    {
      type: 'counting', scene: 'counter', thing: 'apple', count: 3, options: [2, 3, 4], correct: 3,
      question: pick('How many apples? 幾多蘋果?', '幾多個 apples?', '¿Cuántas manzanas? 幾多蘋果?'),
      readAloud: pick('How many apples? Count them!', '幾多個 apples? 數一數!', '¿Cuántas manzanas? ¡Cuéntalas!')
    },
    {
      type: 'story', scene: 'counterGrandma', show: 'banana', count: 2, word: 'banana',
      lines: pick(['Next, 嫲嫲 shows Preston bananas.', '“This is {banana}!”'], ['跟住，嫲嫲畀佢睇香蕉。', '「呢個係 {banana}!」'], ['Luego, la abuelita le enseña plátanos.', '“¡Esto es {banana}!”']),
      readAloud: pick('Next, Grandma shows Preston bananas. This is banana in Cantonese!', '跟住，嫲嫲畀佢睇香蕉。呢個係 banana!', 'Luego, la abuelita le enseña plátanos. ¡Esto es plátano en cantonés!')
    },
    {
      type: 'counting', scene: 'counter', thing: 'banana', count: 2, options: [1, 2, 3], correct: 2,
      question: pick('How many bananas? 幾多香蕉?', '幾多條 bananas?', '¿Cuántos plátanos? 幾多香蕉?'),
      readAloud: pick('How many bananas? Count them!', '幾多條 bananas? 數一數!', '¿Cuántos plátanos? ¡Cuéntalos!')
    },
    {
      type: 'story', scene: 'counterGrandma', show: 'grapes', count: 5, word: 'grapes',
      lines: pick(['“Look Preston!” says 嫲嫲.', '“These are {grapes}!”'], ['「睇下呢度!」嫲嫲話。', '「呢啲係 {grapes}!」'], ['“¡Mira Preston!”, dice 嫲嫲.', '“¡Esto son {grapes}!”']),
      readAloud: pick('Look Preston! says Grandma. These are grapes in Cantonese!', '睇下呢度! 嫲嫲話。呢啲係 grapes!', '¡Mira Preston! dice la abuelita. ¡Esto son uvas en cantonés!')
    },
    {
      type: 'counting', scene: 'counter', thing: 'grapes', count: 5, options: [4, 5, 6], correct: 5,
      question: pick('How many grape bunches? 幾多提子?', '幾多串 grapes?', '¿Cuántos racimos de uvas? 幾多提子?'),
      readAloud: pick('How many grape bunches? Count them!', '幾多串 grapes? 數一數!', '¿Cuántos racimos de uvas? ¡Cuéntalos!')
    },
    {
      type: 'story', scene: 'counterGrandma', show: 'strawberry', count: 4, word: 'strawberry',
      lines: pick(['Yummy! 嫲嫲 has strawberries!', '“This is {strawberry}!”'], ['好好味! 嫲嫲有士多啤梨!', '「呢個係 {strawberry}!」'], ['¡Qué rico! 嫲嫲 tiene fresas.', '“¡Esto es {strawberry}!”']),
      readAloud: pick('Yummy! Grandma has strawberries! This is strawberry in Cantonese!', '好好味! 嫲嫲有士多啤梨! 呢個係 strawberry!', '¡Qué rico! La abuelita tiene fresas. ¡Esto es fresa en cantonés!')
    },
    {
      type: 'counting', scene: 'counter', thing: 'strawberry', count: 4, options: [3, 4, 5], correct: 4,
      question: pick('How many strawberries? 幾多士多啤梨?', '幾多粒 strawberries?', '¿Cuántas fresas? 幾多士多啤梨?'),
      readAloud: pick('How many strawberries? Count them!', '幾多粒 strawberries? 數一數!', '¿Cuántas fresas? ¡Cuéntalas!')
    },
    {
      type: 'story', scene: 'together', kid: 'mid', word: 'thankyou',
      lines: pick(['Preston says to 嫲嫲:', '“{thankyou} 嫲嫲!”'], ['Preston 同嫲嫲講:', '「{thankyou} 嫲嫲!」'], ['Preston le dice a 嫲嫲:', '“¡{thankyou} 嫲嫲!”']),
      readAloud: pick('Preston says to Grandma: Thank you Grandma in Cantonese!', 'Preston 同嫲嫲講: Thank you 嫲嫲!', 'Preston le dice a la abuelita: ¡Gracias abuelita en cantonés!')
    },
    {
      type: 'finale', scene: 'together', kid: 'mid', word: 'goodboy',
      lines: pick(['嫲嫲 says: “{goodboy}!”', 'Good job Preston!'], ['嫲嫲話:「{goodboy}!」', '做得好!'], ['嫲嫲 dice: “¡{goodboy}!”', '¡Buen trabajo Preston!']),
      readAloud: pick('Grandma says: Good job Preston!', '嫲嫲話: Good job! 做得好!', 'La abuelita dice: ¡Buen trabajo Preston!')
    }
  ];

  return { vocab, numbers, ui, pages };
};
