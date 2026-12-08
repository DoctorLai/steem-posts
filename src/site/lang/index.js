/**
 * UI translations for the generated site.
 *
 * Each supported language has a flat JSON file next to this module
 * (`<code>.json`) with the same keys as `en.json`. Values may contain
 * `{placeholders}`. The site is rendered in `site.language`; the client script
 * (`assets/app.js`) can switch languages at runtime using the same files.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

/** Directory containing the `<code>.json` translation files. */
export const LANG_DIR = path.dirname(fileURLToPath(import.meta.url));

export const DEFAULT_LANGUAGE = 'en';

/** Supported languages: code, native name and text direction. */
export const LANGUAGES = Object.freeze([
  { code: 'en', name: 'English', dir: 'ltr' },
  { code: 'zh-CN', name: '简体中文', dir: 'ltr' },
  { code: 'zh-TW', name: '繁體中文', dir: 'ltr' },
  { code: 'es', name: 'Español', dir: 'ltr' },
  { code: 'hi', name: 'हिन्दी', dir: 'ltr' },
  { code: 'ar', name: 'العربية', dir: 'rtl' },
  { code: 'bn', name: 'বাংলা', dir: 'ltr' },
  { code: 'pt', name: 'Português', dir: 'ltr' },
  { code: 'ru', name: 'Русский', dir: 'ltr' },
  { code: 'ja', name: '日本語', dir: 'ltr' },
  { code: 'de', name: 'Deutsch', dir: 'ltr' },
  { code: 'fr', name: 'Français', dir: 'ltr' },
  { code: 'ko', name: '한국어', dir: 'ltr' },
  { code: 'it', name: 'Italiano', dir: 'ltr' },
  { code: 'tr', name: 'Türkçe', dir: 'ltr' },
  { code: 'vi', name: 'Tiếng Việt', dir: 'ltr' },
  { code: 'pl', name: 'Polski', dir: 'ltr' },
  { code: 'uk', name: 'Українська', dir: 'ltr' },
  { code: 'nl', name: 'Nederlands', dir: 'ltr' },
  { code: 'th', name: 'ไทย', dir: 'ltr' },
  { code: 'id', name: 'Bahasa Indonesia', dir: 'ltr' },
  { code: 'fa', name: 'فارسی', dir: 'rtl' },
  { code: 'he', name: 'עברית', dir: 'rtl' },
  { code: 'sv', name: 'Svenska', dir: 'ltr' },
  { code: 'el', name: 'Ελληνικά', dir: 'ltr' },
]);

const CODES = LANGUAGES.map((language) => language.code);

/**
 * @param {unknown} code
 * @returns {boolean} whether `code` is exactly one of the supported codes.
 */
export function isSupportedLanguage(code) {
  return CODES.includes(code);
}

/**
 * Maps a locale such as `en-US`, `zh-Hant-HK` or `pt-BR` to a supported code.
 * Chinese variants map to Traditional (`zh-TW`) for Taiwan, Hong Kong, Macau
 * and `Hant`, and to Simplified (`zh-CN`) otherwise.
 *
 * @param {string | null | undefined} preferred
 * @param {string | null} [fallback] returned when nothing matches.
 * @returns {string | null}
 */
export function resolveLanguage(preferred, fallback = DEFAULT_LANGUAGE) {
  if (!preferred) return fallback;
  const lower = String(preferred).trim().toLowerCase().replaceAll('_', '-');
  const exact = CODES.find((code) => code.toLowerCase() === lower);
  if (exact) return exact;
  if (lower === 'zh' || lower.startsWith('zh-')) {
    return /^zh-(?:tw|hk|mo|hant)\b/.test(lower) ? 'zh-TW' : 'zh-CN';
  }
  const base = lower.split('-')[0];
  return CODES.find((code) => code.toLowerCase() === base) ?? fallback;
}

/**
 * @param {string} code
 * @returns {'ltr' | 'rtl'}
 */
export function getDirection(code) {
  return LANGUAGES.find((language) => language.code === code)?.dir ?? 'ltr';
}

const cache = new Map();

/**
 * Loads the messages for a language, falling back to English for missing keys.
 *
 * @param {string} code a supported language code.
 * @returns {Record<string, string>}
 */
export function loadMessages(code) {
  if (!isSupportedLanguage(code))
    throw new Error(`Unsupported language "${code}"`);
  if (!cache.has(code)) {
    const read = (lang) =>
      JSON.parse(fs.readFileSync(path.join(LANG_DIR, `${lang}.json`), 'utf8'));
    const messages =
      code === DEFAULT_LANGUAGE
        ? read(code)
        : { ...loadMessages(DEFAULT_LANGUAGE), ...read(code) };
    cache.set(code, Object.freeze(messages));
  }
  return cache.get(code);
}

/**
 * Fills `{placeholders}` in a message. Numbers are formatted for `locale`.
 * In right-to-left languages each value is wrapped in Unicode directional
 * isolates so dates, handles and URLs keep their own (left-to-right) order.
 *
 * @param {string} template
 * @param {Record<string, string | number>} [args]
 * @param {string} [locale]
 * @returns {string}
 */
export function formatMessage(template, args = {}, locale = DEFAULT_LANGUAGE) {
  const rtl = getDirection(locale) === 'rtl';
  return String(template).replace(/\{(\w+)\}/g, (match, name) => {
    if (!Object.hasOwn(args, name)) return match;
    const value = args[name];
    const text =
      typeof value === 'number'
        ? new Intl.NumberFormat(locale).format(value)
        : String(value);
    return rtl ? `\u2068${text}\u2069` : text;
  });
}
