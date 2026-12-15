const filterButtons = [...document.querySelectorAll('.work-tabs [data-filter]')];
const projectCards = [...document.querySelectorAll('.project-grid [data-category]')];

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const selectedFilter = button.dataset.filter;

    filterButtons.forEach((item) => {
      item.setAttribute('aria-pressed', String(item === button));
    });

    projectCards.forEach((card) => {
      card.hidden = selectedFilter !== 'all' && card.dataset.category !== selectedFilter;
    });
  });
});

const filmIds = {
  'ring-road': 'IXxfpSez8vk',
  unreconciled: '6kEV58RXczQ',
};

document.querySelectorAll('[data-film]').forEach((button) => {
  button.addEventListener('click', () => {
    const videoId = filmIds[button.dataset.film];
    if (!videoId) return;

    const player = document.createElement('iframe');
    player.className = 'project-video-frame';
    player.title = `Play ${button.getAttribute('aria-label').replace(/^Play /, '')}`;
    const embedUrl = new URL(`https://www.youtube.com/embed/${videoId}`);
    embedUrl.search = new URLSearchParams({
      autoplay: '1',
      playsinline: '1',
      rel: '0',
      origin: window.location.origin,
    }).toString();
    player.src = embedUrl.toString();
    player.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    player.loading = 'eager';
    player.allowFullscreen = true;

    button.replaceWith(player);
  });
});

const menuToggle = document.querySelector('.menu');
const primaryNav = document.querySelector('#primary-nav');
const siteHeader = document.querySelector('header');

function closeMenu() {
  primaryNav.classList.remove('is-open');
  siteHeader.classList.remove('open');
  document.documentElement.classList.remove('noscroll');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open navigation menu');
}

menuToggle.addEventListener('click', () => {
  if (primaryNav.classList.contains('is-open')) {
    closeMenu();
    return;
  }
  primaryNav.classList.add('is-open');
  siteHeader.classList.add('open');
  document.documentElement.classList.add('noscroll');
  menuToggle.setAttribute('aria-expanded', 'true');
  menuToggle.setAttribute('aria-label', 'Close navigation menu');
});

primaryNav.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

matchMedia('(min-width: 901px)').addEventListener('change', closeMenu);

const root = document.documentElement;
function setTheme(theme, save) {
  root.dataset.theme = theme;
  document.querySelectorAll('.tt').forEach((button) => {
    button.setAttribute('aria-pressed', String(theme === 'dark'));
    button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    const label = button.querySelector('.lbl');
    if (label) label.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
  });

  const colorScheme = document.querySelector('meta[name="color-scheme"]');
  if (colorScheme) colorScheme.content = theme;
  if (save) {
    try { localStorage.setItem('theme', theme); } catch (error) {}
  }
}

let savedTheme = 'light';
try { savedTheme = localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'; } catch (error) {}
setTheme(savedTheme, false);
document.querySelectorAll('.tt').forEach((button) => {
  button.addEventListener('click', () => {
    setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
    if (button.classList.contains('mob')) closeMenu();
  });
});
