import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Gift, LayoutGrid, Package, Palette, ShoppingBag } from 'lucide-react';
import {
  DigitalTemplateCard,
  GiftProductCard,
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
} from '../data/catalog';

const CategoryFilterGrid: React.FC<{
  activeCategory: string;
  onSelect: (slug: string) => void;
  allLabel: string;
}> = ({ activeCategory, onSelect, allLabel }) => {
  const { locale } = useApp();

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <button
        type="button"
        onClick={() => onSelect('all')}
        className={`flex cursor-pointer flex-col items-center justify-center gap-2.5 rounded-2xl border px-4 py-5 text-center transition ${
          activeCategory === 'all'
            ? 'border-[#8c6b53] bg-white shadow-sm ring-1 ring-[#8c6b53]/30'
            : 'border-[#f0e8dd] bg-[#f6efe6] hover:bg-white'
        }`}
      >
        <LayoutGrid className="size-7 text-[#8c6b53]" strokeWidth={1.6} />
        <span className="text-[13px] font-semibold text-[#4a3f35]">{allLabel}</span>
      </button>

      {CATEGORIES.map((cat) => {
        const label = locale === 'km' ? cat.nameKm : cat.nameEn;
        const active = activeCategory === cat.slug;
        return (
          <button
            key={cat.uuid}
            type="button"
            onClick={() => onSelect(cat.slug)}
            className={`flex cursor-pointer flex-col items-center justify-center gap-2.5 rounded-2xl border px-4 py-5 text-center transition ${
              active
                ? 'border-[#8c6b53] bg-white shadow-sm ring-1 ring-[#8c6b53]/30'
                : 'border-[#f0e8dd] bg-[#f6efe6] hover:bg-white'
            }`}
          >
            <CategoryIcon
              iconUrl={cat.iconUrl}
              slug={cat.slug}
              alt={label}
              className="size-9 object-contain"
            />
            <span className="text-[13px] font-semibold text-[#4a3f35]">{label}</span>
          </button>
        );
      })}
    </div>
  );
};

