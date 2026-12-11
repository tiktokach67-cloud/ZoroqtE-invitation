import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SITE_CONFIG } from '../data/catalog';
import { AbaBadge, KhqrBadge, SocialIcon, ZoroqtLogo } from './BrandAssets';

export const Footer: React.FC = () => {
  const { t } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  const goSection = (hash: string) => {
    if (location.pathname !== '/') {
      navigate(`/${hash}`);
      setTimeout(() => {
        document.getElementById(hash.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.getElementById(hash.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative scroll-mt-24 bg-[#aa9988] px-5 pt-14 pb-10 text-[#efe4da] sm:px-8 lg:px-10">
      <div className="mx-auto max-w-[1260px]">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-6 lg:col-span-7">
            <Link to="/" className="inline-block transition-opacity hover:opacity-85">
              <ZoroqtLogo variant="footer" className="w-[185px] sm:w-[210px]" />
            </Link>
            <p className="mt-4 max-w-sm text-[14.5px] leading-relaxed text-[#f7efe8]/90">
              {SITE_CONFIG.footerDescription}
            </p>
            <div className="mt-6 flex items-center gap-3.5">
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                aria-label="Email"
                className="transition-transform hover:-translate-y-0.5"
              >
                <SocialIcon type="email" />
              </a>
              <a
                href={`tel:${SITE_CONFIG.contactPhone}`}
                aria-label="Phone"
                className="transition-transform hover:-translate-y-0.5"
              >
                <SocialIcon type="phone" />
              </a>
              <a
                href={SITE_CONFIG.telegramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram"
                className="transition-transform hover:-translate-y-0.5"
              >
                <SocialIcon type="telegram" />
              </a>
              <a
                href={SITE_CONFIG.facebookUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="transition-transform hover:-translate-y-0.5"
              >
                <SocialIcon type="facebook" />
              </a>
            </div>
          </div>

          {/* Explore Links */}
          <div className="md:col-span-3 lg:col-span-3">
            <h4 className="text-xs font-semibold tracking-wider text-[#f8f1ea]/80 uppercase">
              {t.footer.explore}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#fff9f3]/95">
              <li>
                <button
                  type="button"
                  onClick={() => goSection('#custom-design')}
                  className="cursor-pointer transition hover:text-white hover:underline"
                >
                  {t.footer.exploreLinks.customDesign}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goSection('#why-choose-us')}
                  className="cursor-pointer transition hover:text-white hover:underline"
                >
                  {t.footer.exploreLinks.whyChooseUs}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goSection('#pricing')}
                  className="cursor-pointer transition hover:text-white hover:underline"
                >
                  {t.footer.exploreLinks.digital}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goSection('#physical-invitation')}
                  className="cursor-pointer transition hover:text-white hover:underline"
                >
                  {t.footer.exploreLinks.physical}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => goSection('#gift-store')}
                  className="cursor-pointer transition hover:text-white hover:underline"
                >
                  {t.footer.exploreLinks.giftStore}
                </button>
              </li>
            </ul>
          </div>

          {/* Legal Links */}
          <div className="md:col-span-3 lg:col-span-2">
            <h4 className="text-xs font-semibold tracking-wider text-[#f8f1ea]/80 uppercase">
              {t.footer.legal}
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#fff9f3]/95">
              <li>
                <Link to="/terms" className="transition hover:text-white hover:underline">
                  {t.footer.legalLinks.terms}
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="transition hover:text-white hover:underline">
                  {t.footer.legalLinks.privacy}
                </Link>
              </li>
              <li>
                <Link to="/refund-policy" className="transition hover:text-white hover:underline">
                  {t.footer.legalLinks.refund}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-[#efe4da]/30 pt-7 text-center">
          <div className="flex items-center justify-center gap-2.5">
            <span className="text-xs font-medium text-[#f8f1ea]/85">{t.footer.weAccept}</span>
            <AbaBadge className="h-7 w-auto shadow-xs" />
            <KhqrBadge className="h-7 w-auto shadow-xs" />
          </div>
          <p className="mt-4 text-xs text-[#f8f1ea]/85">{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
};

export const ScrollToTopButton: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
      className="fixed right-6 bottom-6 z-40 flex size-9 cursor-pointer items-center justify-center rounded-xl border border-[#9a7756]/25 bg-[#fdfaf5]/90 text-[#6e5d4f] shadow-md backdrop-blur-md transition hover:-translate-y-0.5 hover:border-[#9b7763] hover:text-[#4a3f35]"
    >
      <ArrowUp className="size-4" />
    </button>
  );
};
