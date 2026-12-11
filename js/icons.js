// Milo Sprout · rounded UI glyphs on a shared 24-unit grid.
// The surrounding control supplies the accessible name and color.
const glyphs = new Map([
  ['sprout', '<path d="M12 21v-9m0 4H9a6 6 0 0 1-6-6h2a7 7 0 0 1 7 6Zm0-4a7 7 0 0 1 7-7h2a7 7 0 0 1-7 7h-2Z"/>'],
  ['book', '<path d="M12 6.5C9.4 4.3 6.3 4 3 5.2v13.3c3.3-1.2 6.4-.9 9 1.3 2.6-2.2 5.7-2.5 9-1.3V5.2c-3.3-1.2-6.4-.9-9 1.3Zm0 0v13.3"/>'],
  ['parent', '<circle cx="8.5" cy="7" r="3"/><circle cx="17.5" cy="9.5" r="2.5"/><path d="M2.8 20v-1.5a5.7 5.7 0 0 1 11.4 0V20m2-5.3a4.2 4.2 0 0 1 5 4.1V20"/>'],
  ['home', '<path d="m3 10.5 7.7-6.6a2 2 0 0 1 2.6 0l7.7 6.6M5 9v9.5A1.5 1.5 0 0 0 6.5 20H10v-4.5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1V20h3.5a1.5 1.5 0 0 0 1.5-1.5V9"/>'],
  ['play-fill', '<path fill="currentColor" stroke="none" d="M7 5.4a1.7 1.7 0 0 1 2.6-1.5l10 6.6a1.8 1.8 0 0 1 0 3l-10 6.6A1.7 1.7 0 0 1 7 18.6Z"/>'],
  ['speaker', '<path d="M4.5 9H7l4-3.2a.8.8 0 0 1 1.3.6v11.2a.8.8 0 0 1-1.3.6L7 15H4.5A1.5 1.5 0 0 1 3 13.5v-3A1.5 1.5 0 0 1 4.5 9Zm11.1-.1a4.4 4.4 0 0 1 0 6.2m2.8-9a8.3 8.3 0 0 1 0 11.8"/>'],
  ['speed', '<path d="M4.8 18.5a9.3 9.3 0 1 1 14.4 0M12 5.8v1.5M6.6 10l1 1m8.8 0 1-1m-5.4 5 3.4-3.4"/>'],
  ['translate', '<path d="M3 6h11M8.5 3.5V6m3.3 0c-.5 4.2-3.5 7.9-8.3 9.9m2-6.8a9 9 0 0 0 4.2 4.3m2.8 7.1 4.1-9 4.1 9m-6.8-3.2h5.4"/>'],
  ['star-fill', '<path fill="currentColor" stroke="none" d="M11.1 3.8a1 1 0 0 1 1.8 0l2.4 4.9 5.4.8a1 1 0 0 1 .6 1.7l-3.9 3.8.9 5.4a1 1 0 0 1-1.5 1l-4.8-2.5-4.8 2.5a1 1 0 0 1-1.5-1l.9-5.4-3.9-3.8a1 1 0 0 1 .6-1.7l5.4-.8Z"/>'],
  ['sun', '<circle cx="12" cy="12" r="4"/><path d="M12 2.8v1.7m0 15v1.7M2.8 12h1.7m15 0h1.7M5.5 5.5l1.2 1.2m10.6 10.6 1.2 1.2m0-13-1.2 1.2M6.7 17.3l-1.2 1.2"/>'],
  ['grid', '<rect x="4" y="4" width="6" height="6" rx="1.5"/><rect x="14" y="4" width="6" height="6" rx="1.5"/><rect x="4" y="14" width="6" height="6" rx="1.5"/><rect x="14" y="14" width="6" height="6" rx="1.5"/>'],
  ['paw-fill', '<g fill="currentColor" stroke="none"><ellipse cx="4.6" cy="10" rx="2.1" ry="2.7" transform="rotate(-25 4.6 10)"/><ellipse cx="9.3" cy="6.4" rx="2.2" ry="2.8" transform="rotate(-12 9.3 6.4)"/><ellipse cx="14.7" cy="6.4" rx="2.2" ry="2.8" transform="rotate(12 14.7 6.4)"/><ellipse cx="19.4" cy="10" rx="2.1" ry="2.7" transform="rotate(25 19.4 10)"/><path d="M12 11.1c-2.3 0-3.3 1.7-4.3 3-1 1.2-2.1 2-2.1 3.6 0 1.7 1.3 2.8 2.8 2.8 1.4 0 2.5-.8 3.6-.8s2.2.8 3.6.8c1.5 0 2.8-1.1 2.8-2.8 0-1.6-1.1-2.4-2.1-3.6-1-1.3-2-3-4.3-3Z"/></g>'],
  ['check', '<path d="m5 12.5 4.5 4.5L19 7.5"/>'],
  ['close', '<path d="m6 6 12 12M18 6 6 18"/>'],
  ['mic', '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5v.5a6.5 6.5 0 0 0 13 0v-.5M12 18.5V21m-3 0h6"/>'],
  ['arrow-right', '<path d="M4.5 12h15m-6-6 6 6-6 6"/>'],
  ['refresh', '<path d="M20 5v5h-5m4.7 0A8 8 0 1 0 19 17"/>'],
  ['eye', '<path d="M2.5 12s3.5-5.8 9.5-5.8 9.5 5.8 9.5 5.8-3.5 5.8-9.5 5.8S2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.4"/>'],
  ['lock', '<rect x="5.5" y="10" width="13" height="10.5" rx="2.5"/><path d="M8.5 10V7a3.5 3.5 0 0 1 7 0v3M12 14.1v2.3"/>'],
  ['clock', '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.3V12l3.2 2"/>'],
  ['document', '<path d="M7 3.5h7.5L19 8v10.5a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2Zm7 0V8h5M8.5 12.5h7m-7 4h7"/>'],
  ['rotate', '<rect x="3.5" y="5" width="8" height="14" rx="1.7"/><path d="M15 6a5 5 0 0 1 5 5v3m-2.5-2.5L20 14l2.5-2.5"/>'],
]);

const classEntities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/** Render a decorative icon; unknown names produce no markup. */
export function icon(name, size = 18, extraClass = '') {
  const glyph = glyphs.get(name);
  if (!glyph) return '';

  const dimension = Number.isFinite(size) && size > 0 ? size : 18;
  const extra = typeof extraClass === 'string' ? extraClass.trim() : '';
  const classes = extra ? `ui-icon ${extra.replace(/[&<>"']/g, (char) => classEntities[char])}` : 'ui-icon';
  return `<svg class="${classes}" width="${dimension}" height="${dimension}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${glyph}</svg>`;
}
