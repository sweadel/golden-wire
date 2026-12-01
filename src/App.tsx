import { useState, useEffect } from 'react';
import type { Lang, QuotePrefill, ServiceId } from './types';
import { COMPANY_INFO } from './data/companyData';
import { UI_COPY } from './data/translations';
import { useHashRoute } from './hooks/useHashRoute';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingActions } from './components/FloatingActions';
import { CompanyProfileModal } from './components/CompanyProfileModal';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ToolsPage } from './pages/ToolsPage';
import { ContactPage } from './pages/ContactPage';

export function App() {
  const [lang, setLang] = useState<Lang>('ar');
  const { route, navigate } = useHashRoute();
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

  const handleSelectServiceAndGo = (id: ServiceId) => {
    setActiveService(id);
    navigate('/services');
  };

  const handleRequestQuoteForService = (id: ServiceId) => {
    setQuoteServices((prev) => (prev.includes(id) ? prev : [...prev, id]));
    navigate('/contact');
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
    navigate('/contact');
  };

  return (
    <>
      <div className="no-print flex min-h-screen flex-col bg-[#F8F7F4] text-[#0B1117]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-[#0B1117] focus:px-4 focus:py-2.5 focus:text-sm focus:font-bold focus:text-[#E8CA7A]"
        >
          {UI_COPY[lang].skipToContent}
        </a>

        <Header
          lang={lang}
          route={route}
          onNavigate={navigate}
          onToggleLang={handleToggleLang}
          onOpenProfile={() => setProfileOpen(true)}
        />

        <main id="main-content" className="flex-1">
          <div key={route} className="animate-page-in">
            {route === '/' && (
              <HomePage
                lang={lang}
                onNavigate={navigate}
                onSelectServiceAndGo={handleSelectServiceAndGo}
                onApplySpecToQuote={handleApplySpecToQuote}
                onOpenProfile={() => setProfileOpen(true)}
              />
            )}

            {route === '/services' && (
              <ServicesPage
                lang={lang}
                activeService={activeService}
                onSelectService={setActiveService}
                onRequestQuoteForService={handleRequestQuoteForService}
              />
            )}

            {route === '/projects' && (
              <ProjectsPage
                lang={lang}
                onRequestSimilarProject={handleApplySpecToQuote}
              />
            )}

            {route === '/tools' && (
              <ToolsPage
                lang={lang}
                onApplySpecToQuote={handleApplySpecToQuote}
              />
            )}

            {route === '/contact' && (
              <ContactPage
                lang={lang}
                selectedServices={quoteServices}
                onToggleService={handleToggleQuoteService}
                prefill={quotePrefill}
                onOpenProfile={() => setProfileOpen(true)}
              />
            )}
          </div>
        </main>

        <Footer
          lang={lang}
          onNavigate={navigate}
          onSelectServiceAndGo={handleSelectServiceAndGo}
          onOpenProfile={() => setProfileOpen(true)}
        />
        <FloatingActions lang={lang} onNavigate={navigate} />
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
