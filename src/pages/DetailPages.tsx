import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Images,
  PlayCircle,
  Send,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import {
  DigitalTemplateCard,
  GiftProductCard,
  PhysicalProductCard,
} from '../components/ProductCards';
import { SmartImage } from '../components/SmartImage';
import { useApp } from '../context/AppContext';
import {
  DIGITAL_TEMPLATES,
  GIFTS,
  PHYSICAL_TEMPLATES,
  SITE_CONFIG,
  getCategoryName,
} from '../data/catalog';
import { HeroPreviewCard } from './HeroPreviewPage';

export const TemplateDetailPage: React.FC = () => {
  const { uuid } = useParams();
  const navigate = useNavigate();
  const { locale, t, useTemplateFree } = useApp();

  const template =
    DIGITAL_TEMPLATES.find((d) => d.uuid === uuid) || DIGITAL_TEMPLATES[0];

  const allPhotos = [template.thumbnailUrl, ...template.galleryUrls];
  const [viewMode, setViewMode] = useState<'interactive' | 'photos'>('interactive');
  const [activeIdx, setActiveIdx] = useState(0);
  const [videoOpen, setVideoOpen] = useState(false);

  useEffect(() => {
    setActiveIdx(0);
    setVideoOpen(false);
    setViewMode('interactive');
  }, [template.uuid]);

  const related = DIGITAL_TEMPLATES.filter((d) => d.uuid !== template.uuid).slice(0, 3);
  const catLabel = getCategoryName(template.categorySlug, locale);

  return (
    <div className="mx-auto max-w-[1140px] px-5 pt-28 pb-20 sm:px-8 lg:px-10">
      <Link
        to="/templates"
        className="inline-flex items-center gap-2 text-sm font-medium text-[#786c61] transition hover:text-[#4a3f35]"
      >
        <ArrowLeft className="size-4" />
        <span>{t.detail.backToTemplates}</span>
      </Link>

      {/* Interactive Mode vs Cover Artwork Switcher */}
      <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center rounded-full border border-[#e6ddd1] bg-white p-1">
          <button
            type="button"
            onClick={() => setViewMode('interactive')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition ${
              viewMode === 'interactive'
                ? 'bg-[#5f817d] text-white shadow-xs'
                : 'text-[#6c5e52] hover:text-[#3d3228]'
            }`}
          >
            <Smartphone className="size-3.5" />
            <span>{locale === 'km' ? 'សាកល្បងគំរូផ្ទាល់' : 'Interactive Live Preview'}</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('photos')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition ${
              viewMode === 'photos'
                ? 'bg-[#9b7763] text-white shadow-xs'
                : 'text-[#6c5e52] hover:text-[#3d3228]'
            }`}
          >
            <Images className="size-3.5" />
            <span>
              {t.detail.coverAndGallery} ({allPhotos.length})
            </span>
          </button>
        </div>

        <span className="text-xs font-medium text-[#8d745f]">
          {locale === 'km'
            ? 'ចុច "បើកសំបុត្រ" នៅក្នុងទូរស័ព្ទខាងក្រោមដើម្បីសាកល្បងម៉ូតនេះផ្ទាល់!'
            : 'Click "Open Invitation" inside the phone below to test this template live!'}
        </span>
      </div>

      {/* Main Viewer Box */}
      <div className="relative mt-3 overflow-hidden rounded-3xl border border-[#ece3d6] bg-white p-5 shadow-xs sm:p-8">
        {template.previewVideoUrl && (
          <button
            type="button"
            onClick={() => setVideoOpen(true)}
            className="absolute top-5 left-5 z-20 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#4a443f]/90 px-4 py-2 text-xs font-semibold text-white shadow-md backdrop-blur-xs transition hover:bg-[#322d29]"
          >
            <PlayCircle className="size-4" />
            <span>{t.detail.watchVideo}</span>
          </button>
        )}

        {viewMode === 'interactive' ? (
          <div className="flex justify-center py-2">
            <div className="phone-shell">
              <div className="phone-screen">
                <div className="phone-island" />
                <HeroPreviewCard embedded templateOverride={template.uuid} />
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="relative mx-auto max-w-[380px]">
              <SmartImage
                src={allPhotos[activeIdx]}
                alt={`${template.name} preview ${activeIdx + 1}`}
                aspectClassName="aspect-[9/15.5] rounded-2xl shadow-md"
              />
            </div>

            {allPhotos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIdx((i) => (i - 1 + allPhotos.length) % allPhotos.length)
                  }
                  aria-label="Previous photo"
                  className="absolute top-1/2 left-4 z-10 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#e6ddd2] bg-white/95 text-[#5a4a3e] shadow-sm transition hover:scale-105"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIdx((i) => (i + 1) % allPhotos.length)}
                  aria-label="Next photo"
                  className="absolute top-1/2 right-4 z-10 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#e6ddd2] bg-white/95 text-[#5a4a3e] shadow-sm transition hover:scale-105"
                >
                  <ChevronRight className="size-5" />
                </button>
              </>
            )}

            <span className="absolute right-5 bottom-5 rounded-full bg-[#4a443f]/85 px-3 py-1 text-xs font-semibold text-white">
              {activeIdx + 1} / {allPhotos.length}
            </span>
          </>
        )}
      </div>

      {/* Thumbnail Strip when viewing photos and multiple exist */}
      {viewMode === 'photos' && allPhotos.length > 1 && (
        <div className="mt-3.5 flex items-center justify-center gap-2.5 overflow-x-auto py-1">
          {allPhotos.map((photo, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={`size-16 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 transition ${
                idx === activeIdx
                  ? 'border-[#9b7763] shadow-sm'
                  : 'border-transparent opacity-65 hover:opacity-100'
              }`}
            >
              <SmartImage src={photo} alt="" aspectClassName="h-full w-full" />
            </button>
          ))}
        </div>
      )}

      {/* Details & Free Action Card */}
      <div className="mt-8 grid grid-cols-1 gap-8 rounded-3xl border border-[#ece3d6] bg-white p-6 shadow-xs sm:p-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-[#9b7763] uppercase">
            <Sparkles className="size-3.5" />
            <span>{t.detail.invitationDesign}</span>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold text-[#3c3128] sm:text-3xl">
              {template.name}
            </h1>
            <span className="rounded-full bg-[#efe7dc] px-3 py-1 text-xs font-semibold text-[#7a5d48]">
              {catLabel}
            </span>
          </div>

          <p className="mt-4 whitespace-pre-line text-sm leading-[1.85] text-[#6d5f53]">
            {template.description ||
              'Digital E-Invitation ជំនាន់ចុងក្រោយ ដែលរួមបញ្ចូលគ្នារវាងភាពទាន់សម័យ និង ភាពប្រណិត — បើកឱ្យប្រើប្រាស់ និងកែសម្រួលដោយឥតគិតថ្លៃ ១០០%។'}
          </p>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-[#efe7dc] bg-[#fdfaf5] p-6 lg:col-span-5">
          <div>
            <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold tracking-wider text-emerald-700 uppercase ring-1 ring-emerald-600/20">
              {t.detail.oneTimePrice}
            </span>
            <div className="mt-2 flex items-baseline gap-2.5">
              <span className="text-3xl font-extrabold text-[#4a392b]">
                {t.sections.free}
              </span>
              <span className="text-sm font-medium text-[#8f8072]">$0.00</span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[#786c61]">
              {t.detail.unlockNote}
            </p>

            <div className="mt-5 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  useTemplateFree(template);
                  navigate('/dashboard');
                }}
                className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#5f817d] px-6 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(74,105,101,0.2)] transition hover:-translate-y-0.5 hover:bg-[#50706c]"
              >
                <Sparkles className="size-4" />
                <span>{t.detail.buyToUnlock}</span>
              </button>

              <div className="flex gap-2">
                {template.previewVideoUrl && (
                  <button
                    type="button"
                    onClick={() => setVideoOpen(true)}
                    className="lp-btn-outline flex-1 cursor-pointer"
                  >
                    <PlayCircle className="size-4" />
                    <span>{t.detail.watchVideo}</span>
                  </button>
                )}
                <Link
                  to={`/templates/hero-preview?template=${template.uuid}`}
                  className="lp-btn-outline flex-1"
                >
                  <ExternalLink className="size-4" />
                  <span>{t.detail.liveDemo}</span>
                </Link>
              </div>
            </div>
          </div>

          <ul className="mt-6 space-y-2 border-t border-[#ebe2d5] pt-4">
            {t.detail.perks.map((perk) => (
              <li
                key={perk}
                className="flex items-center gap-2 text-xs font-medium text-[#5e5044]"
              >
                <CheckCircle2 className="size-4 shrink-0 text-[#5f817d]" />
                <span>{perk}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* You May Also Like */}
      <div className="mt-14">
        <h2 className="lp-heading text-2xl font-bold text-[#4a3f35]">
          {t.detail.youMayAlsoLike}
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
          {related.map((item) => (
            <DigitalTemplateCard key={item.uuid} template={item} />
          ))}
        </div>
      </div>

      {/* Video Preview Modal */}
      {videoOpen && template.previewVideoUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setVideoOpen(false)}
        >
          <div
            className="relative w-full max-w-[400px] overflow-hidden rounded-3xl bg-black shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setVideoOpen(false)}
              aria-label="Close video"
              className="absolute top-3 right-3 z-10 flex size-9 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white hover:bg-black"
            >
              <X className="size-5" />
            </button>
            <video
              src={template.previewVideoUrl}
              controls
              autoPlay
              playsInline
              className="max-h-[82vh] w-full object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export const GiftDetailPage: React.FC = () => {
  const { uuid } = useParams();
  const { locale, t } = useApp();

  const gift = GIFTS.find((g) => g.uuid === uuid) || GIFTS[0];
  const photos = gift.galleryUrls.length > 0 ? gift.galleryUrls : [gift.imageUrl];
  const [idx, setIdx] = useState(0);

  useEffect(() => setIdx(0), [gift.uuid]);

  const related = GIFTS.filter((g) => g.uuid !== gift.uuid).slice(0, 3);
  const catLabel = getCategoryName(gift.categorySlug, locale);
  const tgHref = `${SITE_CONFIG.telegramUrl}?text=${encodeURIComponent(
    `Hello Zoroqt, I am interested in ordering ${gift.name}.`
  )}`;

  return (
    <div className="mx-auto max-w-[1140px] px-5 pt-28 pb-20 sm:px-8 lg:px-10">
      <Link
        to="/gift-store"
        className="inline-flex items-center gap-2 text-sm font-medium text-[#786c61] transition hover:text-[#4a3f35]"
      >
        <ArrowLeft className="size-4" />
        <span>{t.detail.backToGifts}</span>
      </Link>

      <div className="mt-7 grid grid-cols-1 gap-8 rounded-3xl border border-[#ece3d6] bg-white p-6 shadow-xs sm:p-8 lg:grid-cols-12">
        <div className="relative lg:col-span-6">
          <SmartImage
            src={photos[idx]}
            alt={gift.name}
            aspectClassName="aspect-square rounded-2xl"
          />
          <span className="absolute right-3 bottom-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-semibold text-white">
            {idx + 1} / {photos.length}
          </span>
        </div>

        <div className="flex flex-col justify-center lg:col-span-6">
          <span className="text-xs font-bold tracking-widest text-[#9b7763] uppercase">
            {t.catalog.giftCollection}
          </span>
          <h1 className="mt-2 text-2xl font-bold text-[#3c3128] sm:text-3xl">
            {gift.name}
          </h1>
          <span className="mt-2 w-fit rounded-full bg-[#efe7dc] px-3 py-1 text-xs font-semibold text-[#7a5d48]">
            {catLabel}
          </span>
          <p className="mt-4 text-sm leading-relaxed text-[#6d5f53]">
            {gift.description}
          </p>
          <div className="mt-5 text-3xl font-extrabold text-[#4a392b]">
            ${gift.price}
          </div>

          <a
            href={tgHref}
            target="_blank"
            rel="noreferrer"
            className="lp-btn-gold mt-6 w-full sm:w-fit"
          >
            <Send className="size-4" />
            <span>{t.detail.orderTelegram}</span>
          </a>
          <p className="mt-3 text-xs leading-relaxed text-[#8a7d70]">
            {t.detail.telegramHint}
          </p>
        </div>
      </div>

      <div className="mt-14">
        <h2 className="lp-heading text-2xl font-bold text-[#4a3f35]">
          {t.detail.youMayAlsoLike}
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
          {related.map((g) => (
            <GiftProductCard key={g.uuid} gift={g} />
          ))}
        </div>
      </div>
    </div>
  );
};

export const PhysicalDetailPage: React.FC = () => {
  const { uuid } = useParams();
  const { t } = useApp();

  const item =
    PHYSICAL_TEMPLATES.find((p) => p.uuid === uuid) || PHYSICAL_TEMPLATES[0];
  const photos = item.galleryUrls.length > 0 ? item.galleryUrls : [item.imageUrl];
  const [idx, setIdx] = useState(0);

  useEffect(() => setIdx(0), [item.uuid]);

  const related = PHYSICAL_TEMPLATES.filter((p) => p.uuid !== item.uuid).slice(0, 3);
  const tgHref = `${SITE_CONFIG.telegramUrl}?text=${encodeURIComponent(
    `Hello Zoroqt, I am interested in the ${item.title} printed invitation.`
  )}`;

  return (
    <div className="mx-auto max-w-[1140px] px-5 pt-28 pb-20 sm:px-8 lg:px-10">
      <Link
        to="/physical-invitation"
        className="inline-flex items-center gap-2 text-sm font-medium text-[#786c61] transition hover:text-[#4a3f35]"
      >
        <ArrowLeft className="size-4" />
        <span>{t.detail.backToPhysical}</span>
      </Link>

      <div className="mt-7 grid grid-cols-1 gap-8 rounded-3xl border border-[#ece3d6] bg-white p-6 shadow-xs sm:p-8 lg:grid-cols-12">
        <div className="relative lg:col-span-6">
          <SmartImage
            src={photos[idx]}
            alt={item.title}
            aspectClassName="aspect-square rounded-2xl"
          />
          {photos.length > 1 && (
            <div className="mt-3 flex gap-2">
              {photos.map((p, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIdx(i)}
                  className={`size-14 cursor-pointer overflow-hidden rounded-xl border-2 ${
                    i === idx ? 'border-[#9b7763]' : 'border-transparent opacity-65'
                  }`}
                >
                  <SmartImage src={p} alt="" aspectClassName="h-full w-full" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center lg:col-span-6">
          <span className="text-xs font-bold tracking-widest text-[#9b7763] uppercase">
            {t.catalog.printedCollection}
          </span>
          <h1 className="mt-2 text-2xl font-bold text-[#3c3128] sm:text-3xl">
            {item.title}
          </h1>
          <p className="mt-4 whitespace-pre-line text-sm leading-[1.85] text-[#6d5f53]">
            {item.description}
          </p>
          <div className="mt-5 text-3xl font-extrabold text-[#4a392b]">
            ${item.price}
          </div>

          <a
            href={tgHref}
            target="_blank"
            rel="noreferrer"
            className="lp-btn-gold mt-6 w-full sm:w-fit"
          >
            <Send className="size-4" />
            <span>{t.detail.orderTelegram}</span>
          </a>
          <p className="mt-3 text-xs leading-relaxed text-[#8a7d70]">
            {t.detail.telegramHint}
          </p>
        </div>
      </div>

      <div className="mt-14">
        <h2 className="lp-heading text-2xl font-bold text-[#4a3f35]">
          {t.detail.youMayAlsoLike}
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
          {related.map((p) => (
            <PhysicalProductCard key={p.uuid} item={p} />
          ))}
        </div>
      </div>
    </div>
  );
};