export const TemplatesCatalogPage: React.FC = () => {
  const { t } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const categoryParam = searchParams.get('category') || 'all';
  const typeParam = (searchParams.get('type') as 'all' | 'standard' | 'custom') || 'all';
  const [page, setPage] = useState(1);
  const perPage = 8;

  const updateFilter = (key: string, val: string) => {
    const next = new URLSearchParams(searchParams);
    if (val === 'all') next.delete(key);
    else next.set(key, val);
    setSearchParams(next);
    setPage(1);
  };

  const filtered = useMemo(() => {
    return DIGITAL_TEMPLATES.filter((tmpl) => {
      if (categoryParam !== 'all' && tmpl.categorySlug !== categoryParam) return false;
      if (typeParam === 'standard' && tmpl.isCustom) return false;
      if (typeParam === 'custom' && !tmpl.isCustom) return false;
      return true;
    });
  }, [categoryParam, typeParam]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const currentPage = Math.min(page, totalPages);
  const slice = filtered.slice((currentPage - 1) * perPage, currentPage * perPage);

  return (
    <div className="mx-auto max-w-[1260px] px-5 pt-28 pb-20 sm:px-8 lg:px-10">
      <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#b4a393] uppercase">
        <Palette className="size-4" />
        <span>{t.catalog.invitationGallery}</span>
      </div>
      <h1 className="lp-heading mt-2 text-4xl font-bold text-[#b8afa6] sm:text-5xl">
        {t.catalog.digitalTitle}
      </h1>
      <p className="mt-2.5 text-sm text-[#a19589]">{t.catalog.digitalSub}</p>

      <div className="my-7 h-px bg-[#eee6da]" />

      <CategoryFilterGrid
        activeCategory={categoryParam}
        onSelect={(slug) => updateFilter('category', slug)}
        allLabel={t.catalog.all}
      />

      {/* Segmented Type Pills (All / Standard / Customization) */}
      <div className="mt-6 inline-flex flex-wrap items-center rounded-full border border-[#ebe2d6] bg-white p-1">
        {(
          [
            { id: 'all', label: t.catalog.all },
            { id: 'standard', label: t.catalog.standard },
            { id: 'custom', label: t.catalog.customization },
          ] as const
        ).map((tab) => {
          const active = typeParam === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => updateFilter('type', tab.id)}
              className={`cursor-pointer rounded-full px-5 py-2 text-sm font-semibold transition ${
                active
                  ? 'bg-[#f5eee4] text-[#7c5d47]'
                  : 'text-[#6c5e52] hover:text-[#4a3f35]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Count Header */}
      <div className="mt-6 flex items-center gap-2 text-xs font-bold tracking-widest text-[#8c6b53] uppercase">
        <ShoppingBag className="size-4" />
        <span>
          {typeParam === 'custom' ? t.catalog.customization : t.catalog.standard}
        </span>
        <span className="rounded-full bg-[#efe7dc] px-2.5 py-0.5 text-[11px] text-[#6d5747]">
          {filtered.length}
        </span>
      </div>

      {/* Grid */}
      <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {slice.map((tmpl) => (
          <DigitalTemplateCard key={tmpl.uuid} template={tmpl} />
        ))}
      </div>

      {/* Pagination */}
      {filtered.length > perPage && (
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#eee6da] pt-6">
          <span className="text-xs text-[#786c61]">
            {t.catalog.showing(
              (currentPage - 1) * perPage + 1,
              Math.min(currentPage * perPage, filtered.length),
              filtered.length
            )}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="cursor-pointer rounded-xl border border-[#e6ddd1] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#5a4b3f] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {t.catalog.previous}
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setPage(num)}
                className={`size-8 cursor-pointer rounded-xl text-xs font-bold transition ${
                  num === currentPage
                    ? 'bg-[#9b7763] text-white'
                    : 'border border-[#e6ddd1] bg-white text-[#5a4b3f] hover:border-[#9b7763]'
                }`}
              >
                {num}
              </button>
            ))}
            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="cursor-pointer rounded-xl border border-[#e6ddd1] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#5a4b3f] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {t.catalog.next}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export const GiftStorePage: React.FC = () => {
  const { t } = useApp();
  const [category, setCategory] = useState('all');

  const filtered = useMemo(() => {
    if (category === 'all') return GIFTS;
    return GIFTS.filter((g) => g.categorySlug === category);
  }, [category]);

  return (
    <div className="mx-auto max-w-[1260px] px-5 pt-28 pb-20 sm:px-8 lg:px-10">
      <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#b4a393] uppercase">
        <Gift className="size-4" />
        <span>{t.catalog.giftCollection}</span>
      </div>
      <h1 className="lp-heading mt-2 text-4xl font-bold text-[#b8afa6] sm:text-5xl">
        {t.catalog.giftTitle}
      </h1>
      <p className="mt-2.5 text-sm text-[#a19589]">{t.catalog.giftSub}</p>

      <div className="my-7 h-px bg-[#eee6da]" />

      <CategoryFilterGrid
        activeCategory={category}
        onSelect={setCategory}
        allLabel={t.catalog.allGifts}
      />

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map((gift) => (
          <GiftProductCard key={gift.uuid} gift={gift} />
        ))}
      </div>
    </div>
  );
};

export const PhysicalCatalogPage: React.FC = () => {
  const { t } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || 'all';
  const typeParam = searchParams.get('type') || 'all';
  const [page, setPage] = useState(1);
  const perPage = 6;

  const updateFilter = (key: string, val: string) => {
    const next = new URLSearchParams(searchParams);
    if (val === 'all') next.delete(key);
    else next.set(key, val);
    setSearchParams(next);
    setPage(1);
  };

  const filtered = useMemo(() => {
    return PHYSICAL_TEMPLATES.filter((item) => {
      if (categoryParam !== 'all' && item.categorySlug !== categoryParam) return false;
      if (typeParam !== 'all' && item.typeSlug !== typeParam) return false;
      return true;
    });
  }, [categoryParam, typeParam]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const currentPage = Math.min(page, totalPages);
  const slice = filtered.slice((currentPage - 1) * perPage, currentPage * perPage);

  return (
    <div className="mx-auto max-w-[1260px] px-5 pt-28 pb-20 sm:px-8 lg:px-10">
      <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#b4a393] uppercase">
        <Package className="size-4" />
        <span>{t.catalog.printedCollection}</span>
      </div>
      <h1 className="lp-heading mt-2 text-4xl font-bold text-[#b8afa6] sm:text-5xl">
        {t.catalog.physicalTitle}
      </h1>
      <p className="mt-2.5 text-sm text-[#a19589]">{t.catalog.physicalSub}</p>

      <div className="my-7 h-px bg-[#eee6da]" />

      <CategoryFilterGrid
        activeCategory={categoryParam}
        onSelect={(slug) => updateFilter('category', slug)}
        allLabel={t.catalog.all}
      />

      {/* Tier Tabs (All / The Signature Premium / Premium / Luxury / Classic) */}
      <div className="mt-6 inline-flex flex-wrap items-center rounded-full border border-[#ebe2d6] bg-white p-1">
        <button
          type="button"
          onClick={() => updateFilter('type', 'all')}
          className={`cursor-pointer rounded-full px-4.5 py-2 text-sm font-semibold transition ${
            typeParam === 'all' ? 'bg-[#f5eee4] text-[#7c5d47]' : 'text-[#6c5e52]'
          }`}
        >
          {t.catalog.all}
        </button>
        {PHYSICAL_TYPES.map((tier) => (
          <button
            key={tier.uuid}
            type="button"
            onClick={() => updateFilter('type', tier.slug)}
            className={`cursor-pointer rounded-full px-4.5 py-2 text-sm font-semibold transition ${
              typeParam === tier.slug ? 'bg-[#f5eee4] text-[#7c5d47]' : 'text-[#6c5e52]'
            }`}
          >
            {tier.name}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
        {slice.map((item) => (
          <PhysicalProductCard key={item.uuid} item={item} />
        ))}
      </div>

      {filtered.length > perPage && (
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#eee6da] pt-6">
          <span className="text-xs text-[#786c61]">
            {t.catalog.showing(
              (currentPage - 1) * perPage + 1,
              Math.min(currentPage * perPage, filtered.length),
              filtered.length
            )}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="cursor-pointer rounded-xl border border-[#e6ddd1] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#5a4b3f] disabled:opacity-40"
            >
              {t.catalog.previous}
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setPage(num)}
                className={`size-8 cursor-pointer rounded-xl text-xs font-bold transition ${
                  num === currentPage
                    ? 'bg-[#9b7763] text-white'
                    : 'border border-[#e6ddd1] bg-white text-[#5a4b3f]'
                }`}
              >
                {num}
              </button>
            ))}
            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="cursor-pointer rounded-xl border border-[#e6ddd1] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#5a4b3f] disabled:opacity-40"
            >
              {t.catalog.next}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
