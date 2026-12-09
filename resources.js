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
      const heading = document.querySelector('#resource-heading');
      if (heading) heading.textContent = resource.heading;
      document.querySelector('#resource-description').textContent = resource.description;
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
        const kitObserver = new MutationObserver(updateConfirmation);
        kitObserver.observe(kitEmbed, { childList: true, characterData: true, attributes: true, subtree: true, attributeFilter: ['class'] });
        updateConfirmation();
      }
      return;
    }
    const grid = document.querySelector('#resource-grid');
    const search = document.querySelector('#resource-search');
    const empty = document.querySelector('#empty-results');
    const render = () => {
      const query = search.value.trim().toLowerCase();
      const matches = published.filter((item) => `${item.title} ${item.description} ${item.heading}`.toLowerCase().includes(query));
      grid.innerHTML = matches.map((item) => `<a class="resource-card" href="/${encodeURIComponent(item.slug)}/"><div class="resource-thumb">${item.thumbnail ? `<img src="${escapeHtml(item.thumbnail)}" alt="">` : '<span>VIDEO RESOURCE</span>'}</div><div class="resource-card-body"><h2>${escapeHtml(item.title)}</h2><p>${escapeHtml(item.description)}</p><span class="card-link">Get the resources →</span></div></a>`).join('');
      empty.hidden = matches.length > 0;
    };
    search.addEventListener('input', render); render();
  }).catch(() => { const grid = document.querySelector('#resource-grid'); if (grid) grid.innerHTML = '<p>Resources are temporarily unavailable. Please try again soon.</p>'; });
})();
