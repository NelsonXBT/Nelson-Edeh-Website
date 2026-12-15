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
  atamini: 'LRjX1mp7sEQ',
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

const episodeList = document.querySelector('#episode-list');
if (episodeList) {
  const episodes = [
    ['SgNHxEXKPoY', 'Official Trailer', 'TRAILER'],
    ['nT0RBpa8hOo', 'The Call', 'EP 01'],
    ['NkFTiQi74A4', 'Before the Body Is Cold', 'EP 02'],
    ['vHw9zszVRxg', 'The Burial War', 'EP 03'],
    ['CjEzzzuBmZo', 'The Signature', 'EP 04'],
    ['MY6-VWRkca4', 'The Black Dress', 'EP 05'],
    ['4Rx0epDYnJY', 'The Stranger at the Wake', 'EP 06'],
    ['OUeeFC-Dc7w', 'Temi Confronts the Stranger', 'EP 07'],
    ['fUdRV0n_was', 'The Company', 'EP 08'],
    ['THkxls3UyxU', 'The Second Will', 'EP 09'],
    ['isRcxioK3Ls', 'Whose Son?', 'EP 10'],
    ['qX7zLh4n3ow', 'The Debt', 'EP 11'],
    ['cyOpjbc6bDU', 'The Hidden Truth & Missing Body', 'EP 12'],
    ['KKsB7ABBQUc', 'The Highway', 'EP 13'],
    ['ns4bQ6_5bLQ', 'Trending', 'EP 14'],
    ['uUkCkEbyfvM', 'Live', 'EP 15'],
    ['J75mz-bBW_4', 'Friday Payroll', 'EP 16'],
    ['iEGcLaGgd6A', 'The Strike', 'EP 17'],
    ['qoyXT0DWBDo', 'Parkvale Advisory', 'EP 18'],
    ['NSTZ7T8-7fU', 'The Claim', 'EP 19'],
    ['G67kPGcIhFM', 'The Court Hearing', 'EP 20'],
    ['KW_n8iOOWXA', 'The Expert', 'EP 21'],
    ['Te6MTaQQf6M', 'Kelechi’s Past', 'EP 22'],
    ['4G-AKj0L4Ys', 'The Deposit Box', 'EP 23'],
    ['3ELQrVXmezk', 'The Message', 'EP 24'],
    ['TkbXWI0QYgk', 'The 30 Days Extension', 'EP 25'],
    ['44ShUU-6dUA', 'The Bridge Money', 'EP 26'],
  ];
  const player = document.querySelector('#series-player');
  const nowPlaying = document.querySelector('#series-now-playing');
  const audioButton = document.querySelector('#audio-button');
  let youtubePlayer = null;
  let pendingVideoId = null;

  episodes.forEach(([videoId, title, number], index) => {
    const button = document.createElement('button');
    button.className = `episode-choice${index === 0 ? ' is-active' : ''}`;
    button.type = 'button';
    button.dataset.seriesVideo = videoId;
    button.setAttribute('aria-current', String(index === 0));

    const numberLabel = document.createElement('span');
    numberLabel.className = 'episode-number';
    numberLabel.textContent = number;
    const titleLabel = document.createElement('span');
    titleLabel.className = 'episode-title';
    titleLabel.textContent = title;
    const playIcon = document.createElement('span');
    playIcon.className = 'episode-play';
    playIcon.setAttribute('aria-hidden', 'true');
    playIcon.textContent = '▶';
    button.append(numberLabel, titleLabel, playIcon);

    button.addEventListener('click', () => {
      player.title = `No Free Cargo: ${title}`;
      if (youtubePlayer) {
        youtubePlayer.unMute();
        youtubePlayer.setVolume(100);
        youtubePlayer.loadVideoById(videoId);
        youtubePlayer.unMute();
        youtubePlayer.setVolume(100);
      } else {
        pendingVideoId = videoId;
      }
      nowPlaying.textContent = title;
      episodeList.querySelectorAll('.episode-choice').forEach((item) => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-current', String(active));
      });
    });

    episodeList.append(button);
  });

  const playerUrl = new URL(player.src);
  playerUrl.searchParams.set('enablejsapi', '1');
  playerUrl.searchParams.set('origin', window.location.origin);
  player.src = playerUrl.toString();

  audioButton.addEventListener('click', () => {
    if (!youtubePlayer) return;
    youtubePlayer.unMute();
    youtubePlayer.setVolume(100);
    youtubePlayer.playVideo();
    audioButton.textContent = 'Sound on';
  });

  window.onYouTubeIframeAPIReady = () => {
    youtubePlayer = new YT.Player('series-player', {
      events: {
        onReady(event) {
          event.target.unMute();
          event.target.setVolume(100);
          if (pendingVideoId) event.target.loadVideoById(pendingVideoId);
          else event.target.playVideo();
          event.target.unMute();
          event.target.setVolume(100);
          pendingVideoId = null;
        },
        onAutoplayBlocked() {
          audioButton.textContent = 'Tap to play with sound';
        },
        onStateChange(event) {
          if (event.data === YT.PlayerState.PLAYING) {
            event.target.unMute();
            event.target.setVolume(100);
            audioButton.textContent = 'Sound on';
          }
        },
      },
    });
  };

  const playerApi = document.createElement('script');
  playerApi.src = 'https://www.youtube.com/iframe_api';
  playerApi.async = true;
  document.head.append(playerApi);
}
