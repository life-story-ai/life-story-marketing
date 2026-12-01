/**
 * French copy uses the typographic apostrophe (’). Only apostrophes between
 * two letters are replaced, so HTML attributes such as class='highlight' and
 * `href` values are left alone.
 */
export function frenchTypography<T>(value: T, key?: string): T {
  if (typeof value === 'string') {
    // Also keep "e-mail" on one line (non-breaking hyphen U+2011).
    return (key === 'href' ? value : value.replace(/(\p{L})'(?=\p{L})/gu, '$1’').replace(/\be-mail/g, 'e‑mail')) as T;
  }

  if (Array.isArray(value)) {
    return value.map((item) => frenchTypography(item)) as T;
  }

  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([entryKey, item]) => [entryKey, frenchTypography(item, entryKey)]),
    ) as T;
  }

  return value;
}
