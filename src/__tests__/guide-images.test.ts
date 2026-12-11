import { describe, it, expect } from 'vitest';
import { GUIDES } from '@/data/guides';
import { GUIDE_IMAGES, GUIDE_IMAGE_STYLE } from '@/data/guide-images';

describe('guide header images', () => {
  it('every guide has an image brief (Arabic alt text and a prompt), and no brief is orphaned', () => {
    const slugs = GUIDES.map((g) => g.slug).sort();
    expect(Object.keys(GUIDE_IMAGES).sort()).toEqual(slugs);
    for (const [slug, b] of Object.entries(GUIDE_IMAGES)) {
      expect(b.altAr.length, slug).toBeGreaterThan(15);
      expect(b.altAr, slug).toMatch(/[؀-ۿ]/);
      expect(b.prompt.length, slug).toBeGreaterThan(60);
    }
  });

  it('the shared style forbids text, logos and identifiable faces', () => {
    expect(GUIDE_IMAGE_STYLE).toMatch(/No text/);
    expect(GUIDE_IMAGE_STYLE).toMatch(/logos/);
    expect(GUIDE_IMAGE_STYLE).toMatch(/No identifiable faces/);
  });
});
