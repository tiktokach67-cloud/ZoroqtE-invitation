import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, LogIn, Menu, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SITE_CONFIG } from '../data/catalog';
import { FlagIcon, ZoroqtLogo } from './BrandAssets';

export const LandingNav: React.FC = () => {
  const { locale, setLocale, t, user } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');

  const isHome = location.pathname === '/';

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!isHome) return;
    const sections = ['home', 'pricing', 'gift-store', 'physical-invitation'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 160;
      let current = '#home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = `#${id}`;
        }
      }
      setActiveHash(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  const scrollToSection = (hash: string) => {
    setDrawerOpen(false);
    if (!isHome) {
      navigate(`/${hash}`);
      setTimeout(() => {
        const id = hash.replace('#', '');
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }
    const id = hash.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveHash(hash);
    }
  };

  const navItems = [
    { label: t.nav.home, hash: '#home' },
    { label: t.nav.digital, hash: '#pricing' },
    { label: t.nav.giftStore, hash: '#gift-store' },
    { label: t.nav.physical, hash: '#physical-invitation' },
  ];

  return (
    <header className="fixed top-0 right-0 left-0 z-50 border-b border-[#eee8df] bg-white/95 px-5 shadow-[0_2px_14px_rgba(75,61,47,0.06)] backdrop-blur-md sm:px-8 lg:px-10">
      <div className="mx-auto flex h-[76px] max-w-[1340px] items-center justify-between gap-4">
        <Link
          to="/"
          onClick={() => {
            if (isHome) window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="shrink-0 transition-opacity duration-200 hover:opacity-85"
          aria-label="Zoroqt Digital E-invitation"
        >
          <ZoroqtLogo className="w-[185px] sm:w-[235px] lg:w-[250px]" />
        </Link>

        {/* Desktop Nav Links (shown inline on Homepage, collapsible into drawer on subpages & mobile) */}
        {isHome && (
          <nav className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => {
              const active = activeHash === item.hash;
              return (
                <button
                  key={item.hash}
                  type="button"
                  onClick={() => scrollToSection(item.hash)}
                  className={`relative cursor-pointer py-2 text-[14.5px] font-medium transition-colors ${
                    active ? 'text-[#8c6b53]' : 'text-[#5b4e42] hover:text-[#9b7763]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-[#9b7763]" />
                  )}
                </button>
              );
            })}
            <a
              href={SITE_CONFIG.telegramUrl}
              target="_blank"
              rel="noreferrer"
              className="py-2 text-[14.5px] font-medium text-[#5b4e42] transition-colors hover:text-[#9b7763]"
            >
              {t.nav.contact}
            </a>
          </nav>
        )}

        {/* Right Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          {isHome && (
            <button
              type="button"
              onClick={() => setLocale(locale === 'km' ? 'en' : 'km')}
              className="hidden cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[13.5px] font-medium text-[#5b4e42] transition hover:bg-[#f5efe6] lg:inline-flex"
              title="Switch language"
            >
              <FlagIcon lang={locale} />
              <span>{locale === 'km' ? 'ខ្មែរ' : 'EN'}</span>
            </button>
          )}

          <Link
            to={user ? '/dashboard' : '/login'}
            className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#9b7763] px-3.5 text-[13px] font-semibold text-white shadow-[0_4px_12px_rgba(117,85,69,0.22)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#896653] sm:h-10 sm:px-4.5 sm:text-sm"
          >
            {user ? (
              <>
                <LayoutDashboard className="size-4" />
                <span>{user.name}</span>
              </>
            ) : (
              <>
                <LogIn className="size-4" />
                <span>{t.nav.login}</span>
              </>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setDrawerOpen((v) => !v)}
            aria-label={drawerOpen ? 'Close menu' : 'Open menu'}
            className={`inline-flex size-10 cursor-pointer items-center justify-center rounded-xl text-[#5b4e42] transition hover:bg-[#f5efe6] ${
              isHome ? 'lg:hidden' : ''
            }`}
          >
            {drawerOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Top Dropdown Drawer (Matches step_39.png 1:1) */}
      {drawerOpen && (
        <div className="border-t border-[#eee8df] bg-white px-2 pt-2 pb-5 shadow-[0_14px_30px_rgba(74,63,53,0.08)]">
          <div className="mx-auto max-w-[1340px] divide-y divide-[#f1ece4]">
            {navItems.map((item) => (
              <button
                key={item.hash}
                type="button"
                onClick={() => scrollToSection(item.hash)}
                className="flex w-full cursor-pointer items-center py-3.5 text-left text-[15px] font-medium text-[#4a3f35] transition hover:text-[#9b7763]"
              >
                {item.label}
              </button>
            ))}
            <a
              href={SITE_CONFIG.telegramUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setDrawerOpen(false)}
              className="flex w-full items-center py-3.5 text-left text-[15px] font-medium text-[#4a3f35] transition hover:text-[#9b7763]"
            >
              {t.nav.contact}
            </a>

            <div className="flex items-center justify-between pt-3.5">
              <span className="text-sm text-[#786c61]">{t.nav.language}</span>
              <div className="inline-flex items-center rounded-full border border-[#e8dfd3] bg-[#f5efe6] p-1">
                <button
                  type="button"
                  onClick={() => setLocale('km')}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition ${
                    locale === 'km'
                      ? 'bg-white text-[#4a3f35] shadow-xs'
                      : 'text-[#786c61] hover:text-[#4a3f35]'
                  }`}
                >
                  <FlagIcon lang="km" />
                  <span>ខ្មែរ</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLocale('en')}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition ${
                    locale === 'en'
                      ? 'bg-white text-[#4a3f35] shadow-xs'
                      : 'text-[#786c61] hover:text-[#4a3f35]'
                  }`}
                >
                  <FlagIcon lang="en" />
                  <span>EN</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
