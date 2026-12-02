import { useState, useEffect } from 'react';
import { Menu, X, Globe, ArrowUpLeft, ArrowUpRight, FileText } from 'lucide-react';
import type { Lang, PageRoute } from '../types';
import { COMPANY_INFO } from '../data/companyData';
import { UI_COPY } from '../data/translations';

interface HeaderProps {
  lang: Lang;
  route: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onToggleLang: () => void;
  onOpenProfile: () => void;
}

export function Header({
  lang,
  route,
  onNavigate,
  onToggleLang,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const copy = UI_COPY[lang];
  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navLinks: { route: PageRoute; label: string }[] = [
    { route: '/', label: lang === 'ar' ? 'الرئيسية' : 'Home' },
    { route: '/services', label: lang === 'ar' ? 'الخدمات والمعدات' : 'Services' },
    { route: '/projects', label: lang === 'ar' ? 'المشاريع والفيديو' : 'Projects & Media' },
    { route: '/tools', label: lang === 'ar' ? 'الحاسبة والصيانة' : 'Tools & AMC' },
    { route: '/contact', label: lang === 'ar' ? 'تواصل وعرض سعر' : 'Contact & Quote' },
  ];

  const handleLinkClick = (e: React.MouseEvent, target: PageRoute) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0B1117]/95 backdrop-blur-xl border-b border-[#C9A24D]/25 shadow-lg shadow-black/25'
          : 'bg-[#0B1117]/90 backdrop-blur-md border-b border-white/10'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="group flex items-center gap-3 rounded-xl focus-visible:outline-none"
          aria-label={COMPANY_INFO.name[lang]}
        >
          <div className="flex items-center justify-center rounded-xl bg-white px-2.5 py-1.5 ring-1 ring-[#C9A24D]/40 shadow-sm transition-transform duration-200 group-hover:scale-[1.02]">
            <img
              src={`${import.meta.env.BASE_URL}assets/logo.png`}
              alt={COMPANY_INFO.name[lang]}
              className="h-9 w-auto object-contain sm:h-10"
            />
          </div>
          <div className="hidden flex-col xl:flex">
            <span className="text-sm font-bold tracking-tight text-white">
              {lang === 'ar' ? 'السلك الذهبي' : 'Golden Wire'}
            </span>
            <span className="text-xs text-[#E3C982]">
              {lang === 'ar' ? 'لتجارة المعدات الإلكترونية' : 'Electronic Equipment Trading'}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {navLinks.map((link) => {
            const active = route === link.route;
            return (
              <a
                key={link.route}
                href={`#${link.route}`}
                onClick={(e) => handleLinkClick(e, link.route)}
                aria-current={active ? 'page' : undefined}
                className={`min-h-11 inline-flex items-center rounded-xl px-3 py-2 text-sm font-semibold transition-all ${
                  active
                    ? 'bg-[#C9A24D]/18 text-[#E8CA7A] ring-1 ring-[#C9A24D]/35'
                    : 'text-slate-200 hover:bg-white/8 hover:text-[#E8CA7A]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <a
            href={COMPANY_INFO.profilePdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-11 items-center gap-1.5 rounded-xl border border-[#C9A24D]/35 bg-[#C9A24D]/10 px-3 text-xs font-bold text-[#E8CA7A] transition-all hover:bg-[#C9A24D]/20 active:scale-[0.97] md:inline-flex"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>{copy.nav.companyProfile}</span>
          </a>

          <button
            type="button"
            onClick={onToggleLang}
            className="min-h-11 min-w-11 inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 text-xs font-semibold text-slate-100 transition-all hover:border-[#C9A24D]/50 hover:bg-white/10 active:scale-[0.97]"
            aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
          >
            <Globe className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
            <span>{lang === 'ar' ? 'EN' : 'عربي'}</span>
          </button>

          <a
            href="#/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className="hidden min-h-11 items-center gap-1.5 rounded-xl bg-gold-shimmer px-4 py-2 text-sm font-bold text-[#0B1117] shadow-md shadow-[#C9A24D]/20 transition-all hover:brightness-105 active:scale-[0.97] sm:inline-flex"
          >
            <span>{copy.nav.requestQuote}</span>
            <ArrowIcon className="h-4 w-4" aria-hidden="true" />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10 lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0B1117] px-4 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navLinks.map((link) => {
              const active = route === link.route;
              return (
                <a
                  key={link.route}
                  href={`#${link.route}`}
                  onClick={(e) => handleLinkClick(e, link.route)}
                  aria-current={active ? 'page' : undefined}
                  className={`min-h-11 flex items-center rounded-xl px-4 py-2.5 text-base font-semibold transition-colors ${
                    active
                      ? 'bg-[#C9A24D]/18 text-[#E8CA7A]'
                      : 'text-slate-100 hover:bg-white/8 hover:text-[#E8CA7A]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href={COMPANY_INFO.profilePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-1 min-h-11 flex items-center gap-2 rounded-xl border border-[#C9A24D]/35 bg-[#C9A24D]/10 px-4 py-2.5 text-sm font-bold text-[#E8CA7A]"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>{copy.nav.companyProfile}</span>
            </a>
            <a
              href="#/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className="mt-2 min-h-12 flex items-center justify-center gap-2 rounded-xl bg-gold-shimmer px-4 py-3 text-base font-bold text-[#0B1117] shadow-md active:scale-[0.98]"
            >
              <span>{copy.nav.requestQuote}</span>
              <ArrowIcon className="h-4 w-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
