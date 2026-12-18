import udayHeroPortrait from '../assets/portraits/uday-hero.jpg';
import udayAboutPortrait from '../assets/portraits/uday-about.jpg';
import xpertAdviceHubHome from '../assets/projects/xpertadvicehub-home.webp';

export interface PortraitAsset {
  src: string | null;
  alt: string;
  objectPosition: string;
  aspectClass: string;
  placeholderLabel: string;
}

/**
 * Centralized photography & project media registry.
 * Replace or add new portrait / project screenshot imports here to update the portfolio globally.
 */
export const mediaRegistry = {
  portraits: {
    heroEditorial: {
      src: udayHeroPortrait,
      alt: 'Studio monochrome formal portrait of Uday wearing a tailored suit and tie',
      objectPosition: 'center 22%',
      aspectClass: 'aspect-[4/5]',
      placeholderLabel: 'Hero Editorial Portrait (uday-hero.jpg)',
    } satisfies PortraitAsset,
    aboutCreative: {
      src: udayAboutPortrait,
      alt: 'Studio monochrome portrait of Uday in casual dark crew-neck attire',
      objectPosition: 'center 25%',
      aspectClass: 'aspect-[3/2]',
      placeholderLabel: 'About Studio Portrait (uday-about.jpg)',
    } satisfies PortraitAsset,
    fullBody: {
      src: null,
      alt: 'Full-body portrait of Uday (placeholder slot)',
      objectPosition: 'center center',
      aspectClass: 'aspect-[3/4]',
      placeholderLabel: 'Optional Full-Body Portrait Slot — add image in src/data/media.ts',
    } satisfies PortraitAsset,
    headshot: {
      src: udayHeroPortrait,
      alt: 'Professional headshot of Uday',
      objectPosition: 'center 18%',
      aspectClass: 'aspect-square',
      placeholderLabel: 'Professional Headshot',
    } satisfies PortraitAsset,
  },
  /**
   * Optional verified screenshot overrides per project ID.
   * Keep null until real project screenshots are placed in src/assets/projects/.
   */
  projectScreenshots: {
    xpertadvicehub: xpertAdviceHubHome as string | null,
    shopsphere: null as string | null,
    ecointellect: null as string | null,
    'virtual-assistant': null as string | null,
    'animated-portfolio': null as string | null,
    'spotify-backend-clone': null as string | null,
    'youtube-clone': null as string | null,
  },
};

