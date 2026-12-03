export const dynamic = 'force-static';

import { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/seo/metadata';

/**
 * Heavy crawlers that send no search visitors: AI training scrapers and backlink-index bots.
 * Every request they make counts against the Vercel plan's limits (the deployment was paused
 * for exceeding them in Dec 2026). Search engines and AI *search* bots (OAI-SearchBot,
 * ChatGPT-User, PerplexityBot, Applebot) stay allowed because they can send visitors.
 */
const BLOCKED_BOTS = [
  'Bytespider',
  'CCBot',
  'GPTBot',
  'ClaudeBot',
  'anthropic-ai',
  'Google-Extended',
  'Amazonbot',
  'meta-externalagent',
  'FacebookBot',
  'Diffbot',
  'Omgilibot',
  'AhrefsBot',
  'MJ12bot',
  'DotBot',
  'PetalBot',
  'DataForSeoBot',
  'BLEXBot',
  'SeekportBot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: BLOCKED_BOTS, disallow: '/' },
      { userAgent: '*', allow: '/', disallow: ['/api/'] },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
