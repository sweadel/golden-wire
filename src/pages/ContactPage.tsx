import { MapPin, Phone, Mail, Clock, FileText, Download, User, ExternalLink } from 'lucide-react';
import type { Lang, QuotePrefill, ServiceId } from '../types';
import { COMPANY_INFO } from '../data/companyData';
import { QuoteFormSection } from '../components/QuoteFormSection';

interface ContactPageProps {
  lang: Lang;
  selectedServices: ServiceId[];
  onToggleService: (id: ServiceId) => void;
  prefill: QuotePrefill | null;
  onOpenProfile: () => void;
}

export function ContactPage({
  lang,
  selectedServices,
  onToggleService,
  prefill,
  onOpenProfile,
}: ContactPageProps) {
  return (
    <div>
      {/* Email-First Smart Quote Request Form */}
      <QuoteFormSection
        lang={lang}
        selectedServices={selectedServices}
        onToggleService={onToggleService}
        prefill={prefill}
        headingAs="h1"
      />

      {/* Branches, Working Hours & Official Company Profile PDF */}
      <section className="bg-[#F8F7F4] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex rounded-full bg-[#C9A24D]/15 px-3.5 py-1 text-xs font-bold text-[#8A6719]">
                {lang === 'ar' ? 'فروعنا الرسمية في الأردن' : 'Official Branches in Jordan'}
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-[#0B1117] sm:text-3xl">
                {lang === 'ar'
                  ? 'تواصل مباشر مع فريق السلك الذهبي'
                  : 'Direct Engineering & Procurement Contacts'}
              </h2>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={onOpenProfile}
                className="min-h-11 inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#0B1117] px-5 py-2.5 text-sm font-bold text-[#E8CA7A] transition-colors hover:bg-[#182230]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>
                  {lang === 'ar'
                    ? 'ملف الشركة PDF (عربي & EN)'
                    : 'Company Profile PDF (AR & EN)'}
                </span>
              </button>
              <button
                type="button"
                onClick={onOpenProfile}
                className="min-h-11 inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-4 py-2.5 text-sm font-bold text-[#0B1117] transition-colors hover:border-[#C9A24D]"
              >
                <Download className="h-4 w-4 text-[#967222]" aria-hidden="true" />
                <span>{lang === 'ar' ? 'اختيار اللغة والتحميل' : 'Choose Edition & Download'}</span>
              </button>
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {COMPANY_INFO.branches.map((branch, idx) =>
              branch.mapUrl ? (
                <a
                  key={idx}
                  href={branch.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all hover:border-[#C9A24D] hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0B1117] text-[#E8CA7A] transition-transform group-hover:scale-105">
                        <MapPin className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <ExternalLink
                        className="h-4 w-4 text-slate-400 transition-colors group-hover:text-[#D4AF37]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-4 text-base font-extrabold text-[#0B1117] transition-colors group-hover:text-[#967222]">
                      {branch.label[lang]}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 transition-colors group-hover:text-[#0B1117]">
                      {branch.address[lang]}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#967222] transition-colors group-hover:text-[#D4AF37]">
                    <span>{lang === 'ar' ? 'فتح الموقع على خرائط جوجل' : 'Open in Google Maps'}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </a>
              ) : (
                <div
                  key={idx}
                  className="flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm"
                >
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0B1117] text-[#E8CA7A]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 text-base font-extrabold text-[#0B1117]">
                      {branch.label[lang]}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {branch.address[lang]}
                    </p>
                  </div>
                </div>
              )
            )}

            {/* Direct Channels & Working Hours */}
            <div className="rounded-3xl border border-[#C9A24D]/30 bg-[#0B1117] p-6 text-white shadow-lg">
              <h3 className="text-base font-extrabold text-[#E8CA7A]">
                {lang === 'ar' ? 'قنوات التواصل وساعات العمل' : 'Direct Channels & Hours'}
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                {COMPANY_INFO.leadership.map((leader) => (
                  <li key={leader.id} className="flex items-start gap-2.5">
                    <User className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-100">
                        {leader.name[lang]}{' '}
                        <span className="text-xs font-semibold text-[#D4AF37]">
                          — {leader.role[lang]}
                        </span>
                      </span>
                      {leader.email && (
                        <a
                          href={`mailto:${leader.email}`}
                          dir="ltr"
                          className="inline-flex items-center gap-1 text-xs font-medium text-slate-300 hover:text-[#E8CA7A]"
                        >
                          <Mail className="h-3 w-3 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                          <span>{leader.email}</span>
                        </a>
                      )}
                    </div>
                  </li>
                ))}
                <li className="flex items-start gap-2.5 pt-1 border-t border-white/10">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  <div className="flex flex-col items-start gap-1">
                    <a
                      href={`tel:${COMPANY_INFO.phoneHref}`}
                      dir="ltr"
                      className="inline-block font-semibold text-white hover:text-[#E8CA7A] tabular-nums"
                    >
                      {COMPANY_INFO.phoneDisplay}
                    </a>
                    <a
                      href={`tel:${COMPANY_INFO.landlineHref}`}
                      className="inline-flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-[#E8CA7A] tabular-nums"
                    >
                      <span dir="ltr">{COMPANY_INFO.landlineDisplay}</span>
                      <span>({lang === 'ar' ? 'هاتف أرضي' : 'Landline'})</span>
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                  <span className="text-xs leading-relaxed text-slate-300">
                    {COMPANY_INFO.workingHours[lang]}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
