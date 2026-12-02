import type { NextConfig } from 'next';
import { allLocales, locales } from './content/locales';
const config: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    // Project photography published by HADARA Real Estate on its own website.
    remotePatterns: [
      { protocol: 'https', hostname: 'static.wixstatic.com', pathname: '/media/**' },
    ],
  },
  // Addresses of the old Wix site that Google still crawls (Search Console, 2026-10-08), sent
  // permanently to the closest page here, or to the project's page on the real estate website.
  async redirects() {
    const guide = (slug: string) => `/en/insights/${slug}`;
    const realEstate = 'https://www.hadararealestate.com';
    const villa = `${realEstate}/projects/marmara-haven-villa`;
    // Old Wix addresses that lead to the real estate site carry their own campaign, so that site
    // counts these visitors from old search results apart from links on this site.
    const tagged = (destination: string) =>
      destination.startsWith(realEstate)
        ? `${destination}?utm_source=byhadara&utm_medium=referral&utm_campaign=old-wix-redirect`
        : destination;
    const to = (source: string, destination: string) => ({
      source,
      destination: tagged(destination),
      permanent: true,
    });
    // Turkish addresses lead to English while Turkish is switched off (content/locales.ts).
    const tr = locales.includes('tr') ? 'tr' : 'en';
    const off = allLocales.filter((l) => !locales.includes(l));
    return [
      // The bare domain opens English. Done here rather than only in app/(entry) so the address's
      // query (campaign tags of a link in a bio or a post) reaches /en with it.
      to('/', '/en'),
      to('/post/why-invest-in-real-estate-in-turkey', guide('buying-property-in-turkiye')),
      to('/post/property-taxes-and-fees-in-turkey', guide('buying-property-in-turkiye')),
      to(
        '/post/common-mistakes-foreigners-make-when-buying-property-in-turkey',
        guide('buying-property-in-turkiye'),
      ),
      to(
        '/post/turkish-citizenship-by-real-estate-investmenta-complete-guide-for-foreign-investorsintroduction',
        guide('turkish-citizenship-through-real-estate'),
      ),
      to(
        '/post/best-areas-to-buy-property-in-istanbul',
        guide('western-istanbul-beylikduzu-buyukcekmece'),
      ),
      to(
        '/en-us/post/best-areas-to-buy-property-in-istanbul',
        guide('western-istanbul-beylikduzu-buyukcekmece'),
      ),
      to('/post/real-estate-market-in-turkey', '/en/markets/turkiye'),
      to('/post/cost-of-living-in-turkey', '/en/markets/turkiye'),
      to('/post/living-in-istanbul', '/en/markets/turkiye'),
      to('/post/:slug*', '/en/insights'),
      to('/blog/:slug*', '/en/insights'),
      to('/tr/blog/:slug*', `/${tr}/insights`),
      to('/blank-2', '/en'),
      to('/projects/marmara-haven-villa', villa),
      to('/projects-1/Marmarahavenvilla', villa),
      to('/ru-ru/marmarahaven', villa),
      to('/projects/lotus-koru-1', `${realEstate}/projects/lotus-koru-1`),
      to('/projects/lotus-koru-2', `${realEstate}/projects/lotus-koru-2`),
      to('/projects/:slug*', '/en/businesses/real-estate'),
      to('/projects-1/:slug*', '/en/businesses/real-estate'),
      // Pages of the former Wix site still reported by Search Console on 2026-10-08.
      to('/marmarahaven', villa),
      to('/tr/marmarahaven', villa),
      to('/beylikduzuliving', `${realEstate}/projects/beylikduzu-living`),
      to('/ru-ru/beylikduzuliving', `${realEstate}/projects/beylikduzu-living`),
      to('/tr/beylikduzuliving', `/${tr}/insights/lotus-yasam-launch`),
      to('/aboutus', '/en/about'),
      to('/tr/aboutus', `/${tr}/about`),
      to('/contactus', '/en/contact'),
      to('/tr/contactus', `/${tr}/contact`),
      to('/faq', `${realEstate}/faq`),
      to('/tr/faq', `${realEstate}/faq`),
      to('/tr/post/:slug*', `/${tr}/insights`),
      // More Wix pages that Search Console reported as 404 on 2026-10-20.
      to('/letsconnect', '/en/contact'),
      to('/tr/letsconnect', `/${tr}/contact`),
      to('/iletisim-1', `/${tr}/contact`),
      to('/about', '/en/about'),
      to('/consultation', '/en/inquiries/investment'),
      to('/tr/consultation', `/${tr}/inquiries/investment`),
      to('/live-investinturkey', '/en/markets/turkiye'),
      to('/tr/live-investinturkey', `/${tr}/markets/turkiye`),
      to('/ru-ru/live-investinturkey', '/en/markets/turkiye'),
      to('/tr/turkishcitizenship', `/${tr}/insights/turkish-citizenship-through-real-estate`),
      to(
        '/ru-ru/propertyresidencepermitinturkey',
        guide('turkish-citizenship-through-real-estate'),
      ),
      // Crawled-not-indexed drilldown of 2026-12-02: the English copy of the same Wix page.
      to('/propertyresidencepermitinturkey', guide('turkish-citizenship-through-real-estate')),
      to(
        '/ar-sa/propertyresidencepermitinturkey',
        '/ar/insights/turkish-citizenship-through-real-estate',
      ),
      to(
        '/tr/propertyresidencepermitinturkey',
        `/${tr}/insights/turkish-citizenship-through-real-estate`,
      ),
      to('/tr/projects/lotus-koru-1', `${realEstate}/projects/lotus-koru-1`),
      to('/tr/projects/lotus-koru-2', `${realEstate}/projects/lotus-koru-2`),
      to('/tr/projects/:slug*', `/${tr}/businesses/real-estate`),
      to('/projects1', '/en/businesses/real-estate'),
      to('/service-page/:slug*', '/en/businesses/real-estate'),
      to('/accessibility-statement', '/en'),
      to('/tr/accessibility-statement', `/${tr}`),
      to('/2025/:path*', '/en'),
      // Two more Wix pages listed in the Coverage export of 2026-10-23.
      to('/s-projects-side-by-side', '/en/businesses/real-estate'),
      to('/book-online', '/en/contact'),
      // From the performance export of 2026-10-23 (impressions on Wix addresses).
      to('/turkishcitizenship', guide('turkish-citizenship-through-real-estate')),
      to('/ru-ru/projects/yasam-beylikduzu', `${realEstate}/projects/beylikduzu-living`),
      // From the performance export of 2026-11-22.
      to('/privacy-policy', '/en/privacy'),
      to('/tr/privacy-policy', `/${tr}/privacy`),
      to('/ru-ru/projects/marmara-haven-villa', villa),
      to('/ar-sa/projects/marmara-haven-villa', `${realEstate}/ar/projects/marmara-haven-villa`),
      // Both Arabic posts were about residence and citizenship through real estate.
      to('/ar-sa/post/:slug*', '/ar/insights/turkish-citizenship-through-real-estate'),
      to('/ru-ru/turkishcitizenship', guide('turkish-citizenship-through-real-estate')),
      // The old Wix site's Russian, English and Arabic copies of its pages (Coverage, 2026-11-22).
      ...(
        [
          ['ru-ru', 'en'],
          ['en-us', 'en'],
          ['ar-sa', 'ar'],
        ] as const
      ).flatMap(([wix, lang]) => [
        to(`/${wix}/aboutus`, `/${lang}/about`),
        to(`/${wix}/contactus`, `/${lang}/contact`),
        to(`/${wix}/consultation`, `/${lang}/inquiries/investment`),
        to(`/${wix}/privacy-policy`, `/${lang}/privacy`),
        to(`/${wix}/blog`, `/${lang}/insights`),
        to(`/${wix}/faq`, `${realEstate}${lang === 'ar' ? '/ar' : ''}/faq`),
        to(`/${wix}/projects/lotus-koru-1`, `${realEstate}/projects/lotus-koru-1`),
        to(`/${wix}/projects/lotus-koru-2`, `${realEstate}/projects/lotus-koru-2`),
        to(`/${wix}/projects/:slug*`, `/${lang}/businesses/real-estate`),
      ]),
      to('/ru-ru/:path*', '/en'),
      to('/en-us/:path*', '/en'),
      to('/ar-sa/:path*', '/ar'),
      // A switched-off language keeps its content but its pages open in English, temporarily.
      ...off.flatMap((l) => [
        { source: `/${l}`, destination: '/en', permanent: false },
        { source: `/${l}/:path*`, destination: '/en/:path*', permanent: false },
      ]),
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          {
            key: 'Content-Security-Policy',
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests",
          },
        ],
      },
    ];
  },
};
export default config;
