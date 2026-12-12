@AGENTS.md

# BYHADARA Group — project context

Corporate website of BYHADARA Group (Istanbul), the parent group of HADARA Real Estate and
HADARA Hospitality. The owner communicates in Arabic; reply to them in Arabic and keep this
file's prose in English so it stays easy to scan. Last updated 2026-12-12.

## Standing instructions from the owner

- **The site's purpose** (owner, 2026-11-22): BYHADARA Group is the parent wing of a premium,
  institutional, coherent group with three wings: the group on top, HADARA Real Estate and HADARA
  Hospitality side by side below it. This site exists **to strengthen the two companies**: bring
  them visitors, potential clients and leads, and send every reader on to the right project or
  product page on their sites (tagged links, related cards, calls to action). Content alternates
  between the two fields (real estate one day, hospitality the next), and every topic, image and
  sentence must match a premium group's standard: calm, confident, factual, never cheap or
  generic. Judge every change by whether it helps the companies win visitors and clients while
  keeping the group's image.
- **Always merge and deploy yourself** (asked explicitly: «ادمج وانشر انت دايما»). Flow: commit on
  the session branch → push → open a PR to `main` → wait for the `validate` check to pass → merge
  with a merge commit → Vercel deploys `main` automatically. Then fast-forward the branch to
  `origin/main` and push it so the branch is not left behind. Tell the owner in Arabic what
  changed and anything they must do.
- The site should feel like a **calm, restrained holding-group site**: little text, clear
  gestures, details left to the subsidiary websites. No defensive disclaimers on visible pages
  ("not a BYHADARA property", "objectives rather than claims"…): they live in the Terms; visible
  copy states facts confidently and names the two companies. The two companies must stay prominent on the
  homepage.
- Never invent facts. Company facts, projects, products and partners come from the group
  companies' own websites/repos (see "Sister sites"). Ask the owner for anything else.
- **Scope** (owner, 2026-10-10): work only on this site (byhadara.com). The sister sites
  (HADARA Real Estate, HADARA Hospitality) have their own sessions: read their repos for facts,
  never change them. When they need a matching change, tell the owner and, if useful, give them
  a ready prompt for that site's session.
- **Mobile first** (owner, 2026-09-26): design and check every change on phones (320–430 px)
  first, then tablets (768–1180 px, portrait and landscape), then desktop. A change that is fine on
  desktop but poor on a phone is not done. The browser test "phones and tablets" checks no
  sideways scroll, tap targets ≥24 px in header/footer and a reachable Contact at 8 widths.

## Where things live

- **Repo**: `kerimalastal-source/BYHADARA` (public). Next.js 16.3.5 App Router, React 19.3,
  TypeScript, custom CSS (`styles/globals.css`), zod, pnpm 11.19. Read
  `node_modules/next/dist/docs/` before using Next APIs (see AGENTS.md).
- **Live**: https://www.byhadara.com is the Vercel primary domain; `byhadara.com` 308-redirects
  to it (DNS on Cloudflare since 2026-10-24, see "Domain, DNS and email"). Also https://byhadara.vercel.app. Vercel project `byhadara`
  (`prj_bVxa8wH2w0Lo9KKyaRzgMvzFXIza`) in team `hadara1` (`team_QsY1Po5NrdwjnNTD0wqYTrNc`). The
  session's Vercel connector gets 403 on this team (it only sees `hadarahospitality`), so env vars
  and deployments of `byhadara` are handled by the owner in the Vercel dashboard. Preview
  deployments are off for `claude/**` branches (`vercel.json`, `git.deploymentEnabled`, owner's
  choice 2026-09-28, to save the daily build limit); other branches still get
  `byhadara-git-<branch>-hadara1.vercel.app`.
- **Locales**: `en`, `ar` (RTL) and `tr` published; 17 routes × 3 = 51 pages plus 3 per published
  article, all static. `/` 308-redirects to `/en`. **Turkish was switched off from 2026-10-10
  to 2026-11-22** and is back at the owner's request («نعم رجّع التركي»), after the third Search
  Console export showed Google dropping the redirected Turkish pages while they still brought
  most clicks. `content/locales.ts` keeps the switch: `allLocales` (every written language) and
  `locales` (published), which drives static params, the language links, the sitemap, hreflang
  and visitor tracking; a language left out of `locales` keeps its copy and `next.config.ts`
  sends `/xx/…` to English with a temporary 307.
- **Key files**
  - `content/site.ts`: all EN/AR/TR copy (one dictionary per locale; unit tests require identical
    keys), `site` (origin, company URLs, contact email/phone).
  - `content/seo.ts`: search title/description per route and locale.
  - `content/companies.ts`: company website URLs and the showcased projects/products.
  - `content/partners.ts`: success partner logos (homepage).
  - `content/countries.ts`: calling codes for all 245 countries/territories (contact form).
  - `content/forms.ts`: contact form labels and messages.
  - `components/Site.tsx` (home, company panels, partners, breadcrumb, hero…),
    `components/Pages.tsx` (all other pages), `components/ContactForm.tsx`.
  - `lib/seo.ts`: metadata, breadcrumbs (shared by the visible trail and JSON-LD), structured
    data. `lib/inquiry-*` + `app/api/inquiries/route.ts`: contact form delivery.
  - `lib/visits.ts` + `app/api/visit/route.ts` + `components/VisitTracker.tsx`: anonymous visitor
    tracking; `lib/telegram.ts`, `lib/db.ts` (Neon); `lib/http.ts`: helpers shared by both APIs.
  - `docs/ASSETS.md`: provenance of every image; update it whenever an image is added.

## Group, brand and sister sites

- Legal entity (provided by the owner): **Hadara Investment İnşaat Sanayi ve Ticaret Anonim
  Şirketi**, Istanbul (`site.legalName`): data controller in the privacy notice, operator in the
  terms, `legalName` in the Organization JSON-LD.
- Arabic names: group «مجموعة باي حضارة», companies «حضارة العقارية» and «حضارة للضيافة».
- Typography (owner's choice, 2026-09-26): Inter, with light headings (h1–h3 weight 300,
  letter-spacing -0.035em; small labels keep their weights). **Arabic: Thmanyah Sans** since
  2026-11-20 (owner's request, as on HADARA Hospitality; it replaced IBM Plex Sans Arabic). Licence:
  written permission from thmanyah, **ticket 504537** (2026-11-20, reply to the owner's request
  from info@byhadara.com naming all three group sites): the files may be hosted on our server and
  used to display our text with no further approval, as long as use stays on our sites and the
  files are not offered for download or redistribution. Never modify, subset or rename them (a
  test checks their SHA-256). Files: `public/fonts/thmanyah/thmanyahsans-*.woff2` (300, 400, 500,
  700, 900; no 600, so 600 shows as 700); `@font-face` in `styles/globals.css` with an Arabic-only
  `unicode-range`, so Latin text keeps Inter/Arial; Arabic pages preload the Regular file
  (`preload()` in `app/[locale]/layout.tsx`). It reads a little larger than IBM Plex: the Arabic
  hero text takes one more line on phones.
- Brand: parent is navy `#14283d` with the text wordmark "BYHADARA. GROUP" (no official logo yet);
  owner's rule (2026-09-26): the wordmark (`components/Brand.tsx`) is never translated, always in
  Inter, reads left to right, and sits at the far left of the header and footer in every locale,
  Arabic included; only the rest of the header/footer mirrors in RTL (a browser test checks it);
  both companies share the gold H monogram (`public/images/hadara-mark.png`, gold `#c5a35d`,
  gold text on light backgrounds `#80632a` for contrast).
  The monogram reads **"HE": HADARA (the company) + EMİROĞLU (the owner's family name)**,
  stated by the owner on 2026-10-16; official files: `logo-light.png`/`logo-dark.png` on the real
  estate site, `hadara-logo-gold.png`/`-black.png` on the hospitality site. Never redraw it.
- **HADARA Real Estate**: https://www.hadararealestate.com (repo
  `kerimalastal-source/hadararealestate`, Next.js; pages `/{en|ar|tr}/projects/{slug}`). Founded
  2014 in Istanbul. **Its role, stated by the owner on 2026-10-10: it developed only Marmara Haven
  Villa; every other project (Lotus Yaşam, Lotus Koru 1/2, Diamond Marin…) is developed by other
  companies and HADARA Real Estate is their marketing partner.** Wording everywhere: "real estate
  development & marketing partner" («التطوير والتسويق العقاري», "Gayrimenkul Geliştirme ve
  Pazarlama"); never call it the developer of partner projects, and keep project cards tagged
  "Own development" / "Marketing partner". The partner projects are the other listings on the
  real estate site (25 on 2026-11-22; Lotus İstanbul and Lotus Koru 1 are sold out).
- **İkinci BYHADARA** (`kerimalastal-source/-kinci_BYHADARA`, Vite): the real estate site being
  built. Source of the six success partner logos (`public/partners/`), copied byte-identical.
  Since 2026-10-15 (owner: «مش متساوي») the homepage row matches that site's 2026-10-13 fix:
  logos trimmed to the drawing (`-trim` files), `partnerLogoSize()` in `content/partners.ts`
  gives each about the same area (max 64 px high, 168 px wide), one `space-between` row on
  desktop, 3 columns at ≤1000 px, 2 columns at 82% at ≤640 px. A new logo: trim it and record
  its file size.
- **HADARA Hospitality**: https://www.hadarahospitality.com (repo
  `kerimalastal-source/hadarahospitality`, Astro). Locales en (unprefixed), ar, fr, ru — no
  Turkish, so Turkish visitors are linked to English. Supplies hotel textiles to 3★–5★ hotels in
  the GCC and Europe. Its product photos are Unsplash stand-ins (IDs in its CLAUDE.md).
