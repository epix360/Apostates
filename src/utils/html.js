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
