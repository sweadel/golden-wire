import { useState, useMemo, useEffect } from 'react';
import {
  Check,
  Mail,
  Copy,
  CheckCircle2,
  AlertCircle,
  Building2,
  MapPin,
  Layers,
  Sparkles,
  Loader2,
  Send,
  ExternalLink,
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
  headingAs?: 'h1' | 'h2';
}

export function QuoteFormSection({
  lang,
  selectedServices,
  onToggleService,
  prefill,
  headingAs = 'h2',
}: QuoteFormSectionProps) {
  const copy = UI_COPY[lang];
  const [facilityId, setFacilityId] = useState<string>(FACILITY_TYPES[0].id);
  const [cityId, setCityId] = useState<string>(JORDAN_CITIES[0].id);
  const [name, setName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [notes, setNotes] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [lastSubmittedAt, setLastSubmittedAt] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendSuccess, setSendSuccess] = useState(false);
  const [sendFailed, setSendFailed] = useState(false);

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
        'طلب عرض سعر هندسي جديد — السلك الذهبي لتجارة المعدات الإلكترونية',
        '',
        `الخدمات المطلوبة:\n${svcList || '—'}`,
        `نوع المنشأة: ${facilityLabel}`,
        `المدينة: ${cityLabel}`,
        name.trim() ? `الاسم: ${name.trim()}` : null,
        clientEmail.trim() ? `البريد الإلكتروني: ${clientEmail.trim()}` : null,
        phone.trim() ? `رقم الهاتف: ${phone.trim()}` : null,
        company.trim() ? `الشركة / المؤسسة: ${company.trim()}` : null,
        notes.trim() ? `التفاصيل والملاحظات:\n${notes.trim()}` : null,
      ]
        .filter(Boolean)
        .join('\n');
    }

    return [
      'New Engineering Quote Request — Golden Wire Electronic Equipment Trading',
      '',
      `Selected Services:\n${svcList || '—'}`,
      `Facility Type: ${facilityLabel}`,
      `City: ${cityLabel}`,
      name.trim() ? `Client Name: ${name.trim()}` : null,
      clientEmail.trim() ? `Client Email: ${clientEmail.trim()}` : null,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      company.trim() ? `Company / Organization: ${company.trim()}` : null,
      notes.trim() ? `Technical Notes:\n${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const mailtoHref = useMemo(() => {
    const subject =
      lang === 'ar'
        ? `طلب عرض سعر هندسي — ${company.trim() || name.trim() || 'موقع السلك الذهبي'}`
        : `Engineering Quote Request — ${company.trim() || name.trim() || 'Golden Wire Website'}`;
    return `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(buildSummaryText())}`;
  }, [lang, company, name, clientEmail, phone, notes, facilityLabel, cityLabel, selectedServiceObjects]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSendSuccess(false);
    setSendFailed(false);

    if (honeypot.trim().length > 0) {
      return;
    }

    if (lastSubmittedAt && Date.now() - lastSubmittedAt < 30_000) {
      setError(
        lang === 'ar'
          ? 'تم إرسال طلبك للتو. يرجى الانتظار 30 ثانية قبل إرسال طلب جديد.'
          : 'Your request was just sent. Please wait 30 seconds before submitting another request.'
      );
      return;
    }

    if (selectedServices.length === 0) {
      setError(copy.quote.errorServices);
      return;
    }
    if (!name.trim() || name.trim().length > 100) {
      setError(copy.quote.errorName);
      return;
    }
    if (
      !clientEmail.trim() ||
      clientEmail.trim().length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientEmail.trim())
    ) {
      setError(
        lang === 'ar'
          ? 'يرجى إدخال بريد إلكتروني صحيح للتواصل وإرسال عرض السعر.'
          : 'Please enter a valid email address so we can reply with your quote.'
      );
      return;
    }
    if (phone.trim().length > 20 || phone.replace(/\D/g, '').length < 8) {
      setError(copy.quote.errorPhone);
      return;
    }
    if (company.trim().length > 150 || notes.trim().length > 3000) {
      setError(
        lang === 'ar'
          ? 'تجاوزت إحدى الخانات الحد الأقصى المسموح به للأحرف.'
          : 'One or more fields exceeded the maximum allowed character length.'
      );
      return;
    }

    setSending(true);
    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${COMPANY_INFO.email}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            _subject: `Golden Wire Quote Request — ${company.trim() || name.trim()}`,
            _template: 'table',
            _captcha: 'false',
            _honey: honeypot,
            _replyto: clientEmail.trim(),
            name: name.trim(),
            email: clientEmail.trim(),
            phone: phone.trim(),
            company: company.trim() || '—',
            facility_type: facilityLabel,
            city: cityLabel,
            services: selectedServiceObjects.map((s) => s.shortTitle.en).join(', '),
            notes: notes.trim() || '—',
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setLastSubmittedAt(Date.now());
      setSendSuccess(true);
    } catch {
      setSendFailed(true);
    } finally {
      setSending(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API may be unavailable
    }
  };

  return (
    <section
      id="quote"
      className="relative overflow-hidden bg-[#0B1117] py-16 text-white sm:py-20"
    >
      <div className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C9A24D]/35 bg-[#C9A24D]/15 px-3.5 py-1 text-xs font-bold text-[#E8CA7A] sm:text-sm">
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.quote.eyebrow}</span>
          </span>
          {headingAs === 'h1' ? (
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              {copy.quote.title}
            </h1>
          ) : (
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              {copy.quote.title}
            </h2>
          )}
          <p className="mt-3 text-base text-slate-300 sm:text-lg">
            {lang === 'ar'
              ? `حدد الخدمات المطلوبة ونوع المنشأة والمدينة لإرسال طلب عرض السعر مباشرة إلى البريد الرسمي للفريق الهندسي (${COMPANY_INFO.email}).`
              : `Select your required divisions, facility type, and city to submit your engineering quote brief directly to our official email (${COMPANY_INFO.email}).`}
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
          <input
            type="text"
            name="_honey"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
          />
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
                    maxLength={100}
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
                    htmlFor="quote-email"
                    className="block text-xs font-semibold text-slate-300 sm:text-sm"
                  >
                    {lang === 'ar' ? 'البريد الإلكتروني *' : 'Work Email *'}
                  </label>
                  <input
                    id="quote-email"
                    type="email"
                    dir="ltr"
                    required
                    maxLength={254}
                    value={clientEmail}
                    onChange={(e) => {
                      setClientEmail(e.target.value);
                      setError(null);
                    }}
                    placeholder="name@company.com"
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-[#0B1117] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#D4AF37] focus:outline-none text-start"
                  />
                </div>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="quote-phone"
                    className="block text-xs font-semibold text-slate-300 sm:text-sm"
                  >
                    {lang === 'ar' ? 'رقم الهاتف *' : 'Phone Number *'}
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    dir="ltr"
                    required
                    maxLength={20}
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setError(null);
                    }}
                    placeholder={copy.quote.phonePlaceholder}
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-[#0B1117] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#D4AF37] focus:outline-none text-start"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-company"
                    className="block text-xs font-semibold text-slate-300 sm:text-sm"
                  >
                    {copy.quote.companyLabel}
                  </label>
                  <input
                    id="quote-company"
                    type="text"
                    maxLength={150}
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={copy.quote.companyPlaceholder}
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-white/15 bg-[#0B1117] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>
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
                  maxLength={3000}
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

            {sendSuccess && (
              <div
                role="status"
                className="space-y-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3.5 text-sm text-emerald-200"
              >
                <div className="flex items-center gap-2 font-bold text-emerald-100">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" aria-hidden="true" />
                  <span>
                    {lang === 'ar'
                      ? `تم إرسال طلب عرض السعر بنجاح إلى ${COMPANY_INFO.email}`
                      : `Your quote request was sent successfully to ${COMPANY_INFO.email}`}
                  </span>
                </div>
                <p className="text-xs text-emerald-200/80">
                  {lang === 'ar'
                    ? 'ملاحظة: عند الإرسال لأول مرة عبر FormSubmit، يتطلب الأمر تأكيد رسالة التفعيل المرسلة إلى moh.jaraa@goldenwire.net لاستقبال الطلبات تلقائياً.'
                    : 'Note: On first-time FormSubmit delivery, please confirm the activation email sent to moh.jaraa@goldenwire.net so all subsequent requests arrive automatically.'}
                </p>
              </div>
            )}

            {sendFailed && (
              <div
                role="alert"
                className="space-y-3 rounded-xl border border-amber-400/40 bg-amber-500/10 px-4 py-3.5 text-sm text-amber-100"
              >
                <div className="flex items-center gap-2 font-bold">
                  <AlertCircle className="h-5 w-5 shrink-0 text-amber-300" aria-hidden="true" />
                  <span>
                    {lang === 'ar'
                      ? 'تعذّر الإرسال المباشر حالياً — يمكنك الإرسال فوراً عبر تطبيق البريد أو نسخ الملخص.'
                      : 'Direct email dispatch could not connect — send immediately via your email client or copy the brief.'}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={mailtoHref}
                    className="min-h-10 inline-flex items-center gap-1.5 rounded-lg bg-gold-shimmer px-3.5 py-2 text-xs font-extrabold text-[#0B1117]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {lang === 'ar' ? 'فتح تطبيق البريد (mailto)' : 'Open Email App (mailto)'}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="min-h-10 inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-bold text-white"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{copied ? copy.quote.copied : copy.quote.copySummary}</span>
                  </button>
                </div>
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
                <span dir="ltr" className="rounded-lg bg-[#C9A24D]/15 px-2.5 py-1 text-xs font-bold text-[#E8CA7A] tabular-nums">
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

                <div className="rounded-2xl border border-white/8 bg-[#0B1117]/50 p-3.5 text-xs text-slate-300">
                  <span className="text-slate-400">
                    {lang === 'ar' ? 'البريد المستلم:' : 'Recipient Email:'}{' '}
                  </span>
                  <span dir="ltr" className="font-mono font-bold text-[#E8CA7A]">
                    {COMPANY_INFO.email}
                  </span>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <button
                  type="submit"
                  disabled={sending}
                  className="min-h-12 flex w-full items-center justify-center gap-2 rounded-xl bg-gold-shimmer px-5 py-3.5 text-base font-bold text-[#0B1117] shadow-lg shadow-[#C9A24D]/25 transition-all hover:brightness-105 active:scale-[0.98] disabled:opacity-65"
                >
                  {sending ? (
                    <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="h-5 w-5" aria-hidden="true" />
                  )}
                  <span>
                    {sending
                      ? lang === 'ar'
                        ? 'جارٍ الإرسال...'
                        : 'Sending...'
                      : lang === 'ar'
                      ? 'إرسال الطلب عبر البريد الإلكتروني'
                      : 'Send Request via Email'}
                  </span>
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="min-h-11 flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/10 active:scale-[0.98]"
                  >
                    <Copy className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                    <span>{copied ? copy.quote.copied : copy.quote.copySummary}</span>
                  </button>

                  <a
                    href={mailtoHref}
                    className="min-h-11 flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/10 active:scale-[0.98]"
                  >
                    <Mail className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                    <span>{lang === 'ar' ? 'فتح البريد' : 'Mailto Fallback'}</span>
                  </a>
                </div>

                <p className="text-[11px] leading-relaxed text-slate-400">
                  {lang === 'ar'
                    ? 'الخصوصية: تُرسل بيانات الطلب عبر اتصال مشفّر (HTTPS) بواسطة FormSubmit إلى البريد الرسمي للشركة لغرض إعداد عرض السعر فقط.'
                    : 'Privacy: Quote details are transmitted over HTTPS via FormSubmit to our official email solely to prepare your engineering quote.'}
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
