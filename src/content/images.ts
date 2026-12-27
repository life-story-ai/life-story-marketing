import type { ImageMetadata } from 'astro';
import type { AppScreenKey, GiftPictureKey, VideoKey } from './types';

import bookBirthBook from '../assets/landing/book-birth-book.jpg';
import bookFamilyHistory from '../assets/landing/book-family-history.jpg';
import bookFreeNarrative from '../assets/landing/book-free-narrative.jpg';
import bookGiftCard from '../assets/landing/book-gift-card.jpg';
import bookLifeStory from '../assets/landing/book-life-story.png';
import bookTravelBook from '../assets/landing/book-travel-book.jpg';
import exampleAutobiography from '../assets/landing/example-autobiography.jpg';
import exampleFamilyStory from '../assets/landing/example-family-story.webp';
import exampleGift from '../assets/landing/example-gift.webp';
import heroFamilyBook from '../assets/landing/hero-family-book.jpg';
import impactCulturalHeritage from '../assets/impact/benefit-cultural-heritage.png';
import impactIntergenerationalUnderstanding from '../assets/impact/benefit-intergenerational-understanding.png';
import impactPsychologicalWellBeing from '../assets/impact/benefit-psychological-well-being.png';
import impactSocialConnection from '../assets/impact/benefit-social-connection.png';
import logo from '../assets/landing/logo.png';
// Same logo at 512×512 (from the app's icon set), for structured data and the press kit.
import logoLarge from '../assets/landing/logo-512.png';
import ogCover from '../assets/landing/og-cover.jpg';
import roleCoauthor from '../assets/landing/role-coauthor.png';
import roleInterviewer from '../assets/landing/role-interviewer.png';
import roleMainAuthor from '../assets/landing/role-main-author.png';
import roleSubscriber from '../assets/landing/role-subscriber.png';
import stripePayment from '../assets/landing/stripe-payment.jpg';

/** Files of a folder by name, without folder nor extension: "lisa-en". */
function byName<T>(files: Record<string, T>) {
  return Object.fromEntries(Object.entries(files).map(([path, file]) => [path.split('/').pop()!.replace(/\.\w+$/, ''), file]));
}

// The app shown on the landing pages, in the language of the page.
const appScreens = byName(
  import.meta.glob<ImageMetadata>('../assets/landing/app/*.webp', { eager: true, import: 'default' }),
) as Record<AppScreenKey | `voiceDemoPoster-${string}`, ImageMetadata>;
const appVideos = byName(import.meta.glob<string>('../assets/landing/app/*.mp4', { eager: true, import: 'default', query: '?url' })) as Record<VideoKey, string>;

const giftPictures = Object.fromEntries(
  Object.entries(byName(import.meta.glob<ImageMetadata>('../assets/landing/gifts/*.webp', { eager: true, import: 'default' }))).map(
    ([name, file]) => [`gift-${name}`, file],
  ),
) as Record<GiftPictureKey, ImageMetadata>;

export const imageManifest = {
  ...giftPictures,
  ...appScreens,
  logo,
  logoLarge,
  ogCover,
  impactPsychologicalWellBeing,
  impactIntergenerationalUnderstanding,
  impactSocialConnection,
  impactCulturalHeritage,
  heroFamilyBook,
  roleMainAuthor,
  roleCoauthor,
  roleInterviewer,
  roleSubscriber,
  bookLifeStory,
  bookFamilyHistory,
  bookBirthBook,
  bookFreeNarrative,
  bookTravelBook,
  bookGiftCard,
  stripePayment,
  exampleGift,
  exampleAutobiography,
  exampleFamilyStory,
} satisfies Record<string, ImageMetadata | string>;

export const publicImageManifest = {
  trustpilotStars: '/images/trustpilot-stars.svg',
} as const;

export const videoManifest = appVideos;

/** First frame of a video, shown until it plays. */
export function videoPoster(key: VideoKey) {
  return appScreens[`voiceDemoPoster-${key.split('-')[1]}`];
}
