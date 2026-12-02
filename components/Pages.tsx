import Link from 'next/link';
import { dictionary, businessIds, marketIds, site, type Locale } from '@/content/site';
import {
  companyHost,
  companyUrl,
  designServicePath,
  newTabLink,
  referral,
  showcase,
  showcaseUrl,
} from '@/content/companies';
import {
  articleCard,
  articleLink,
  companyArticles,
  findArticle,
  marketArticles,
  publishedArticles,
  categoryIds,
} from '@/content/articles';
import {
  Arrow,
  ArticleCards,
  Breadcrumb,
  Button,
  Companies,
  HadaraMark,
  Label,
  Photo,
  Markets,
  FinalCTA,
  PageHero,
} from './Site';
import { LazyContactForm as ContactForm } from './LazyContactForm';
import { countryOptions, popularCountries } from '@/content/countries';
import { getFormText } from '@/content/forms';
import { Insights } from './Insights';
import { inquiriesEnabled } from '@/lib/inquiry-config';
import { breadcrumbs } from '@/lib/seo';
import { relatedItems, relatedUrl } from '@/content/related';
import { notFound } from 'next/navigation';
import type { CompanyId } from '@/content/companies';
export function About({ locale }: { locale: Locale }) {
  const d = dictionary(locale);
  return (
    <>
      <PageHero
        locale={locale}
        trail={breadcrumbs(locale, 'about')}
        label={d.nav[1]}
        title={d.aboutTitle}
        intro={d.aboutIntro}
      />
      <div className="container">
        <Photo name="istanbul-bosphorus.jpg" alt={d.based} className="detail-image" />
      </div>
      <section className="container section prose-grid">
        <div>
          <Label>{d.who}</Label>
          <h2>{d.whoTitle}</h2>
        </div>
        <div>
          <p className="lead">{d.whoText}</p>
          <p>{d.whoMore}</p>
        </div>
      </section>
      <section className="businesses-section section">
        <div className="container">
          <div className="prose-grid">
            <div>
              <Label>{d.vision}</Label>
              <h2>{d.visionTitle}</h2>
              <p>{d.visionText}</p>
            </div>
            <div>
              <h3>{d.mission}</h3>
              <p>{d.missionText}</p>
              <h3 style={{ marginTop: 35 }}>{d.purpose}</h3>
              <p>{d.purposeText}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="container section">
        <h2>{d.values}</h2>
        <div className="values-grid">
          {d.valueList.map((v, i) => (
            <div className="value" key={v}>
              <span>0{i + 1}</span>
              <h3>{v}</h3>
            </div>
          ))}
        </div>
      </section>
      <section className="container body-section prose-grid">
        <div>
          <h2>{d.philosophy}</h2>
          <p>{d.philosophyText}</p>
        </div>
        <div>
          <h2>{d.growth}</h2>
          <p>{d.growthText}</p>
        </div>
      </section>
      <section className="section group-section">
        <div className="container">
          <Companies locale={locale} heading />
        </div>
      </section>
      <FinalCTA locale={locale} />
    </>
  );
}
export function BusinessIndex({ locale }: { locale: Locale }) {
  const d = dictionary(locale);
  return (
    <>
      <PageHero
        locale={locale}
        trail={breadcrumbs(locale, 'businesses')}
        label={d.nav[2]}
        title={d.businessesTitle}
        intro={d.businessIntro}
      />
      <section className="container body-section">
        <Companies locale={locale} links />
      </section>
      <FinalCTA locale={locale} />
    </>
  );
}
/**
 * A link to a group company's website in a new tab, carrying where on this site it was clicked
 * (`campaign`, see `referral()`); group sites keep the referrer.
 */
const groupLink = (href: string, campaign: string) => ({
  href: referral(href, campaign),
  ...newTabLink(href),
});
/**
 * Article text with links: `[words](/path)` becomes a link to that page on the article's company
 * website (HADARA Real Estate or HADARA Hospitality) in the reader's language, tagged with the
 * article's campaign (requested by the real estate site, 2026-12-02: links inside the text help
 * Google trust its pages). Paths are relative to the company site; see `articleLinks()`.
 */
