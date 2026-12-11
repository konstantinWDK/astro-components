import { createHash } from 'node:crypto';
import {
  bundledLanguages,
  createHighlighter,
  type BundledLanguage,
  type Highlighter,
} from 'shiki';

const DEFAULT_THEME = 'github-dark';
const PRELOADED_LANGS: BundledLanguage[] = [
  'astro',
  'bash',
  'sh',
  'ts',
  'typescript',
  'js',
  'javascript',
  'css',
  'html',
  'json',
  'tsx',
  'jsx',
];

let highlighterPromise: Promise<Highlighter> | null = null;
const loadedLangs = new Set<string>(['plaintext', 'text', 'txt', ...PRELOADED_LANGS]);
const loadingLangs = new Map<string, Promise<void>>();
const htmlCache = new Map<string, string>();

function getHighlighter(): Promise<Highlighter> {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: [DEFAULT_THEME],
      langs: PRELOADED_LANGS,
    });
  }
  return highlighterPromise;
}

function normalizeLang(lang: unknown): string {
  if (typeof lang !== 'string') return 'plaintext';
  const clean = lang.trim().toLowerCase();
  if (!clean) return 'plaintext';
  if (clean === 'plaintext' || clean === 'text' || clean === 'txt') return 'plaintext';
  return Object.prototype.hasOwnProperty.call(bundledLanguages, clean) ? clean : 'plaintext';
}

async function ensureLanguage(highlighter: Highlighter, lang: string): Promise<string> {
  if (loadedLangs.has(lang)) return lang;

  let pending = loadingLangs.get(lang);
  if (!pending) {
    pending = highlighter
      .loadLanguage(lang as BundledLanguage)
      .then(() => {
        loadedLangs.add(lang);
      })
      .catch(() => {
        // Fallback handled below when lang is not in loadedLangs
      })
      .finally(() => {
        loadingLangs.delete(lang);
      });
    loadingLangs.set(lang, pending);
  }
  await pending;

  return loadedLangs.has(lang) ? lang : 'plaintext';
}

/**
 * Highlights a code snippet with a shared Shiki singleton and caches the
 * resulting HTML by SHA-1(theme + lang + code) so identical snippets across
 * EN/ES/RU pages are only tokenized once per build.
 */
export async function highlightCodeCached(
  code: string,
  lang: unknown = 'astro',
  theme: string = DEFAULT_THEME,
): Promise<string> {
  const safeCode = typeof code === 'string' ? code : String(code ?? '');
  const normalizedLang = normalizeLang(lang);
  const cacheKey = createHash('sha1')
    .update(theme)
    .update('\0')
    .update(normalizedLang)
    .update('\0')
    .update(safeCode)
    .digest('hex');

  const cached = htmlCache.get(cacheKey);
  if (cached !== undefined) {
    return cached;
  }

  const highlighter = await getHighlighter();
  const resolvedLang = await ensureLanguage(highlighter, normalizedLang);
  const html = highlighter.codeToHtml(safeCode, {
    lang: resolvedLang,
    theme,
  });

  htmlCache.set(cacheKey, html);
  return html;
}
