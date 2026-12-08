(() => {
  const repository = 'leiurayer/ScientificData-Releases';
  const api = 'https://api.github.com/repos/' + repository + '/releases/latest';
  const downloadRoot = 'https://github.com/' + repository + '/releases/download/';
  const status = document.getElementById('release-status');
  const copy = (en, zh) => document.documentElement.lang === 'en' ? en : zh;
  const links = Array.from(document.querySelectorAll('.package-link[data-rid]'));
  let pending;

  function packageKey(link) {
    return link.dataset.rid + link.dataset.suffix;
  }

  function findAsset(release, key) {
    const releasePath = downloadRoot + encodeURIComponent(release.tag_name) + '/';
    const matches = release.assets.filter(asset =>
      asset.state === 'uploaded' && asset.size > 0 &&
      typeof asset.name === 'string' && asset.name.startsWith('ScientificData-') &&
      asset.name.endsWith('-' + key) &&
      typeof asset.browser_download_url === 'string' && asset.browser_download_url.startsWith(releasePath)
    );
    return matches.length === 1 ? matches[0] : null;
  }

  function showRelease(release, selected) {
    const tag = release.tag_name;
    let selectedAsset;
    for (const link of links) {
      const asset = findAsset(release, packageKey(link));
      const {format, rid} = link.dataset;
      if (asset) {
        link.title = asset.name;
        link.setAttribute('aria-label', copy('Download ' + asset.name, '下载 ' + asset.name));
        link.textContent = format;
        link.dataset.state = 'ready';
      } else {
        link.title = copy('No ' + rid + ' ' + format + ' in ' + tag, tag + ' 缺少 ' + rid + ' 的 ' + format + ' 包');
        link.setAttribute('aria-label', link.title);
        link.textContent = copy(format + ' · unavailable', format + ' · 暂缺');
        link.dataset.state = 'missing';
      }
      if (link === selected) selectedAsset = asset;
    }
    if (!selected) {
      status.textContent = copy('Latest release: ' + tag + '.', '最新正式版为 ' + tag + '。');
    } else if (selectedAsset) {
      status.textContent = copy('Downloading ' + selectedAsset.name, '正在下载 ' + selectedAsset.name);
      window.location.assign(selectedAsset.browser_download_url);
    } else {
      status.textContent = selected.title;
      status.scrollIntoView({block: 'nearest'});
    }
  }

  // Keep the package URLs shareable. Resolve the current release again on each download.
  async function loadLatest(selected) {
    pending?.abort();
    const controller = new AbortController();
    pending = controller;
    const timeout = window.setTimeout(() => controller.abort(), 10000);
    if (selected) {
      status.textContent = copy('Looking up the latest download…', '正在获取最新版下载地址…');
    }
    try {
      const response = await fetch(api, {
        signal: controller.signal,
        cache: 'no-store',
        credentials: 'omit',
        referrerPolicy: 'no-referrer'
      });
      if (!response.ok) throw new Error('GitHub release lookup failed');
      const release = await response.json();
      if (!release.tag_name || release.draft || release.prerelease || !Array.isArray(release.assets)) {
        throw new Error('Unexpected release data');
      }
      if (controller === pending) showRelease(release, selected);
    } catch {
      if (selected && controller === pending) {
        status.textContent = copy('Could not retrieve the latest download. Select the package to try again.',
          '无法获取最新版下载地址，请再点一次对应的包重试。');
        status.scrollIntoView({block: 'nearest'});
      }
    } finally {
      window.clearTimeout(timeout);
      if (controller === pending) pending = null;
    }
  }

  for (const link of links) {
    link.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      loadLatest(link);
    });
  }

  const requested = new URLSearchParams(location.search).get('package');
  loadLatest(links.find(link => packageKey(link) === requested));
})();
