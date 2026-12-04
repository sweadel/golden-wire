import { useEffect } from 'react';
import { X, FileText, Download, Eye, Globe, CheckCircle2 } from 'lucide-react';
import type { Lang } from '../types';
import { COMPANY_INFO } from '../data/companyData';

interface CompanyProfileModalProps {
  lang: Lang;
  open: boolean;
  onClose: () => void;
}

export function CompanyProfileModal({
  lang,
  open,
  onClose,
}: CompanyProfileModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const isAr = lang === 'ar';

  const editions = [
    {
      id: 'ar',
      badge: isAr ? 'النسخة العربية • RTL' : 'Arabic Edition • RTL',
      title: isAr ? 'النسخة العربية الكاملة' : 'Arabic Edition (RTL)',
      meta: isAr ? '35 شريحة متكاملة • PDF' : '35 Full Slides • PDF (Arabic)',
      description: isAr
        ? 'الملف التعريفي الرسمي باللغة العربية شاملاً التمديدات الشبكية، مراكز البيانات، التبريد الدقيق، أجهزة Fluke و 16 عميلاً رئيسياً.'
        : 'Full 35-slide corporate profile in Arabic RTL covering structured cabling, data centers, precision HVAC, Fluke equipment, and 16 verified clients.',
      highlights: isAr
        ? ['35 شريحة عرض عريضة 16:9', 'جميع المشاريع و 16 عميلاً رئيسياً']
        : ['35 Widescreen 16:9 Slides', 'All Projects & 16 Major Clients'],
      url: COMPANY_INFO.profilePdfArUrl,
      downloadName: 'Golden_Wire_Company_Profile_AR.pdf',
      accent: 'from-[#C9A24D]/25 via-[#C9A24D]/10 to-transparent',
    },
    {
      id: 'en',
      badge: isAr ? 'النسخة الإنجليزية • LTR' : 'English Edition • LTR',
      title: isAr ? 'النسخة الإنجليزية الكاملة' : 'English Edition (LTR)',
      meta: isAr ? '35 Full Slides • PDF' : '35 Full Slides • PDF (English)',
      description: isAr
        ? 'الملف التعريفي الرسمي باللغة الإنجليزية المعتمد للمناقصات الدولية والشركات الكبرى والجهات المانحة.'
        : 'Full 35-slide executive corporate profile in English LTR tailored for enterprise tenders, international vendors, and procurement teams.',
      highlights: isAr
        ? ['35 شريحة عرض عريضة 16:9', 'جاهز للمناقصات والشركات العالمية']
        : ['35 Widescreen 16:9 Slides', 'Tender & Procurement Ready'],
      url: COMPANY_INFO.profilePdfEnUrl,
      downloadName: 'Golden_Wire_Company_Profile_EN.pdf',
      accent: 'from-[#E8CA7A]/20 via-white/[0.04] to-transparent',
    },
  ];

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="company-profile-picker-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#C9A24D]/35 bg-[#0B1117] text-white shadow-2xl shadow-black/60"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Metallic Gold Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#9D7929] via-[#E8CA7A] to-[#C9A24D]" />

        {/* Subtle Architectural Grid Overlay */}
        <div className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-35" />

        {/* Modal Header */}
        <div className="relative flex items-start justify-between gap-4 border-b border-white/10 px-6 py-5 sm:px-8 sm:py-6">
          <div className="flex items-center gap-4">
            <div className="hidden shrink-0 rounded-2xl bg-white p-2 ring-1 ring-[#C9A24D]/50 shadow-md sm:flex">
              <img
                src={`${import.meta.env.BASE_URL}assets/logo.png`}
                alt={COMPANY_INFO.name[lang]}
                className="h-11 w-auto object-contain"
              />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A24D]/35 bg-[#C9A24D]/12 px-3 py-0.5 text-[11px] font-bold text-[#E8CA7A]">
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isAr ? 'إصدار 2026 المحدّث' : 'Updated 2026 Edition'}</span>
              </div>
              <h2
                id="company-profile-picker-title"
                className="mt-1.5 text-lg font-extrabold tracking-tight text-white sm:text-2xl"
              >
                {isAr ? 'ملف الشركة التعريفي (PDF)' : 'Golden Wire Company Profile (PDF)'}
              </h2>
              <p className="mt-0.5 text-xs text-slate-300 sm:text-sm">
                {isAr
                  ? 'اختر لغة النسخة المناسبة للعرض المباشر أو التحميل الفوري'
                  : 'Select your preferred language edition to view online or download'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? 'إغلاق' : 'Close'}
            className="min-h-11 min-w-11 inline-flex shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition-colors hover:border-[#C9A24D]/50 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Dual Edition Cards */}
        <div className="relative grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
          {editions.map((ed) => (
            <div
              key={ed.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/12 bg-white/[0.03] p-5 transition-all duration-300 hover:border-[#C9A24D]/60 hover:bg-white/[0.05] hover:shadow-xl hover:shadow-[#C9A24D]/10"
            >
              <div
                className={`pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${ed.accent}`}
              />

              <div className="relative">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A24D]/40 bg-[#C9A24D]/15 px-3 py-1 text-[11px] font-extrabold text-[#E8CA7A]">
                    <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{ed.badge}</span>
                  </span>
                  <span className="text-[11px] font-bold text-slate-400">PDF</span>
                </div>

                <h3 className="mt-4 text-lg font-extrabold text-white">
                  {ed.title}
                </h3>
                <div
                  dir={ed.id === 'en' ? 'ltr' : undefined}
                  className="mt-1 inline-block text-xs font-bold text-[#D4AF37]"
                >
                  {ed.meta}
                </div>

                <p className="mt-3 text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                  {ed.description}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-3.5">
                  {ed.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-slate-200"
                    >
                      <CheckCircle2
                        className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative mt-6 flex flex-wrap gap-2.5">
                <a
                  href={ed.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-11 flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gold-shimmer px-4 py-2.5 text-xs font-extrabold text-[#0B1117] shadow-md shadow-[#C9A24D]/20 transition-all hover:brightness-105 active:scale-[0.98]"
                >
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  <span>{isAr ? 'عرض مباشر' : 'View Online'}</span>
                </a>
                <a
                  href={ed.url}
                  download={ed.downloadName}
                  className="min-h-11 flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-[#C9A24D]/45 bg-[#C9A24D]/10 px-4 py-2.5 text-xs font-bold text-[#E8CA7A] transition-all hover:bg-[#C9A24D]/20 active:scale-[0.98]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{isAr ? 'تحميل PDF' : 'Download'}</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <div className="relative flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-black/25 px-6 py-3.5 text-[11px] text-slate-400 sm:px-8">
          <span>{COMPANY_INFO.name[lang]}</span>
          <span dir="ltr" className="font-semibold text-[#E8CA7A]">
            www.goldenwire.net
          </span>
        </div>
      </div>
    </div>
  );
}