- Sister repos are public: clone read-only into `/home/user/kerimalastal-source/` when needed.
- Since 2026-09-27 `www.hadararealestate.com` is served by the İkinci BYHADARA site (Vercel
  project `kinci-byhadara`): English without a prefix, `/ar`, `/fr`, `/ru`, `/fa`, no Turkish.
  Its `vercel.json` redirects the old `/en/…` and `/tr/…` addresses (and the old slugs
  `lotus-yasam` → `beylikduzu-living`, `lotus-koru` → `lotus-koru-1`), so `companyUrl()` links
  still work; new links should use the new addresses directly.

## Domain, DNS and email (moved from Wix to Cloudflare on 2026-10-24)

- Done by the owner with the HADARA Hospitality session (documented in that repo's CLAUDE.md,
  PR #313, section "DNS of byhadara.com moved from Wix to Cloudflare"; this site's session only
  records it and never changes DNS or Wix). Registrar: **Natro** (Wix only ran the DNS on
  `ns8/ns9.wixdns.net`); renewal about 116 days after 2026-10-24. DNS: **Cloudflare Free**, same
  account as hadarahospitality.com (info@byhadara.com), nameservers `dorthy.ns.cloudflare.com` and
  `salvador.ns.cloudflare.com`, Active.
- 14 records, **all DNS only, never Proxied** (a proxy breaks Vercel and mail): A `@` 216.198.79.1
  and CNAME `www` → `38d5884160afbef0.vercel-dns-017.com` (Vercel), 5 Google MX, SPF
  `v=spf1 include:_spf.google.com ~all`, 3 `google-site-verification` TXT (Search Console's Domain
  property depends on them: never remove them), and Resend's `resend._domainkey` TXT with CNAMEs
  `rsend` → `rsend-apne1.forge.rmta.net` and `send` → `send.forge.rmta.net` (the contact form's
  mail; if delivery fails, check these first). Cloudflare's import proxied A and `www` and missed
  `rsend` and `send`; both were fixed by hand. Google mail DKIM `google._domainkey` (2048-bit,
  authentication started) and `_dmarc` `v=DMARC1; p=none;` were added.
- Checked by that session: the site opens on both hosts, and a mail from info@byhadara.com
  ("BYHADARA Group") arrived in an inbox, mailed-by and signed-by byhadara.com. Confirmed by the
  owner on 2026-10-24: mail sent to info@ arrives, and a contact form request arrived from
  `website@byhadara.com`, mailed-by `rsend.byhadara.com`, signed-by byhadara.com, TLS. Google Workspace billing for info@ moved from Wix to Google (yearly,
  renews 8 January 2027); the owner may still need to add a card and review reseller access.
- Next: a reminder on 2026-10-31 (hospitality session) raises `_dmarc` to `p=quarantine` after a
  header check shows SPF, DKIM and DMARC all PASS. Do not cancel any Wix plan (İşletme renews
  16 December 2026) or delete the old Wix zone without the owner's explicit word.

- **LinkedIn** (2026-10-15): company page "BYHADARA Group" created by the owner,
  `site.linkedin` = `https://www.linkedin.com/company/146747112/` (the numeric address always
  works; swap in the vanity address if the owner confirms it). Linked from the footer of every
  page (`.footer-social`), the contact page's direct contact list and the Organization JSON-LD
  (`sameAs`). The owner was given ready prompts for the two sister-site sessions to link this page
  from their own sites.

- **Visits sent to the group sites** (owner's request 2026-11-22, first for the real estate site,
  then the same for HADARA Hospitality, so each site can count visitors from this one and see
  which page sent them; hospitality's `src/lib/attribution.ts` reads them as a `referral` from
  `byhadara` with the campaign, and reads a source without a medium as paid): every link passes
  through `referral(url, campaign)` in `content/companies.ts`, which adds
  `utm_source=byhadara&utm_medium=referral&utm_campaign=<place>` (with `&` after an existing
  query). Places: `businesses` (company page: hero link, showcase cards, visit band, design
  button), `article-<slug>` (related cards and the article's button), `company-links` (contact
  page), `thank-you` (thank-you page); the home page, header and footer have no direct links.
  Old Wix redirects to that site (`next.config.ts`) carry `utm_campaign=old-wix-redirect`.
  **Never `utm_medium=paid`** (that site counts it as ads). Links to the two group sites use
  `rel="noopener"` only (`newTabLink()`), so the referrer reaches them too; other sites keep
  `noopener noreferrer`. Hospitality links get the same tags and campaigns (153 on 2026-11-22;
  no old Wix redirect leads there). `companyUrl()` now builds the real estate site's current addresses
  (English without a prefix, `/ar`, English for Turkish) instead of the old `/en`, `/tr` ones, and
  the showcase uses Lotus Yaşam's slug there, `beylikduzu-living`. `check-routes.mjs` fails on any
  untagged group link, an old `/en/` or `/tr/` address, or `noreferrer` on a group link (294
  tagged links on 2026-11-22); unit tests cover `referral()`. **Confirmed live by the owner the
  same day**: the Telegram alerts of both sites showed «جاء من: موقع حضارة الأم (BYHADARA Group)
  · businesses» and byhadara.com as the source (the real estate side deployed its own change).

## Social media and brand materials (2026-10-14 to 2026-10-19)

- Made in the session scratchpad, not in this repo, and sent to the owner as files: LinkedIn
  company page logo and cover, a LinkedIn posting calendar with images (posted natively in
  LinkedIn: Taplio is connected but its plan does not include the API features), the "Two
  Industries. One Vision." post image, a three-company launch campaign, two Makkah Expo images,
  the brand film "Connected Worlds" (1920×1080, v2; the owner disliked the simpler v1 but liked
  its music) and a motion reel without photos in 9:16 (Instagram/phones) and 4:5
  (Facebook/LinkedIn feed), with post captions. All are canvas animations rendered frame by frame
  with Playwright and encoded with ffmpeg (H.264 CRF 17, AAC, −16 LUFS); the music is synthesised
  from scratch (numpy), so nothing needs a licence. The scratchpad is ephemeral: rebuild from the
  source zips the owner received if a change is needed.
