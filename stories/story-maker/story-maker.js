// Story Maker — generates short, easy-to-read English stories for Preston (age 3-4)
// using the OpenRouter API, renders them, and saves them to a per-device library.
//
// Design goals (from the request):
//  - Words a 3-4 year old can read: short, simple, decodable, lots of repetition.
//  - A gentle story arc that lands on a positive value / lesson, kept light-hearted.
//  - The point is engagement: keep him wanting to read the next page.
//  - Emoji scene per page (no image API).
//  - Pure reading: read-aloud + tap-a-word-to-hear-it, no quizzes.
//  - Every story is saved by default; each can be removed.

// ---------- Storage ----------
const KEYS = {
  apiKey: 'storyMaker.apiKey',
  model: 'storyMaker.model',
  library: 'storyMaker.library',
};

const DEFAULT_MODEL = 'openai/gpt-4o-mini';

function getKey() { return localStorage.getItem(KEYS.apiKey) || ''; }
function getModel() { return localStorage.getItem(KEYS.model) || DEFAULT_MODEL; }

function loadLibrary() {
  try {
    const raw = localStorage.getItem(KEYS.library);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch {
    return [];
  }
}

function saveLibrary(arr) {
  localStorage.setItem(KEYS.library, JSON.stringify(arr));
}

// ---------- Settings panel ----------
function toggleSettings() {
  const panel = document.getElementById('settings-panel');
  const open = panel.style.display !== 'none';
  panel.style.display = open ? 'none' : 'block';
  if (!open) {
    document.getElementById('api-key').value = getKey();
    document.getElementById('model').value = getModel();
    panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function saveSettings() {
  const key = document.getElementById('api-key').value.trim();
  const model = document.getElementById('model').value.trim() || DEFAULT_MODEL;
  localStorage.setItem(KEYS.apiKey, key);
  localStorage.setItem(KEYS.model, model);
  const status = document.getElementById('settings-status');
  status.textContent = key ? 'Saved on this device ✓' : 'Cleared. Add a key to make stories.';
  status.className = 'sm-status ok';
}

// ---------- Custom-lesson field ----------
document.addEventListener('change', (e) => {
  if (e.target && e.target.id === 'in-theme') {
    const custom = document.getElementById('in-theme-custom');
    custom.style.display = e.target.value === '__custom' ? 'block' : 'none';
    if (e.target.value === '__custom') custom.focus();
  }
});

function chosenTheme() {
  const sel = document.getElementById('in-theme');
  if (sel.value === '__custom') {
    return document.getElementById('in-theme-custom').value.trim() || 'being kind';
  }
  return sel.value;
}

// ---------- Generation ----------
async function generateStory() {
  const subject = document.getElementById('in-subject').value.trim();
  const characters = document.getElementById('in-characters').value.trim();
  const theme = chosenTheme();
  const status = document.getElementById('gen-status');

  if (!getKey()) {
    status.textContent = 'First add your OpenRouter key in ⚙️ Setup.';
    status.className = 'sm-status error';
    toggleSettings();
    return;
  }
  if (!subject) {
    status.textContent = 'Tell me what the story is about first!';
    status.className = 'sm-status error';
    return;
  }

  status.textContent = '';
  status.className = 'sm-status';
  showLoading(true);
  document.getElementById('generate-btn').disabled = true;

  try {
    const story = await callOpenRouter({ subject, characters, theme });
    story.id = 'story_' + Date.now();
    story.createdAt = new Date().toISOString();
    story.subject = subject;
    story.characters = characters;
    story.theme = theme;

    // Saved by default.
    const lib = loadLibrary();
    lib.unshift(story);
    saveLibrary(lib);
    renderLibrary();

    showLoading(false);
    document.getElementById('generate-btn').disabled = false;
    openReader(story.id);
  } catch (err) {
    showLoading(false);
    document.getElementById('generate-btn').disabled = false;
    status.textContent = '😕 ' + (err && err.message ? err.message : 'Could not make the story. Try again.');
    status.className = 'sm-status error';
  }
}

function buildPrompt({ subject, characters, theme }) {
  const who = characters ? `The characters are: ${characters}.` : 'You may invent one or two friendly characters.';
  return `Write a SHORT picture-book story for a 3-4 year old who is just starting to read.

STORY IDEA: ${subject}
${who}
GENTLE LESSON / VALUE to land on by the end: ${theme}

RULES — this is the most important part:
- Use only VERY simple words a 3-4 year old can sound out or already knows (common sight words, mostly 1 syllable). Avoid hard or long words.
- Each page: 1 to 2 short sentences. Keep sentences under about 8 words.
- Use repetition and rhythm so it feels fun and predictable.
- Give it a clear little arc: a happy start, a small gentle problem, and a warm, positive ending that shows the lesson WITHOUT stating it like a moral lecture.
- Keep it light-hearted, silly, and warm. The goal is to make the child WANT to turn the page.
- 6 to 8 pages.
- For each page also give ONE to THREE emoji that show the scene (no words in the emoji field).

Return ONLY valid JSON, no markdown, in exactly this shape:
{
  "title": "a short fun title (max 5 words)",
  "lesson": "the value in 3-6 words",
  "coverEmoji": "1-3 emoji for a cover",
  "pages": [
    { "text": "1-2 short simple sentences", "emoji": "1-3 emoji" }
  ]
}`;
}

async function callOpenRouter({ subject, characters, theme }) {
  const resp = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': 'Bearer ' + getKey(),
      'Content-Type': 'application/json',
      'HTTP-Referer': location.origin,
      'X-Title': 'Preston Learns Story Maker',
    },
    body: JSON.stringify({
      model: getModel(),
      temperature: 0.9,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: 'You are a gentle, playful children\'s author who writes ultra-simple decodable stories for brand-new readers. You always reply with strict JSON only.' },
        { role: 'user', content: buildPrompt({ subject, characters, theme }) },
      ],
    }),
  });

  if (!resp.ok) {
    let detail = '';
    try {
      const e = await resp.json();
      detail = e && e.error && e.error.message ? e.error.message : '';
    } catch { /* ignore */ }
    if (resp.status === 401) throw new Error('Key not accepted. Check your OpenRouter key in ⚙️ Setup.');
    throw new Error(detail || `Story service error (${resp.status}).`);
  }

  const data = await resp.json();
  const content = data && data.choices && data.choices[0] && data.choices[0].message
    ? data.choices[0].message.content : '';
  const story = parseStoryJson(content);
  validateStory(story);
  return story;
}

