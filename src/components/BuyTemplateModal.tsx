import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, CheckCircle2, Lock, QrCode, ShieldCheck, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getCategoryName } from '../data/catalog';
import { AbaKhqrCombinedIcon } from './BrandAssets';

export const BuyTemplateModal: React.FC = () => {
  const { buyTemplate, closeBuyModal, locale, t } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [telegram, setTelegram] = useState('');
  const [showPromo, setShowPromo] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [step, setStep] = useState<'form' | 'khqr' | 'success'>('form');
  const [error, setError] = useState('');

  useEffect(() => {
    if (buyTemplate) {
      setStep('form');
      setError('');
      setShowPromo(false);
      setPromoCode('');
    }
  }, [buyTemplate]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBuyModal();
    };
    if (buyTemplate) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [buyTemplate, closeBuyModal]);

  if (!buyTemplate) return null;

  const basePrice = parseFloat(buyTemplate.price) || 0;
  const hasDiscount = promoCode.trim().toUpperCase() === 'ZOROQT10';
  const finalPrice = hasDiscount ? (basePrice * 0.9).toFixed(2) : basePrice.toFixed(2);
  const catLabel = getCategoryName(buyTemplate.categorySlug, locale);

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@')) {
      setError(
        locale === 'km'
          ? 'សូមបំពេញឈ្មោះ និងអាសយដ្ឋានអ៊ីមែលត្រឹមត្រូវ។'
          : 'Please enter your name and a valid email address.'
      );
      return;
    }
    setError('');
    setStep('khqr');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
      onClick={closeBuyModal}
      role="dialog"
      aria-modal="true"
      aria-labelledby="buy-modal-title"
    >
      <div
        className="relative max-h-[92vh] w-full max-w-[480px] overflow-y-auto rounded-[24px] border border-[#e7dfd1] bg-[#fdfaf2] p-6 shadow-2xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex items-center justify-between">
          <h2 id="buy-modal-title" className="text-[22px] font-bold text-[#5a4527]">
            {t.modal.title}
          </h2>
          <button
            type="button"
            onClick={closeBuyModal}
            aria-label="Close"
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-[#786c61] transition hover:bg-[#efe8dc] hover:text-[#3d3228]"
          >
            <X className="size-4.5" />
          </button>
        </div>

        {step === 'form' && (
          <form onSubmit={handleContinue} className="mt-4">
            {/* Template Summary Card */}
            <div className="rounded-2xl border border-[#ece3d3] bg-white px-4.5 py-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[15.5px] font-semibold text-[#4e3d28]">
                  {buyTemplate.name}
                </span>
                <span className="rounded-full bg-[#cdb06c] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                  {catLabel}
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-[#f3ede2] pt-3">
                <span className="text-sm font-semibold text-[#5a4527]">{t.modal.total}</span>
                <div className="flex items-center gap-2">
                  {hasDiscount && (
                    <span className="text-xs text-[#a89a8c] line-through">${buyTemplate.price}</span>
                  )}
                  <span className="text-[16px] font-bold text-[#4a3921]">${finalPrice}</span>
                </div>
              </div>
            </div>

            <p className="mt-4 text-[13.5px] text-[#7c6f60]">{t.modal.emailNote}</p>

            {error && (
              <div className="mt-3 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-700">
                {error}
              </div>
            )}

            {/* Name */}
            <div className="mt-4">
              <label className="block text-[11.5px] font-bold tracking-wider text-[#5a4527] uppercase">
                {t.modal.yourName}
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.modal.namePlaceholder}
                className="mt-1.5 h-11 w-full rounded-xl border border-[#e7dfd1] bg-white px-3.5 text-sm text-[#3d3228] placeholder:text-[#b7ab9d] focus:border-[#bfa054] focus:outline-none"
              />
            </div>

            {/* Email */}
            <div className="mt-4">
              <label className="block text-[11.5px] font-bold tracking-wider text-[#5a4527] uppercase">
                {t.modal.emailAddress}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 h-11 w-full rounded-xl border border-[#e7dfd1] bg-white px-3.5 text-sm text-[#3d3228] placeholder:text-[#b7ab9d] focus:border-[#bfa054] focus:outline-none"
              />
              <p className="mt-1.5 text-xs text-[#8a7d6d]">
                {t.modal.alreadyAccount}{' '}
                <Link
                  to="/login"
                  onClick={closeBuyModal}
                  className="font-semibold text-[#8c6d2e] hover:underline"
                >
                  {t.modal.logIn}
                </Link>
              </p>
            </div>

            {/* Telegram */}
            <div className="mt-4">
              <label className="block text-[11.5px] font-bold tracking-wider text-[#5a4527] uppercase">
                {t.modal.telegram}{' '}
                <span className="font-normal tracking-normal text-[#8a7d6d] normal-case">
                  · {t.modal.optional}
                </span>
              </label>
              <input
                type="text"
                value={telegram}
                onChange={(e) => setTelegram(e.target.value)}
                placeholder="@username or 012 345 678"
                className="mt-1.5 h-11 w-full rounded-xl border border-[#e7dfd1] bg-white px-3.5 text-sm text-[#3d3228] placeholder:text-[#b7ab9d] focus:border-[#bfa054] focus:outline-none"
              />
            </div>

            {/* Promo Code Toggle */}
            <div className="mt-3.5">
              {!showPromo ? (
                <button
                  type="button"
                  onClick={() => setShowPromo(true)}
                  className="cursor-pointer text-xs font-semibold text-[#8c6d2e] hover:underline"
                >
                  {t.modal.havePromo}
                </button>
              ) : (
                <div>
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder={t.modal.promoPlaceholder}
                    className="h-10 w-full rounded-xl border border-[#e7dfd1] bg-white px-3.5 text-xs text-[#3d3228] placeholder:text-[#b7ab9d] focus:border-[#bfa054] focus:outline-none"
                  />
                  {hasDiscount && (
                    <p className="mt-1 text-[11px] font-medium text-emerald-700">
                      ✓ 10% ZOROQT10 promo discount applied!
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Payment Option */}
            <div className="mt-4">
              <span className="block text-[11.5px] font-bold tracking-wider text-[#5a4527] uppercase">
                {t.modal.paymentOption}
              </span>
              <div className="mt-1.5 flex items-center justify-between rounded-2xl border border-[#d6be86] bg-white px-3.5 py-3">
                <div className="flex items-center gap-3">
                  <AbaKhqrCombinedIcon className="size-10 shrink-0" />
                  <div>
                    <div className="text-sm font-bold text-[#3a2e1f]">ABA KHQR</div>
                    <div className="text-xs text-[#827566]">{t.modal.abaDesc}</div>
                  </div>
                </div>
                <span className="flex size-5 items-center justify-center rounded-full bg-[#c4a454] text-white">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="mt-5 inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#c4a454] px-6 text-sm font-bold text-white shadow-[0_6px_18px_rgba(196,164,84,0.3)] transition hover:bg-[#b59546]"
            >
              <Lock className="size-4" />
              <span>{t.modal.continueBtn}</span>
            </button>

            <p className="mt-3.5 text-center text-[11.5px] text-[#8a7d6d]">
              {t.modal.agreePrefix}{' '}
              <Link
                to="/terms"
                onClick={closeBuyModal}
                className="font-medium text-[#4e3d28] underline"
              >
                {t.footer.legalLinks.terms}
              </Link>{' '}
              {t.modal.and}{' '}
              <Link
                to="/refund-policy"
                onClick={closeBuyModal}
                className="font-medium text-[#4e3d28] underline"
              >
                {t.footer.legalLinks.refund}
              </Link>
            </p>
          </form>
        )}

        {step === 'khqr' && (
          <div className="mt-5">
            <div className="overflow-hidden rounded-2xl border border-[#e7dfd1] bg-white shadow-sm">
              <div className="flex items-center justify-between bg-[#E1232E] px-5 py-3 text-white">
                <span className="text-sm font-extrabold tracking-widest">KHQR</span>
                <span className="text-xs opacity-90">ABA PayWay</span>
              </div>
              <div className="border-b border-dashed border-[#e5ddd0] px-5 py-3.5">
                <div className="text-xs font-medium text-[#827566]">ZOROQT DIGITAL INVITATION</div>
                <div className="mt-0.5 text-2xl font-extrabold text-[#3a2e1f]">
                  ${finalPrice} <span className="text-xs font-semibold text-[#827566]">USD</span>
                </div>
              </div>
              <div className="flex flex-col items-center justify-center p-6">
                <div className="relative flex size-48 items-center justify-center rounded-2xl border-2 border-[#f0e8da] bg-[#fdfbf7] p-3">
                  <QrCode className="size-40 text-[#26201a]" strokeWidth={1.35} />
                  <div className="absolute flex size-9 items-center justify-center rounded-lg bg-[#E1232E] text-[10px] font-extrabold text-white shadow">
                    $
                  </div>
                </div>
                <p className="mt-3 text-center text-xs text-[#7c6f60]">
                  Scan with ABA Mobile or any KHQR-supported banking app
                </p>
              </div>
            </div>

            <div className="mt-4 flex gap-2.5">
              <button
                type="button"
                onClick={() => setStep('form')}
                className="h-11 flex-1 cursor-pointer rounded-full border border-[#dfd5c5] text-xs font-semibold text-[#5a4527] transition hover:bg-[#f3ece0]"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setStep('success')}
                className="inline-flex h-11 flex-[2] cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#5f817d] px-4 text-xs font-bold text-white transition hover:bg-[#50706c]"
              >
                <ShieldCheck className="size-4" />
                <span>Simulate Payment Confirmed</span>
              </button>
            </div>
          </div>
        )}

        {step === 'success' && (
          <div className="mt-5 rounded-2xl border border-emerald-200 bg-white p-6 text-center">
            <CheckCircle2 className="mx-auto size-12 text-emerald-600" />
            <h3 className="mt-3 text-lg font-bold text-[#3d3228]">
              Thank you, {name || 'Honored Guest'}!
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#786c61]">
              Your Zoroqt template <strong>{buyTemplate.name}</strong> (${finalPrice}) has been
              unlocked. Login credentials have been sent to <strong>{email}</strong>.
            </p>
            <button
              type="button"
              onClick={closeBuyModal}
              className="mt-5 inline-flex h-10 cursor-pointer items-center justify-center rounded-full bg-[#9b7763] px-6 text-xs font-semibold text-white transition hover:bg-[#876552]"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
