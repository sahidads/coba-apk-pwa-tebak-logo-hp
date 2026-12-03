const logos = [
  { name: 'Nike', svg: '<svg viewBox="0 0 240 150" role="img" aria-label="Logo Nike"><path d="M25 93 207 24 91 116c-23 18-55 13-66-7-4-6-4-11 0-16Z" fill="#111827"/></svg>' },
  { name: 'Adidas', svg: '<svg viewBox="0 0 240 150" role="img" aria-label="Logo Adidas"><g fill="#111827"><path d="m47 100 31-54 20 0-31 54Z"/><path d="m91 100 42-73h20l-42 73Z"/><path d="m135 100 49-85h20l-49 85Z"/><path d="M43 109h151v13H43z"/></g></svg>' },
  { name: "McDonald's", svg: '<svg viewBox="0 0 240 150" role="img" aria-label="Logo McDonald’s"><path d="M36 119 59 32c5-19 25-21 34-1l27 60 27-60c9-20 29-18 34 1l23 87h-24l-18-77-29 77h-26L78 42l-18 77Z" fill="#e11d2e"/></svg>' },
  { name: 'Apple', svg: '<svg viewBox="0 0 240 150" role="img" aria-label="Logo Apple"><path fill="#111827" d="M151 42c-13 0-22 8-31 8-10 0-18-8-30-8-24 0-47 21-47 56 0 22 9 44 20 59 9 12 17 22 29 22 11 0 15-7 29-7 14 0 18 7 30 7 12 0 21-12 29-24 7-10 10-20 13-28-27-11-31-49-3-65-9-13-23-20-39-20Zm-3-29c-4 14-15 25-29 26-2-14 8-25 29-26Z" transform="translate(20 -5) scale(.82)"/></svg>' },
  { name: 'YouTube', svg: '<svg viewBox="0 0 240 150" role="img" aria-label="Logo YouTube"><rect x="29" y="36" width="182" height="78" rx="23" fill="#ef222b"/><path d="m103 57 48 18-48 19Z" fill="#fff"/></svg>' },
  { name: 'Instagram', svg: '<svg viewBox="0 0 240 150" role="img" aria-label="Logo Instagram"><defs><linearGradient id="ig" x1="0" y1="1" x2="1" y2="0"><stop stop-color="#feda75"/><stop offset=".42" stop-color="#fa7e1e"/><stop offset=".72" stop-color="#d62976"/><stop offset="1" stop-color="#4f5bd5"/></linearGradient></defs><rect x="62" y="18" width="116" height="116" rx="32" fill="none" stroke="url(#ig)" stroke-width="13"/><circle cx="120" cy="76" r="27" fill="none" stroke="url(#ig)" stroke-width="12"/><circle cx="158" cy="39" r="8" fill="#d62976"/></svg>' },
  { name: 'Spotify', svg: '<svg viewBox="0 0 240 150" role="img" aria-label="Logo Spotify"><circle cx="120" cy="75" r="61" fill="#1db954"/><g fill="none" stroke="#102016" stroke-linecap="round"><path d="M76 57c30-9 65-6 91 9" stroke-width="9"/><path d="M82 78c25-7 54-4 77 9" stroke-width="8"/><path d="M88 97c20-5 42-2 59 8" stroke-width="7"/></g></svg>' },
  { name: 'Netflix', svg: '<svg viewBox="0 0 240 150" role="img" aria-label="Logo Netflix"><path d="M65 20h31l48 110h-31Z" fill="#e50914"/><path d="M144 20h31v110h-31Z" fill="#e50914"/><path d="M65 20h31v110H65Z" fill="#b20710"/><path d="m96 20 48 110h-31L65 20Z" fill="#f6121d"/></svg>' },
  { name: 'Google', svg: '<svg viewBox="0 0 240 150" role="img" aria-label="Logo Google"><path d="M120 24a51 51 0 1 0 49 65h-49V70h78c1 6 2 12 2 18 0 43-34 72-80 72a76 76 0 1 1 0-152c21 0 40 8 54 22l-20 20c-9-9-21-14-34-14Z" fill="#4285f4"/><path d="M120 24c-20 0-38 12-47 29L47 38C62 12 89-3 120-3Z" fill="#ea4335"/><path d="M73 53c-5 8-8 17-8 27 0 10 3 19 8 27l-26 15C38 108 32 94 32 80s6-28 15-42Z" fill="#fbbc05"/><path d="M73 107c10 15 27 25 47 25 14 0 26-4 36-13l23 20c-15 14-35 22-59 22-31 0-58-15-73-39Z" fill="#34a853"/></svg>' },
  { name: 'WhatsApp', svg: '<svg viewBox="0 0 240 150" role="img" aria-label="Logo WhatsApp"><circle cx="120" cy="70" r="58" fill="#25d366"/><path d="M82 119 89 96a43 43 0 1 1 15 15Z" fill="#25d366"/><path d="M101 48c-3-6-7-5-10-2-7 7-5 19 2 29 9 14 24 26 39 29 10 2 18-3 20-10 1-4-1-6-5-8l-13-6c-3-1-5 0-7 3l-5 6c-9-4-16-11-20-19l5-6c2-2 2-4 1-7Z" fill="#fff"/></svg>' }
];

