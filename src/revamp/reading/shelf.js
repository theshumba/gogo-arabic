import { canonical } from '../study/text.js';
import { area } from './bindings.js';
export const shelfStart = { filter: 'All', query: '', district: 'all', page: 0 };
export const pageSize = 6;
const searchKey = (value) => canonical(value.toLowerCase(), false);
export function onShelf(log, available, { filter, query, district, page }) {
  const needle = searchKey(query);
  const districts = [...new Set(available.map((b) => area(b)))];
  const rows = available.filter((b) => {
    const f = log.files[b.id];
    if (district !== 'all' && b.world !== district) return false;
    if (
      (filter === 'New' && f) ||
      (filter === 'Kept' && f?.chosen == null) ||
      (filter === 'Open' && (!f || f.chosen != null))
    )
      return false;
    const w = area(b);
    return (
      !needle ||
      searchKey([b.title, b.person, w.en, w.ar, b.subject, b.object, b.place].join(' ')).includes(
        needle
      )
    );
  });
  const pages = Math.max(1, Math.ceil(rows.length / pageSize));
  const current = Math.min(page, pages - 1);
  const offset = current * pageSize;
  return {
    districts,
    current,
    pages,
    offset,
    count: rows.length,
    rows: rows.slice(offset, offset + pageSize),
  };
}
