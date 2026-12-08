/**
 * Tiny HTML templating helpers: interpolated values are escaped unless they
 * are explicitly marked as trusted with `raw()` (or produced by `html```).
 */

export class SafeHtml {
  constructor(value) {
    this.value = value;
  }

  toString() {
    return this.value;
  }
}

const ESCAPES = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

/**
 * @param {unknown} value
 * @returns {string} text safe for HTML element content and quoted attributes.
 */
export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ESCAPES[char]);
}

/**
 * Marks a string as trusted HTML.
 *
 * @param {string} value
 * @returns {SafeHtml}
 */
export function raw(value) {
  return new SafeHtml(String(value));
}

function render(value) {
  if (value === null || value === undefined || value === false) return '';
  if (Array.isArray(value)) return value.map(render).join('');
  if (value instanceof SafeHtml) return value.value;
  return escapeHtml(value);
}

/**
 * Tagged template that escapes interpolations. Arrays are concatenated and
 * `null`/`undefined`/`false` render as nothing.
 *
 * @returns {SafeHtml}
 */
export function html(strings, ...values) {
  let out = strings[0];
  for (let i = 0; i < values.length; i++)
    out += render(values[i]) + strings[i + 1];
  return new SafeHtml(out);
}
