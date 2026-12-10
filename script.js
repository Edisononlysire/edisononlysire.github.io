const menu = document.getElementById('menu-toggle');
const nav = document.getElementById('site-nav');

menu?.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') === 'true';
  menu.setAttribute('aria-expanded', String(!open));
  menu.setAttribute('aria-label', open ? (document.documentElement.lang === 'en' ? 'Open navigation menu' : '打开导航菜单') : (document.documentElement.lang === 'en' ? 'Close navigation menu' : '关闭导航菜单'));
  nav?.classList.toggle('is-open', !open);
});

nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('is-open');
  menu?.setAttribute('aria-expanded', 'false');
}));

document.querySelectorAll('[data-lang-link]').forEach(link => link.addEventListener('click', event => {
  if (!location.hash) return;
  event.preventDefault();
  location.href = link.getAttribute('href') + location.hash;
}));

document.getElementById('print-button')?.addEventListener('click', () => window.print());

// Reuse the inline project figures as a continuous print gallery.
const printMain = document.querySelector('.main-content');
const projectFigures = [...document.querySelectorAll('.project-detail .paper-figure')];
if (printMain && projectFigures.length) {
  const printOrder = [
    'evostate-paper-figure.webp',
    'sparse-paper-figure.webp',
    'evostate-figure-1.webp',
    'sparse-table-1.webp',
    'dynperturb-main-figure.png',
    'goformer-architecture.svg',
    'biomics-main-figure.webp'
  ];
  projectFigures.sort((a, b) => {
    const source = figure => figure.querySelector('img')?.getAttribute('src')?.split('?')[0] || '';
    const rank = figure => {
      const index = printOrder.indexOf(source(figure));
      return index < 0 ? printOrder.length : index;
    };
    return rank(a) - rank(b);
  });
  const gallery = document.createElement('section');
  gallery.className = 'print-appendix';
  const heading = document.createElement('h2');
  heading.textContent = document.documentElement.lang === 'en' ? 'Research figures' : '科研图示';
  gallery.append(heading);
  for (const figure of projectFigures) {
    const item = document.createElement('div');
    item.className = 'print-figure-item';
    const title = document.createElement('h3');
    title.textContent = figure.closest('.project-detail')?.querySelector('h4')?.textContent.split(':')[0] || '';
    item.append(title, figure.cloneNode(true));
    gallery.append(item);
  }
  printMain.append(gallery);
}
