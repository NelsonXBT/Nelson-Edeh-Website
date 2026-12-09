(() => {
  const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  fetch('/resources.json').then((response) => { if (!response.ok) throw new Error('Resource catalog unavailable'); return response.json(); }).then((resources) => {
    const published = resources.filter((resource) => resource.status === 'published');
    const page = document.querySelector('[data-resource-slug]');
    if (page) {
      const resource = published.find((item) => item.slug === page.dataset.resourceSlug);
      if (!resource) { document.querySelector('main').innerHTML = '<div class="resource-copy"><h1>Resource not found</h1><p class="description">This resource may have moved or is not published.</p><a class="telegram-button" href="/resources/">Browse all resources</a></div>'; return; }
      document.title = `${resource.title} | Nelson Edeh`;
      document.querySelector('meta[name="description"]').content = resource.description;
      document.querySelector('#video-title').textContent = resource.videoTitle;
      if (resource.videoThumbnail) {
        const thumbnailWrap = document.querySelector('#video-thumbnail-wrap');
        const thumbnailLink = document.querySelector('#video-thumbnail-link');
        const thumbnail = document.querySelector('#video-thumbnail');
        const staticThumbnail = document.querySelector('#video-thumbnail-static');
        thumbnailWrap.hidden = false;
        if (resource.videoUrl) {
          thumbnail.src = resource.videoThumbnail;
          thumbnail.alt = `${resource.videoTitle} thumbnail`;
          thumbnailLink.setAttribute('aria-label', `Play ${resource.videoTitle}`);
          thumbnailLink.hidden = false;
          thumbnailLink.addEventListener('click', () => {
            let videoId = '';
            try {
              const videoUrl = new URL(resource.videoUrl);
              if (videoUrl.hostname === 'youtu.be') videoId = videoUrl.pathname.slice(1).split('/')[0];
              else if (videoUrl.hostname.endsWith('youtube.com')) videoId = videoUrl.searchParams.get('v') || videoUrl.pathname.split('/').filter(Boolean).pop() || '';
            } catch {}
            if (!/^[\w-]{11}$/.test(videoId)) return;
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
          staticThumbnail.src = resource.videoThumbnail;
          staticThumbnail.alt = `${resource.videoTitle} thumbnail`;
          staticThumbnail.hidden = false;
        }
      }
      const heading = document.querySelector('#resource-heading');
      if (heading) heading.textContent = resource.heading;
      const description = document.querySelector('#resource-description');
      const descriptionHighlight = resource.descriptionHighlight;
      if (descriptionHighlight && resource.description.includes(descriptionHighlight)) {
        const start = resource.description.indexOf(descriptionHighlight);
        const highlightedText = document.createElement('span');
        highlightedText.className = 'description-highlight';
        highlightedText.textContent = descriptionHighlight;
        description.replaceChildren(
          document.createTextNode(resource.description.slice(0, start)),
          highlightedText,
          document.createTextNode(resource.description.slice(start + descriptionHighlight.length))
        );
      } else {
        description.textContent = resource.description;
      }
      const telegram = document.querySelector('#telegram-link');
      telegram.href = resource.telegramUrl;
      telegram.setAttribute('aria-label', `View ${resource.title} prompts on Telegram`);
      const kitEmbed = document.querySelector('.kit-embed');
      if (kitEmbed && window.MutationObserver) {
        const confirmationMessage = 'Thanks! Check your inbox for a confirmation email. Click the confirmation link to access your prompts.';
        const updateConfirmation = () => {
          const success = kitEmbed.querySelector('.formkit-alert-success');
          if (!success || success.textContent.trim() === confirmationMessage) return;
          success.textContent = confirmationMessage;
          success.setAttribute('role', 'status');
          success.setAttribute('aria-live', 'polite');
          success.setAttribute('aria-atomic', 'true');
        };
        const updateSubmitLabel = () => {
          const submit = kitEmbed.querySelector('.formkit-submit');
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
        kitObserver.observe(kitEmbed, { childList: true, characterData: true, attributes: true, subtree: true, attributeFilter: ['class'] });
        updateKitForm();
      }
      return;
    }
    const grid = document.querySelector('#resource-grid');
    const search = document.querySelector('#resource-search');
    const empty = document.querySelector('#empty-results');
    const render = () => {
      const query = search.value.trim().toLowerCase();
      const matches = published.filter((item) => `${item.title} ${item.description} ${item.heading}`.toLowerCase().includes(query));
      grid.innerHTML = matches.map((item) => `<a class="resource-card" href="/${encodeURIComponent(item.slug)}/"><div class="resource-thumb">${(item.thumbnail || item.videoThumbnail) ? `<img src="${escapeHtml(item.thumbnail || item.videoThumbnail)}" alt="">` : '<span>VIDEO RESOURCE</span>'}</div><div class="resource-card-body"><h2>${escapeHtml(item.title)}</h2><p>${escapeHtml(item.description)}</p><span class="card-link">Get the resources →</span></div></a>`).join('');
      empty.hidden = matches.length > 0;
    };
    search.addEventListener('input', render); render();
  }).catch(() => { const grid = document.querySelector('#resource-grid'); if (grid) grid.innerHTML = '<p>Resources are temporarily unavailable. Please try again soon.</p>'; });
})();
