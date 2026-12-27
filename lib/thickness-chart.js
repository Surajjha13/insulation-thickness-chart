import { fields, lines, number, round } from './lines.js';
export const columns = ['Area', 'Target', 'Material', 'Typical inches', 'Range, inches', 'Fits in framing'];
/** R per inch: low, typical, high. */
export const MATERIALS = {
  'Closed-cell spray foam': [6, 6.5, 7], 'Polyiso foam board': [5.6, 6, 6.5], 'XPS foam board': [4.5, 5, 5], 'EPS foam board': [3.6, 4, 4.2],
  'Mineral wool batt': [3.2, 3.7, 4.1], 'Open-cell spray foam': [3.5, 3.7, 3.8], 'Fiberglass batt': [2.9, 3.5, 4.3],
  'Cellulose (loose or dense-pack)': [3.1, 3.5, 3.8], 'Loose-fill fiberglass': [2.2, 2.5, 2.9],
};
/** Real depth of nominal lumber, inches. */
export const FRAMING = { '2x4': 3.5, '2x6': 5.5, '2x8': 7.25, '2x10': 9.25, '2x12': 11.25 };
export function thickness(r, material) {
  const [low, typical, high] = MATERIALS[material];
  const inches = r / typical;
  return { typical: round(inches, 1), min: round(r / high, 1), max: round(r / low, 1), framing: Object.keys(FRAMING).find((k) => inches <= FRAMING[k] + 1e-9) ?? null };
}
/** Lines such as "Attic, R-38" against one material or all of them. */
export function run(text, { material = 'all' }) {
  const rows = lines(text).flatMap((input) => {
    const parts = fields(input);
    const r = number((parts.at(-1) ?? '').replace(/^r[-\s]?/i, ''));
    if (r === null || r <= 0 || r > 100) return [{ input, error: 'Needs an R-value from 1 to 100' }];
    return Object.keys(MATERIALS).filter((m) => material === 'all' || m === material).map((m) => {
      const t = thickness(r, m);
      return { input, cells: [parts.slice(0, -1).join(' '), `R-${r}`, m, t.typical, `${t.min} to ${t.max}`, t.framing ? `${t.framing} or deeper` : 'deeper than 2x12'] };
    });
  });
  return { rows, note: `${rows.filter((r) => !r.error).length} results` };
}
