(() => {
  const storageKey = 'scientificdata.theme';
  const queryKey = 'sd-theme';
  const isMode = value => ['system', 'light', 'dark'].includes(value);
  let carryInLinks = location.protocol === 'file:';
  let selector;
  let mode;

  function readPreference() {
    try {
      return localStorage.getItem(storageKey);
    } catch {
      carryInLinks = true;
      return null;
    }
  }

  function savePreference(value) {
    try {
      localStorage.setItem(storageKey, value);
    } catch {
      carryInLinks = true;
    }
  }

  function apply(value) {
    mode = isMode(value) ? value : 'system';
    if (mode === 'system') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', mode);
    }
    if (selector) selector.value = mode;
    updatePlots();
  }

  function updatePlots() {
    const media = {system: '(prefers-color-scheme: dark)', light: 'not all', dark: 'all'};
    for (const source of document.querySelectorAll('source[data-dark-plot]')) {
      source.media = media[mode];
    }
  }

  // Some browsers give each local HTML file its own storage area.
  function updateLinks() {
    if (!carryInLinks) return;
    const directory = new URL('.', location.href).href;
    for (const link of document.querySelectorAll('a[href]')) {
      if (link.getAttribute('href').startsWith('#')) continue;
      const url = new URL(link.href);
      if (url.protocol !== location.protocol || !url.pathname.endsWith('.html')) continue;
      if (new URL('.', url).href !== directory) continue;
      url.searchParams.set(queryKey, mode);
      // A sibling local file may remember an older language of its own.
      if (!url.searchParams.has('lang')) url.searchParams.set('lang', document.documentElement.lang);
      link.href = url.href;
    }
  }

  const address = new URL(location.href);
  const incoming = address.searchParams.get(queryKey);
  if (isMode(incoming)) {
    apply(incoming);
    savePreference(mode);
  } else {
    apply(readPreference());
  }

  document.addEventListener('DOMContentLoaded', () => {
    for (const screenshot of document.querySelectorAll('.screenshot-link img')) {
      const link = screenshot.closest('a');
      const openCurrentImage = () => { link.href = screenshot.currentSrc || screenshot.src; };
      screenshot.addEventListener('load', openCurrentImage);
      openCurrentImage();
    }
    selector = document.getElementById('theme-mode');
    updatePlots();
    updateLinks();
    if (!selector) return;
    selector.value = mode;
    selector.closest('.theme-picker').hidden = false;
    selector.addEventListener('change', () => {
      apply(selector.value);
      savePreference(mode);
      updateLinks();
      if (carryInLinks || address.searchParams.has(queryKey)) {
        const current = new URL(location.href);
        current.searchParams.set(queryKey, mode);
        try {
          history.replaceState(history.state, '', current.href);
        } catch {
          // A local file may disallow history changes. Its links still carry the mode.
        }
      }
    });
  });

  window.addEventListener('storage', event => {
    if (event.key === storageKey || event.key === null) {
      apply(readPreference());
      updateLinks();
    }
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted && !carryInLinks) apply(readPreference());
  });
})();