const screens = {
  welcome: document.getElementById('welcomeScreen'),
  quiz: document.getElementById('quizScreen'),
  result: document.getElementById('resultScreen')
};
const $ = (id) => document.getElementById(id);
let questions = [];
let current = 0;
let score = 0;
let answered = false;

function showScreen(name) {
  Object.entries(screens).forEach(([key, el]) => { el.hidden = key !== name; });
}
function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function startGame() {
  questions = shuffle(logos);
  current = 0;
  score = 0;
  showScreen('quiz');
  renderQuestion();
}
function renderQuestion() {
  answered = false;
  const item = questions[current];
  $('roundLabel').textContent = `SOAL ${current + 1} / ${questions.length}`;
  $('scoreLabel').textContent = `${score} POIN`;
  $('progressBar').style.width = `${(current / questions.length) * 100}%`;
  $('logoStage').innerHTML = item.svg;
  $('feedback').hidden = true;
  $('feedback').className = 'feedback';
  $('nextBtn').hidden = true;
  const wrongAnswers = shuffle(logos.filter((logo) => logo.name !== item.name)).slice(0, 3).map((logo) => logo.name);
  const options = shuffle([item.name, ...wrongAnswers]);
  $('answers').innerHTML = '';
  options.forEach((option) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer-btn';
    button.textContent = option;
    button.addEventListener('click', () => chooseAnswer(option, item.name, button));
    $('answers').appendChild(button);
  });
}
function chooseAnswer(choice, correct, selectedButton) {
  if (answered) return;
  answered = true;
  const isCorrect = choice === correct;
  if (isCorrect) score++;
  [...$('answers').children].forEach((button) => {
    button.disabled = true;
    if (button.textContent === correct) button.classList.add('correct');
    else if (button === selectedButton && !isCorrect) button.classList.add('wrong');
  });
  $('scoreLabel').textContent = `${score} POIN`;
  $('feedback').hidden = false;
  $('feedback').className = `feedback ${isCorrect ? 'good' : 'bad'}`;
  $('feedback').textContent = isCorrect ? 'Benar! Jawaban kamu tepat.' : `Belum tepat. Jawaban yang benar adalah ${correct}.`;
  $('nextBtn').textContent = current === questions.length - 1 ? 'Lihat hasil' : 'Soal berikutnya →';
  $('nextBtn').hidden = false;
}
function showResult() {
  showScreen('result');
  $('finalScore').innerHTML = `${score}<span>/${questions.length}</span>`;
  $('resultBar').style.width = `${(score / questions.length) * 100}%`;
  let title = 'Tetap semangat!';
  let message = 'Coba ingat lagi logo-logo ini, lalu main sekali lagi.';
  if (score >= 9) { title = 'Kamu jago banget!'; message = 'Hampir sempurna. Pengetahuan logomu keren!'; }
  else if (score >= 7) { title = 'Kerja bagus!'; message = 'Kamu cukup hafal dengan logo merek populer.'; }
  else if (score >= 4) { title = 'Lumayan!'; message = 'Sudah tahu beberapa. Coba tingkatkan skor kamu.'; }
  $('resultTitle').textContent = title;
  $('resultMessage').textContent = message;
}
$('startBtn').addEventListener('click', startGame);
$('restartBtn').addEventListener('click', startGame);
$('homeBtn').addEventListener('click', () => showScreen('welcome'));
$('quitBtn').addEventListener('click', () => showScreen('welcome'));
$('nextBtn').addEventListener('click', () => {
  current++;
  if (current >= questions.length) showResult();
  else renderQuestion();
});

let deferredInstallPrompt = null;
const installBtn = $('installBtn');
window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  deferredInstallPrompt = event;
  installBtn.hidden = false;
});
installBtn.addEventListener('click', async () => {
  if (!deferredInstallPrompt) return;
  deferredInstallPrompt.prompt();
  await deferredInstallPrompt.userChoice;
  deferredInstallPrompt = null;
  installBtn.hidden = true;
});
window.addEventListener('appinstalled', () => { installBtn.hidden = true; });

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch((error) => console.warn('Service worker gagal didaftarkan:', error));
  });
}
