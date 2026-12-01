function shouldRepair(value: string) {
  return /[\u00c3\u00c2\u00e2\u0153\u00f0]/.test(value);
}

export function repairMojibake(value: string) {
  let next = value;

  for (let attempt = 0; attempt < 3; attempt += 1) {
    if (!shouldRepair(next)) {
      break;
    }

    const repaired = Buffer.from(next, 'latin1').toString('utf8');

    if (!repaired || repaired === next || repaired.includes('�')) {
      break;
    }

    next = repaired;
  }

  return next;
}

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

export function normalizeCopy<T>(value: T): T {
  if (typeof value === 'string') {
    return repairMojibake(value) as T;
  }

  if (Array.isArray(value)) {
    return value.map((item) => normalizeCopy(item)) as T;
  }

  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, normalizeCopy(item)]),
    ) as T;
  }

  return value;
}
