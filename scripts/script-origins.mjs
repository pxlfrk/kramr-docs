/**
 * The scripts of a built page that come from an origin other than the page's
 * own. A script from a foreign origin can rewrite the install commands and the
 * signature identity the pages show, so the only one allowed is the analytics
 * host of the site.
 */

/** Absolute script addresses are accepted from these origins only. */
export const ALLOWED_SCRIPT_ORIGINS = ['https://umami.achimkraemer.com'];

/** The `src` of every `<script>` in `html` with an absolute address outside `allowed`. */
export function foreignScripts(html, allowed = ALLOWED_SCRIPT_ORIGINS) {
  const found = [];
  for (const match of html.matchAll(/<script\b[^>]*?\bsrc\s*=\s*["']([^"']+)["']/gi)) {
    const src = match[1] ?? '';
    const absolute = /^(?:https?:)?\/\//i.test(src);
    if (!absolute) continue;
    let origin = null;
    try {
      origin = new URL(src.startsWith('//') ? `https:${src}` : src).origin;
    } catch {
      // An address that does not parse is not the allowed host.
    }
    if (origin === null || !allowed.includes(origin)) found.push(src);
  }
  return found;
}
