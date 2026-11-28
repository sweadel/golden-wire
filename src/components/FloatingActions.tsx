import { MessageCircle, Phone } from 'lucide-react';
import type { Lang } from '../types';
import { COMPANY_INFO } from '../data/companyData';
import { UI_COPY } from '../data/translations';

interface FloatingActionsProps {
  lang: Lang;
}

export function FloatingActions({ lang }: FloatingActionsProps) {
  const copy = UI_COPY[lang];
  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    lang === 'ar'
      ? 'مرحباً فريق السلك الذهبي، أرغب بالاستفسار عن خدماتكم الهندسية.'
      : 'Hello Golden Wire team, I would like to inquire about your engineering services.'
  )}`;

  return (
    <div
      className="fixed bottom-5 end-5 z-40 flex flex-col gap-2.5 pb-[env(safe-area-inset-bottom)]"
      aria-label="Quick contact actions"
    >
      <a
        href={`tel:${COMPANY_INFO.phoneHref}`}
        className="group min-h-12 min-w-12 inline-flex items-center justify-center gap-2 rounded-full border border-[#C9A24D]/40 bg-[#0B1117]/95 px-3.5 text-white shadow-lg shadow-black/30 backdrop-blur-md transition-all hover:border-[#D4AF37] hover:bg-[#182230] active:scale-[0.96]"
        aria-label={copy.floating.call}
        title={copy.floating.call}
      >
        <Phone className="h-5 w-5 text-[#E8CA7A]" aria-hidden="true" />
        <span className="hidden text-xs font-bold sm:inline">{copy.floating.call}</span>
      </a>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group min-h-12 min-w-12 inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 text-[#072312] shadow-lg shadow-emerald-950/30 transition-all hover:brightness-105 active:scale-[0.96]"
        aria-label={copy.floating.whatsapp}
        title={copy.floating.whatsapp}
      >
        <MessageCircle className="h-5 w-5 fill-current" aria-hidden="true" />
        <span className="hidden text-xs font-extrabold sm:inline">{copy.floating.whatsapp}</span>
      </a>
    </div>
  );
}
