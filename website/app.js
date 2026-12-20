(function () {
  const OWNER = 'pedeniakhil2012';
  const REPO = 'pedeni-akhil-portfolio';
  const API_URL = `https://api.github.com/repos/${OWNER}/${REPO}/releases/latest`;
  const FALLBACK_URL = `https://github.com/${OWNER}/${REPO}/releases/latest`;

  // Dark / Light Mode Toggle
  const themeBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const themeLabel = document.getElementById('theme-label');

  function syncThemeUI(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      if (themeIcon) themeIcon.textContent = '☀️';
      if (themeLabel) themeLabel.textContent = 'Light';
    } else {
      if (themeIcon) themeIcon.textContent = '🌙';
      if (themeLabel) themeLabel.textContent = 'Dark';
    }
  }

  const initialTheme = document.documentElement.getAttribute('data-theme') || 'light';
  syncThemeUI(initialTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      localStorage.setItem('akhil-pages-theme', next);
      syncThemeUI(next);
    });
  }

  // Format bytes to human-readable size
  function formatBytes(bytes) {
    if (!bytes || Number.isNaN(bytes)) return 'Source Archive';
    const units = ['B', 'KB', 'MB', 'GB'];
    let i = 0;
    let value = bytes;
    while (value >= 1024 && i < units.length - 1) {
      value /= 1024;
      i += 1;
    }
    return `${value.toFixed(i === 0 ? 0 : 2)} ${units[i]}`;
  }

  function formatDate(iso) {
    if (!iso) return '';
    try {
      return new Date(iso).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch (_) {
      return '';
    }
  }

  async function loadLatestRelease() {
    const heroVersion = document.getElementById('hero-version');
    const heroSize = document.getElementById('hero-size');
    const primaryBtn = document.getElementById('primary-download-btn');
    const primaryText = document.getElementById('primary-download-text');

    const tagEl = document.getElementById('release-tag');
    const dateEl = document.getElementById('release-date');
    const titleEl = document.getElementById('release-title');
    const assetsEl = document.getElementById('release-assets');
    const notesEl = document.getElementById('release-notes');
    const ghLinkEl = document.getElementById('release-github-link');

    try {
      const res = await fetch(API_URL, {
        headers: { Accept: 'application/vnd.github+json' }
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const release = await res.json();
      const tag = release.tag_name || 'v1.0.0';
      const assets = Array.isArray(release.assets) ? release.assets : [];
      const primaryAsset = assets[0] || null;
      const downloadUrl = primaryAsset
        ? primaryAsset.browser_download_url
        : release.zipball_url || release.html_url || FALLBACK_URL;
      const primarySize = primaryAsset ? formatBytes(primaryAsset.size) : 'Source ZIP';

      if (heroVersion) heroVersion.textContent = tag;
      if (heroSize) heroSize.textContent = primarySize;
      if (primaryBtn) primaryBtn.href = downloadUrl;
      if (primaryText) primaryText.textContent = `Download ${tag}`;
      if (ghLinkEl) ghLinkEl.href = release.html_url || FALLBACK_URL;

      if (tagEl) tagEl.textContent = tag;
      if (dateEl) dateEl.textContent = formatDate(release.published_at);
      if (titleEl) titleEl.textContent = release.name || `Release ${tag}`;
      if (notesEl) {
        notesEl.textContent = (release.body && release.body.trim())
          ? release.body.trim()
          : 'No release notes provided for this version.';
      }

      if (assetsEl) {
        assetsEl.innerHTML = '';
        if (assets.length > 0) {
          assets.forEach((asset) => {
            const row = document.createElement('div');
            row.className = 'asset-row';
            row.innerHTML = `
              <div class="asset-info">
                <span class="asset-name"></span>
                <span class="asset-meta"></span>
              </div>
              <a class="btn btn-primary btn-sm" target="_blank" rel="noopener noreferrer">Download ↓</a>
            `;
            row.querySelector('.asset-name').textContent = asset.name;
            row.querySelector('.asset-meta').textContent = `${formatBytes(asset.size)} • ${asset.download_count || 0} downloads`;
            row.querySelector('a').href = asset.browser_download_url;
            assetsEl.appendChild(row);
          });
        } else if (release.zipball_url) {
          const row = document.createElement('div');
          row.className = 'asset-row';
          row.innerHTML = `
            <div class="asset-info">
              <span class="asset-name">Source Code (zip)</span>
              <span class="asset-meta">GitHub Release Archive</span>
            </div>
            <a class="btn btn-primary btn-sm" target="_blank" rel="noopener noreferrer">Download ZIP ↓</a>
          `;
          row.querySelector('a').href = release.zipball_url;
          assetsEl.appendChild(row);
        }
      }
    } catch (_) {
      // Graceful fallback when no release exists yet or API is unavailable
      if (heroVersion) heroVersion.textContent = 'Source / Latest';
      if (heroSize) heroSize.textContent = 'GitHub Releases';
      if (primaryBtn) primaryBtn.href = FALLBACK_URL;
      if (primaryText) primaryText.textContent = 'Open GitHub Releases';

      if (tagEl) tagEl.textContent = 'No Release Yet';
      if (dateEl) dateEl.textContent = '';
      if (titleEl) titleEl.textContent = 'Publish a GitHub Release to enable direct asset downloads';
      if (notesEl) {
        notesEl.textContent =
          'No published GitHub Release was found yet for this repository. Once you publish a release (e.g., tag v1.0.0), its version tag, file size, assets, and release notes will appear here automatically.';
      }
      if (assetsEl) {
        assetsEl.innerHTML = `
          <div class="asset-row">
            <div class="asset-info">
              <span class="asset-name">GitHub Releases Fallback</span>
              <span class="asset-meta">github.com/${OWNER}/${REPO}/releases/latest</span>
            </div>
            <a class="btn btn-primary btn-sm" href="${FALLBACK_URL}" target="_blank" rel="noopener noreferrer">View Releases ↗</a>
          </div>
        `;
      }
    }
  }

  loadLatestRelease();
})();
