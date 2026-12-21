import {sanitizeHtml} from "@/utils/sanitize";
import {secureUrl} from "@/utils/url";

// API отдаёт дату как "01.08.2026 12:41". Время в карточках не нужно,
// а <time datetime> требует ISO.
export function parseDate(raw) {
  const m = /^(\d{2})\.(\d{2})\.(\d{4})/.exec(raw || '');
  if (!m) return {dateLabel: '', dateIso: ''};
  const [, d, mo, y] = m;
  return {dateLabel: `${d}.${mo}.${y}`, dateIso: `${y}-${mo}-${d}`};
}

// В списке у статьи нет поля с заголовком: он идёт первым абзацем text,
// а сам text — обрезанный HTML с «...» в конце. Разбираем его на заголовок
// и короткий анонс обычным текстом.
export function splitPreview(html) {
  const doc = new DOMParser().parseFromString(sanitizeHtml(html), 'text/html');
  const blocks = Array.from(doc.body.children)
      .map(el => (el.textContent || '').replace(/\s+/g, ' ').trim())
      .filter(Boolean);
  const plain = blocks.length ? blocks : [(doc.body.textContent || '').trim()];
  return {
    title: (plain[0] || '').replace(/\.{3}$/, '…'),
    excerpt: plain.slice(1).join(' ').replace(/\.{3}$/, '…'),
  };
}

export function normalizeArticle(item) {
  return {
    ...item,
    ...parseDate(item.date),
    ...splitPreview(item.text),
    poster: secureUrl(item.poster),
  };
}