// Robustly pull the JSON object out of the model reply.
function parseStoryJson(content) {
  if (!content) throw new Error('Empty reply from the story service.');
  let text = content.trim();
  // strip ```json ... ``` fences if present
  const fence = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fence) text = fence[1].trim();
  try {
    return JSON.parse(text);
  } catch {
    const start = text.indexOf('{');
    const end = text.lastIndexOf('}');
    if (start !== -1 && end !== -1 && end > start) {
      return JSON.parse(text.slice(start, end + 1));
    }
    throw new Error('The story came back in a format I could not read. Try again.');
  }
}

function validateStory(story) {
  if (!story || !Array.isArray(story.pages) || story.pages.length === 0) {
    throw new Error('The story had no pages. Try again.');
  }
  story.title = String(story.title || 'A New Story');
  story.lesson = String(story.lesson || '');
  story.coverEmoji = String(story.coverEmoji || story.pages[0].emoji || '📖');
  story.pages = story.pages.map((p) => ({
    text: String(p && p.text ? p.text : '').trim(),
    emoji: String(p && p.emoji ? p.emoji : '📖').trim(),
  })).filter((p) => p.text.length > 0);
  if (story.pages.length === 0) throw new Error('The story had no pages. Try again.');
}

// ---------- Library rendering ----------
function renderLibrary() {
  const list = document.getElementById('library-list');
  const lib = loadLibrary();
  if (lib.length === 0) {
    list.innerHTML = '<p class="library-empty">No stories yet. Make your first one above! ✨</p>';
    return;
  }
  list.innerHTML = lib.map((s) => `
    <div class="library-item">
      <div class="lib-emoji">${escapeHtml(s.coverEmoji || '📖')}</div>
      <div class="lib-info">
        <div class="lib-title">${escapeHtml(s.title)}</div>
        ${s.lesson ? `<div class="lib-lesson">🌱 ${escapeHtml(s.lesson)}</div>` : ''}
      </div>
      <div class="lib-actions">
        <button class="lib-btn read" onclick="openReader('${s.id}')">Read ▶</button>
        <button class="lib-btn remove" onclick="removeStory('${s.id}')">Remove</button>
      </div>
    </div>
  `).join('');
}

function removeStory(id) {
  const lib = loadLibrary();
  const story = lib.find((s) => s.id === id);
  const name = story ? story.title : 'this story';
  if (!confirm(`Remove "${name}" from the library?`)) return;
  saveLibrary(lib.filter((s) => s.id !== id));
  renderLibrary();
}

// ---------- Reader ----------
let activeStory = null;
let currentPage = 0;

