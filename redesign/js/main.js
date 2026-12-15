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

const menuToggle = document.querySelector('.menu-toggle');
const primaryNav = document.querySelector('#primary-nav');

function setMenuOpen(isOpen) {
  primaryNav.classList.toggle('is-open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
}

menuToggle.addEventListener('click', () => {
  setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
});

primaryNav.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenuOpen(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 900 && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
  }
});

const root = document.documentElement;
function setTheme(theme, save) {
  root.dataset.theme = theme;
  document.querySelectorAll('.theme-toggle').forEach((button) => {
    button.setAttribute('aria-pressed', String(theme === 'dark'));
    button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    const label = button.querySelector('.theme-label');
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
document.querySelectorAll('.theme-toggle').forEach((button) => {
  button.addEventListener('click', () => {
    setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
  });
});
