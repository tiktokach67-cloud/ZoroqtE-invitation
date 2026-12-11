import React, { useEffect } from 'react';
import { BrowserRouter, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { BuyTemplateModal } from './components/BuyTemplateModal';
import { Footer, ScrollToTopButton } from './components/Footer';
import { LandingNav } from './components/LandingNav';
import { AppProvider } from './context/AppContext';
import {
  GiftStorePage,
  PhysicalCatalogPage,
  TemplatesCatalogPage,
} from './pages/CatalogPages';
import {
  GiftDetailPage,
  PhysicalDetailPage,
  TemplateDetailPage,
} from './pages/DetailPages';
import { HeroPreviewPage } from './pages/HeroPreviewPage';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';
import { LoginPage } from './pages/LoginPage';
import { DashboardPage } from './pages/DashboardPage';

const ScrollManager: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);

  return null;
};

const StorefrontLayout: React.FC = () => {
  return (
    <div className="flex min-h-screen flex-col bg-[#fdfaf5] text-[#4a3f35]">
      <LandingNav />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <ScrollToTopButton />
      <BuyTemplateModal />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <ScrollManager />
        <Routes>
          {/* Standalone Routes (no storefront header/footer) */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/templates/hero-preview" element={<HeroPreviewPage />} />

          {/* Storefront Routes */}
          <Route element={<StorefrontLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/templates" element={<TemplatesCatalogPage />} />
            <Route path="/templates/:uuid" element={<TemplateDetailPage />} />
            <Route path="/gift-store" element={<GiftStorePage />} />
            <Route path="/gift-store/:uuid" element={<GiftDetailPage />} />
            <Route path="/physical-invitation" element={<PhysicalCatalogPage />} />
            <Route path="/physical-invitation/:uuid" element={<PhysicalDetailPage />} />
            <Route path="/terms" element={<LegalPage doc="terms" />} />
            <Route path="/privacy" element={<LegalPage doc="privacy" />} />
            <Route path="/refund-policy" element={<LegalPage doc="refund" />} />
            <Route path="*" element={<HomePage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