function openReader(id) {
  const story = loadLibrary().find((s) => s.id === id);
  if (!story) return;
  activeStory = story;
  currentPage = 0;
  document.getElementById('maker-view').style.display = 'none';
  document.getElementById('reader-view').style.display = 'block';
  document.body.classList.add('story-mode');
  renderPage();
}

function closeReader() {
  activeStory = null;
  speechSynthesis.cancel();
  document.getElementById('celebration').style.display = 'none';
  document.getElementById('reader-view').style.display = 'none';
  document.getElementById('maker-view').style.display = 'block';
  document.body.classList.remove('story-mode');
}

function renderPage() {
  if (!activeStory) return;
  const page = activeStory.pages[currentPage];
  const content = document.getElementById('story-content');

  content.innerHTML = `
    <button class="read-aloud-btn" id="read-aloud-btn" onclick="readPageAloud()" aria-label="Read page aloud">🔊</button>
    <div class="story-image">
      <div class="reader-emoji">${escapeHtml(page.emoji)}</div>
    </div>
    <div class="story-text reader-text">${wordSpans(page.text)}</div>
  `;

  const nextBtn = document.getElementById('next-btn');
  const prevBtn = document.getElementById('prev-btn');
  const isLast = currentPage === activeStory.pages.length - 1;
  nextBtn.textContent = isLast ? '🎉 Finish!' : 'Next ➡️';
  nextBtn.onclick = isLast ? showCelebration : nextPage;
  prevBtn.disabled = currentPage === 0;
  updateProgress();
  speechSynthesis.cancel(); // stop any reading from the previous page
}

// Wrap each word in a tappable span so a tap speaks just that word.
function wordSpans(text) {
  return text.split(/(\s+)/).map((tok) => {
    if (/^\s+$/.test(tok) || tok === '') return tok;
    const clean = tok.replace(/[^A-Za-z']/g, '');
    if (!clean) return escapeHtml(tok);
    return `<span class="word" onclick="speakWord(this)" data-w="${escapeHtml(clean)}">${escapeHtml(tok)}</span>`;
  }).join('');
}

function speakWord(el) {
  const word = el.getAttribute('data-w');
  if (!word || !('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  document.querySelectorAll('.word.speaking').forEach((w) => w.classList.remove('speaking'));
  el.classList.add('speaking');
  const u = new SpeechSynthesisUtterance(word);
  u.lang = 'en-US';
  u.rate = 0.7;
  u.onend = () => el.classList.remove('speaking');
  speechSynthesis.speak(u);
}

function readPageAloud() {
  if (!activeStory || !('speechSynthesis' in window)) return;
  const page = activeStory.pages[currentPage];
  const btn = document.getElementById('read-aloud-btn');
  speechSynthesis.cancel();
  if (btn) btn.classList.add('speaking');
  const u = new SpeechSynthesisUtterance(page.text);
  u.lang = 'en-US';
  u.rate = 0.8;
  u.onend = () => { if (btn) btn.classList.remove('speaking'); };
  speechSynthesis.speak(u);
}

function updateProgress() {
  const progress = document.getElementById('progress');
  progress.innerHTML = activeStory.pages.map((_, i) =>
    `<div class="progress-dot ${i === currentPage ? 'active' : ''} ${i < currentPage ? 'completed' : ''}"></div>`
  ).join('');
}

function nextPage() {
  if (currentPage < activeStory.pages.length - 1) {
    currentPage++;
    renderPage();
  }
}

function prevPage() {
  if (currentPage > 0) {
    currentPage--;
    renderPage();
  }
}

function showCelebration() {
  speechSynthesis.cancel();
  const lesson = activeStory && activeStory.lesson ? activeStory.lesson : '';
  document.getElementById('celebration-lesson').textContent =
    lesson ? `🌱 ${lesson}` : 'Great reading, Preston!';
  document.getElementById('celebration').style.display = 'flex';
}

// ---------- Helpers ----------
function showLoading(on) {
  document.getElementById('loading-overlay').style.display = on ? 'flex' : 'none';
}

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function goHome() {
  const mode = new URLSearchParams(location.search).get('mode') || 'preston';
  window.location.href = `../../index.html?mode=${mode}`;
}

// ---------- Init ----------
document.addEventListener('DOMContentLoaded', () => {
  renderLibrary();
  if (!getKey()) {
    // Nudge first-time setup.
    const status = document.getElementById('gen-status');
    status.textContent = 'Tip: open ⚙️ Setup once to add your OpenRouter key.';
    status.className = 'sm-status';
  }
});
