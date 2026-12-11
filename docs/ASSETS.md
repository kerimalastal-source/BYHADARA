# Asset register

Photographs downloaded 2026-09-22 from verified Unsplash photo pages, under the [Unsplash License](https://unsplash.com/license), which permits commercial website use and cropping. These are illustrative images, not BYHADARA-owned properties or projects.

| Local asset                            | Photographer | Source                                                    |
| -------------------------------------- | ------------ | --------------------------------------------------------- |
| `public/images/istanbul-bosphorus.jpg` | Kaan Kosemen | https://unsplash.com/photos/skyline-city-view-mm1bIXfNfaE |

HADARA Hospitality product photographs, copied from that company's website repository (`public/assets/products/`) and resized to 1400 px. They are Unsplash-licensed stock stand-ins chosen by the owner until real product photography exists; the Unsplash photo IDs are recorded in that repository:

| Local asset                                       | Unsplash photo ID |
| ------------------------------------------------- | ----------------- |
| `public/images/hospitality/rolled-towels.jpg`     | `0Qv4fUvlSrI`     |
| `public/images/hospitality/hotel-bath-sheet.jpg`  | `7GCHCT-y1HI`     |
| `public/images/hospitality/fitted-sheet.jpg`      | `lTrbjFd8Iwo`     |
| `public/images/hospitality/pillow-protector.jpg`  | `LFMNXcFd0SA`     |
| `public/images/hospitality/blackout-curtains.jpg` | `GbYmKICa4H4`     |

`public/images/hadara-mark.png` is the gold HADARA monogram used by both group companies, trimmed and resized from the HADARA Real Estate website repository. HADARA Real Estate project photographs are not stored here: they load from that company's own image host (`static.wixstatic.com`, allowed in `next.config.ts`), exactly as on hadararealestate.com.

Success partner logos in `public/images/partners/` (DTC, Faisal Holding, DAG Holding, WUJHA Development, Lotus, Studio Vertebra) are unmodified, byte-identical copies of `public/partners/` in the HADARA Real Estate website repository (`kerimalastal-source/-kinci_BYHADARA`, commit `7ab16cb`, where four of them were trimmed to the drawing), where the same partners are shown. The trimmed files carry a `-trim` suffix here because Next's image cache cannot be invalidated. The logos remain the property of their respective companies; keep `content/partners.ts` in sync with that site.

Insights and news visuals in `public/images/insights/` are unmodified copies of the project visuals on the HADARA Real Estate website repository (`kerimalastal-source/-kinci_BYHADARA`, `public/images/projects/`), taken there from the developers' own project catalogues. Each article credits the developer under its main image:

| Local asset                        | Source in that repository                 | Developer           |
| ---------------------------------- | ----------------------------------------- | ------------------- |
| `lotus-yasam-courtyard.jpg`        | `beylikduzu-living/courtyard-gardens.jpg` | Lotus Yapı Proje    |
| `lotus-yasam-garden-terrace.jpg`   | `beylikduzu-living/garden-terrace.jpg`    | Lotus Yapı Proje    |
| `lotus-yasam-living-room.jpg`      | `beylikduzu-living/living-room.jpg`       | Lotus Yapı Proje    |
| `diamond-marin-facade.jpg`         | `diamond-marin/facade.jpg`                | Yıltaş × Lotus Yapı |
| `diamond-marin-living-room.jpg`    | `diamond-marin/living-room.jpg`           | Yıltaş × Lotus Yapı |
| `diamond-marin-master-bedroom.jpg` | `diamond-marin/master-bedroom.jpg`        | Yıltaş × Lotus Yapı |

HADARA Real Estate imagery (2026-09-26, replacing an Unsplash office tower): the homepage panel uses `public/images/real-estate/lotus-manzara-villa.jpg`, an unmodified copy of `lotus-manzara-beylikduzu/villa-type-a.jpg` from the same repository (Lotus Manzara Beylikdüzü, visualisation by Lotus Yapı Proje), and the company page reuses `insights/lotus-yasam-courtyard.jpg`. Both are credited under the image as visualisations by Lotus Yapı Proje.

Since 2026-10-10 (owner: HADARA Real Estate developed only Marmara Haven Villa and markets the
other projects), the homepage panel and the company page use
`public/images/real-estate/marmara-haven-evening.jpg`, HADARA Real Estate's own photograph
`marmara-haven-villa/exterior-facade.jpg` from the İkinci BYHADARA repository (commit `849cbab`),
cropped to 1200×800 from y 480 and re-encoded (progressive JPEG q80). The company page's projects
are self-hosted (no Wix): the villa photo, `insights/lotus-yasam-street.jpg`,
`insights/diamond-marin-facade.jpg` and `public/images/real-estate/lotus-koru-2.jpg`, an
unmodified copy of `lotus-koru-2/landscaped-grounds.jpg` (visualisation by Lotus Yapı Proje). The
partner images are credited under the project grid. `lotus-manzara-villa.jpg` is no longer used.

Further insights visuals (2026-09-26), unmodified unless noted:

| Local asset                                | Source                                                                                                                                  | Credit shown                 |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| `lotus-yasam-street.jpg`                   | İkinci BYHADARA `beylikduzu-living/street-facade.jpg`                                                                                   | Lotus Yapı Proje             |
| `western-istanbul-villas.jpg`              | İkinci BYHADARA `lotus-manzara-guzelce/aerial-villas.jpg`, bottom 44 px (catalogue page number) cropped                                 | Lotus Yapı Proje             |
| `lotus-manzara-living-room.jpg`            | İkinci BYHADARA `lotus-manzara-beylikduzu/living-room.jpg`                                                                              | Lotus Yapı Proje             |
| `cadde-ispartakule-tower.jpg`              | İkinci BYHADARA `cadde-ispartakule/tower-park.jpg`                                                                                      | MH Grup İnşaat               |
| `hotel-guest-room.jpg`                     | HADARA Hospitality repository `products/hotel-blackout-curtains/2.jpg` (Unsplash `aI6Su7Mu9Ro`), left 120 px (desk card) cropped        | Unsplash                     |
| `hotel-bed-linen.jpg`                      | HADARA Hospitality repository `products/luxury-hotel-fitted-sheet-250-tc/2.jpg` (Unsplash `PPDtGDYC_S8`)                                | Unsplash                     |
| `hotel-bed-blanket.jpg`                    | HADARA Hospitality repository `products/luxury-hotel-bed-blanket/1.jpg` (Unsplash `8X5dbIEakwE`)                                        | Unsplash                     |
| `quilted-pillow-protector.jpg`             | HADARA Hospitality repository `products/waterproof-pillow-protector/2.jpg` (Unsplash `_0xZUyAz8j4`)                                     | Unsplash                     |
| `lotus-manzara-sea-view.jpg`               | İkinci BYHADARA `lotus-manzara-beylikduzu/aerial-sea-view.jpg`                                                                          | Lotus Yapı Proje             |
| `lotus-yasam-aerial.jpg`                   | İkinci BYHADARA `beylikduzu-living/aerial-view.jpg` (commit `72f6951`, 2026-09-29)                                                      | Lotus Yapı Proje             |
| `lotus-koru-1-sports-court.jpg`            | İkinci BYHADARA `lotus-koru-1/sports-court.jpg` (commit `3c3706b`, 2026-10-22)                                                          | Lotus Yapı Proje             |
| `lotus-koru-2-aerial.jpg`                  | İkinci BYHADARA `lotus-koru-2/residential-blocks.jpg` (commit `3c3706b`, 2026-10-22)                                                    | Lotus Yapı Proje             |
| `marmara-haven-villa-aerial.jpg`           | İkinci BYHADARA `marmara-haven-villa/drone.jpg` (commit `c48fc95`, 2026-11-23)                                                          | HADARA Real Estate           |
| `marmara-haven-villa-living-room.jpg`      | İkinci BYHADARA `marmara-haven-villa/living-sea.jpg` (commit `c48fc95`, 2026-11-23)                                                     | HADARA Real Estate           |
| `marmara-haven-villa-balcony-pool.jpg`     | İkinci BYHADARA `marmara-haven-villa/balcony-pool.jpg` (commit `c48fc95`, 2026-11-23)                                                   | HADARA Real Estate           |
| `lotus-sisli-towers.jpg`                   | İkinci BYHADARA `lotus-sisli/tower-night.jpg` (commit `b5f9480`, 2026-11-25)                                                            | Lotus Yapı Proje             |
| `lotus-sisli-living-room.jpg`              | İkinci BYHADARA `lotus-sisli/apartment-living.jpg` (commit `b5f9480`, 2026-11-25)                                                       | Lotus Yapı Proje             |
| `lotus-sisli-penthouse-terrace.jpg`        | İkinci BYHADARA `lotus-sisli/penthouse-terrace.jpg` (commit `b5f9480`, 2026-11-25)                                                      | Lotus Yapı Proje             |
| `sea-pearl-atakoy-coast.jpg`               | İkinci BYHADARA `sea-pearl-atakoy/dusk-coast.jpg` (commit `60b169b`, 2026-11-27; from the developer's folders)                          | Kuzu İnşaat                  |
| `sea-pearl-atakoy-gardens.jpg`             | İkinci BYHADARA `sea-pearl-atakoy/palace-gardens.jpg` (commit `60b169b`, 2026-11-27; from the developer's folders)                      | Kuzu İnşaat                  |
| `sea-pearl-atakoy-terrace.jpg`             | İkinci BYHADARA `sea-pearl-atakoy/terrace-sea.jpg` (commit `60b169b`, 2026-11-27; from the developer's folders)                         | Kuzu İnşaat                  |
| `buyukyali-pool-sea.jpg`                   | İkinci BYHADARA `buyukyali/pool-sea.jpg` (commit `a33107e`, 2026-11-30; from the developer's catalog and project page)                  | Özak GYO, Ziylan and Yenigün |
| `buyukyali-fisekhane-square.jpg`           | İkinci BYHADARA `buyukyali/fisekhane-square.jpg` (commit `a33107e`, 2026-11-30; from the developer's catalog and project page)          | Özak GYO, Ziylan and Yenigün |
| `buyukyali-loft-living.jpg`                | İkinci BYHADARA `buyukyali/loft-living.jpg` (commit `a33107e`, 2026-11-30; from the developer's catalog and project page)               | Özak GYO, Ziylan and Yenigün |
| `referans-besiktas-garden.jpg`             | İkinci BYHADARA `referans-besiktas/central-garden.jpg` (commit `8a080cd`, 2026-12-02; renders from the developer's site and catalogue)  | Kiler GYO                    |
| `referans-besiktas-pool.jpg`               | İkinci BYHADARA `referans-besiktas/ornamental-pool.jpg` (commit `8a080cd`, 2026-12-02; renders from the developer's site and catalogue) | Kiler GYO                    |
| `referans-besiktas-living-room.jpg`        | İkinci BYHADARA `referans-besiktas/living-room.jpg` (commit `8a080cd`, 2026-12-02; renders from the developer's site and catalogue)     | Kiler GYO                    |
| `vadi-panorama-valley.jpg`                 | İkinci BYHADARA `vadi-panorama/valley-panorama.jpg` (commit `039dd52`, 2026-12-04; Emlak Konut, Binbay and Enam visualisations)         | Emlak Konut, Binbay and Enam |
| `vadi-panorama-garden-terrace.jpg`         | İkinci BYHADARA `vadi-panorama/garden-terrace.jpg` (commit `039dd52`, 2026-12-04; Emlak Konut, Binbay and Enam visualisations)          | Emlak Konut, Binbay and Enam |
| `vadi-panorama-hamam.jpg`                  | İkinci BYHADARA `vadi-panorama/private-hamam.jpg` (commit `039dd52`, 2026-12-04; Emlak Konut, Binbay and Enam visualisations)           | Emlak Konut, Binbay and Enam |
| `casablu-vadi-valley-sea.jpg`              | İkinci BYHADARA `casablu-vadi/aerial-valley-sea.jpg` (commit `6bb1fbe`, 2026-12-02; from the developer's catalogue)                     | Mutlu İnşaat                 |
| `casablu-vadi-terrace.jpg`                 | İkinci BYHADARA `casablu-vadi/terrace-sunset.jpg` (commit `6bb1fbe`, 2026-12-02; from the developer's catalogue)                        | Mutlu İnşaat                 |
| `casablu-vadi-pool.jpg`                    | İkinci BYHADARA `casablu-vadi/indoor-pool.jpg` (commit `6bb1fbe`, 2026-12-02; from the developer's catalogue)                           | Mutlu İnşaat                 |
| `lotus-manzara-beylikduzu-sea.jpg`         | İkinci BYHADARA `lotus-manzara-beylikduzu/aerial-sea-view.jpg` (commit `6bb1fbe`, 2026-12-02; from the developer's page)                | Lotus Yapı Proje             |
| `lotus-manzara-beylikduzu-twin-villas.jpg` | İkinci BYHADARA `lotus-manzara-beylikduzu/twin-villas.jpg` (commit `6bb1fbe`, 2026-12-02; from the developer's page)                    | Lotus Yapı Proje             |
| `lotus-manzara-beylikduzu-living.jpg`      | İkinci BYHADARA `lotus-manzara-beylikduzu/living-room.jpg` (commit `6bb1fbe`, 2026-12-02; from the developer's page)                    | Lotus Yapı Proje             |
| `lotus-yali-from-sea.jpg`                  | İkinci BYHADARA `lotus-yali/view-from-sea.jpg` (commit `0b8e156`, 2026-11-13; from the developer's page)                                | Lotus Yapı Proje             |
| `lotus-yali-coast.jpg`                     | İkinci BYHADARA `lotus-yali/aerial-sea-view.jpg` (commit `0b8e156`, 2026-11-13; from the developer's page)                              | Lotus Yapı Proje             |
| `lotus-yali-site-plan.jpg`                 | İkinci BYHADARA `lotus-yali/site-plan.jpg` (commit `0b8e156`, 2026-11-13; from the developer's page)                                    | Lotus Yapı Proje             |

Hospitality guide visuals (2026-10-08), from the HADARA Hospitality repository's product photos
(`public/assets/products/`, commit `3709ecc`). They come from the owner's Drive photo set of
2026-10-07, whose sources are mixed and not verified as HADARA's own goods (some look generated),
so the articles credit them as illustrative. Checked at full size: no third-party branding.
Re-encoded as progressive JPEG q80.

| Local asset                   | Source                                                           | Credit shown                     |
| ----------------------------- | ---------------------------------------------------------------- | -------------------------------- |
| `hotel-linen-star-rating.jpg` | `satin-stripe-bed-linen-set/2.jpg`, left panel 975×650 from y 60 | Illustrative: HADARA Hospitality |
| `hotel-pillows.jpg`           | `goose-down-hotel-pillow/2.jpg`                                  | Illustrative: HADARA Hospitality |
| `spa-bathrobe.jpg`            | `bathrobe-towel-hanger-set/2.jpg`, 1254×836 from y 170           | Illustrative: HADARA Hospitality |
| `hotel-linen-samples.jpg`     | `satin-stripe-bed-linen-set/1.jpg`                               | Illustrative: HADARA Hospitality |

Guest room amenities guide (2026-11-24), unmodified copies from the HADARA Hospitality repository (commit `c80708f`), checked at full size: no third-party branding.

| Local asset                     | Source                                                                                                                                                                                                                        | Credit shown                                            |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| `hotel-amenity-tray.jpg`        | `public/assets/photos/3510f9_fd456c76b4e44f8689e5b09877a749f1.jpg` (the amenities collection image)                                                                                                                           | Illustrative: HADARA Hospitality                        |
| `hotel-shoe-shine-kit.jpg`      | `public/assets/products/guest-shoe-shine-kit/1.jpg`                                                                                                                                                                           | Illustrative: HADARA Hospitality                        |
| `hotel-robe-hooks.jpg`          | `public/assets/products/bathrobe-towel-hanger-set/1.jpg`                                                                                                                                                                      | Illustrative: HADARA Hospitality                        |
| `curtain-fabric-texture.jpg`    | `public/assets/products/hotel-blackout-curtains/5.jpg` (commit `7cf6513`; one of the owner's fabric selection photos of 2026-10-19)                                                                                           | Not credited separately (gallery of the curtains guide) |
| `hotel-white-bed-linen.jpg`     | `public/assets/photos/3510f9_4928cbc2283e42138f3bcf999e3c4faf.jpg` (commit `bbd0672`, 2026-12-01; from the former Wix site's photos)                                                                                          | Illustrative: HADARA Hospitality                        |
| `hotel-towels-vanity.jpg`       | `public/assets/photos/3510f9_64e4d5bf01d347bba5b26b2e14db43c0.jpg` (the towels collection image) (commit `bbd0672`, 2026-12-01; from the former Wix site's photos)                                                            | Illustrative: HADARA Hospitality                        |
| `white-cotton-sheets.jpg`       | `public/assets/photos/3510f9_3323b58ffec74a19b29be890fbf9b061.jpg` (commit `bbd0672`, 2026-12-01; from the former Wix site's photos)                                                                                          | Illustrative: HADARA Hospitality                        |
| `hotel-waffle-robe-detail.jpg`  | `public/assets/products/pique-hotel-bathrobe/1.jpg` (commit `4efc783`, 2026-12-03)                                                                                                                                            | Illustrative: HADARA Hospitality                        |
| `hotel-robe-towel-set.jpg`      | `public/assets/products/pique-hotel-bathrobe/2.jpg` (commit `4efc783`; the bath mat's footprint pattern is generic)                                                                                                           | Illustrative: HADARA Hospitality                        |
| `hotel-robe-hook.jpg`           | `public/assets/products/bathrobe-towel-hanger-set/3.jpg` (commit `4efc783`)                                                                                                                                                   | Illustrative: HADARA Hospitality                        |
| `hotel-pool-towels-striped.jpg` | `public/assets/photos/3510f9_792b5c788b1d45a0b9577cfdd596b20e.jpg` (commit `24d8665`, 2026-12-08; the hotel pool towel product photos)                                                                                        | Illustrative: HADARA Hospitality                        |
| `hotel-pool-towels-rolled.jpg`  | `public/assets/photos/3510f9_976a76c5299e4bbfa7dced432b5289e0.jpg` (commit `24d8665`, 2026-12-08; the hotel pool towel product photos); also the Hotel Pool Towel card under the article                                      | Illustrative: HADARA Hospitality                        |
| `hotel-pool-towel-lounger.jpg`  | `public/assets/photos/3510f9_bff24c63f0a2438e83cc812463bb60c0.jpg` (commit `24d8665`, 2026-12-08; the hotel pool towel product photos). The product's main photo (`3510f9_c9046897….jpg`) was not used: a branded rubber duck | Illustrative: HADARA Hospitality                        |

The private label guide (2026-12-10) reuses `insights/hotel-towels-vanity.jpg`, `insights/hotel-amenity-tray.jpg` and `insights/hotel-robe-hooks.jpg`; the images of HADARA Hospitality's own branding guide were not used, as they show a redrawn HADARA logo or monogram.

The curtains guide (2026-11-26) uses `hospitality/blackout-curtains.jpg` (the same Unsplash photo as that guide's hero, credited Unsplash) and reuses `insights/hotel-guest-room.jpg`. Its inline photo `how-we-work/selection-1.jpg` was not used: the sample books show third-party fabric brand names. The guide's own hero on that site (`3510f9_8adcef9e….jpg`) was not used: it shows an approximate HADARA logo on the products, not the official monogram.

Articles also reuse `istanbul-bosphorus.jpg`, `hospitality/fitted-sheet.jpg` and `hospitality/hotel-bath-sheet.jpg`. The Unsplash IDs follow the mapping in the HADARA Hospitality repository's CLAUDE.md.

`diamond-marin/aerial-sea-view.jpg` in that repository was not used: its lower corner carries what looks like an AI image tool's watermark.

`istanbul-bosphorus.jpg` is cropped to 2200×1300 (bottom 350 px removed) so that third-party developer signage and a construction site in the original frame are not shown.

Images are hosted locally and served with Next Image sizing, AVIF/WebP support and reserved dimensions. Original downloaded assets retained for future crops.

Related products under articles (2026-11-22, `content/related.ts`): `public/images/related/<slug>.jpg`, unmodified copies of each product's `main` image in the HADARA Hospitality repository (commit `7d62c32`): `hotel-bath-towel` (`assets/photos/3510f9_383c86f6….jpg`), `hotel-hand-towel` (`3510f9_f5a729c9….jpg`), `hotel-spa-towel` (`3510f9_9408505d….jpg`), `hotel-duvet-cover` (`3510f9_b8f104a0….jpg`), `waterproof-mattress-protector` (`3510f9_1b16cf47….jpg`), `luxury-hotel-slippers` (`3510f9_956e8bf2….jpg`), and `assets/products/<slug>/1.jpg` for `satin-stripe-bed-linen-set`, `goose-down-hotel-duvet` and `goose-down-hotel-pillow`. The two bathrobe photos were not used (embroidered emblems; a hanger tag). Bath sheet, fitted sheet, pillow protector and blackout curtain reuse the images already in `public/images/hospitality/`, and the four projects reuse their existing images. Added 2026-12-09: `related/lotus-manzara-beylikduzu.jpg`, an unmodified copy of `lotus-manzara-beylikduzu/aerial-render.jpg` in İkinci BYHADARA (commit `6bb1fbe`; the cover image `villas-entrance.jpg` was not used, as it carries the developer's sign). Added 2026-12-07: `related/casablu-vadi.jpg`, an unmodified copy of the project's cover image in İkinci BYHADARA (`casablu-vadi/blocks-aerial.jpg`, commit `6bb1fbe`; developer visualisation, no third-party branding). Added 2026-12-04: `related/vadi-panorama.jpg`, `related/mesa-yenikent.jpg` and `related/gokturk-kemer-evleri.jpg`, unmodified copies of the projects' cover images in İkinci BYHADARA (`vadi-panorama/aerial-site.jpg`, `mesa-yenikent/cover-park.jpg`, `gokturk-kemer-evleri/pond-blocks.jpg`, commit `039dd52`; developer visualisations, no third-party branding). Added 2026-12-03: `related/pique-hotel-bathrobe.jpg`, an unmodified copy of the product's `main` image (`assets/products/pique-hotel-bathrobe/1.jpg`, HADARA Hospitality commit `4efc783`); `pique-hotel-bathrobe/3.jpg` was not used (faint embroidered letters on the robe). Added 2026-11-27: `related/hayat-flora.jpg`, an unmodified copy of the project's cover image in İkinci BYHADARA (`hayat-flora/aerial-sea.jpg`, commit `60b169b`); Sea Pearl Ataköy's card reuses `insights/sea-pearl-atakoy-coast.jpg`. Added 2026-11-26: `related/decorative-cushion.jpg` and `related/hotel-upholstery-fabric.jpg`, unmodified copies of each product's `main` image (`assets/products/<slug>/1.jpg`, HADARA Hospitality commit `7cf6513`). Added 2026-11-25: `related/referans-besiktas.jpg` and `related/buyukyali.jpg`, unmodified copies of the projects' cover images in İkinci BYHADARA (`referans-besiktas/aerial-sea-view.jpg`, `buyukyali/sea-skyline.jpg`, commit `b5f9480`; developer visualisations, no third-party branding); Lotus Şişli's card reuses `insights/lotus-sisli-towers.jpg`. Added 2026-11-24: `related/guest-dental-kit.jpg`, `guest-sewing-kit.jpg` and `guest-shower-cap.jpg`, unmodified copies of each product's `main` image (`assets/products/<slug>/1.jpg`, HADARA Hospitality commit `c80708f`). Added 2026-11-23: `related/lotus-yali.jpg` and `related/lotus-manzara-guzelce.jpg`, unmodified copies of the projects' cover images in İkinci BYHADARA (`lotus-yali/sunset-aerial.jpg`, `lotus-manzara-guzelce/villa-exterior.jpg`, commit `c48fc95`; visualisations by Lotus Yapı Proje, no third-party branding). The Marmara Haven Villa photographs above are HADARA Real Estate's own (the owner's photo set of 2026-10-10).

Typography: Inter, installed via Fontsource and served locally (SIL Open Font License, included in its package). Arabic text uses **Thmanyah Sans** (thmanyah), five weights in `public/fonts/thmanyah/thmanyahsans-{Light,Regular,Medium,Bold,Black}.woff2`, copied unchanged from the HADARA Hospitality repository (`public/assets/fonts/thmanyah/`, same SHA-256, checked by `tests/content.test.ts`). Licence: written permission from thmanyah support, ticket 504537, 2026-11-20, in reply to the owner's request from info@byhadara.com for BYHADARA Group naming byhadara.com, hadararealestate.com and hadarahospitality.com: the files may be hosted on our server and used to display our sites' text without further approval, as long as use stays on our sites and the files are not offered for download or redistribution. Never modify, subset or rename them. A screenshot of the reply is in the HADARA Hospitality repository, `private/licenses/thmanyah-permission-2026-11-20.png`. IBM Plex Sans Arabic (used until 2026-11-20) was removed. Brand wordmark is a replaceable text treatment, not an asserted official logo. Favicon is an original simple H monogram; `public/apple-touch-icon.png`, `public/icon-192.png` and `public/icon-512.png` are full-bleed PNG renders of the same monogram.

Share images `public/og/byhadara-{en,ar,tr}.jpg` (1200×630) are original compositions of the cropped `istanbul-bosphorus.jpg` photograph with the text wordmark and a localized tagline set in Inter and IBM Plex Sans Arabic.

No third-party analytics, advertising trackers or remote font requests are included. Turnstile is only loaded if online inquiries are fully configured and enabled.

The Lotus Koru 1 and 2 article (2026-10-22) reuses `public/images/real-estate/lotus-koru-2.jpg` as
its main image.
