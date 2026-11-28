import React, { useEffect, useState } from 'react';
import { BookingModal } from './components/BookingModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { TreatwellFallbackBanner } from './components/TreatwellBookLink';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { SiteProvider, useSite } from './context/SiteContext';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';
import { PricingPage } from './pages/PricingPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ServicesPage } from './pages/ServicesPage';

function AppRouter() {
  const { route } = useSite();
  const [gmpQuotaExceeded, setGmpQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setGmpQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () =>
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F3EE] text-[#382D28]">
      {gmpQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <Header />

      <main className="flex-1">
        {route.page === 'home' && <HomePage />}
        {route.page === 'about' && <AboutPage />}
        {route.page === 'services' && (
          <ServicesPage initialCategory={route.category} />
        )}
        {route.page === 'service-detail' && (
          <ServiceDetailPage slug={route.slug} />
        )}
        {route.page === 'gallery' && <GalleryPage />}
        {route.page === 'pricing' && <PricingPage />}
        {route.page === 'reviews' && <ReviewsPage />}
        {route.page === 'contact' && (
          <ContactPage preselectedTreatment={route.preselectedTreatment} />
        )}
        {route.page === 'privacy-policy' && <LegalPage mode="privacy" />}
        {route.page === 'terms-and-conditions' && <LegalPage mode="terms" />}
      </main>

      <Footer />
      <BookingModal />
      <TreatwellFallbackBanner />
      <WhatsAppFloatingButton />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <SiteProvider>
        <AppRouter />
      </SiteProvider>
    </ErrorBoundary>
  );
}
