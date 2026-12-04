import { Mail, Phone } from 'lucide-react';
import type { Lang, PageRoute } from '../types';
import { COMPANY_INFO } from '../data/companyData';

interface FloatingActionsProps {
  lang: Lang;
  onNavigate: (route: PageRoute) => void;
}

export function FloatingActions({ lang, onNavigate }: FloatingActionsProps) {
  const emailLabel = lang === 'ar' ? 'طلب عرض سعر' : 'Email Quote';
  const callLabel = lang === 'ar' ? 'اتصال مباشر' : 'Call Now';

  return (
    <div
      className="fixed bottom-5 end-5 z-30 hidden flex-col gap-2.5 pb-[env(safe-area-inset-bottom)] lg:flex"
      aria-label="Quick contact actions"
    >
      <a
        href={`tel:${COMPANY_INFO.phoneHref}`}
        className="group min-h-12 min-w-12 inline-flex items-center justify-center gap-2 rounded-full border border-[#C9A24D]/40 bg-[#0B1117]/95 px-3.5 text-white shadow-lg shadow-black/30 backdrop-blur-md transition-all hover:border-[#D4AF37] hover:bg-[#182230] active:scale-[0.96]"
        aria-label={callLabel}
        title={callLabel}
      >
        <Phone className="h-5 w-5 text-[#E8CA7A]" aria-hidden="true" />
        <span className="hidden text-xs font-bold sm:inline">{callLabel}</span>
      </a>

      <button
        type="button"
        onClick={() => onNavigate('/contact')}
        className="group min-h-12 min-w-12 inline-flex items-center justify-center gap-2 rounded-full bg-gold-shimmer px-4 text-[#0B1117] shadow-lg shadow-[#C9A24D]/30 transition-all hover:brightness-105 active:scale-[0.96]"
        aria-label={emailLabel}
        title={emailLabel}
      >
        <Mail className="h-5 w-5" aria-hidden="true" />
        <span className="hidden text-xs font-extrabold sm:inline">{emailLabel}</span>
      </button>
    </div>
  );
}
