import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, ImagePlus, Pencil, Upload } from 'lucide-react';
import { FeatureIllustration } from '../components/BrandAssets';
import {
  DigitalTemplateCard,
  GiftProductCard,
  HorizontalRail,
  PhysicalProductCard,
} from '../components/ProductCards';
import { CategoryIcon } from '../components/SmartImage';
import { useApp } from '../context/AppContext';
import {
  CATEGORIES,
  DIGITAL_TEMPLATES,
  GIFTS,
  PHYSICAL_TEMPLATES,
  PHYSICAL_TYPES,
  SITE_CONFIG,
} from '../data/catalog';
import { HeroPreviewCard } from './HeroPreviewPage';

export const HomePage: React.FC = () => {
  const { locale, t } = useApp();
  const [heroTemplateUuid, setHeroTemplateUuid] = useState<string>(DIGITAL_TEMPLATES[0].uuid);

  const heroQuickTemplates = [
    DIGITAL_TEMPLATES[0], // PHKA_Blossom
    DIGITAL_TEMPLATES[3], // PHKA_Violet
    DIGITAL_TEMPLATES[6], // BORAN_Angkor
    DIGITAL_TEMPLATES[7], // BORAN_Pkachan
    DIGITAL_TEMPLATES[13], // ROYAL_Crown
  ];

  const row1 = DIGITAL_TEMPLATES.filter((d) => !d.isCustom && d.storefrontRow === 1);
  const row2 = DIGITAL_TEMPLATES.filter((d) => !d.isCustom && d.storefrontRow === 2);
  const row3 = DIGITAL_TEMPLATES.filter((d) => !d.isCustom && d.storefrontRow === 3);
  const customTemplates = DIGITAL_TEMPLATES.filter((d) => d.isCustom);
  const featuredGifts = GIFTS.filter((g) => g.isFeatured);

  return (
    <div className="pt-[76px]">
      {/* 1. HERO SECTION (#home) */}
      <section id="home" className="khmer-hero-pattern relative overflow-hidden scroll-mt-20">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-10 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:gap-6 lg:px-10 lg:py-16">
          {/* Left Hero Copy & CTAs */}
          <div className="lg:col-span-6">
            <h1 className="hero-heading text-[2.25rem] leading-[1.32] font-bold text-[#9b7763] sm:text-5xl lg:text-[3.4rem]">
              <span className="block">{t.hero.titleLine1}</span>
              <span className="block">{t.hero.titleLine2}</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-[1.8] text-[#6d5f53] sm:text-[17px]">
              {t.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/templates"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#5f817d] px-5.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(74,105,101,0.2)] transition hover:-translate-y-0.5 hover:bg-[#52736f]"
              >
                <Pencil className="size-4" />
                <span>{t.hero.ctaTemplate}</span>
              </Link>
              <a
                href={SITE_CONFIG.telegramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#9b7763] px-5.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(117,85,69,0.18)] transition hover:-translate-y-0.5 hover:bg-[#896653]"
              >
                <Pencil className="size-4" />
                <span>{t.hero.ctaCustom}</span>
              </a>
            </div>
          </div>

          {/* Center Interactive Phone Mockup with Quick Theme Switcher */}
          <div className="flex flex-col items-center justify-center lg:col-span-4">
            <div className="relative flex items-center justify-center">
              <div className="pointer-events-none absolute -inset-6 rounded-full bg-[#c8a960]/15 blur-2xl" />
              <div className="phone-shell">
                <div className="phone-screen">
                  <div className="phone-island" />
                  <HeroPreviewCard embedded templateOverride={heroTemplateUuid} />
                </div>
              </div>
            </div>

            {/* Quick Interactive Theme Switcher Pills below Phone */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
              {heroQuickTemplates.map((qt) => {
                const active = heroTemplateUuid === qt.uuid;
                return (
                  <button
                    key={qt.uuid}
                    type="button"
                    onClick={() => setHeroTemplateUuid(qt.uuid)}
                    className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                      active
                        ? 'bg-[#9b7763] text-white shadow-xs'
                        : 'border border-[#dfd5c6] bg-white/85 text-[#5e4e40] hover:bg-white'
                    }`}
                  >
                    {qt.name.replace('_', ' ')}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right 5 Feature Callout Cards */}
          <div className="flex flex-col gap-3 lg:col-span-2">
            {t.hero.features.map((feat) => (
              <div
                key={feat.type}
                className="flex items-center gap-3 rounded-2xl border border-[#ece4d8] bg-white px-3.5 py-3 shadow-[0_4px_14px_rgba(74,63,53,0.05)] transition hover:-translate-y-0.5"
              >
                <FeatureIllustration type={feat.type} className="size-9 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[13px] leading-snug font-bold text-[#4a3f35]">
                    {feat.title}
                  </div>
                  <div className="mt-0.5 text-[11px] leading-tight text-[#8a7c70]">{feat.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. CATEGORIES SECTION (#event-types) */}
      <section id="event-types" className="mx-auto max-w-[1320px] px-5 pt-14 pb-12 sm:px-8 lg:px-10">
        <h2 className="lp-heading text-2xl font-bold text-[#4a3f35] sm:text-[32px]">
          {t.categories.heading}
        </h2>
        <p className="mt-2 text-sm text-[#786c61] sm:text-[15px]">{t.categories.subtitle}</p>

        <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {CATEGORIES.map((cat) => {
            const label = locale === 'km' ? cat.nameKm : cat.nameEn;
            const targetHref =
              cat.slug === 'zoroqt-gift-store'
                ? '/gift-store'
                : `/templates?category=${cat.slug}`;
            return (
              <Link
                key={cat.uuid}
                to={targetHref}
                className="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-[#efe7dc] bg-[#f7f1e8] px-4 py-6 text-center transition duration-300 hover:-translate-y-1 hover:border-[#c8b29b] hover:bg-white hover:shadow-md"
              >
                <CategoryIcon
                  iconUrl={cat.iconUrl}
                  slug={cat.slug}
                  alt={label}
                  className="size-12 object-contain opacity-85 transition group-hover:scale-105 group-hover:opacity-100"
                />
                <span className="text-[13px] font-semibold text-[#4a3f35]">{label}</span>
              </Link>
            );
          })}
        </div>

        <div className="lp-section-divider mt-14" />
      </section>

      {/* 3. DIGITAL TEMPLATES CAROUSELS (#pricing — 3 Horizontal Rows: PHKA, BORAN, ROYAL) */}
      <section id="pricing" className="mx-auto max-w-[1320px] scroll-mt-20 px-5 pb-14 sm:px-8 lg:px-10">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <h2 className="lp-heading text-2xl font-bold text-[#4a3f35] sm:text-[32px]">
            {t.sections.templatesHeading}{' '}
            <span className="text-[#9b7763]">{t.sections.templatesHighlight}</span>
          </h2>
          <Link
            to="/templates"
            className="rounded-full border border-[#e3d9cc] bg-white px-4.5 py-2 text-xs font-semibold text-[#5b4d40] transition hover:border-[#9b7763] hover:text-[#9b7763]"
          >
            {t.sections.seeAll}
          </Link>
        </div>

        <div className="space-y-6">
          {[row1, row2, row3].map((row, idx) => (
            <HorizontalRail key={idx}>
              {row.map((tmpl) => (
                <DigitalTemplateCard
                  key={tmpl.uuid}
                  template={tmpl}
                  className="w-[242px] shrink-0 sm:w-[252px]"
                />
              ))}
            </HorizontalRail>
          ))}
        </div>

        <div className="lp-section-divider mt-14" />
      </section>

      {/* 4. THE SIGNATURE CUSTOM DESIGN (#custom-templates) */}
      <section
        id="custom-templates"
        className="mx-auto max-w-[1320px] scroll-mt-20 px-5 pb-14 sm:px-8 lg:px-10"
      >
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <h2 className="lp-heading text-2xl font-bold text-[#4a3f35] sm:text-[34px]">
            {t.sections.customHeading}{' '}
            <span className="text-[#9b7763]">{t.sections.customHighlight}</span>
          </h2>
          <Link
            to="/templates?type=custom"
            className="rounded-full border border-[#e3d9cc] bg-white px-4.5 py-2 text-xs font-semibold text-[#5b4d40] transition hover:border-[#9b7763] hover:text-[#9b7763]"
          >
            {t.sections.seeAll}
          </Link>
        </div>

        <HorizontalRail>
          {customTemplates.map((tmpl) => (
            <DigitalTemplateCard
              key={tmpl.uuid}
              template={tmpl}
              className="w-[242px] shrink-0 sm:w-[252px]"
            />
          ))}
        </HorizontalRail>
      </section>

      {/* 5. CUSTOM DESIGN REQUEST BANNER (#custom-design — Matches step_12_shot_5) */}
      <section id="custom-design" className="scroll-mt-20 bg-[#f3ece2] py-16">
        <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-7">
            <h2 className="lp-heading text-2xl font-bold text-[#4a3f35] sm:text-[34px]">
              {t.customBanner.heading}
            </h2>
            <div className="mt-3.5 inline-block rounded-full bg-[#9b7763] px-4 py-1.5 text-xs font-semibold text-white">
              {t.customBanner.pill}
            </div>

            <ul className="mt-6 space-y-3.5">
              {t.customBanner.bullets.map((bullet, i) => (
                <li key={i} className="flex items-start gap-3 text-[15px] text-[#4a3f35]">
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[#e5dacb] text-[#8d6b56]">
                    <Check className="size-3.5" strokeWidth={2.6} />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <a
              href={SITE_CONFIG.telegramUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#9b7763] px-6 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(117,85,69,0.2)] transition hover:-translate-y-0.5 hover:bg-[#896653]"
            >
              <Pencil className="size-4" />
              <span>{t.customBanner.cta}</span>
            </a>
          </div>

          {/* 2-Step Graphic Flow */}
          <div className="flex items-center justify-center gap-4 sm:gap-7 lg:col-span-5">
            <div className="flow-box">
              <span className="flow-badge">1</span>
              <Upload className="size-8 text-[#9b7763]" strokeWidth={1.7} />
              <span className="mt-2 text-sm font-bold text-[#4a3f35]">
                {t.customBanner.step1Title}
              </span>
              <span className="mt-0.5 rounded-full bg-[#f2ebe1] px-2.5 py-0.5 text-[11px] font-medium text-[#786c61]">
                {t.customBanner.step1Sub}
              </span>
            </div>

            {/* Curved Arrow */}
            <svg viewBox="0 0 80 36" className="w-12 shrink-0 text-[#ccb8a3] sm:w-16" fill="none">
              <path
                d="M4 26 C24 6, 52 6, 72 24"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <path
                d="M63 25 L73 25 L70 15"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div className="flow-box">
              <span className="flow-badge">2</span>
              <ImagePlus className="size-8 text-[#9b7763]" strokeWidth={1.7} />
              <span className="mt-2 text-sm font-bold text-[#4a3f35]">
                {t.customBanner.step2Title}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 6. ZOROQT GIFT STORE (#gift-store — Matches step_12_shot_6) */}
      <section
        id="gift-store"
        className="mx-auto max-w-[1320px] scroll-mt-20 px-5 pt-16 pb-14 sm:px-8 lg:px-10"
      >
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <h2 className="lp-heading text-2xl font-bold text-[#4a3f35] sm:text-[34px]">
            {t.sections.giftHeading}{' '}
            <span className="text-[#9b7763]">{t.sections.giftHighlight}</span>
          </h2>
          <Link
            to="/gift-store"
            className="rounded-full border border-[#e3d9cc] bg-white px-4.5 py-2 text-xs font-semibold text-[#5b4d40] transition hover:border-[#9b7763] hover:text-[#9b7763]"
          >
            {t.sections.seeAll}
          </Link>
        </div>

        <HorizontalRail>
          {featuredGifts.map((gift) => (
            <GiftProductCard
              key={gift.uuid}
              gift={gift}
              className="w-[242px] shrink-0 sm:w-[252px]"
            />
          ))}
        </HorizontalRail>

        <div className="lp-section-divider mt-14" />
      </section>

      {/* 7. PHYSICAL INVITATIONS (#physical-invitation — Matches step_12_shot_7) */}
      <section
        id="physical-invitation"
        className="mx-auto max-w-[1320px] scroll-mt-20 px-5 pb-14 sm:px-8 lg:px-10"
      >
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2 className="lp-heading text-2xl font-bold text-[#4a3f35] sm:text-[34px]">
            {t.sections.physicalHeading}{' '}
            <span className="text-[#9b7763]">{t.sections.physicalHighlight}</span>
          </h2>
          <Link
            to="/physical-invitation"
            className="rounded-full border border-[#e3d9cc] bg-white px-4.5 py-2 text-xs font-semibold text-[#5b4d40] transition hover:border-[#9b7763] hover:text-[#9b7763]"
          >
            {t.sections.seeAll}
          </Link>
        </div>

        <div className="space-y-10">
          {PHYSICAL_TYPES.map((tier) => {
            const items = PHYSICAL_TEMPLATES.filter((p) => p.typeSlug === tier.slug);
            if (items.length === 0) return null;
            return (
              <div key={tier.uuid}>
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-[#4a3f35] sm:text-xl">{tier.name}</h3>
                  <Link
                    to={`/physical-invitation?type=${tier.slug}`}
                    className="text-xs font-semibold text-[#9b7763] hover:underline"
                  >
                    {t.sections.seeAllTier(tier.name)}
                  </Link>
                </div>
                <HorizontalRail>
                  {items.map((item) => (
                    <PhysicalProductCard
                      key={item.uuid}
                      item={item}
                      className="w-[242px] shrink-0 sm:w-[252px]"
                    />
                  ))}
                </HorizontalRail>
              </div>
            );
          })}
        </div>

        <div className="lp-section-divider mt-14" />
      </section>

      {/* 8. WHY CHOOSE US (#why-choose-us — Matches step_12_shot_9 top) */}
      <section
        id="why-choose-us"
        className="mx-auto max-w-[1320px] scroll-mt-20 px-5 pb-20 sm:px-8 lg:px-10"
      >
        <h2 className="lp-heading text-2xl font-bold text-[#4a3f35] sm:text-[34px]">
          {t.whyChooseUs.heading}
        </h2>

        <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
          {t.whyChooseUs.items.map((item) => (
            <div key={item.type} className="flex flex-col items-center text-center">
              <div className="flex size-16 items-center justify-center rounded-full bg-[#f5efe5] shadow-2xs">
                <FeatureIllustration type={item.type} className="size-8" />
              </div>
              <h3 className="mt-3.5 text-sm font-bold text-[#4a3f35]">{item.title}</h3>
              <p className="mt-1 text-xs text-[#786c61]">{item.sub}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
