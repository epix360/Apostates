export function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function assetUrl(relativePath) {
  const base = import.meta.env.BASE_URL || './';
  return `${base.replace(/\/$/, '')}/${relativePath.replace(/^\//, '')}`;
}

export function formatYear(year) {
  return year < 0 ? `${Math.abs(year)} BCE` : String(year);
}

export function monogramDataUri(name) {
  const words = String(name || 'A')
    .replace(/[^A-Za-zÀ-ÖØ-öø-ÿ0-9\s-]/g, ' ')
    .trim()
    .split(/[\s-]+/)
    .filter(Boolean);
  const initials =
    words.length >= 2
      ? `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase()
      : (words[0] || 'A').slice(0, 2).toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="#1d1b18"/><rect x="10" y="10" width="180" height="180" fill="none" stroke="#9c7a3c" stroke-opacity="0.45" stroke-width="2"/><text x="100" y="114" text-anchor="middle" font-family="Georgia,serif" font-size="56" letter-spacing="4" fill="#e6dcc8">${escapeHtml(initials)}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function attachPortraitFallbacks(rootEl) {
  if (!rootEl) return;
  rootEl.querySelectorAll('img[data-fallback-name]').forEach((img) => {
    img.addEventListener(
      'error',
      () => {
        if (img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = 'true';
        img.src = monogramDataUri(img.dataset.fallbackName);
      },
      { once: true }
    );
  });
}