- Owner's verdict on alternative logos (2026-10-16): «لا شعارنا احلا». Never propose redesigns of
  the HE monogram; use the official files.

## Homepage and company pages

- Home: hero (Bosphorus) → group section ("One group. Two specialized companies." with the
  BYHADARA GROUP node and gold branch lines to two large company panels) → Success Partners →
  **news** ("NEWS / Latest from the group.", the three latest items of `content/articles/news.ts`
  via `latestNews()`, never the guides; owner's request 2026-09-29, moved up from the bottom) →
  compact markets → vision → final CTA.
- `/businesses/{real-estate|hospitality}`: badge "A BYHADARA Group company", intro, image, about
  with three facts, areas of work, selected projects/products (each linking to its page on the
  company site in the visitor's language), a navy band leading to the company website, and a link
  to the sibling company.
- The real estate page also has **Architecture & engineering** (`#design`, owner's request
  2026-09-27, `DesignService` in `Pages.tsx`, copy `d.design`): title, intro, who we work with, a
  button, then six numbered services (compact rows on phones, button above them). Facts and copy
  follow İkinci BYHADARA's `/engineering-architecture` section (`consultancy.*`), where the service
  is presented as HADARA's own: never name the partner design office here. The button links to
  `designServicePath` on the company site (`content/companies.ts`, one line) once the owner gives
  the page; while it is `null` it reads "Request a design consultation" and opens Contact.

- `/markets/{turkiye|gcc|egypt}` (strengthened 2026-10-08 after Search Console held back
  `/en/markets/turkiye`): hero, strategic interests, then "The group" with a card per company
  (`market[i].companiesTitle`/`companies`, facts from the company pages and news: Qatar visits,
  video tours; an empty line falls back to the company's general `desc`, as on Egypt, where the
  group has no activity yet), three related articles (`marketArticles()` in `content/articles.ts`)
  and the other two markets. About 330 words each instead of 150.

## Contact form (all forms on the site)

- One `ContactForm` on `/contact`, `/inquiries/investment` and `/inquiries/partnership` (topic
  recorded as `general`/`investment`/`partnership`). Fields, as specified by the owner: full name,
  email (required, added 2026-09-25 for HubSpot and campaigns), country code beside the phone
  number, company name and website (optional), the request, and an unticked, optional box to agree
  to email updates (consent is needed for marketing emails under KVKK/İYS and GDPR).
- An accepted request sends the visitor to `/{locale}/contact/thank-you` (owner asked for a
  professional thank-you page instead of the inline message): check mark, thanks, the two company
  panels, then other request forms, direct contact and company websites. It is `noindex`.
- Requests are emailed through Resend to `CONTACT_TO_EMAIL` (default `info@byhadara.com`) with
  tel: and WhatsApp links; reply-to is the visitor's email. Without `RESEND_API_KEY` the forms are disabled and show the email and
  phone, and the API returns 503. Pages are static, so env changes need a redeploy.
- 2026-09-25: the owner added `RESEND_API_KEY` (Secret) and
  `CONTACT_FROM_EMAIL=BYHADARA Website <website@byhadara.com>` to Production in the `byhadara`
  Vercel project; a test request reached info@byhadara.com, so delivery works. If sending ever
  fails, Resend → Emails/Logs shows why.
- **Telegram alert for each request** (owner's request, 2026-10-24, as on HADARA Hospitality): after
  the email is sent, `composeTelegram()` (`lib/inquiry-service.ts`) sends the request in Arabic
  through the same bot as the visitor alerts (`📩 طلب جديد من الموقع: <topic>`, name, company,
  email, phone with country, a `wa.me` link, website, site language, consent, the request cut at
  1,500 characters), with `afterResponse()`, so it never delays or fails the visitor's request.
  Phone and email are wrapped in U+2066/U+2069 and left as plain text (Telegram links only
  http(s)). Vercel logs show `Telegram request alert failed. …` if Telegram refuses it. The
  privacy notice (all three languages) says requests also reach the team through Telegram.
- **HubSpot** (owner's CRM, chosen 2026-09-25): with `HUBSPOT_ACCESS_TOKEN` set, `lib/hubspot.ts`
  saves each accepted request after the response (`after`): contact matched by email (new ones as
  `lead`), a note with the request, and custom properties in the group "BYHADARA website"
  (`byhadara_request_types`, `byhadara_language`, `byhadara_email_consent`,
  `byhadara_email_consent_date`), created automatically. Consent is only ever set to Yes from the
  site. Failures are logged without personal data and never affect the visitor. The HubSpot API is
  blocked in this sandbox (details and scopes in `docs/INQUIRY-INTEGRATION.md`). **Live since
  2026-09-25**: legacy private app "BYHADARA Website" in HubSpot portal 149408503 (EU1), token in
  the `byhadara` Vercel project; a test request created the contact with all properties and the
  note. The session's HubSpot connector (read tools such as `search_crm_objects`,
  `search_properties`) can verify records directly. Vercel logs show `HubSpot sync saved contact
<id>.` / `HubSpot sync failed. …` / `HubSpot custom properties unavailable. …`.
- HubSpot companies (2026-09-25): 372 records imported by the owner, 370 of them HADARA
  Hospitality research (343 hotel suppliers/distributors and hotels in the GCC, Georgia and the
  Balkans; 27 Turkish textile manufacturers). Their research notes were moved from the description
  into company properties (Arabic label + English): `hadara_group_company`,
  `hadara_relationship_stage`, `hadara_priority`, `hadara_sample_status`, `hadara_next_follow_up`,
  `hadara_last_contact`, `hadara_last_verified`, `hadara_business_type`, `hadara_hotel_brand`,
  `hadara_cooperation_model`, `hadara_general_email`, `hadara_product_groups`, `hadara_next_step`,
  `hadara_last_quotation`, `hadara_source_id`, `hadara_source_url`, `hadara_source_notes`. The
  description itself was kept. Portal is on the free plan (no email sending domain, no campaigns);
  the owner emails from Gmail (info@byhadara.com). Lifecycle stage: the 27 suppliers are `other`,
  the other 345 companies `lead`. The owner has no HubSpot tasks for now. Still on offer: contacts
  from the general emails, a deal pipeline.
- The owner's Vercel team also has `kinci-byhadara` (the İkinci BYHADARA real estate site); make
  sure instructions and env vars target the `byhadara` project.
- The project still has old env vars from an earlier version: `INQUIRIES_ENABLED`,
  `PRIVACY_REVIEWED`, `INQUIRY_WEBHOOK_URL` (unused, safe to delete) and `CONTACT_EMAIL`,
  `CONTACT_PHONE`, `REAL_ESTATE_URL` (these override the defaults in `content/site.ts`; values
  unknown to us, so check the live contact page if the email, phone or link looks wrong).
- In RTL, never wrap option text in Unicode isolate characters: Chromium then renders "+966" as
  "966+" in a closed `<select>`. Plain `"+966 name"` renders correctly.

## Visitor tracking and Telegram alerts (2026-09-27)

- Owner's request, same idea as hadarahospitality but a **separate bot** ("BYHADARA Alerts"): every
  page posts `{sessionId, path, locale, referrer}` to `/api/visit`; each event is a row in the
  Postgres table `visitor_events` (id, session_id, path, locale, referrer, country, city,
  created_at; indexes on session_id and created_at). The first event of a session sends an Arabic
  Telegram alert whose first line is exactly `🌐 BYHADARA — زائر جديد`, then place, page, language
  and source (or «مباشر»), parse_mode HTML with every value escaped, sent with `after()`. About 1%
  of requests delete events older than 30 days. Details: `docs/VISITOR-TRACKING.md`.
- Live since 2026-09-28 (the owner received the first real alert). Owner's choice the same day:
  later pages **edit that one message** silently (message ids in the table `visitor_alerts`), and
  the first opening in a visit of the contact page or a request form sends one extra reply
  `🔥 الزائر فتح صفحة التواصل` (or الاستثمار / الشراكة). Paths carry U+200E so `/tr` never shows as
  `tr/`. Deployed with PR #31 and confirmed by the owner on 2026-09-28 (updates and 🔥 arrive).
- The updated alert shows the whole visit (owner's request, 2026-09-28, to analyse interests):
  number of pages and visit length, `🧭 مسار الزيارة` with every page in order and the time spent
  on it (`40 ث`, `2 د`), and `👣 آخر صفحة`, the exit page once updates stop. Long visits list the
  latest 30 pages.
- **No Telegram for likely automated visits** (owner's request, 2026-09-29, ported from HADARA
  Hospitality's PR #137): Meta and others open shared links in a normal browser from data
  centers. `botReason()` flags a landing city in `DATA_CENTER_TOWNS` (the owner's list of small
  data-center towns, `city|country`, lower case, no accents; never add real cities such as Fort
  Worth, Henrico, Council Bluffs or Sterling) or a burst (`burstFor()`: other sessions on the same
  landing page within 10 s of this session's start). Then no alert, update or 🔥 is sent; the
  events are still saved. New sessions wait 8 s (`alertSettle`) before deciding, so
  `maxDuration` is 30 s. This site's refinements: the delayed alert reads the session back
  (`sessionTrail()`) so pages viewed during the wait are in it, and an already-alerted session
  keeps its updates if a burst comes later.
  Queries checked on PGlite. Tell the owner to test with one tab: two tabs on the same page
  within 10 s count as a burst.
- **Link tags** (owner's request 2026-11-22, to know who came from his personal Instagram bio):
  the landing page also sends the link's `utm_source`, `utm_medium`, `utm_campaign`; they are
  saved as `campaign` (`source/medium/campaign`, safe characters only, lower case; null without a
  source) in a new column the code adds itself on the first save that hits 42703 in
  `neon-coquelicot-lighthouse` (`ADD COLUMN IF NOT EXISTS campaign text`; nothing removed;
  checked on PGlite), and the alert gets `🏷 الرابط: instagram · owner-bio`. The
  bare domain now redirects in `next.config.ts` (`/` → `/en`), which keeps the query; the old
  `permanentRedirect` page dropped it. Owner's bio link:
  `https://www.byhadara.com/ar?utm_source=instagram&utm_medium=social&utm_campaign=owner-bio`.
  The privacy notice (three languages) mentions the link's campaign tag.
  (session = random UUID in
  sessionStorage, no cookie; referrer kept as origin only; no user agent); the Telegram sender is
  a silent no-op without `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`; admin/internal paths are
  ignored (only real public pages are saved); the privacy policy in all three languages must
  describe it accurately (section "Anonymous visit statistics").
- Env vars, set by the owner in the `byhadara` project, marked Sensitive: `TELEGRAM_BOT_TOKEN`,
  `TELEGRAM_CHAT_ID` (the owner's own chat id, same value as in `hadarahospitality`) and
  `STORAGE_URL_DATABASE_URL` from the Neon database **`neon-coquelicot-lighthouse`** (Frankfurt,
  free), created on 2026-09-28 in Vercel → `byhadara` → Storage with the prefix `STORAGE_URL`
  (`lib/db.ts` also reads `DATABASE_URL` and `POSTGRES_URL`). Never use `hadara-portal-db`,
  `hadara-portal-production`, `hadara-portal-staging` or any other project's database; the owner
  has several and once ran a migration on the wrong one, so always name the exact database before
  they run anything. The table creates itself on first use (`visitorEventsSchema`).
- 2026-09-28: PR #27 went live without a database, so no alert came; the database was then
  connected under the prefixed name above, which PR #28 reads.
- Counting runs on production only (`VERCEL_ENV` production, never previews) and only when the build
  saw a database, since pages are static: after adding the database, redeploy.
- Owner's rules for this feature: run build and checks before pushing, **ask before merging and
  deploying**, check the `/api/visit` runtime logs after deploying, and do not call it done until a
  real Telegram alert arrives. The session's Vercel connector cannot see the `byhadara` project
  (404), so logs are checked by the owner unless access is extended.

## Insights & News

- Articles live in `content/articles/{news,real-estate,hospitality}.ts`, combined in
  `content/articles.ts` (all three languages, `approved` + `published`); pages,
  cards, homepage section, metadata, JSON-LD and sitemap follow automatically. An article can have
  a shorter `seoTitle` (search title ≤65 with the group suffix; tested), a lead (first paragraph),
  main image with credit, three key `facts`, a two-image `gallery`, a `cta` (external or `/locale/…`)
  and a `company` whose "About the company" note closes the article.
- Published 2026-09-26 at the owner's request: the launches of **Lotus Yaşam** (Lotus Yapı Proje)
  and **Diamond Marin** (Yıltaş × Lotus Yapı), both Beylikdüzü, facts and visuals from İkinci
  BYHADARA (`src/data/projects.ts`, `src/i18n/*.json`; Lotus Yaşam is "beylikduzu-living" there).
  HADARA Real Estate is described as "presenting" them; the owner has not stated its exact role
  (marketer, partner…). Since 2026-10-08 Diamond Marin's call to action opens its page on
  hadararealestate.com (`/projects/diamond-marin`, `/ar/…`; English for Turkish readers).
- Added 2026-09-26 at the owner's request: news **HADARA Hospitality at Hospitality Qatar 2026**
  (the team attends **as visitors, not exhibitors**, per the owner: the article says "visit",
  never "take part" or a stand; event facts: 11th edition, 12–14 October 2026, DECC Doha,
  trade-only, from marhaba.qa / Qatar Living / Canadian Trade Commissioner search results, since
  the organiser's site is blocked here), five
  real estate guides (buying in Türkiye, citizenship via real estate without quoting the threshold,
  western Istanbul, what buyers expect, off-plan vs ready) and five hospitality guides (textiles
  guests remember, bed linen beyond thread count, towel GSM, Türkiye as a textile hub, durability).
  Guides follow the facts in the companies' own guides (İkinci `blogData`, hadarahospitality
  `src/data/blog.ts`), rewritten, never copied. `check-routes.mjs` now reads article slugs from the
  insights index (90 pages, 87 sitemap URLs with 13 articles).
- Added 2026-09-26: news **HADARA Real Estate visits Cityscape Qatar 2026** (also as visitors, same
  rule; 27–29 October 2026, DECC Doha, theme "Where Vision Meets Investment", 400+ projects, some
  16,000 visitors, 4th Qatar Real Estate Forum, from The Peninsula Qatar of 9 September 2026 and
  Cityscape Qatar's posts; some listings show older dates, ignore them).
- Added 2026-09-29 at the owner's request: news **"Istanbul, one video call away"**
  (`video-tour-launch`): HADARA Real Estate's private video tours, facts from the real estate
  site's `/video-tour` page (İkinci BYHADARA `videoTour.*` and its CLAUDE.md): live call with an
  advisor through the show apartment, the scale model, the project on site and the neighbourhood;
  free, no obligation, 30–45 minutes, every day 9:00–19:00 Istanbul time, Arabic/English/Turkish,
  WhatsApp/FaceTime/Zoom/Google Meet. That site's rule: no buying from a distance, the tour
  prepares a visit to Istanbul. Its call to action opens `www.hadararealestate.com/video-tour`
  (`/ar/video-tour` in Arabic; no Turkish edition). 15 articles, 96 pages.
- Added 2026-10-08, owner's request to focus on HADARA Hospitality after the Search Console
  analysis (hospitality guides ranked 5–7): four guides following that site's own guides
  (`hotel-linen-procurement-by-star-rating`, `choosing-hotel-pillows-and-duvets`,
  `spa-and-wellness-textiles`, `from-sample-to-supply` + `how-to-prepare-an-effective-rfq`),
  rewritten: **bed linen for 3, 4 and 5-star hotels**, **pillows and duvets**, **spa bathrobes and
  towels**, **ordering hotel textiles from inquiry to delivery**. Thread counts and GSM are general
  market guidance, never HADARA product claims (the hospitality site's rule). Their calls to action
  open the matching page on hadarahospitality.com (`/collections/bed-linen`, `/pillows`,
  `/robes`, `/get-a-quote`). Images: illustrative product photos from that site (provenance in
  `docs/ASSETS.md`). Company pages now end with "Guides and news" (`companyArticles()`, the
  company's three latest articles). 19 articles, 108 pages, 105 sitemap URLs.
- Added 2026-10-14 at the owner's request: news **HADARA Hospitality visits the Hotel & Restaurant
  Equipment Expo in Makkah** (`hotel-restaurant-expo-makkah-2026`), **as visitors, not
  exhibitors** (owner's answer; never mention a stand). Facts from the organiser's brochure
  (hotelandrestaurant-expo.com): 8th edition, 16–18 November 2026, Makkah Chamber Exhibition &
  Events Center, sectors incl. hotel operations & essentials, 120+ exhibitors from 10+ countries.
  It leads the GCC market page's reading list. 20 articles, 74 pages, 72 sitemap URLs.
- Added 2026-10-22 at the owner's request (Search Console showed searches for "lotus koru 1",
  "lotus koru 2 beylikdüzü"): guide **Lotus Koru 1 and Lotus Koru 2**
  (`lotus-koru-1-and-2-beylikduzu`, in `real-estate.ts`, so not on the homepage news row). Facts
  from İkinci BYHADARA (`projects.ts`, `projectsData`): two separate Lotus Yapı Proje projects,
  HADARA Real Estate their marketing partner. Koru 1: Jan 2022–May 2024, 10,500 m² land (6,500
  landscaped) + 7,000 m² municipal park in front, 10 blocks × 5 floors, 144 apartments, 27
  shops, ~33,000 m², sold out. Koru 2: 2023–2025, 15,005 m² plot, 10,500 m² green + 7,000 m²
  park, 13 blocks × 5 floors, 204 apartments, ~40,000 m², ready with units available. Call to
  action: Lotus Koru 2's page (`/projects/lotus-koru-2`, `/ar/…`). Turkish copy is written but
  unpublished while Turkish was off (live since 2026-11-22). 21 articles, 76 pages, 74 sitemap URLs
  at the time.
- **Weekday blog writer** (owner's request 2026-11-22, «متل موقع العقار»): five articles a week,
  Monday to Friday, published **without waiting for approval** (as on the real estate site; the
  owner is told after each one). Scheduled task `trig_01MnzbKkLG1Z26uR9UxC539f` ("BYHADARA weekday
  blog writer", `CRON_TZ=Europe/Istanbul 7 10 * * 1-5`) fires into this session
  (`session_013nwCwAnxswdUWaA68yHcUx`, which can push), which follows `scripts/blog/README.md`:
  Mon/Wed/Fri the next real estate topic, Tue/Thu the next hospitality one from
  `scripts/blog/topics.json` (33 topics on 2026-11-22: profiles of 21 projects HADARA Real Estate
  markets, Marmara Haven Villa first, and 12 hospitality guides not yet covered, rewritten from
  that site), one article in en/ar/tr, images copied unchanged, all checks, PR, merge, Arabic
  note to the owner. When the queue runs out it asks for a new list. Article paragraphs that
  start with `## ` render as subheadings (`.article-heading`; a test keeps them aligned across
  languages). To stop it: disable that scheduled task.
- **Related projects / products under every article** (owner's request 2026-11-22, to send readers
  to the company sites): each article lists `related` slugs (2–3; the writer always uses 3),
  rendered after the text as cards with image, name and "View project/product" opening
  `relatedUrl()` (`/projects/<slug>` on hadararealestate.com, `/products/<slug>` on
  hadarahospitality.com; `/ar/…` in Arabic, English for Turkish). Names and images live in
  `content/related.ts` (4 projects, 13 products on 2026-11-22); labels `relatedProjects` /
  `relatedProducts` plus each company's `showcaseCta`. A test requires them on every article.
- **Links inside article text** (requested by the real estate site's team through the owner,
  2026-12-02, so Google trusts its pages more): `[words](/path)` in a body paragraph becomes a
  link to that page of the article's company site (`ArticleText` in `Pages.tsx`, `articleLink`
  in `content/articles.ts`), in the reader's language (`/ar`; English for Turkish), tagged
  `article-<slug>`, `rel="noopener"` only, never `nofollow`. A test keeps the same pages in the
  same paragraphs in every language, none in subheadings, at most three per article. First set:
  `/citizenship`, `/property-laws`, `/buyers-guide`, `/blog/emlak-konut-vs-toki`,
  `/blog/beylikduzu-district-guide` and the Marmara Haven, Diamond Marin and Büyükyalı project
  pages, in ten real estate articles; the writer adds them to new ones (`scripts/blog/README.md`).
  Second list from that team the same day (all addresses stable): eleven more district guides,
  six law-news pages (`/property-laws/<id>`, preferred for a law), seven procedure articles and
  `/video-tour`; the full list lives in `scripts/blog/README.md`. Lotus Şişli, Sea Pearl
  Ataköy, the off-plan guide and the video tour and Cityscape news now use some of them.
  The businesses page also lists "Projects" and "Buyer's guide" under HADARA Real Estate's card
  (`Companies` with `links`, campaign `businesses`); the home page stays without direct links.
- In Arabic text, number ranges render reversed ("100–109" shows as "109–100"): write them in
  words («بين 100 و109») or wrap them in U+2066/U+2069 isolates (fine outside `<select>`).

## SEO

- Titles ≤65 characters and descriptions 110–165, unique across all 51 pages (enforced by
  `tests/content.test.ts`); Arabic titles use «مجموعة باي حضارة».
- JSON-LD on every page: Organization (with both companies as `subOrganization`), WebSite, typed
  WebPage, BreadcrumbList, Article. Localized share images `public/og/byhadara-{en,ar,tr}.jpg` were
  rendered with Playwright from an HTML file opened via `file://` (so local fonts and the photo
  load); re-render them the same way if the brand changes.
- The insights index is `noindex` and outside the sitemap only while no article is published; the
  thank-you page is always `noindex` and outside it. Sitemap: 111 URLs with 21 articles in three
  languages (since Turkish returned on 2026-11-22).
- Canonical origin is `https://www.byhadara.com` (default in `content/site.ts`, `SITE_URL`
  overrides), matching Vercel where the apex redirects to `www`. Keep the two in sync.
- Google Search Console: Domain property verified by a DNS TXT record
  (`google-site-verification=…`) that the owner added in Wix DNS on 2026-09-25, and
  `https://www.byhadara.com/sitemap.xml` submitted (owner-reported). No meta tag is needed;
  `GOOGLE_SITE_VERIFICATION` stays unset. Never remove that TXT record when editing DNS (it moved
  to Cloudflare with the rest of the zone on 2026-10-24).
- **Old Wix addresses** (2026-10-08): Search Console listed 21 URLs as "Crawled – currently not
  indexed" (`Tarandı – şu anda dizine eklenmemiş`); 18 were pages of the former Wix site
  (`/post/…`, `/blog/…`, `/projects/…`, `/projects-1/…`, `/en-us/…`, `/ru-ru/…`, `/ar-sa/…`) that
  returned 404. `redirects()` in `next.config.ts` now sends them permanently (308) to the closest
  page: posts to the matching guide or `/en/markets/turkiye`, other posts to `/en/insights`,
  Marmara Haven and Lotus Koru to their pages on the real estate site, other projects to
  `/en/businesses/real-estate`, locale roots to `/en` or `/ar`. `check-routes.mjs` asserts a
  sample. The other three were `/sitemap.xml` (normal: a sitemap is never indexed),
  `/en/markets/turkiye` (short page) and `/en/inquiries/partnership` (a form). After a deploy the
  owner clicks «Düzeltmeyi doğrula» in that report. The performance export of the same day showed
  more Wix pages with impressions, now redirected too: `/marmarahaven`, `/beylikduzuliving` (to the
  project page; `/tr/beylikduzuliving` to our Turkish Lotus Yaşam article), `/aboutus`,
  `/contactus`, `/faq` (the real estate site's FAQ) and `/tr/post/…`. Lotus Koru 1 and Lotus
  Koru 2 are **two different projects** on the real estate site (`/projects/lotus-koru-1`, sold
  out; `/projects/lotus-koru-2`, delivered with units available).
  The Coverage export of 2026-10-20 listed 14 more Wix addresses as 404 (`/letsconnect`,
  `/iletisim-1`, `/about`, `/consultation`, `/live-investinturkey`, `/tr/turkishcitizenship`,
  `/tr/projects/…`, `/projects1`, `/service-page/…`, `/accessibility-statement`, `/2025/…`) and
  two Arabic posts on residence/citizenship (`/ar-sa/post/…`, now to the Arabic citizenship
  guide); all redirected the same way. Most "Crawled – not indexed" and duplicate rows in that
  export were crawled before the redirects existed and clear on the next crawl. The owner was
  asked to click «Düzeltmeyi doğrula» in the 404 and crawled-not-indexed reports and to request
  indexing of the four new hospitality guides; a reminder on 2026-10-22 asks them for a fresh
  Coverage export to confirm the errors are gone.
  The export of 2026-10-23 still ended on 2026-10-16 (Search Console lags about a week), so it
  showed the same 404s, all crawled before the fix; it added two Wix pages, `/book-online` (to
  Contact) and `/s-projects-side-by-side` (to the real estate page). Validation of the 404,
  redirect and duplicate reports had started; the earlier "Crawled – not indexed" validation
  failed, as expected while old Wix addresses sit in it. Indexed pages: 157 (4 Oct) → 150
  (16 Oct; the dip on 10 Oct is Turkish being switched off).
- **Search performance** (Search Console export, 24 Sep–4 Oct 2026): 220 impressions, 10 clicks,
  average position about 8; 64% mobile; Türkiye 48% of impressions, then Saudi Arabia, Egypt,
  the US and India. Best pages: the Turkish news of Lotus Yaşam (57 impressions; query "lotus
  yaşam beylikdüzü", position 5) and Diamond Marin (CTR 22%): the real estate site has no
  Turkish edition, so our Turkish project articles are what Turkish searchers find. Also seen:
  "lotus koru 1/2" (no article yet), the brand ("hadara", "who is hadara", position 5–7), hotel
  towels/bed linen guides (positions 5–7) and Turkish citizenship (positions 30–80, very
  competitive). An old Google Business Profile still links to the site with Wix UTM tags.
  **Second export (24 Sep–20 Oct, received 2026-10-23)**: 595 impressions, 21 clicks, position
  7.4. Per day, 24 Sep–4 Oct vs 5–20 Oct: impressions 20 → 23, position 8.0 → 7.0, clicks
  steady (10 in 11 days, 11 in 16). Türkiye 57% of impressions and 19 of the 21 clicks; 12
  clicks came from the Turkish Lotus Yaşam (166 impressions) and Diamond Marin (72) articles,
  which have redirected to English since 10 Oct (owner keeps it temporary; watch whether those
  clicks fade). The Google Business Profile link with Wix UTM tags drew 53 impressions and 2
  clicks: the owner should change that profile's website to `https://www.byhadara.com/en`.
  Brand query "hadara" sits at position 7.3. New hospitality guides rank 3.7–5.7 (pillows,
  towels) without clicks yet. Five pages were "Discovered – not indexed" (never crawled): en/ar
  off-plan guide, ar pillows guide, ar GCC market, en partnerships; the owner can request
  indexing for them. `/turkishcitizenship` (position 2) and `/ru-ru/projects/yasam-beylikduzu`
  were still 404/weak and now redirect.
  **Third export (to 20 Nov, received 2026-11-22)**: 1,227 impressions, 35 clicks, position
  7.6. Per day: 20 (24 Sep–4 Oct), 23 (5–20 Oct), 28 (21 Oct–4 Nov), then **13.5 from 5 Nov**
  with 3 clicks in 16 days. Indexed pages fell 150 → 125 on 24 Oct and 119 by 16 Nov: Google
  is dropping the Turkish pages, which have redirected to English since 10 Oct. Turkish pages
  still brought 25 of 36 page clicks and 630 of 1,462 impressions (Lotus Yaşam 300/10, Diamond
  Marin 186/9); Türkiye 29 of 35 clicks. **Turkish re-enabled the same day** (owner's word):
  compare the next export's Turkish impressions and indexed pages with these numbers. The owner
  was asked to resubmit the sitemap and request indexing of the main Turkish articles. The next exports came on 2026-12-12 (fifth export
  below); reminder `trig_01UwHWkexbi2XwFf8u3eYG4J` (this session, 2027-01-04 10:00 Istanbul) asks
  for the January ones.
  Coverage summary: validation failed for redirects (63; expected, a redirect never "passes"),
  404 (11) and crawled-not-indexed (30); the drilldowns were not sent, so those URLs are
  unknown. Lotus Koru guide: en 56 impressions at position 10, ar 1 click. `/privacy-policy`
  (404) and the `ar-sa`/`ru-ru` Marmara Haven addresses now redirect. The redirect drilldown of the
  same day (63 URLs) held no errors: apex and `http` variants, Turkish pages crawled while
  Turkish was off, and old Wix pages; the Wix `ru-ru`/`en-us`/`ar-sa` copies of about, contact,
  consultation, privacy, blog, FAQ and projects now lead to the matching page instead of the
  home page (one `flatMap` in `next.config.ts`). The 404 drilldown (11) had two new addresses,
  `/tr/blog` (to the Turkish insights) and `/blank-2` (to `/en`), the rest crawled before their
  October fixes; the crawled-not-indexed one (30) was all old Wix addresses crawled before the
  redirects, plus `/tr` and `/sitemap.xml`. `/ru-ru/beylikduzuliving` now opens the project.
  Every URL in the four exports of 2026-11-22 ends on a 200 page or a company site.
  **Fourth export (to 30 Nov, received 2026-12-02)**: 1,678 impressions, 43 clicks. Impressions
  per day 12.9 (5–24 Nov) → **68** (25–30 Nov; 117 on 30 Nov) after Turkish returned and the
  weekday articles began; average position slid to ~13 in those days as new pages entered low.
  Indexed pages 106 (17 Nov) → 113 (24 Nov). Turkish pages 31 of 43 clicks (Lotus Yaşam 401/14,
  Diamond Marin 187/9, Lotus Koru 104/1). Zero-click queries: "lotus koru 2" (42, pos 9.9),
  "diamond marin" (39, pos 6), "hadara" (35, pos 6.6); the en bed-linen-by-star-rating guide had
  106 impressions at pos 8. So the same day (owner's word): home titles name both companies
  ("BYHADARA Group | HADARA Real Estate & HADARA Hospitality"), Lotus Koru's search title and
  description lead with Lotus Koru 2 (units available), Diamond Marin's say what it is (58 3+1
  homes, 2027) instead of "launches", and the bed-linen guide's search title asks the searched
  question. Coverage summary: redirects 78, crawled-not-indexed 39, 404 8, discovered 8,
  duplicates 5. All 18 old Wix addresses in the export redirect correctly. Drilldowns (same day):
  crawled-not-indexed (39) is all old Wix addresses last crawled in January–September plus
  `/sitemap.xml`; only `/propertyresidencepermitinturkey` was still a 404 and now redirects to
  the citizenship guide (also its `/tr` and `/ar-sa` copies). The redirect list (78) is apex and
  `http` variants, Wix addresses and Turkish pages crawled while Turkish was off (200 again).
  The Google Business Profile Wix link drew 97 impressions and 3 clicks (asked again to change
  it). Links report: Yandex Maps listings of "HADARA Real Estate" (org 77582296707) link to
  byhadara.com; the owner was advised to point them to hadararealestate.com.

  **Fifth export (Performance and Generative AI features, to 10 Dec, received 2026-12-12)**:
  2,925 impressions, 56 clicks over three months. Impressions per day 12.9 (5–24 Nov) → 68
  (25–30 Nov) → **125 (1–10 Dec)**, 13 clicks in those 10 days, position about 9. Turkish pages
  1,854 of 2,925 impressions and 38 of 56 clicks; Türkiye 48 clicks. The weekday articles already
  show (tr Sea Pearl 185, Büyükyalı 156, Vadi Panorama 128 with 2 clicks). Generative AI
  features: 332 impressions, 10 clicks (home page and the Turkish Lotus Yaşam article). Gaps:
  "lotus koru 2" 108 at position 10 (title changed 2 Dec, wait), "vadi panorama evleri" (43),
  "fişekhane loft" (19), and searches for the developer ("lotus inşaat/beylikdüzü/evleri", about
  75). So the same day (owner's word): Turkish search titles of Vadi Panorama ("Vadi Panorama
  Evleri Başakşehir") and Büyükyalı ("daire ve Fişekhane loft"), and a guide to the Lotus
  projects in Beylikdüzü (`lotus-projects-beylikduzu`, facts from İkinci BYHADARA's
  `projects.ts`/`projectsData`, images already on the site). Coverage summary of the same day
  (to 7 Dec, no drilldowns): indexed pages 106 (17 Nov) → 113 (24 Nov) → 128 (1 Dec) → **132**
  (5 Dec), not indexed 138. Reasons: redirects 80 (normal), crawled-not-indexed 39 (old Wix
  addresses, as in the 2 Dec drilldown), 404 8 and discovered-not-indexed 6 and duplicates 5
  (validation started for all three). Next check: whether the Turkish pages and weekday articles
  keep lifting the indexed count past 132.

- **IndexNow** (2026-10-08, owner's request, same design as HADARA Hospitality and HADARA Real
  Estate): after every production build, new or changed pages go to Bing, Yandex and the other
  IndexNow engines (one call to `api.indexnow.org`). **Google does not use IndexNow**; for Google
  the sitemap and Search Console's URL inspection remain the tools. `pnpm build` runs
  `next build && tsx scripts/indexnow.ts`: it fingerprints each sitemap URL's prerendered HTML in
  `.next/server/app` (title, description and `<main>`, without scripts or `/_next/static/`
  hashes; two builds give identical fingerprints) and writes `public/indexnow-manifest.json`
  (gitignored). Only when `VERCEL_ENV=production`: if the key file is not live yet (first
  deploy) every page is held; otherwise it reads the live manifest and submits the new or changed
  URLs, publishing a manifest without the unsent ones so the next build retries them. If the
  manifest is not deployed (a 404 while the key is live; files written to `public/` after
  `next build` may not reach Vercel's output), it compares with the live pages instead. Never
  fails the build: look for `[indexnow]` lines in the Vercel build log. Key `INDEXNOW_KEY` in
  `lib/indexnow.ts` = `public/<key>.txt` (public by design, a test checks they match; never
  change one without the other). Tests: `tests/indexnow.test.ts`. Expect HTTP 403
  `SiteVerificationNotCompleted` for a few hours after the first submission (as on the
  hospitality site); the pages are retried with the next build.

## Mobile and performance (2026-09-26)

- Header: full menu and Contact button above 1200 px; at ≤1200 px (all iPads, incl. landscape) the
  menu button, with Contact as its last item. Language links stay in the header at every width
  (no duplicate in the menu) and do not prefetch.
- Keep dictionaries and article text out of the browser: client components get only the labels
  they need as props (`HeaderLabels`, `InsightsLabels`), the 404 page reads `content/not-found.ts`,
  the article list gets `ArticleCard`s from `articleCard()`, categories live in
  `content/article-categories.ts`, and the contact form loads through `LazyContactForm`
  (`next/dynamic` inside a client component, since a server component cannot code-split). Never
  import `content/site.ts`, `content/articles.ts`, `content/forms.ts` or zod in a `'use client'`
  file (type-only imports are fine).
- The form gets its copy in one language as props (`formProps()` in `Pages.tsx`: `text` with
  `contactEmail`, not `email`, which is the field label) and checks fields with
  `lib/inquiry-rules.ts` (no library). The server's zod schema uses the same rules; a unit test
  asserts both flag the same fields. The browser only checks that a country is chosen; the server
  also checks it against the calling codes.
- Result at 390 px: JavaScript 292 → 150 KB compressed on every page, form pages 263 → 153 KB
  (the form itself is 2 KB), language prefetch 31 → 15 KB, the insights index HTML 41 → 12 KB. Tap targets: language
  links ≥30×40, breadcrumb/footer/contact links padded to ≥41 px tall, consent box 24 px. Small
  text raised to 12 px (hero eyebrow/caption/coordinates); only the wordmark's "GROUP" is smaller.

## Images

- HADARA Real Estate imagery (since 2026-10-10): its own photograph of Marmara Haven Villa at
  dusk (`real-estate/marmara-haven-evening.jpg`) is the homepage panel (`panelImage`) and the
  company page image (`image`). The company page's "Selected projects" shows "Developed by HADARA
  Real Estate" (Marmara Haven Villa, a large card) above "Projects it markets for their developers"
  (Lotus Yaşam, Diamond Marin, Lotus Koru 2, each with "Developer: …"); items in
  `content/companies.ts` with a `developer` are marketed projects. All project images are
  self-hosted; `imageNote` credits the partner visualisations under that grid. Developers, from
  the real estate site: Lotus Yapı Proje (Lotus Yaşam, Lotus Koru 1 and 2, Lotus İstanbul…),
  Yıltaş × Lotus Yapı (Diamond Marin), MH Grup İnşaat (Cadde Ispartakule). Egypt is shown as a
  "market of interest" (no activity there yet).

- Next's image optimizer cache cannot be invalidated: when an image's content changes, give it a
  new file name (why `istanbul.jpg` became `istanbul-bosphorus.jpg`).
- The hero photo is cropped to remove third-party developer signage (EMLAK KONUT). Check stock
  photos for other companies' branding before using them.
- Every image is self-hosted; nothing loads from `static.wixstatic.com` any more (its entry in
  `images.remotePatterns` in `next.config.ts` is unused and can go with the next code change).

## Validation and sandbox notes

- Checks: `pnpm typecheck`, `pnpm test` (58 tests), `pnpm build`, then `pnpm start` +
  `node scripts/check-routes.mjs` (114 pages incl. the articles, links, SEO assertions, 503 from
  both APIs while unconfigured) and the Playwright suite (18 tests incl. axe and the phone/tablet test). Prettier:
  `pnpm exec prettier --check components content lib app styles tests scripts docs *.md`.
- The installed `@playwright/test` expects a newer browser than the sandbox has: run with a
  temporary config that sets `launchOptions.executablePath: '/opt/pw-browsers/chromium'` and
  delete it afterwards. AxeBuilder needs pages from `browser.newContext()`. Scroll before
  screenshotting lazily loaded images.
- `pnpm build` rewrites quotes in `next-env.d.ts`; revert it with `git checkout -- next-env.d.ts`.
- Stop the server by process name, because `pkill -f next-server` kills the invoking shell too:
  `ps -eo pid,comm | awk '$2 ~ /next-server/ {print $1}' | xargs -r kill`.
- Since 2026-12-12 the session environment allows `www.byhadara.com`, `byhadara.com` and
  `byhadara.vercel.app` (owner's word), so check live pages with `curl` after each deploy. The
  Resend and HubSpot APIs stay blocked: verify mail and CRM through the owner.
- **Vercel build limit** (team `hadara1` is on the free Hobby plan, limit shared with
  `kinci-byhadara`): on 2026-09-26 from 05:35 Istanbul (02:35 UTC) every deployment was refused with
  the commit status "Deployment rate limited — retry in 24 hours", so PRs #22–#24 were merged but
  not live until the next deployment. Every push to the session branch costs a preview deployment
  and every merge a production one, so batch related changes into one PR. After merging, check the
  `Vercel` commit status of the merge commit (`GET /repos/{repo}/commits/{sha}/status`); a refused
  deployment is never retried and does not appear in the dashboard, so "Redeploy" there would
  republish the older build: deploy the newest `main` with the next merge or the dashboard's
  "Create Deployment" (ref `main`). Since PR #30 `claude/**` branches no longer
  get preview deployments, so each change costs one production deployment. On 2026-09-28 at
  03:40 Istanbul the limit was hit again: PRs #29 and #30 were merged but refused. At 17:25
  Istanbul they were still not live (last production deployment: `6c8498e`, PR #28), so PR #31
  (this note) was merged to deploy the newest `main`. To see what is live without Vercel access,
  list `GET /repos/{repo}/deployments` (environment `Production`, newest first) and compare its
  `sha` with `origin/main`.

## Open items to offer the owner

- Real product photography for HADARA Hospitality; an official BYHADARA logo.
- A WhatsApp button on the contact page.
- Yandex Maps: the "HADARA Real Estate" listing (org 77582296707) should link to
  `https://www.hadararealestate.com/?utm_source=yandex&utm_medium=organic&utm_campaign=yandex-maps`
  (owner's action; the owner was given a prompt for the real estate session to name that source).
  The Google Business Profile was already fixed on 2026-11-22 by the real estate session: it
  links to `hadararealestate.com` with `utm_campaign=gbp`; the Wix link in Search Console is
  older data.

## History

- PR #1: hero crop, hidden empty insights, larger text and AA contrast, correct breadcrumbs.
- PR #2: contact email `info@byhadara.com` and phone `+90 531 930 92 14`.
- PR #3: SEO across all pages (titles, descriptions, share images, JSON-LD, manifest, icons).
- PR #4: group presentation on the homepage and dedicated company pages.
- PR #5: Success Partners section (logos from İkinci BYHADARA).
- PR #6: unified contact form emailed via Resend, country codes for all countries.
- PR #7: this context file. PR #8: canonical origin switched to `https://www.byhadara.com`.
- PR #9: Search Console notes. PR #10: thank-you page after a sent request.
- PR #11: email field, email-updates consent, HubSpot sync, legal entity in privacy/terms.
- PRs #12–#15: context file updates (HubSpot live, company properties, supplier lifecycle).
- PR #16: wordmark fixed in English at the far left in all locales (header and footer).
- PR #17: first news articles (Lotus Yaşam, Diamond Marin) and a fuller article page.
- PR #18: confident copy (disclaimers moved to Terms, legal name in the footer), real project
  visuals for HADARA Real Estate, no repeated Bosphorus photo on Markets, Egypt reworded.
- PR #19: light headings (option B of the typography previews).
- PR #20: Hospitality Qatar 2026 news and ten real estate and hospitality guides.
- PR #21: the Hospitality Qatar news reworded: the team visits, it does not exhibit.
- PR #22: news of the HADARA Real Estate team visiting Cityscape Qatar 2026.
- PR #23: mobile-first pass: half the JavaScript, larger tap targets, tablet menu, phone/tablet test.
- PR #24: lighter form pages: validation without zod in the browser, copy in one language.
- PR #25: the Vercel build-limit note. PR #26: architecture & engineering section on the real
  estate page.
- PR #27: anonymous visitor tracking with Telegram alerts, privacy policy updated.
- PR #28: read the byhadara database's prefixed variable `STORAGE_URL_DATABASE_URL`.
- PR #29: the visitor alert updates itself page by page; extra 🔥 alert for request pages.
- PR #30: no preview deployments for `claude/**` branches (`vercel.json`).
- PR #31: deployment status note, merged to deploy PRs #29 and #30.
- PR #32: the visitor alert lists every page of the visit with the time spent on it.
- PR #33: news "Istanbul, one video call away" and a news section on the homepage.
- PR #34: no Telegram alerts for likely automated visits (data-center towns, same-page bursts).
- PR #35: old Wix addresses reported by Search Console redirected to the closest current page.
- PR #36: market pages strengthened (the companies in each market, related articles, other markets).
- PR #37: IndexNow after each production build (Bing, Yandex and other engines; not Google).
- PR #38: more old Wix addresses redirected, Lotus Koru 1/2 fixed, Diamond Marin button to its page.
- PR #39: four HADARA Hospitality guides and a "Guides and news" section on the company pages.
- PR #40: HADARA Real Estate described as developer of Marmara Haven Villa and marketing partner
  for other developers' projects, in all copy, search descriptions and articles.
- PR #41: Turkish switched off (content kept); `/tr/…` redirects to English.
- PR #42: projects split into HADARA's own development and the projects it markets (with each
  developer); Marmara Haven Villa photo as HADARA Real Estate's main image.
- PR #43: scope note (this site only; sister sites are read-only).
- PR #44: news of HADARA Hospitality visiting the Hotel & Restaurant Equipment Expo in Makkah.
- PR #45: success partner logos with equal visual weight, as on the real estate site.
- PR #46: link to the BYHADARA Group LinkedIn page (footer, contact page, JSON-LD).
- PR #47: Wix addresses from the 2026-10-20 Coverage export redirected; HE monogram note.
- PR #48: context file update (Turkish redirect stays temporary, brand materials, GSC follow-up).
- PR #49: two more Wix addresses from the 2026-10-23 Coverage export redirected.
- PR #50: `/turkishcitizenship` and a Russian Lotus Yaşam address redirected; second GSC export.
- PR #51: guide "Lotus Koru 1 and Lotus Koru 2" (English and Arabic; Turkish kept).
- PR #52: context note on the DNS move from Wix to Cloudflare (no site change).
- PR #53: each contact form request also sent to the team's Telegram; privacy notice updated.
- PR #54: Arabic text in Thmanyah Sans (thmanyah's written permission, ticket 504537).
- PR #55: third Search Console export; `/privacy-policy` and old Marmara Haven addresses redirected.
- PR #56: Turkish published again (51 pages + articles, 111 sitemap URLs).
- PR #57: weekday blog writer (instructions, topic queue, article subheadings).
- PR #58: related projects/products under every article, linking to the company sites.
- PR #59: old Wix ru-ru/en-us/ar-sa page copies redirected to the matching pages.
- PR #60: `/tr/blog`, `/blank-2` and `/ru-ru/beylikduzuliving` redirected (404 drilldown).
- PR #61: links to the real estate site tagged with UTM by place; group links keep the referrer.
- PR #62: the same UTM tags on links to HADARA Hospitality.
- PR #63: context update. PR #64: the site's purpose (the parent wing that supports both companies).
- PR #65: visits keep the landing link's UTM tags (for the owner's Instagram bio link).
- PRs #66–#73: weekday articles (Marmara Haven Villa, guest room amenities, Lotus Şişli,
  curtains, Sea Pearl Ataköy, Büyükyalı, Gulf procurement, Referans Beşiktaş).
- PR #74: search titles from the fourth Search Console export. PR #75: last Wix 404 redirected.
- PR #76: links inside real estate articles and under HADARA Real Estate's card.
- PR #77: the real estate site's second list of pages to link, in five more articles.
- PRs #78–#84: weekday articles (bathrobes and slippers, Vadi Panorama, CasaBlu Vadi, pool and beach towels, Lotus
  Manzara Beylikdüzü, private label textiles, Lotus Yalı).
- PR #85: fifth Search Console export: Turkish titles of Vadi Panorama and Büyükyalı, Lotus guide.
