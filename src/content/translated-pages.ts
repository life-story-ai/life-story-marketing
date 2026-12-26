import type { TranslatedLocale } from '../lib/languages';
import type { TranslatedPages } from './types';
import { es } from './pages.es';
import { de } from './pages.de';
import { it } from './pages.it';
import { pt } from './pages.pt';
import { zh } from './pages.zh';

export const translatedPages: Record<TranslatedLocale, TranslatedPages> = { es, de, it, pt, zh };
