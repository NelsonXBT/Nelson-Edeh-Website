(() => {
  const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const getYouTubeVideoId = (value) => {
    try {
      const url = new URL(value);
      if (url.protocol !== 'https:') return '';
      let id = '';
      if (url.hostname === 'youtu.be') id = url.pathname.split('/').filter(Boolean)[0] || '';
      else if (url.hostname === 'youtube.com' || url.hostname.endsWith('.youtube.com')) id = url.searchParams.get('v') || url.pathname.split('/').filter(Boolean).pop() || '';
      return /^[\w-]{11}$/.test(id) ? id : '';
    } catch { return ''; }
  };
  const setYouTubeThumbnail = (image, videoId) => {
    const qualities = ['maxresdefault', 'sddefault', 'hqdefault', 'mqdefault', 'default'];
    let index = 0;
    const loadNext = () => {
      if (index >= qualities.length) { image.hidden = true; return; }
      image.hidden = false;
      image.src = `https://img.youtube.com/vi/${videoId}/${qualities[index++]}.jpg`;
    };
    image.addEventListener('error', loadNext);
    image.addEventListener('load', () => {
      // YouTube may return a 120×90 placeholder with HTTP 200 when a larger
      // thumbnail is unavailable. Treat it as a miss and try the next size.
      if (index < qualities.length && image.naturalWidth <= 120 && image.naturalHeight <= 90) loadNext();
    });
    loadNext();
  };
  fetch('/resources.json').then((response) => { if (!response.ok) throw new Error('Resource catalog unavailable'); return response.json(); }).then((resources) => {
    const published = resources.filter((resource) => (resource.status || 'published') === 'published');
    const page = document.querySelector('[data-resource-slug]');
    if (page) {
      const resource = published.find((item) => item.slug === page.dataset.resourceSlug);
      if (!resource) { document.querySelector('main').innerHTML = '<div class="resource-copy"><h1>Resource not found</h1><p class="description">This resource may have moved or is not published.</p><a class="telegram-button" href="/resources/">Browse all resources</a></div>'; return; }
      const videoId = getYouTubeVideoId(resource.videoUrl);
      const isVideo = Boolean(videoId);
      const resourceTitle = isVideo ? resource.videoTitle : resource.title;
      const defaultDescription = isVideo
        ? 'The prompts from this video are available in the Telegram post below.'
        : 'Open the Telegram post below to access this resource.';
      const resourceDescription = typeof resource.description === 'string' && resource.description.trim() ? resource.description : defaultDescription;
      document.title = `${resourceTitle} | Nelson Edeh`;
      document.querySelector('meta[name="description"]').content = resourceDescription;
      document.querySelector('#video-title').textContent = isVideo ? resource.videoTitle : resource.title;
      const eyebrow = document.querySelector('.video-eyebrow');
      if (eyebrow) eyebrow.textContent = isVideo ? 'PROMPTS FOR THIS VIDEO' : 'RESOURCE';
      const thumbnailPath = isVideo ? '' : resource.thumbnail;
      if (isVideo || thumbnailPath) {
        const thumbnailWrap = document.querySelector('#video-thumbnail-wrap');
        const thumbnailLink = document.querySelector('#video-thumbnail-link');
        const thumbnail = document.querySelector('#video-thumbnail');
        const staticThumbnail = document.querySelector('#video-thumbnail-static');
        thumbnailWrap.hidden = false;
        if (isVideo) {
          thumbnail.alt = `${resource.videoTitle} thumbnail`;
          thumbnailLink.setAttribute('aria-label', `Play ${resource.videoTitle}`);
          thumbnailLink.hidden = false;
          setYouTubeThumbnail(thumbnail, videoId);
          thumbnailLink.addEventListener('click', () => {
            const player = document.createElement('iframe');
            player.className = 'video-player';
            player.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;
            player.title = resource.videoTitle;
            player.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
            player.allowFullscreen = true;
            player.referrerPolicy = 'strict-origin-when-cross-origin';
            thumbnailLink.hidden = true;
            document.querySelector('#video-thumbnail-wrap').append(player);
          }, { once: true });
        } else {
          staticThumbnail.src = thumbnailPath;
          staticThumbnail.alt = `${resource.title} thumbnail`;
          staticThumbnail.hidden = false;
        }
      }
      const heading = document.querySelector('#resource-heading');
      if (heading) heading.textContent = resource.heading;
      document.querySelector('#resource-description').textContent = resourceDescription;
      const mobileDescription = document.querySelector('#resource-mobile-description');
      if (mobileDescription) mobileDescription.textContent = resource.mobileDescription || resourceDescription;
      const telegram = document.querySelector('#telegram-link');
      telegram.href = resource.telegramUrl;
      telegram.setAttribute('aria-label', `View ${resourceTitle} prompts on Telegram`);
      const kitEmbed = document.querySelector('.kit-embed');
      if (kitEmbed && window.MutationObserver) {
        const confirmationMessage = [
          'Thanks for signing up!',
          'Please check your inbox for a confirmation email from me. Click the confirmation button in that email to verify your address and complete your subscription to The Inner Room.',
          "If you don't see the email, check your spam or promotions folder."
        ].join('\n\n');
        const updateConfirmation = () => {
          const currentEmbed = document.querySelector('.kit-embed');
          const success = currentEmbed?.querySelector('.formkit-alert-success');
          if (!success || success.textContent.trim() === confirmationMessage) return;
          success.textContent = confirmationMessage;
          success.setAttribute('role', 'status');
          success.setAttribute('aria-live', 'polite');
          success.setAttribute('aria-atomic', 'true');
        };
        const updateSubmitLabel = () => {
          const currentEmbed = document.querySelector('.kit-embed');
          const submit = currentEmbed?.querySelector('.formkit-submit');
          if (!submit) return;
          const label = submit.querySelector('span') || submit;
          if (submit.tagName === 'INPUT') submit.value = 'Join My Inner Room';
          else if (label.textContent.trim() !== 'Join My Inner Room') label.textContent = 'Join My Inner Room';
          const applyButtonColors = (background) => {
            [submit, label].forEach((element) => {
              element.style.setProperty('background-color', background, 'important');
              element.style.setProperty('color', '#151719', 'important');
              element.style.setProperty('border-color', '#A9782D', 'important');
            });
          };
          applyButtonColors('#C99A45');
          if (!submit.dataset.brandHoverBound) {
            submit.dataset.brandHoverBound = 'true';
            submit.addEventListener('mouseenter', () => applyButtonColors('#E6BD70'));
            submit.addEventListener('mouseleave', () => applyButtonColors('#C99A45'));
          }
        };
        const updateKitForm = () => { updateConfirmation(); updateSubmitLabel(); };
        const kitObserver = new MutationObserver(updateKitForm);
        kitObserver.observe(document.body, { childList: true, characterData: true, attributes: true, subtree: true, attributeFilter: ['class'] });
        updateKitForm();
      }
      return;
    }
    const grid = document.querySelector('#resource-grid');
    const search = document.querySelector('#resource-search');
    const empty = document.querySelector('#empty-results');
    const render = () => {
      const query = search.value.trim().toLowerCase();
      const matches = published.filter((item) => `${item.title || item.videoTitle} ${item.videoTitle || ''} ${item.description || ''}`.toLowerCase().includes(query));
      grid.innerHTML = matches.map((item) => {
        const videoId = getYouTubeVideoId(item.videoUrl);
        const title = videoId ? item.videoTitle : item.title;
        const description = item.description || (videoId ? 'Get the prompts and resources from this video.' : 'Open this resource to access the related materials.');
        const imageMarkup = videoId
          ? `<img data-youtube-id="${escapeHtml(videoId)}" alt="">`
          : `<img src="${escapeHtml(item.thumbnail || '')}" alt="">`;
        return `<a class="resource-card" href="/${encodeURIComponent(item.slug)}/"><div class="resource-thumb">${imageMarkup}</div><div class="resource-card-body"><h2>${escapeHtml(title)}</h2><p>${escapeHtml(description)}</p><span class="card-link">Get the resources →</span></div></a>`;
      }).join('');
      grid.querySelectorAll('img[data-youtube-id]').forEach((image) => setYouTubeThumbnail(image, image.dataset.youtubeId));
      empty.hidden = matches.length > 0;
    };
    search.addEventListener('input', render); render();
  }).catch(() => { const grid = document.querySelector('#resource-grid'); if (grid) grid.innerHTML = '<p>Resources are temporarily unavailable. Please try again soon.</p>'; });
})();
