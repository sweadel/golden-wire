import { useEffect } from 'react';
import { Printer, X, CheckCircle2, Phone, Mail, MapPin, Clock, Download } from 'lucide-react';
import type { Lang } from '../types';
import {
  COMPANY_INFO,
  FLUKE_TESTING_SUITE,
  REAL_CLIENTS,
  SERVICES,
} from '../data/companyData';
import { UI_COPY } from '../data/translations';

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
  const copy = UI_COPY[lang];

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      {/* Interactive Modal View (Screen) */}
      {open && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="company-profile-title"
          onClick={onClose}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Sticky Action Bar */}
            <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-black/8 bg-[#0B1117] px-6 py-4 text-white">
              <div>
                <h2 id="company-profile-title" className="text-base font-extrabold sm:text-lg">
                  {copy.profile.modalTitle}
                </h2>
                <p className="text-xs text-slate-300">{copy.profile.modalSubtitle}</p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={COMPANY_INFO.profilePdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Golden_Wire_Company_Profile.pdf"
                  className="min-h-11 inline-flex items-center gap-2 rounded-xl bg-gold-shimmer px-4 py-2 text-xs font-extrabold text-[#0B1117] shadow-md transition-all hover:brightness-105 active:scale-[0.98] sm:text-sm"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{lang === 'ar' ? 'تحميل PDF الرسمي' : 'Download Official PDF'}</span>
                </a>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="min-h-11 inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-bold text-white transition-all hover:bg-white/20 sm:text-sm"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.profile.printButton}</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={copy.profile.closeButton}
                  className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white hover:bg-white/20"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Profile Sheet Content */}
            <ProfileSheetContent lang={lang} />
          </div>
        </div>
      )}

      {/* Dedicated Print-Only Tender Sheet (Always available to @media print) */}
      <div className="print-only-sheet">
        <ProfileSheetContent lang={lang} />
      </div>
    </>
  );
}

function ProfileSheetContent({ lang }: { lang: Lang }) {
  const copy = UI_COPY[lang];

  return (
    <div className="p-6 text-[#0B1117] sm:p-10">
      {/* Header Banner */}
      <div className="flex flex-col items-start justify-between gap-4 border-b-2 border-[#C9A24D] pb-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <img
            src={`${import.meta.env.BASE_URL}assets/logo.png`}
            alt={COMPANY_INFO.name[lang]}
            className="h-16 w-auto object-contain"
          />
          <div>
            <span className="inline-block rounded-md bg-[#C9A24D]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#8A6719]">
              {copy.profile.tenderTag}
            </span>
            <h3 className="mt-1 text-xl font-extrabold text-[#0B1117]">
              {COMPANY_INFO.name[lang]}
            </h3>
            <p dir="ltr" className="text-xs font-semibold text-slate-600 text-start">
              Golden Wire Electronic Equipment Trading — Jordan
            </p>
          </div>
        </div>
        <div className="space-y-1 text-xs font-semibold text-slate-700">
          <div className="font-bold text-[#0B1117]">{COMPANY_INFO.generalManager[lang]}</div>
          <div dir="ltr" className="tabular-nums font-bold text-[#0B1117]">
            {COMPANY_INFO.phoneDisplay} | {COMPANY_INFO.landlineDisplay}
          </div>
          <div dir="ltr">{COMPANY_INFO.email}</div>
          <div dir="ltr">goldenwire.net</div>
        </div>
      </div>

      {/* Overview */}
      <div className="mt-6">
        <h4 className="text-sm font-extrabold uppercase tracking-wide text-[#8A6719]">
          {copy.profile.overviewHeading}
        </h4>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          {COMPANY_INFO.tagline[lang]}
        </p>
      </div>

      {/* 4 Core Services */}
      <div className="mt-6">
        <h4 className="text-sm font-extrabold uppercase tracking-wide text-[#8A6719]">
          {copy.profile.servicesHeading}
        </h4>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {SERVICES.map((svc) => (
            <div
              key={svc.id}
              className="rounded-xl border border-black/10 bg-[#F8F7F4] p-4"
            >
              <div className="text-sm font-extrabold text-[#0B1117]">
                {svc.title[lang]}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {svc.tagline[lang]}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {svc.standards.map((std) => (
                  <span
                    key={std}
                    dir="ltr"
                    className="rounded bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700 ring-1 ring-black/8"
                  >
                    {std}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Certified Instrumentation */}
      <div className="mt-6">
        <h4 className="text-sm font-extrabold uppercase tracking-wide text-[#8A6719]">
          {copy.profile.equipmentHeading}
        </h4>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {FLUKE_TESTING_SUITE.map((eq) => (
            <div
              key={eq.id}
              className="rounded-xl border border-black/10 bg-white p-3.5"
            >
              <div dir="ltr" className="text-xs font-extrabold text-[#0B1117] text-start">
                {eq.name}
              </div>
              <div className="mt-0.5 text-[11px] font-bold text-[#8A6719]">
                {eq.category[lang]}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 9 Verified Clients */}
      <div className="mt-6">
        <h4 className="text-sm font-extrabold uppercase tracking-wide text-[#8A6719]">
          {copy.profile.clientsHeading}
        </h4>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {REAL_CLIENTS.map((client) => (
            <div
              key={client.id}
              className="flex items-center gap-2 rounded-lg border border-black/8 bg-[#F8F7F4] px-3 py-2 text-xs font-bold text-slate-800"
            >
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#967222]" aria-hidden="true" />
              <span>{client.name[lang]}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Branches & Contact */}
      <div className="mt-6 border-t border-black/10 pt-5">
        <h4 className="text-sm font-extrabold uppercase tracking-wide text-[#8A6719]">
          {copy.profile.branchesHeading}
        </h4>
        <div className="mt-3 grid gap-3 text-xs text-slate-700 sm:grid-cols-2">
          {COMPANY_INFO.branches.map((branch, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#967222]" aria-hidden="true" />
              <div>
                <div className="font-bold text-[#0B1117]">{branch.label[lang]}</div>
                <div>{branch.address[lang]}</div>
              </div>
            </div>
          ))}
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 shrink-0 text-[#967222]" aria-hidden="true" />
            <span dir="ltr" className="font-bold tabular-nums">
              {COMPANY_INFO.phoneDisplay} • {COMPANY_INFO.landlineDisplay}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4 shrink-0 text-[#967222]" aria-hidden="true" />
            <span dir="ltr">{COMPANY_INFO.email}</span>
          </div>
          <div className="flex items-center gap-2 sm:col-span-2">
            <Clock className="h-4 w-4 shrink-0 text-[#967222]" aria-hidden="true" />
            <span>{COMPANY_INFO.workingHours[lang]}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
