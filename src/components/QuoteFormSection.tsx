import { useState, useMemo, useEffect } from 'react';
import {
  Check,
  MessageCircle,
  Copy,
  CheckCircle2,
  AlertCircle,
  Building2,
  MapPin,
  Layers,
  Sparkles,
} from 'lucide-react';
import type { Lang, QuotePrefill, ServiceId } from '../types';
import {
  COMPANY_INFO,
  FACILITY_TYPES,
  JORDAN_CITIES,
  SERVICES,
} from '../data/companyData';
import { UI_COPY } from '../data/translations';

interface QuoteFormSectionProps {
  lang: Lang;
  selectedServices: ServiceId[];
  onToggleService: (id: ServiceId) => void;
  prefill: QuotePrefill | null;
}

export function QuoteFormSection({
  lang,
  selectedServices,
  onToggleService,
  prefill,
}: QuoteFormSectionProps) {
  const copy = UI_COPY[lang];
  const [facilityId, setFacilityId] = useState<string>(FACILITY_TYPES[0].id);
  const [cityId, setCityId] = useState<string>(JORDAN_CITIES[0].id);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!prefill) return;
    setNotes((prev) => {
      if (!prev.trim()) return prefill.note;
      if (prev.includes(prefill.note)) return prev;
      return `${prefill.note}\n${prev}`;
    });
    setError(null);
  }, [prefill]);

  const selectedServiceObjects = useMemo(
    () => SERVICES.filter((s) => selectedServices.includes(s.id)),
    [selectedServices]
  );

  const facilityLabel =
    FACILITY_TYPES.find((f) => f.id === facilityId)?.label[lang] ?? '';
  const cityLabel =
    JORDAN_CITIES.find((c) => c.id === cityId)?.label[lang] ?? '';

  const buildSummaryText = () => {
    const svcList = selectedServiceObjects
      .map((s) => `• ${s.shortTitle[lang]}`)
      .join('\n');

    if (lang === 'ar') {
      return [
        'مرحباً فريق السلك الذهبي لتجارة المعدات الإلكترونية،',
        'أرغب بطلب عرض سعر هندسي بالتفاصيل التالية:',
        '',
        `الخدمات المطلوبة:\n${svcList || '—'}`,
        `نوع المنشأة: ${facilityLabel}`,
        `المدينة: ${cityLabel}`,
        name.trim() ? `الاسم: ${name.trim()}` : null,
        phone.trim() ? `رقم الهاتف: ${phone.trim()}` : null,
        company.trim() ? `الشركة / المشروع: ${company.trim()}` : null,
        notes.trim() ? `ملاحظات إضافية:\n${notes.trim()}` : null,
      ]
        .filter(Boolean)
        .join('\n');
    }

    return [
      'Hello Golden Wire Electronic Equipment Trading team,',
      'I would like to request an engineering quote with the following details:',
      '',
      `Selected Services:\n${svcList || '—'}`,
      `Facility Type: ${facilityLabel}`,
      `City: ${cityLabel}`,
      name.trim() ? `Name: ${name.trim()}` : null,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      company.trim() ? `Company / Project: ${company.trim()}` : null,
      notes.trim() ? `Additional Notes:\n${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (selectedServices.length === 0) {
      setError(copy.quote.errorServices);
      return;
    }
    if (!name.trim()) {
      setError(copy.quote.errorName);
      return;
    }
    if (phone.replace(/\D/g, '').length < 8) {
      setError(copy.quote.errorPhone);
      return;
    }

    const message = buildSummaryText();
    const url = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    setSubmitted(true);
    window.open(url, '_blank', 'noopener,noreferrer');
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API may be unavailable in non-HTTPS contexts
    }
  };

  return (
    <section
      id="quote"
      className="relative overflow-hidden bg-[#0B1117] py-16 text-white sm:py-24"
    >
      <div className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C9A24D]/35 bg-[#C9A24D]/15 px-3.5 py-1 text-xs font-bold text-[#E8CA7A] sm:text-sm">
            {copy.quote.eyebrow}
          </span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            {copy.quote.title}
          </h2>
          <p className="mt-3 text-base text-slate-300 sm:text-lg">
            {copy.quote.subtitle}
          </p>
        </div>

        {prefill && (
          <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-[#C9A24D]/40 bg-[#C9A24D]/15 px-4 py-3 text-xs font-semibold text-[#F4DDA0] sm:text-sm">
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
            <span>
              {copy.quote.prefillNotice}{' '}
              <strong className="text-white">{prefill.sourceLabel}</strong>
            </span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-8 grid gap-8 lg:grid-cols-12" noValidate>
          {/* Left / Main Form */}
          <div className="space-y-7 rounded-3xl border border-white/10 bg-[#121A24]/95 p-6 shadow-2xl sm:p-8 lg:col-span-7">
            {/* Step 1: Services */}
            <div>
              <h3 className="text-sm font-bold text-[#E8CA7A] sm:text-base">
                {copy.quote.step1}
              </h3>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {SERVICES.map((service) => {
                  const checked = selectedServices.includes(service.id);
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => {
                        onToggleService(service.id);
                        setError(null);
                      }}
                      aria-pressed={checked}
                      className={`min-h-12 flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-start text-sm font-semibold transition-all active:scale-[0.98] ${
                        checked
                          ? 'border-[#D4AF37] bg-[#C9A24D]/18 text-white shadow-sm'
                          : 'border-white/12 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:bg-white/[0.06]'
                      }`}
                    >
                      <span>{service.shortTitle[lang]}</span>
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                          checked
                            ? 'border-[#D4AF37] bg-[#D4AF37] text-[#0B1117]'
                            : 'border-white/30'
                        }`}
                      >
                        {checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Facility & City */}
            <div>
              <h3 className="text-sm font-bold text-[#E8CA7A] sm:text-base">
                {copy.quote.step2}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {FACILITY_TYPES.map((facility) => {
                  const active = facility.id === facilityId;
                  return (
                    <button
                      key={facility.id}
                      type="button"
                      onClick={() => setFacilityId(facility.id)}
                      className={`min-h-10 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
                        active
                          ? 'border-[#D4AF37] bg-[#D4AF37] text-[#0B1117]'
                          : 'border-white/12 bg-white/[0.04] text-slate-200 hover:border-white/25'
                      }`}
                    >
                      {facility.label[lang]}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4">
                <label
                  htmlFor="quote-city"
                  className="block text-xs font-semibold text-slate-300 sm:text-sm"
                >
                  {copy.quote.cityLabel}
                </label>
                <select
                  id="quote-city"
                  value={cityId}
                  onChange={(e) => setCityId(e.target.value)}
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-[#0B1117] px-4 py-2.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
                >
                  {JORDAN_CITIES.map((city) => (
                    <option key={city.id} value={city.id}>
                      {city.label[lang]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Step 3: Contact Info */}
            <div>
              <h3 className="text-sm font-bold text-[#E8CA7A] sm:text-base">
                {copy.quote.step3}
              </h3>
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="quote-name"
                    className="block text-xs font-semibold text-slate-300 sm:text-sm"
                  >
                    {copy.quote.nameLabel}
                  </label>
                  <input
                    id="quote-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      setError(null);
                    }}
                    placeholder={copy.quote.namePlaceholder}
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-[#0B1117] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-phone"
                    className="block text-xs font-semibold text-slate-300 sm:text-sm"
                  >
                    {copy.quote.phoneLabel}
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    dir="ltr"
                    required
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setError(null);
                    }}
                    placeholder={copy.quote.phonePlaceholder}
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-[#0B1117] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#D4AF37] focus:outline-none text-start"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="quote-company"
                  className="block text-xs font-semibold text-slate-300 sm:text-sm"
                >
                  {copy.quote.companyLabel}
                </label>
                <input
                  id="quote-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder={copy.quote.companyPlaceholder}
                  className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-[#0B1117] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="quote-notes"
                  className="block text-xs font-semibold text-slate-300 sm:text-sm"
                >
                  {copy.quote.notesLabel}
                </label>
                <textarea
                  id="quote-notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={copy.quote.notesPlaceholder}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0B1117] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#D4AF37] focus:outline-none"
                />
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="flex items-center gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-sm font-medium text-rose-200"
              >
                <AlertCircle className="h-5 w-5 shrink-0 text-rose-400" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}

            {submitted && (
              <div
                role="status"
                className="flex items-center gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-200"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
                <span>{copy.quote.successToast}</span>
              </div>
            )}
          </div>

          {/* Right / Live Summary Card */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border border-[#C9A24D]/30 bg-gradient-to-b from-[#182230] to-[#121A24] p-6 shadow-2xl sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <h3 className="text-lg font-extrabold text-white">
                  {copy.quote.summaryTitle}
                </h3>
                <span className="rounded-lg bg-[#C9A24D]/15 px-2.5 py-1 text-xs font-bold text-[#E8CA7A] tabular-nums">
                  {selectedServiceObjects.length} / {SERVICES.length}
                </span>
              </div>

              <div className="mt-5 space-y-4">
                <div className="rounded-2xl bg-[#0B1117]/70 p-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                    <Layers className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                    <span>{copy.quote.selectedServices}</span>
                  </div>
                  {selectedServiceObjects.length === 0 ? (
                    <p className="mt-2 text-xs text-slate-400">
                      {copy.quote.summaryEmpty}
                    </p>
                  ) : (
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {selectedServiceObjects.map((svc) => (
                        <span
                          key={svc.id}
                          className="rounded-lg bg-[#C9A24D]/20 px-2.5 py-1 text-xs font-semibold text-[#E8CA7A]"
                        >
                          {svc.shortTitle[lang]}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-[#0B1117]/70 p-4">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                      <Building2 className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                      <span>{copy.quote.facilityLabel}</span>
                    </div>
                    <div className="mt-1.5 text-sm font-bold text-white">
                      {facilityLabel}
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#0B1117]/70 p-4">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                      <MapPin className="h-3.5 w-3.5 text-[#D4AF37]" aria-hidden="true" />
                      <span>{copy.quote.locationLabel}</span>
                    </div>
                    <div className="mt-1.5 text-sm font-bold text-white">
                      {cityLabel}
                    </div>
                  </div>
                </div>

                {notes.trim() && (
                  <div className="rounded-2xl border border-[#C9A24D]/20 bg-[#0B1117]/70 p-3.5 text-xs leading-relaxed text-slate-300 whitespace-pre-line line-clamp-4">
                    {notes.trim()}
                  </div>
                )}

                {(name.trim() || phone.trim() || company.trim()) && (
                  <div className="rounded-2xl bg-[#0B1117]/70 p-4 text-xs text-slate-300 space-y-1">
                    {name.trim() && <div className="font-bold text-white">{name.trim()}</div>}
                    {company.trim() && <div>{company.trim()}</div>}
                    {phone.trim() && (
                      <div dir="ltr" className="inline-block font-mono text-[#E8CA7A]">
                        {phone.trim()}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="mt-6 space-y-3">
                <button
                  type="submit"
                  className="min-h-12 flex w-full items-center justify-center gap-2 rounded-xl bg-gold-shimmer px-5 py-3.5 text-base font-bold text-[#0B1117] shadow-lg shadow-[#C9A24D]/25 transition-all hover:brightness-105 active:scale-[0.98]"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  <span>{copy.quote.submitWhatsapp}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="min-h-11 flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:bg-white/10 active:scale-[0.98]"
                >
                  <Copy className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                  <span>{copied ? copy.quote.copied : copy.quote.copySummary}</span>
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
