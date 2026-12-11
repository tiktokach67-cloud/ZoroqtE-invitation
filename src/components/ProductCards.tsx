import React, { useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Eye, ShoppingBag, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  DigitalTemplate,
  GiftItem,
  PhysicalTemplate,
  SITE_CONFIG,
  getCategoryName,
} from '../data/catalog';
import { SmartImage } from './SmartImage';

export const DigitalTemplateCard: React.FC<{
  template: DigitalTemplate;
  className?: string;
}> = ({ template, className = '' }) => {
  const { locale, t, useTemplateFree } = useApp();
  const navigate = useNavigate();
  const catLabel = getCategoryName(template.categorySlug, locale);

  const handleUseFree = () => {
    useTemplateFree(template);
    navigate('/dashboard');
  };

  return (
    <div className={`lp-card flex flex-col p-3 ${className}`}>
      <Link
        to={`/templates/${template.uuid}?from=home`}
        className="group relative block overflow-hidden rounded-xl"
      >
        <SmartImage
          src={template.thumbnailUrl}
          alt={template.name}
          aspectClassName="aspect-[10/11.5]"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute top-2.5 right-2.5 rounded-full bg-[#836958]/85 px-2.5 py-0.5 text-[10.5px] font-medium text-white backdrop-blur-xs">
          {catLabel}
        </span>
      </Link>

      <div className="mt-3 flex flex-1 flex-col">
        <Link
          to={`/templates/${template.uuid}?from=home`}
          className="line-clamp-1 text-[15px] font-semibold text-[#3c3229] transition hover:text-[#9b7763]"
        >
          {template.name}
        </Link>
        {template.description ? (
          <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-[#786c61]">
            {template.description.replace(/\n/g, ' ')}
          </p>
        ) : (
          <div className="mt-1 h-[38px]" />
        )}

        <div className="mt-3.5 flex items-center justify-between gap-2 pt-1">
          <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-600/20">
            {t.sections.free}
          </span>
          <div className="flex items-center gap-1.5">
            <Link
              to={`/templates/${template.uuid}?from=home`}
              aria-label={t.sections.viewDetails}
              className="inline-flex size-9 items-center justify-center rounded-xl border border-[#e7dfd4] bg-white text-[#5d4f43] transition hover:border-[#9b7763] hover:text-[#9b7763]"
            >
              <Eye className="size-4" />
            </Link>
            <button
              type="button"
              onClick={handleUseFree}
              className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#5f817d] px-3 text-xs font-semibold text-white transition hover:bg-[#50706c]"
            >
              <Sparkles className="size-3.5" />
              <span>{t.sections.buy}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export const GiftProductCard: React.FC<{ gift: GiftItem; className?: string }> = ({
  gift,
  className = '',
}) => {
  const { locale, t } = useApp();
  const catLabel = getCategoryName(gift.categorySlug, locale);
  const tgHref = `${SITE_CONFIG.telegramUrl}?text=${encodeURIComponent(
    `Hello Zoroqt, I am interested in ${gift.name} priced at $${gift.price}.`
  )}`;

  return (
    <div className={`lp-card flex flex-col p-3 ${className}`}>
      <Link
        to={`/gift-store/${gift.uuid}?from=home`}
        className="group relative block overflow-hidden rounded-xl"
      >
        <SmartImage
          src={gift.imageUrl}
          alt={gift.name}
          aspectClassName="aspect-[10/11]"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute top-2.5 right-2.5 rounded-full bg-[#836958]/85 px-2.5 py-0.5 text-[10.5px] font-medium text-white backdrop-blur-xs">
          {catLabel}
        </span>
      </Link>

      <div className="mt-3 flex flex-1 flex-col justify-between">
        <Link
          to={`/gift-store/${gift.uuid}?from=home`}
          className="line-clamp-1 text-[14.5px] font-semibold text-[#3c3229] transition hover:text-[#9b7763]"
        >
          {gift.name}
        </Link>

        <div className="mt-3 flex items-center justify-between gap-2">
          <span className="text-[15.5px] font-bold text-[#6e5645]">${gift.price}</span>
          <div className="flex items-center gap-1.5">
            <Link
              to={`/gift-store/${gift.uuid}?from=home`}
              aria-label={t.sections.viewDetails}
              className="inline-flex size-9 items-center justify-center rounded-xl border border-[#e7dfd4] bg-white text-[#5d4f43] transition hover:border-[#9b7763] hover:text-[#9b7763]"
            >
              <Eye className="size-4" />
            </Link>
            <a
              href={tgHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-[#9b7763] px-3.5 text-xs font-semibold text-white transition hover:bg-[#876552]"
            >
              <ShoppingBag className="size-3.5" />
              <span>{t.sections.buy}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export const PhysicalProductCard: React.FC<{
  item: PhysicalTemplate;
  className?: string;
}> = ({ item, className = '' }) => {
  const { locale, t } = useApp();
  const catLabel = getCategoryName(item.categorySlug, locale);
  const tgHref = `${SITE_CONFIG.telegramUrl}?text=${encodeURIComponent(
    `Hello Zoroqt, I am interested in the ${item.title} printed invitation priced at $${item.price} per invitation.`
  )}`;

  return (
    <div className={`lp-card flex flex-col p-3 ${className}`}>
      <Link
        to={`/physical-invitation/${item.uuid}?from=home`}
        className="group relative block overflow-hidden rounded-xl"
      >
        <SmartImage
          src={item.imageUrl}
          alt={item.title}
          aspectClassName="aspect-[10/11]"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute top-2.5 right-2.5 rounded-full bg-[#836958]/85 px-2.5 py-0.5 text-[10.5px] font-medium text-white backdrop-blur-xs">
          {catLabel}
        </span>
      </Link>

      <div className="mt-3 flex flex-1 flex-col">
        <Link
          to={`/physical-invitation/${item.uuid}?from=home`}
          className="line-clamp-1 text-[14.5px] font-semibold text-[#3c3229] transition hover:text-[#9b7763]"
        >
          {item.title}
        </Link>
        <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-[#786c61]">
          {item.description.replace(/\n/g, ' ')}
        </p>

        <div className="mt-3.5 flex items-center justify-between gap-2 pt-1">
          <span className="text-[15.5px] font-bold text-[#6e5645]">${item.price}</span>
          <div className="flex items-center gap-1.5">
            <Link
              to={`/physical-invitation/${item.uuid}?from=home`}
              aria-label={t.sections.viewDetails}
              className="inline-flex size-9 items-center justify-center rounded-xl border border-[#e7dfd4] bg-white text-[#5d4f43] transition hover:border-[#9b7763] hover:text-[#9b7763]"
            >
              <Eye className="size-4" />
            </Link>
            <a
              href={tgHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-[#9b7763] px-3.5 text-xs font-semibold text-white transition hover:bg-[#876552]"
            >
              <ShoppingBag className="size-3.5" />
              <span>{t.sections.buy}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export const HorizontalRail: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const railRef = useRef<HTMLDivElement>(null);

  const scrollByAmount = (dir: -1 | 1) => {
    if (!railRef.current) return;
    railRef.current.scrollBy({ left: dir * 560, behavior: 'smooth' });
  };

  return (
    <div className="group/rail relative">
      <button
        type="button"
        onClick={() => scrollByAmount(-1)}
        aria-label="Previous"
        className="absolute top-1/2 left-2 z-20 hidden size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#e5dccf] bg-white/95 text-[#5a4a3f] shadow-md transition hover:scale-105 hover:text-[#9b7763] sm:flex"
      >
        <ChevronLeft className="size-5" />
      </button>

      <div
        ref={railRef}
        className="template-scroll-rail flex gap-4 overflow-x-auto py-1 pr-4"
      >
        {children}
      </div>

      <button
        type="button"
        onClick={() => scrollByAmount(1)}
        aria-label="Next"
        className="absolute top-1/2 right-2 z-20 hidden size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#e5dccf] bg-white/95 text-[#5a4a3f] shadow-md transition hover:scale-105 hover:text-[#9b7763] sm:flex"
      >
        <ChevronRight className="size-5" />
      </button>
    </div>
  );
};
