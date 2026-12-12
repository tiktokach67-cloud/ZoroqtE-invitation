import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check,
  Copy,
  DollarSign,
  ExternalLink,
  Heart,
  LayoutDashboard,
  LogOut,
  Plus,
  Sparkles,
  Store,
  Trash2,
  Users,
} from 'lucide-react';
import { FlagIcon, ZoroqtLogo } from '../components/BrandAssets';
import { SmartImage } from '../components/SmartImage';
import { encodeSharePayload, useApp } from '../context/AppContext';
import { DIGITAL_TEMPLATES } from '../data/catalog';
import { HeroPreviewCard } from './HeroPreviewPage';

export const DashboardPage: React.FC = () => {
  const {
    user,
    logout,
    locale,
    setLocale,
    eventConfig,
    updateEventConfig,
    guests,
    addGuest,
    removeGuest,
  } = useApp();

  const [tab, setTab] = useState<'editor' | 'guests' | 'templates'>('editor');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [newGuestName, setNewGuestName] = useState('');
  const [newGuestSide, setNewGuestSide] = useState<'Groom' | 'Bride'>('Groom');
  const [newGuestGift, setNewGuestGift] = useState('');

  const displayName = user?.name || 'Zoroqt Studio';
  const displayEmail = user?.email || 'free@zoroqte-invitation.com';

  const confirmedCount = guests
    .filter((g) => g.status === 'Confirmed')
    .reduce((acc, g) => acc + g.guestsCount, 0);
  const totalGiftUsd = guests.reduce((acc, g) => acc + g.giftUsd, 0);

  const buildShareQuery = (guestName?: string) => {
    const params = new URLSearchParams();
    params.set('template', eventConfig.templateUuid);
    const encoded = encodeSharePayload(eventConfig);
    if (encoded) params.set('d', encoded);
    if (guestName) params.set('guest', guestName);
    return params.toString();
  };

  const copyInviteLink = (guestName?: string, id = 'main') => {
    const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');
    const url = `${window.location.origin}${basePath}/templates/hero-preview?${buildShareQuery(
      guestName
    )}`;
    navigator.clipboard?.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleAddGuest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGuestName.trim()) return;
    addGuest({
      name: newGuestName.trim(),
      side: newGuestSide,
      status: 'Confirmed',
      guestsCount: 2,
      giftUsd: parseFloat(newGuestGift) || 0,
    });
    setNewGuestName('');
    setNewGuestGift('');
  };

  return (
    <div className="min-h-screen bg-[#fdfaf5] text-[#4a3f35]">
      {/* Top Studio Bar */}
      <header className="sticky top-0 z-40 border-b border-[#eee7dc] bg-white/95 px-5 py-3 shadow-[0_2px_14px_rgba(75,61,47,0.05)] backdrop-blur-md sm:px-8">
        <div className="mx-auto flex max-w-[1340px] items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link to="/" className="transition-opacity hover:opacity-85">
              <ZoroqtLogo className="w-[165px] sm:w-[195px]" />
            </Link>
            <span className="hidden rounded-full border border-[#e6dccf] bg-[#f7f1e8] px-3 py-1 text-xs font-semibold text-[#8c6b53] sm:inline-flex">
              Free Studio
            </span>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3.5">
            <button
              type="button"
              onClick={() => setLocale(locale === 'km' ? 'en' : 'km')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#ebe3d7] bg-[#faf6f0] px-3 py-1.5 text-xs font-semibold text-[#5b4e42] hover:bg-[#f2ebe0]"
            >
              <FlagIcon lang={locale} />
              <span>{locale === 'km' ? 'ខ្មែរ' : 'EN'}</span>
            </button>

            <Link
              to="/"
              className="hidden items-center gap-1.5 rounded-full border border-[#e5dccf] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#5b4e42] transition hover:border-[#9b7763] sm:inline-flex"
            >
              <Store className="size-3.5" />
              <span>{locale === 'km' ? 'ទំព័រដើមហាង' : 'Storefront'}</span>
            </Link>

            <div className="hidden text-right md:block">
              <div className="text-xs font-bold text-[#3d332a]">{displayName}</div>
              <div className="text-[11px] text-[#8a7c6f]">{displayEmail}</div>
            </div>

            {user && (
              <button
                type="button"
                onClick={logout}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#9b7763] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#876552]"
              >
                <LogOut className="size-3.5" />
                <span>{locale === 'km' ? 'ចាកចេញ' : 'Log out'}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1340px] px-5 py-8 sm:px-8">
        {/* Welcome Banner & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="lp-heading text-2xl font-bold text-[#3d3228] sm:text-3xl">
              {locale === 'km'
                ? `សូមស្វាគមន៍, ${displayName}!`
                : `Welcome back, ${displayName}!`}
            </h1>
            <p className="mt-1 text-sm text-[#786c61]">
              {locale === 'km'
                ? 'គំរូធៀបទាំង ២២ ម៉ូតគឺឥតគិតថ្លៃ ១០០% — ជ្រើសរើសម៉ូត កែព័ត៌មាន និងចម្លងតំណភ្ជាប់ផ្ញើជូនភ្ញៀវបានភ្លាមៗ!'
                : 'All 22 templates are 100% free — switch designs, customize your details, and share personalized guest links!'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => copyInviteLink(undefined, 'top')}
              className="lp-btn-outline cursor-pointer"
            >
              {copiedId === 'top' ? (
                <Check className="size-4 text-emerald-600" />
              ) : (
                <Copy className="size-4" />
              )}
              <span>
                {copiedId === 'top'
                  ? locale === 'km'
                    ? 'បានចម្លងតំណភ្ជាប់!'
                    : 'Link Copied!'
                  : locale === 'km'
                    ? 'ចម្លងតំណភ្ជាប់ធៀប'
                    : 'Copy Invite Link'}
              </span>
            </button>
            <Link
              to={`/templates/hero-preview?${buildShareQuery()}`}
              className="lp-btn-gold"
            >
              <ExternalLink className="size-4" />
              <span>{locale === 'km' ? 'បើកមើលធៀបផ្ទាល់' : 'Open Live Invitation'}</span>
            </Link>
          </div>
        </div>

        {/* 4 Metric Cards */}
        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="lp-card min-w-0 p-4.5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#8a7c6f]">
              <span>{locale === 'km' ? 'ម៉ូតធៀបកំពុងប្រើ' : 'Active Template'}</span>
              <Sparkles className="size-4 shrink-0 text-[#9b7763]" />
            </div>
            <div
              title={eventConfig.templateName}
              className="mt-2 truncate text-lg font-bold text-[#3d3228]"
            >
              {eventConfig.templateName}
            </div>
            <div className="mt-0.5 text-[11px] font-medium text-emerald-700">
              ● Free &amp; Published Online
            </div>
          </div>

          <div className="lp-card p-4.5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#8a7c6f]">
              <span>{locale === 'km' ? 'បញ្ជីភ្ញៀវសរុប' : 'Guest Invitations'}</span>
              <Users className="size-4 text-[#9b7763]" />
            </div>
            <div className="mt-2 text-2xl font-extrabold text-[#3d3228]">{guests.length}</div>
            <div className="mt-0.5 text-[11px] text-[#786c61]">Unlimited personal links</div>
          </div>

          <div className="lp-card p-4.5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#8a7c6f]">
              <span>{locale === 'km' ? 'ភ្ញៀវបញ្ជាក់ចូលរួម (RSVP)' : 'Confirmed Headcount'}</span>
              <Heart className="size-4 text-[#9b7763]" />
            </div>
            <div className="mt-2 text-2xl font-extrabold text-[#3d3228]">{confirmedCount}</div>
            <div className="mt-0.5 text-[11px] text-[#786c61]">Attending ceremony</div>
          </div>

          <div className="lp-card p-4.5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#8a7c6f]">
              <span>{locale === 'km' ? 'កត់ត្រាចំណងដៃ (USD)' : 'Recorded Gifts (ចំណងដៃ)'}</span>
              <DollarSign className="size-4 text-[#9b7763]" />
            </div>
            <div className="mt-2 text-2xl font-extrabold text-[#5f817d]">
              ${totalGiftUsd.toLocaleString()}
            </div>
            <div className="mt-0.5 text-[11px] text-[#786c61]">Digital gift book</div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mt-8 inline-flex flex-wrap items-center gap-1 rounded-full border border-[#e7dfd3] bg-white p-1">
          <button
            type="button"
            onClick={() => setTab('editor')}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-xs font-bold transition sm:text-sm ${
              tab === 'editor'
                ? 'bg-[#9b7763] text-white shadow-xs'
                : 'text-[#6c5e52] hover:text-[#3d3228]'
            }`}
          >
            <LayoutDashboard className="size-4" />
            <span>{locale === 'km' ? 'កែសម្រួលធៀបអញ្ជើញ' : 'Invitation Editor'}</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('guests')}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-xs font-bold transition sm:text-sm ${
              tab === 'guests'
                ? 'bg-[#9b7763] text-white shadow-xs'
                : 'text-[#6c5e52] hover:text-[#3d3228]'
            }`}
          >
            <Users className="size-4" />
            <span>
              {locale === 'km' ? 'បញ្ជីភ្ញៀវ & ចំណងដៃ' : 'Guest Links & RSVP'} ({guests.length})
            </span>
          </button>
          <button
            type="button"
            onClick={() => setTab('templates')}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2 text-xs font-bold transition sm:text-sm ${
              tab === 'templates'
                ? 'bg-[#9b7763] text-white shadow-xs'
                : 'text-[#6c5e52] hover:text-[#3d3228]'
            }`}
          >
            <Sparkles className="size-4" />
            <span>
              {locale === 'km' ? 'ផ្លាស់ប្តូរម៉ូតធៀប (២២ ម៉ូតឥតគិតថ្លៃ)' : 'Switch Template (22 Free)'}
            </span>
          </button>
        </div>

        {/* TAB 1: LIVE INVITATION EDITOR + DYNAMIC PHONE PREVIEW */}
        {tab === 'editor' && (
          <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="lp-card space-y-4 p-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#efe7dc] pb-4">
                <h2 className="text-lg font-bold text-[#3d3228]">
                  {locale === 'km'
                    ? 'ព័ត៌មានកម្មវិធីមង្គល (កែផ្ទាល់)'
                    : 'Celebration Details (Live Sync)'}
                </h2>

                {/* Quick Template Switcher Dropdown right inside Editor */}
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-[#786c61]">
                    {locale === 'km' ? 'ម៉ូតធៀប:' : 'Design:'}
                  </span>
                  <select
                    aria-label="Active template design"
                    value={eventConfig.templateUuid}
                    onChange={(e) => {
                      const found = DIGITAL_TEMPLATES.find((t) => t.uuid === e.target.value);
                      if (found) {
                        updateEventConfig({
                          templateUuid: found.uuid,
                          templateName: found.name,
                        });
                      }
                    }}
                    className="h-9 rounded-xl border border-[#dfd5c6] bg-[#faf6f0] px-3 text-xs font-bold text-[#4a3f35] focus:border-[#9b7763] focus:outline-none"
                  >
                    {DIGITAL_TEMPLATES.map((tmpl) => (
                      <option key={tmpl.uuid} value={tmpl.uuid}>
                        {tmpl.name} — Free
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Monogram + Names */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-6">
                <div className="col-span-1">
                  <label className="block text-xs font-bold text-[#6e5d4f]">អក្សរកាត់ ១</label>
                  <input
                    type="text"
                    maxLength={3}
                    value={eventConfig.monogramInitial}
                    onChange={(e) => updateEventConfig({ monogramInitial: e.target.value })}
                    className="mt-1 h-10 w-full rounded-xl border border-[#e5dccf] bg-[#fdfbf8] px-3 text-center text-sm font-bold focus:border-[#9b7763] focus:outline-none"
                  />
                </div>
                <div className="col-span-1">
                  <label className="block text-xs font-bold text-[#6e5d4f]">អក្សរកាត់ ២</label>
                  <input
                    type="text"
                    maxLength={3}
                    value={eventConfig.monogramSecond}
                    onChange={(e) => updateEventConfig({ monogramSecond: e.target.value })}
                    className="mt-1 h-10 w-full rounded-xl border border-[#e5dccf] bg-[#fdfbf8] px-3 text-center text-sm font-bold focus:border-[#9b7763] focus:outline-none"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-[#6e5d4f]">
                    {locale === 'km' ? 'ឈ្មោះកូនប្រុស / ម្ចាស់កម្មវិធី' : 'Groom / Host 1'}
                  </label>
                  <input
                    type="text"
                    value={eventConfig.groomName}
                    onChange={(e) => updateEventConfig({ groomName: e.target.value })}
                    className="mt-1 h-10 w-full rounded-xl border border-[#e5dccf] bg-[#fdfbf8] px-3 text-sm focus:border-[#9b7763] focus:outline-none"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-[#6e5d4f]">
                    {locale === 'km' ? 'ឈ្មោះកូនស្រី / ម្ចាស់កម្មវិធី' : 'Bride / Host 2'}
                  </label>
                  <input
                    type="text"
                    value={eventConfig.brideName}
                    onChange={(e) => updateEventConfig({ brideName: e.target.value })}
                    className="mt-1 h-10 w-full rounded-xl border border-[#e5dccf] bg-[#fdfbf8] px-3 text-sm focus:border-[#9b7763] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#6e5d4f]">
                    {locale === 'km' ? 'មាតាបិតាកូនប្រុស' : "Groom's Parents"}
                  </label>
                  <input
                    type="text"
                    value={eventConfig.groomParents}
                    onChange={(e) => updateEventConfig({ groomParents: e.target.value })}
                    className="mt-1 h-10 w-full rounded-xl border border-[#e5dccf] bg-[#fdfbf8] px-3 text-sm focus:border-[#9b7763] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#6e5d4f]">
                    {locale === 'km' ? 'មាតាបិតាកូនស្រី' : "Bride's Parents"}
                  </label>
                  <input
                    type="text"
                    value={eventConfig.brideParents}
                    onChange={(e) => updateEventConfig({ brideParents: e.target.value })}
                    className="mt-1 h-10 w-full rounded-xl border border-[#e5dccf] bg-[#fdfbf8] px-3 text-sm focus:border-[#9b7763] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-[#6e5d4f]">
                    {locale === 'km' ? 'កាលបរិច្ឆេទសុរិយគតិ' : 'Event Date'}
                  </label>
                  <input
                    type="text"
                    value={eventConfig.dateText}
                    onChange={(e) => updateEventConfig({ dateText: e.target.value })}
                    className="mt-1 h-10 w-full rounded-xl border border-[#e5dccf] bg-[#fdfbf8] px-3 text-sm focus:border-[#9b7763] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#6e5d4f]">
                    {locale === 'km' ? 'កាលបរិច្ឆេទចន្ទគតិខ្មែរ' : 'Buddhist Calendar Date'}
                  </label>
                  <input
                    type="text"
                    value={eventConfig.buddhistDateText}
                    onChange={(e) => updateEventConfig({ buddhistDateText: e.target.value })}
                    className="mt-1 h-10 w-full rounded-xl border border-[#e5dccf] bg-[#fdfbf8] px-3 text-sm focus:border-[#9b7763] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#6e5d4f]">
                  {locale === 'km' ? 'ទីតាំងប្រារព្ធពិធី' : 'Venue & Time'}
                </label>
                <textarea
                  rows={2}
                  value={eventConfig.venueText}
                  onChange={(e) => updateEventConfig({ venueText: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#e5dccf] bg-[#fdfbf8] p-3 text-sm focus:border-[#9b7763] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-bold text-[#6e5d4f]">Google Maps URL</label>
                  <input
                    type="text"
                    value={eventConfig.mapUrl}
                    onChange={(e) => updateEventConfig({ mapUrl: e.target.value })}
                    className="mt-1 h-10 w-full rounded-xl border border-[#e5dccf] bg-[#fdfbf8] px-3 text-xs focus:border-[#9b7763] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#6e5d4f]">ABA Account Name</label>
                  <input
                    type="text"
                    value={eventConfig.abaAccountName}
                    onChange={(e) => updateEventConfig({ abaAccountName: e.target.value })}
                    className="mt-1 h-10 w-full rounded-xl border border-[#e5dccf] bg-[#fdfbf8] px-3 text-xs focus:border-[#9b7763] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#6e5d4f]">ABA Number</label>
                  <input
                    type="text"
                    value={eventConfig.abaAccountNumber}
                    onChange={(e) => updateEventConfig({ abaAccountNumber: e.target.value })}
                    className="mt-1 h-10 w-full rounded-xl border border-[#e5dccf] bg-[#fdfbf8] px-3 text-xs focus:border-[#9b7763] focus:outline-none"
                  />
                </div>
              </div>

              <div className="rounded-2xl border border-[#ebe3d6] bg-[#f8f3eb] p-4 text-xs text-[#6d5e50]">
                ✓ Every copied guest link encodes your selected template (
                <strong>{eventConfig.templateName}</strong>) and custom event text right in the
                URL, so guests on any phone see your exact invitation design!
              </div>
            </div>

            <div className="flex flex-col items-center lg:col-span-5">
              <div className="phone-shell">
                <div className="phone-screen">
                  <div className="phone-island" />
                  <HeroPreviewCard embedded templateOverride={eventConfig.templateUuid} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: GUEST LIST, PERSONAL INVITATION LINKS & GIFT TRACKER */}
        {tab === 'guests' && (
          <div className="mt-6 space-y-6">
            <form
              onSubmit={handleAddGuest}
              className="lp-card flex flex-wrap items-end gap-3 p-5"
            >
              <div className="min-w-[220px] flex-1">
                <label className="block text-xs font-bold text-[#6e5d4f]">
                  {locale === 'km'
                    ? 'ឈ្មោះភ្ញៀវកិត្តិយស (សម្រាប់ដាក់លើក្របសំបុត្រ)'
                    : 'Honored Guest Name (shown on cover plaque)'}
                </label>
                <input
                  type="text"
                  value={newGuestName}
                  onChange={(e) => setNewGuestName(e.target.value)}
                  placeholder="ឧ. ឯកឧត្តម ចាន់ សុផល និង លោកជំទាវ"
                  className="mt-1 h-10 w-full rounded-xl border border-[#e5dccf] bg-[#fdfbf8] px-3.5 text-sm focus:border-[#9b7763] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#6e5d4f]">Side</label>
                <select
                  value={newGuestSide}
                  onChange={(e) => setNewGuestSide(e.target.value as 'Groom' | 'Bride')}
                  className="mt-1 h-10 rounded-xl border border-[#e5dccf] bg-[#fdfbf8] px-3 text-sm focus:outline-none"
                >
                  <option value="Groom">ខាងកូនប្រុស (Groom)</option>
                  <option value="Bride">ខាងកូនស្រី (Bride)</option>
                </select>
              </div>
              <div className="w-32">
                <label className="block text-xs font-bold text-[#6e5d4f]">ចំណងដៃ ($)</label>
                <input
                  type="number"
                  value={newGuestGift}
                  onChange={(e) => setNewGuestGift(e.target.value)}
                  placeholder="0"
                  className="mt-1 h-10 w-full rounded-xl border border-[#e5dccf] bg-[#fdfbf8] px-3 text-sm focus:outline-none"
                />
              </div>
              <button type="submit" className="lp-btn-gold h-10 cursor-pointer px-5">
                <Plus className="size-4" />
                <span>{locale === 'km' ? 'បន្ថែមភ្ញៀវ' : 'Add Guest'}</span>
              </button>
            </form>

            <div className="lp-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[#eee6da] bg-[#f8f3eb] text-xs font-bold text-[#786c61] uppercase">
                    <tr>
                      <th className="px-5 py-3.5">ភ្ញៀវកិត្តិយស / Guest</th>
                      <th className="px-4 py-3.5">ខាង / Side</th>
                      <th className="px-4 py-3.5">RSVP</th>
                      <th className="px-4 py-3.5">ចំណងដៃ</th>
                      <th className="px-5 py-3.5 text-right">Personal Link</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#f2ece2]">
                    {guests.map((g) => (
                      <tr key={g.id} className="hover:bg-[#fdfaf5]">
                        <td className="px-5 py-3.5">
                          <div className="font-bold text-[#3d3228]">{g.name}</div>
                          {g.wish && (
                            <div className="mt-0.5 text-xs text-[#8a7c6f]">“{g.wish}”</div>
                          )}
                        </td>
                        <td className="px-4 py-3.5 text-xs font-medium text-[#6e5d4f]">
                          {g.side}
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                              g.status === 'Confirmed'
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-amber-50 text-amber-700'
                            }`}
                          >
                            {g.status} ({g.guestsCount})
                          </span>
                        </td>
                        <td className="px-4 py-3.5 font-bold text-[#5f817d]">
                          ${g.giftUsd}
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => copyInviteLink(g.name, g.id)}
                              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#e3d9cc] bg-white px-3 py-1.5 text-xs font-semibold text-[#5b4d40] transition hover:border-[#9b7763]"
                            >
                              {copiedId === g.id ? (
                                <Check className="size-3.5 text-emerald-600" />
                              ) : (
                                <Copy className="size-3.5" />
                              )}
                              <span>{copiedId === g.id ? 'Copied!' : 'Copy Link'}</span>
                            </button>
                            <Link
                              to={`/templates/hero-preview?${buildShareQuery(g.name)}`}
                              className="inline-flex size-8 items-center justify-center rounded-xl border border-[#e3d9cc] bg-white text-[#5b4d40] hover:border-[#9b7763]"
                              title="Open personalized invite"
                            >
                              <ExternalLink className="size-3.5" />
                            </Link>
                            <button
                              type="button"
                              onClick={() => removeGuest(g.id)}
                              className="inline-flex size-8 cursor-pointer items-center justify-center rounded-xl text-[#a69585] hover:bg-red-50 hover:text-red-600"
                              title="Remove"
                            >
                              <Trash2 className="size-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SWITCH ACTIVE TEMPLATE (ALL 22 TEMPLATES FREE) */}
        {tab === 'templates' && (
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {DIGITAL_TEMPLATES.map((tmpl) => {
              const isSelected = eventConfig.templateUuid === tmpl.uuid;
              return (
                <div
                  key={tmpl.uuid}
                  className={`lp-card flex flex-col p-2.5 ${
                    isSelected ? 'ring-2 ring-[#5f817d]' : ''
                  }`}
                >
                  <div className="relative">
                    <SmartImage
                      src={tmpl.thumbnailUrl}
                      alt={tmpl.name}
                      aspectClassName="aspect-[10/12] rounded-xl"
                    />
                    <span className="absolute top-2 right-2 rounded-full bg-emerald-600/90 px-2 py-0.5 text-[10px] font-bold text-white">
                      FREE
                    </span>
                  </div>
                  <div
                    title={tmpl.name}
                    className="mt-2.5 truncate text-xs font-bold text-[#3d3228]"
                  >
                    {tmpl.name}
                  </div>
                  <div className="mt-2 flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        updateEventConfig({
                          templateUuid: tmpl.uuid,
                          templateName: tmpl.name,
                        });
                        setTab('editor');
                      }}
                      className={`h-8 flex-1 cursor-pointer rounded-lg text-xs font-semibold transition ${
                        isSelected
                          ? 'bg-[#5f817d] text-white'
                          : 'bg-[#f4ede3] text-[#6d5949] hover:bg-[#5f817d] hover:text-white'
                      }`}
                    >
                      {isSelected ? '✓ Active' : 'Use Free'}
                    </button>
                    <Link
                      to={`/templates/hero-preview?template=${tmpl.uuid}`}
                      className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-[#e5dccf] bg-white text-[#6d5949] hover:border-[#9b7763]"
                      title="Preview full screen"
                    >
                      <ExternalLink className="size-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
