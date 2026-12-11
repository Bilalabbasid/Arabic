import fs from 'node:fs';
import path from 'node:path';
import { GUIDE_IMAGES, GUIDE_IMAGE_WIDTH, GUIDE_IMAGE_HEIGHT } from '@/data/guide-images';
import { SITE_URL } from '@/lib/seo/metadata';

export interface GuideImage {
  src: string;
  absoluteUrl: string;
  width: number;
  height: number;
  alt: string;
}

/**
 * The guide's header image, or null when public/images/guides/{slug}.webp has not been added yet.
 * Runs at build time (static export), so a page never points at an image that does not exist.
 */
export function getGuideImage(slug: string, fallbackAlt: string): GuideImage | null {
  const file = path.join(process.cwd(), 'public', 'images', 'guides', `${slug}.webp`);
  if (!fs.existsSync(file)) return null;
  const src = `/images/guides/${slug}.webp`;
  return {
    src,
    absoluteUrl: `${SITE_URL}${src}`,
    width: GUIDE_IMAGE_WIDTH,
    height: GUIDE_IMAGE_HEIGHT,
    alt: GUIDE_IMAGES[slug]?.altAr ?? fallbackAlt,
  };
}