function ArticleText({
  text,
  locale,
  slug,
  company,
}: {
  text: string;
  locale: Locale;
  slug: string;
  company?: CompanyId;
}) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(articleLink)) {
    parts.push(text.slice(last, m.index));
    parts.push(
      company ? (
        <a
          key={m.index}
          className="inline-link"
          {...groupLink(companyUrl(company, locale, m[2]), `article-${slug}`)}
        >
          {m[1]}
        </a>
      ) : (
        m[1]
      ),
    );
    last = m.index + m[0].length;
  }
  parts.push(text.slice(last));
  return <>{parts}</>;
}
export function BusinessDetail({ locale, id }: { locale: Locale; id: string }) {
  const index = businessIds.indexOf(id as (typeof businessIds)[number]);
  if (index < 0) notFound();
  const d = dictionary(locale),
    b = d.business[index],
    company = businessIds[index],
    sibling = businessIds[1 - index],
    other = d.business[1 - index],
    url = companyUrl(company, locale),
    newTab = <span className="sr-only"> {d.newTab}</span>,
    projects = showcase[company][locale],
    // HADARA Real Estate's own development first, then the projects it markets for their developers.
    own = company === 'real-estate' ? projects.filter((p) => !p.developer) : [],
    listed = projects.filter((p) => !own.includes(p)),
    Name = own.length > 0 ? 'h4' : 'h3';
  const card = (item: (typeof projects)[number]) => (
    <a
      key={item.slug}
      className="showcase-card"
      {...groupLink(showcaseUrl(company, locale, item.slug), 'businesses')}
    >
      <Photo name={item.image} alt="" sizes="(max-width: 640px) 100vw, 50vw" />
      <span className="showcase-body">
        <span className="showcase-tag">{item.tag}</span>
        <Name>{item.name}</Name>
        {item.developer && (
          <span className="showcase-developer">
            {d.developer}: <bdi>{item.developer}</bdi>
          </span>
        )}
        {item.facts.length > 0 && <span className="showcase-facts">{item.facts.join(' · ')}</span>}
        <span className="company-cta">
          {b.showcaseCta}
          <Arrow />
        </span>
      </span>
      {newTab}
    </a>
  );
  return (
    <>
      <section className="company-hero container">
        <Breadcrumb locale={locale} trail={breadcrumbs(locale, `businesses/${id}`)} />
        <p className="company-badge">
          <HadaraMark />
          {d.groupCompany}
        </p>
        <h1>{b.name}</h1>
        <p className="company-sector">{b.sector}</p>
        <p className="company-intro">{b.desc}</p>
        <a className="text-link" {...groupLink(url, 'businesses')}>
          {b.visit}
          <Arrow />
          {newTab}
        </a>
      </section>
      <div className="container">
        <Photo name={b.image} alt={b.alt} className="detail-image" sizes="100vw" priority />
      </div>
      <section className="container section prose-grid">
        <h2 className="eyebrow">
          <span aria-hidden="true" />
          {d.aboutCompany}
        </h2>
        <div>
          <p className="lead">{b.detail}</p>
          <dl className="company-facts">
            {b.facts.map(([value, label]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd dir="auto">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="container body-section company-areas">
        <h2>{d.specializations}</h2>
        <ul className="area-list">
          {b.areas.map((a, i) => (
            <li key={a}>
              <span aria-hidden="true">0{i + 1}</span>
              {a}
            </li>
          ))}
        </ul>
      </section>
      {company === 'real-estate' && <DesignService locale={locale} />}
      <section className="section showcase-section">
        <div className="container">
          <div className="section-head">
            <h2>{b.showcaseTitle}</h2>
            <a className="text-link" {...groupLink(url, 'businesses')}>
              <bdi>{companyHost(company)}</bdi>
              <Arrow />
              {newTab}
            </a>
          </div>
          {own.length > 0 && (
            <>
              <h3 className="showcase-group">{d.ownDevelopment}</h3>
              <div className="showcase-feature">{own.map(card)}</div>
              <h3 className="showcase-group">{d.marketedProjects}</h3>
            </>
          )}
          <div className={`showcase-grid ${company}`}>{listed.map(card)}</div>
          {company === 'real-estate' && <p className="image-note">{d.imageNote}</p>}
          {company === 'hospitality' && <p className="image-note">{d.productImageNote}</p>}
        </div>
      </section>
      {companyArticles(company).length > 0 && (
        <section className="container body-section">
          <div className="section-head">
            <h2>{d.companyArticles}</h2>
            <Link className="text-link" href={`/${locale}/insights`}>
              {d.allInsights}
              <Arrow />
            </Link>
          </div>
          <ArticleCards locale={locale} articles={companyArticles(company)} />
        </section>
      )}
      <section className="visit-band">
        <div className="container visit-inner">
          <HadaraMark className="visit-mark" />
          <h2>{b.visit}</h2>
          <p>{b.visitText}</p>
          <a className="button light" {...groupLink(url, 'businesses')}>
            <bdi>{companyHost(company)}</bdi>
            <Arrow />
            {newTab}
          </a>
        </div>
      </section>
      <section className="container body-section">
        <Label>{d.alsoInGroup}</Label>
        <Link className="sibling-card" href={`/${locale}/businesses/${sibling}`}>
          <HadaraMark />
          <span>
            <span className="company-sector">{other.sector}</span>
            <h2>{other.name}</h2>
          </span>
          <Arrow />
        </Link>
      </section>
    </>
  );
}
/**
 * HADARA Real Estate's architectural and engineering design service, shown on its company page.
 * The button leads to the service page on the company website once `designServicePath` is set.
 */
function DesignService({ locale }: { locale: Locale }) {
  const d = dictionary(locale),
    t = d.design,
    page = designServicePath && companyUrl('real-estate', locale, designServicePath);
  return (
    <section className="section design-service" id="design" aria-labelledby="design-title">
      <div className="container">
        <div className="design-head">
          <div>
            <Label>{t.label}</Label>
            <h2 id="design-title">{t.title}</h2>
          </div>
          <div className="design-intro">
            <p className="lead">{t.text}</p>
            <p className="design-clients">
              <strong>{t.clientsLabel}</strong>
              {t.clients.join(' · ')}
            </p>
            <div className="design-actions">
              {page ? (
                <>
                  <a className="button design-button" {...groupLink(page, 'businesses')}>
                    {t.explore}
                    <Arrow />
                    <span className="sr-only"> {d.newTab}</span>
                  </a>
                  <Link className="text-link" href={`/${locale}/contact`}>
                    {t.discuss}
                    <Arrow />
                  </Link>
                </>
              ) : (
                <Link className="button design-button" href={`/${locale}/contact`}>
                  {t.consult}
                  <Arrow />
                </Link>
              )}
            </div>
          </div>
        </div>
        <ol className="design-grid">
          {t.services.map(([title, text], i) => (
            <li key={title}>
              <span className="design-number" aria-hidden="true">
                0{i + 1}
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
export function MarketIndex({ locale }: { locale: Locale }) {
  const d = dictionary(locale);
  return (
    <>
      <PageHero
        locale={locale}
        trail={breadcrumbs(locale, 'markets')}
        label={d.nav[3]}
        title={d.marketsTitle}
        intro={d.marketsIntro}
      />
      <section className="container body-section">
        <Markets locale={locale} />
      </section>
      <FinalCTA locale={locale} />
    </>
  );
}
export function MarketDetail({ locale, id }: { locale: Locale; id: string }) {
  const i = marketIds.indexOf(id as (typeof marketIds)[number]);
  if (i < 0) notFound();
  const d = dictionary(locale),
    m = d.market[i],
    reading = marketArticles(marketIds[i]);
  return (
    <>
      <PageHero
        locale={locale}
        trail={breadcrumbs(locale, `markets/${id}`)}
        label={m.status}
        title={m.name}
        intro={m.desc}
      />
      <section className="container body-section prose-grid">
        <div>
          <Label>{d.markets}</Label>
          <h2>{d.strategicInterest}</h2>
          <p>{m.interest}</p>
        </div>
        <div>
          <h3>{d.targetMarkets}</h3>
          <p>{m.sectors}</p>
          <Link className="text-link" href={`/${locale}/inquiries/partnership`}>
            {d.partnershipCta}
            <Arrow />
          </Link>
        </div>
      </section>
      <section className="container body-section">
        <Label>{d.groupLabel}</Label>
        <h2 className="market-companies-title">{m.companiesTitle}</h2>
        <div className="market-companies">
          {d.business.map((b, c) => (
            <Link
              key={b.name}
              className="market-company"
              href={`/${locale}/businesses/${businessIds[c]}`}
            >
              <HadaraMark />
              <span className="company-sector">{b.sector}</span>
              <h3>{b.name}</h3>
              <p>{m.companies[c] || b.desc}</p>
              <span className="company-cta">
                {d.learn}
                <Arrow />
              </span>
            </Link>
          ))}
        </div>
      </section>
      {reading.length > 0 && (
        <section className="container body-section">
          <h2 className="related-title">{d.related}</h2>
          <ArticleCards locale={locale} articles={reading} />
          <Link className="text-link all-insights" href={`/${locale}/insights`}>
            {d.allInsights}
            <Arrow />
          </Link>
        </section>
      )}
      <section className="container body-section">
        <h2 className="related-title">{d.otherMarkets}</h2>
        <Markets locale={locale} except={marketIds[i]} />
      </section>
      <FinalCTA locale={locale} />
    </>
  );
}
export function Partnerships({ locale }: { locale: Locale }) {
  const d = dictionary(locale);
  return (
    <>
      <PageHero
        locale={locale}
        trail={breadcrumbs(locale, 'partnerships')}
        label={d.nav[4]}
        title={d.partnershipHero}
        intro={d.partnershipIntro}
      />
      <section className="container body-section">
        {d.partnershipTypes.map((p, i) => (
          <article className="editorial-row" key={p}>
            <span className="row-number">0{i + 1}</span>
            <h2 style={{ fontSize: 28 }}>{p}</h2>
            <div>
              <p>{d.partnershipDescriptions[i]}</p>
              <Link
                className="text-link"
                href={`/${locale}/inquiries/${i === 0 ? 'investment' : 'partnership'}`}
              >
                {i === 0 ? d.investmentCta : d.partnershipCta}
                <Arrow />
              </Link>
            </div>
          </article>
        ))}
      </section>
      <FinalCTA locale={locale} />
    </>
  );
}
/** Everything the contact form needs, in the visitor's language only. */
function formProps(locale: Locale) {
  const d = dictionary(locale),
    countries = countryOptions(locale);
  return {
    countries,
    popular: popularCountries(countries),
    text: {
      ...getFormText(locale),
      unavailable: d.formUnavailable,
      privacy: d.privacy,
      contactEmail: site.email,
    },
  };
}
export function Contact({ locale }: { locale: Locale }) {
  const d = dictionary(locale);
  return (
    <>
      <PageHero
        locale={locale}
        trail={breadcrumbs(locale, 'contact')}
        label={d.contact}
        title={d.contactTitle}
        intro={d.contactIntro}
      />
      <section className="container body-section form-shell">
        <aside className="form-aside">
          <h2>{d.directContact}</h2>
          <dl className="contact-list">
            <div>
              <dt>{d.emailLabel}</dt>
              <dd>
                <a dir="ltr" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt>{d.phoneLabel}</dt>
              <dd>
                <a dir="ltr" href={`tel:${site.phone.replace(/[^+\d]/g, '')}`}>
                  {site.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt>{d.locationLabel}</dt>
              <dd>{d.based}</dd>
            </div>
            <div>
              <dt>LinkedIn</dt>
              <dd>
                <a href={site.linkedin} target="_blank" rel="noopener" aria-label={d.linkedinLabel}>
                  BYHADARA Group
                </a>
              </dd>
            </div>
          </dl>
          <h3>{d.companySites}</h3>
          <div className="company-links">
            {businessIds.map((id, i) => (
              <a
                key={id}
                className="text-link"
                {...groupLink(companyUrl(id, locale), 'company-links')}
              >
                {d.business[i].name}
                <Arrow />
                <span className="sr-only"> {d.newTab}</span>
              </a>
            ))}
          </div>
        </aside>
        <ContactForm
          locale={locale}
          topic="general"
          enabled={inquiriesEnabled()}
          {...formProps(locale)}
        />
      </section>
    </>
  );
}
export function InquiryPage({
  locale,
  kind,
}: {
  locale: Locale;
  kind: 'investment' | 'partnership';
}) {
  const d = dictionary(locale);
  return (
    <>
      <PageHero
        locale={locale}
        trail={breadcrumbs(locale, `inquiries/${kind}`)}
        label={d.partnerships}
        title={kind === 'investment' ? d.investmentTitle : d.partnershipFormTitle}
        intro={d.formIntro}
      />
      <section className="container body-section form-shell">
        <aside className="form-aside">
          <h2>{d.partnershipsTitle}</h2>
          <p>{d.partnershipIntro}</p>
          <p className="notice" style={{ marginTop: 25 }}>
            {d.formDisclaimer}
          </p>
          <Link href={`/${locale}/privacy`} className="text-link">
            {d.privacy}
            <Arrow />
          </Link>
        </aside>
        <ContactForm
          locale={locale}
          topic={kind}
          enabled={inquiriesEnabled()}
          {...formProps(locale)}
        />
      </section>
    </>
  );
}
/** Shown after a request is sent from any of the site's forms; kept out of search results. */
export function ThankYou({ locale }: { locale: Locale }) {
  const d = dictionary(locale);
  const requests = [
    { href: `/${locale}/inquiries/investment`, label: d.investmentCta },
    { href: `/${locale}/inquiries/partnership`, label: d.partnershipCta },
    { href: `/${locale}/contact`, label: d.generalRequest },
  ];
  return (
    <>
      <section className="page-hero container thanks-hero">
        <Breadcrumb locale={locale} trail={breadcrumbs(locale, 'contact/thank-you')} />
        <span className="thanks-check" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="26" height="26">
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <Label>{d.thanksLabel}</Label>
        <h1>{d.thanksTitle}</h1>
        <p>{d.thanksText}</p>
        <div className="buttons thanks-actions">
          <Button href={`/${locale}`}>{d.thanksHome}</Button>
          <Link className="text-link" href="#companies">
            {d.thanksCompanies}
            <Arrow />
          </Link>
        </div>
      </section>
      <section className="section group-section" id="companies">
        <div className="container">
          <Companies locale={locale} heading />
        </div>
      </section>
      <section className="container section">
        <Label>{d.thanksMoreLabel}</Label>
        <h2>{d.thanksMoreTitle}</h2>
        <div className="thanks-grid">
          <div className="thanks-card">
            <span className="thanks-number">01</span>
            <h3>{d.thanksAnother}</h3>
            <ul className="thanks-links">
              {requests.map((r) => (
                <li key={r.href}>
                  <Link className="text-link" href={r.href}>
                    {r.label}
                    <Arrow />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="thanks-card">
            <span className="thanks-number">02</span>
            <h3>{d.directContact}</h3>
            <dl className="contact-list">
              <div>
                <dt>{d.emailLabel}</dt>
                <dd>
                  <a dir="ltr" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt>{d.phoneLabel}</dt>
                <dd>
                  <a dir="ltr" href={`tel:${site.phone.replace(/[^+\d]/g, '')}`}>
                    {site.phone}
                  </a>
                </dd>
              </div>
            </dl>
          </div>
          <div className="thanks-card">
            <span className="thanks-number">03</span>
            <h3>{d.companySites}</h3>
            <ul className="thanks-links">
              {businessIds.map((id, i) => (
                <li key={id}>
                  <a className="text-link" {...groupLink(companyUrl(id, locale), 'thank-you')}>
                    {d.business[i].name}
                    <Arrow />
                    <span className="sr-only"> {d.newTab}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
export function InsightIndex({ locale }: { locale: Locale }) {
  const d = dictionary(locale);
  return (
    <>
      <PageHero
        locale={locale}
        trail={breadcrumbs(locale, 'insights')}
        label={d.insights}
        title={d.insightsTitle}
        intro={d.insightsIntro}
      />
      <section className="container body-section">
        <Insights
          locale={locale}
          articles={publishedArticles().map((a) => articleCard(a, locale))}
          labels={{
            search: d.search,
            allCategories: d.allCategories,
            categories: d.categories,
            read: d.read,
            emptyTitle: d.emptyTitle,
            emptyText: d.emptyText,
            noResults: d.noResults,
          }}
        />
      </section>
      <FinalCTA locale={locale} />
    </>
  );
}
/** The article's projects or products, each opening its page on the company website. */
function RelatedLinks({
  locale,
  article,
  company,
  slugs,
}: {
  locale: Locale;
  article: string;
  company: (typeof businessIds)[number];
  slugs: string[];
}) {
  const d = dictionary(locale),
    cta = d.business[businessIds.indexOf(company)].showcaseCta;
  return (
    <section className="article-related">
      <h2>{company === 'real-estate' ? d.relatedProjects : d.relatedProducts}</h2>
      <div className="related-grid">
        {slugs.map((slug) => {
          const item = relatedItems[company][slug];
          return (
            <a
              key={slug}
              className="related-card"
              {...groupLink(relatedUrl(company, locale, slug), `article-${article}`)}
            >
              <Photo name={item.image} alt="" sizes="(max-width: 640px) 120px, 260px" />
              <span className="related-body">
                <span className="related-name">{item.name[locale]}</span>
                <span className="company-cta">
                  {cta}
                  <Arrow />
                </span>
              </span>
              <span className="sr-only"> {d.newTab}</span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
export function ArticlePage({ locale, slug }: { locale: Locale; slug: string }) {
  const a = findArticle(slug);
  if (!a) notFound();
  const d = dictionary(locale),
    t = a.translations[locale],
    [lead, ...body] = t.body,
    company = a.company && d.business[businessIds.indexOf(a.company)],
    related = publishedArticles()
      .filter((b) => b.slug !== slug && b.category === a.category)
      .slice(0, 3);
  return (
    <>
      <PageHero
        locale={locale}
        trail={breadcrumbs(locale, `insights/${slug}`)}
        label={d.categories[categoryIds.indexOf(a.category)]}
        title={t.title}
        intro={t.description}
      />
      {t.image && (
        <div className="container">
          <Photo
            name={t.image.replace('/images/', '')}
            alt={t.imageAlt || t.title}
            className="detail-image"
            sizes="100vw"
            priority
          />
          {t.imageCredit && <p className="image-note">{t.imageCredit}</p>}
        </div>
      )}
      <article className="container body-section article-body">
        <p className="article-meta">
          <bdi>{site.name}</bdi> ·{' '}
          <time dateTime={a.publishedAt}>
            {new Date(a.publishedAt).toLocaleDateString(locale, {
              dateStyle: 'long',
              timeZone: 'UTC',
            })}
          </time>
        </p>
        {lead && (
          <p className="lead">
            <ArticleText text={lead} locale={locale} slug={a.slug} company={a.company} />
          </p>
        )}
        {t.facts && (
          <dl className="company-facts article-facts">
            {t.facts.map(([value, label]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd dir="auto">{value}</dd>
              </div>
            ))}
          </dl>
        )}
        {body.map((p, i) =>
          // A paragraph starting with "## " is a subheading.
          p.startsWith('## ') ? (
            <h2 key={i} className="article-heading">
              {p.slice(3)}
            </h2>
          ) : (
            <p key={i}>
              <ArticleText text={p} locale={locale} slug={a.slug} company={a.company} />
            </p>
          ),
        )}
        {t.gallery && (
          <div className="article-gallery">
            {t.gallery.map((g) => (
              <Photo
                key={g.src}
                name={g.src.replace('/images/', '')}
                alt={g.alt}
                sizes="(max-width: 720px) 100vw, 410px"
              />
            ))}
          </div>
        )}
        {a.company && a.related && a.related.length > 0 && (
          <RelatedLinks locale={locale} article={a.slug} company={a.company} slugs={a.related} />
        )}
        {company && (
          <section className="article-about">
            <Label>{d.aboutCompany}</Label>
            <h2>{company.name}</h2>
            <p>{company.detail}</p>
            <Link className="text-link" href={`/${locale}/businesses/${a.company}`}>
              {d.learn}
              <Arrow />
            </Link>
          </section>
        )}
      </article>
      {t.cta && (
        <section className="visit-band">
          <div className="container visit-inner">
            <HadaraMark className="visit-mark" />
            <h2>{t.cta.title}</h2>
            <p>{t.cta.text}</p>
            {t.cta.href.startsWith('/') ? (
              <Link className="button light" href={t.cta.href}>
                {t.cta.label}
                <Arrow />
              </Link>
            ) : (
              <a className="button light" {...groupLink(t.cta.href, `article-${a.slug}`)}>
                {t.cta.label}
                <Arrow />
                <span className="sr-only"> {d.newTab}</span>
              </a>
            )}
          </div>
        </section>
      )}
      <section className="container body-section">
        {related.length > 0 && (
          <>
            <h2 className="related-title">{d.related}</h2>
            <ArticleCards locale={locale} articles={related} />
          </>
        )}
        <Link className="text-link all-insights" href={`/${locale}/insights`}>
          {d.allInsights}
          <Arrow />
        </Link>
      </section>
    </>
  );
}
export function Legal({ locale, kind }: { locale: Locale; kind: 'privacy' | 'terms' }) {
  const d = dictionary(locale);
  return (
    <>
      <PageHero
        locale={locale}
        trail={breadcrumbs(locale, kind)}
        label={d.legalUpdated}
        title={d[kind]}
        intro={kind === 'privacy' ? d.privacyIntro : d.termsIntro}
      />
      <article className="container body-section legal-content">
        {(kind === 'privacy' ? d.privacySections : d.termsSections).map(([h, p]) => (
          <section key={h}>
            <h2>{h}</h2>
            <p>{p}</p>
          </section>
        ))}
      </article>
    </>
  );
}
