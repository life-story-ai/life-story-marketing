import { christmas2026 } from './definitions/christmas-2026';
import { newYear2027 } from './definitions/new-year-2027';
import type { CampaignDefinition } from './types';

/**
 * Master switch. Set to `false` to turn every campaign off (banner, theme,
 * page changes and offers) on the next build.
 */
export const CAMPAIGNS_ENABLED = true;

/**
 * Seasonal campaigns. The first whose dates contain the build time is active;
 * past ones stay as models for the next. How to add one: see the README.
 */
export const campaigns: CampaignDefinition[] = [newYear2027, christmas2026];
