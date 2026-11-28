import { useState, useEffect } from 'react';
import type { Lang, ServiceId } from './types';
import { COMPANY_INFO } from './data/companyData';
import { UI_COPY } from './data/translations';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { ShowcaseSection } from './components/ShowcaseSection';
import { MethodologySection } from './components/MethodologySection';
import { QuoteFormSection } from './components/QuoteFormSection';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';

export function App() {
  const [lang, setLang] = useState<Lang>('ar');
  const [activeService, setActiveService] = useState<ServiceId>('networking');
  const [quoteServices, setQuoteServices] = useState<ServiceId[]>(['networking']);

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

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#0B1117]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[#0B1117] focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-[#E8CA7A]"
      >
        {UI_COPY[lang].skipToContent}
      </a>

      <Header lang={lang} onToggleLang={handleToggleLang} />

      <main id="main-content">
        <Hero lang={lang} onSelectService={setActiveService} />
        <ServicesSection
          lang={lang}
          activeService={activeService}
          onSelectService={setActiveService}
          onRequestQuoteForService={handleRequestQuoteForService}
        />
        <ShowcaseSection lang={lang} />
        <MethodologySection lang={lang} />
        <QuoteFormSection
          lang={lang}
          selectedServices={quoteServices}
          onToggleService={handleToggleQuoteService}
        />
      </main>

      <Footer lang={lang} onSelectService={setActiveService} />
      <FloatingActions lang={lang} />
    </div>
  );
}

export default App;
