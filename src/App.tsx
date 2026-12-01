import { useState, useEffect } from 'react';
import type { Lang, QuotePrefill, ServiceId } from './types';
import { COMPANY_INFO } from './data/companyData';
import { UI_COPY } from './data/translations';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { EstimatorsSection } from './components/EstimatorsSection';
import { ShowcaseSection } from './components/ShowcaseSection';
import { MethodologySection } from './components/MethodologySection';
import { PackagesSection } from './components/PackagesSection';
import { FaqSection } from './components/FaqSection';
import { QuoteFormSection } from './components/QuoteFormSection';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { CompanyProfileModal } from './components/CompanyProfileModal';

export function App() {
  const [lang, setLang] = useState<Lang>('ar');
  const [activeService, setActiveService] = useState<ServiceId>('networking');
  const [quoteServices, setQuoteServices] = useState<ServiceId[]>(['networking']);
  const [quotePrefill, setQuotePrefill] = useState<QuotePrefill | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? `${COMPANY_INFO.name.ar} | Golden Wire`
        : `${COMPANY_INFO.name.en} | السلك الذهبي`;
  }, [lang]);

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const handleToggleQuoteService = (id: ServiceId) => {
    setQuoteServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleRequestQuoteForService = (id: ServiceId) => {
    setQuoteServices((prev) => (prev.includes(id) ? prev : [...prev, id]));
    document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleApplySpecToQuote = (
    services: ServiceId[],
    note: string,
    sourceLabel: string
  ) => {
    setQuoteServices((prev) => {
      const merged = new Set<ServiceId>([...prev, ...services]);
      return Array.from(merged);
    });
    setQuotePrefill({
      services,
      note,
      sourceLabel,
      timestamp: Date.now(),
    });
    document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <div className="no-print min-h-screen bg-[#F8F7F4] text-[#0B1117]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[#0B1117] focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-[#E8CA7A]"
        >
          {UI_COPY[lang].skipToContent}
        </a>

        <Header
          lang={lang}
          onToggleLang={handleToggleLang}
          onOpenProfile={() => setProfileOpen(true)}
        />

        <main id="main-content">
          <Hero
            lang={lang}
            onSelectService={setActiveService}
            onOpenProfile={() => setProfileOpen(true)}
          />
          <ServicesSection
            lang={lang}
            activeService={activeService}
            onSelectService={setActiveService}
            onRequestQuoteForService={handleRequestQuoteForService}
          />
          <EstimatorsSection
            lang={lang}
            onApplySpecToQuote={handleApplySpecToQuote}
          />
          <ShowcaseSection
            lang={lang}
            onRequestSimilarProject={handleApplySpecToQuote}
          />
          <MethodologySection lang={lang} />
          <PackagesSection
            lang={lang}
            onSelectPackage={handleApplySpecToQuote}
          />
          <FaqSection lang={lang} />
          <QuoteFormSection
            lang={lang}
            selectedServices={quoteServices}
            onToggleService={handleToggleQuoteService}
            prefill={quotePrefill}
          />
        </main>

        <Footer
          lang={lang}
          onSelectService={setActiveService}
          onOpenProfile={() => setProfileOpen(true)}
        />
        <FloatingActions lang={lang} />
      </div>

      <CompanyProfileModal
        lang={lang}
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
      />
    </>
  );
}

export default App;
