(() => {
  const preferenceKey = 'scientificdata.language';
  const pageLanguage = document.documentElement.lang;
  const address = new URL(location.href);
  const requested = address.searchParams.get('lang');

  function remember(language) {
    try {
      localStorage.setItem(preferenceKey, language);
    } catch {
      // Localized page links still work when browser storage is unavailable.
    }
  }

  function preferredLanguage() {
    try {
      return localStorage.getItem(preferenceKey);
    } catch {
      return null;
    }
  }

  // Unqualified Chinese entry pages also serve as the site's default URLs.
  // Explicit language links and browser history take precedence over this default.
  const navigation = performance.getEntriesByType('navigation')[0];
  const internal = document.referrer.startsWith(new URL('.', address).href);
  const explicit = requested === 'en' || requested === 'zh-CN';
  let language = pageLanguage;
  if (explicit) {
    language = requested;
    remember(language);
  } else if (!internal && pageLanguage === 'zh-CN' && navigation?.type === 'navigate') {
    language = preferredLanguage() === 'en' ? 'en' : pageLanguage;
  }
  if (language !== pageLanguage) {
    const alternate = new URL(document.querySelector(`link[hreflang="${language}"]`).href);
    alternate.search = address.search;
    alternate.hash = address.hash;
    location.replace(alternate.href);
    return;
  }

  document.addEventListener('DOMContentLoaded', () => {
    const link = document.querySelector('.language-link');
    const plotOptions = document.querySelector('.plate .switch');
    if (plotOptions) {
      const requestedView = address.searchParams.get('view');
      for (const input of plotOptions.querySelectorAll('input')) {
        if (input.value === requestedView) input.checked = true;
      }
    }

    function updateLink() {
      const target = new URL(link.href);
      target.hash = location.hash;
      const view = plotOptions?.querySelector('input:checked');
      if (view && view.value !== 'surface') {
        target.searchParams.set('view', view.value);
      } else {
        target.searchParams.delete('view');
      }
      link.href = target.href;
    }

    updateLink();
    window.addEventListener('hashchange', updateLink);
    window.addEventListener('pageshow', updateLink);
    plotOptions?.addEventListener('change', updateLink);
    link.addEventListener('click', () => remember(link.hreflang));
  });
})();
