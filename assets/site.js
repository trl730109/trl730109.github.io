const root = document.documentElement;
const theme = document.querySelector('.theme-toggle');
const system = window.matchMedia('(prefers-color-scheme: dark)');
function syncTheme() {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : system.matches;
  theme.setAttribute('aria-pressed', String(dark));
}
syncTheme();
theme.hidden = false;
theme.addEventListener('click', () => {
  root.dataset.theme = theme.getAttribute('aria-pressed') === 'true' ? 'light' : 'dark';
  syncTheme();
  try { localStorage.setItem('zt-theme', root.dataset.theme); } catch {}
});
system.addEventListener('change', syncTheme);

const news = document.querySelector('.news button');
if (news) {
  const older = document.querySelectorAll('#updates li:nth-child(n+6)');
  function expand(show) {
    older.forEach(row => row.hidden = !show);
    news.setAttribute('aria-expanded', String(show));
    news.textContent = show ? 'Show less' : 'All news';
  }
  expand(false);
  news.hidden = false;
  news.addEventListener('click', () => expand(news.getAttribute('aria-expanded') !== 'true'));
}

const filters = document.querySelector('.filters');
if (filters) {
  filters.hidden = false;
  const papers = document.querySelectorAll('#research .pub-item');
  const options = filters.querySelectorAll('button');
  options.forEach(option => option.addEventListener('click', () => {
    const topic = option.dataset.filter;
    options.forEach(button => button.setAttribute('aria-pressed', String(button === option)));
    papers.forEach(paper => paper.hidden = topic !== 'all' && paper.dataset.topic !== topic);
  }));
}
