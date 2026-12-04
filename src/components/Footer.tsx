import { Phone, Mail, MapPin, Clock, ExternalLink, Globe, FileText } from 'lucide-react';
import type { Lang, PageRoute, ServiceId } from '../types';
import { COMPANY_INFO, SERVICES } from '../data/companyData';
import { UI_COPY } from '../data/translations';

interface FooterProps {
  lang: Lang;
  onNavigate: (route: PageRoute) => void;
  onSelectServiceAndGo: (id: ServiceId) => void;
  onOpenProfile: () => void;
}

export function Footer({
  lang,
  onNavigate,
  onSelectServiceAndGo,
  onOpenProfile,
}: FooterProps) {
  const copy = UI_COPY[lang];

  const handleLink = (e: React.MouseEvent, target: PageRoute) => {
    e.preventDefault();
    onNavigate(target);
  };

  return (
    <footer id="contact-footer" className="border-t border-white/10 bg-[#080D12] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#/"
              onClick={(e) => handleLink(e, '/')}
              className="inline-flex rounded-2xl bg-white p-2.5 ring-1 ring-[#C9A24D]/40 shadow-sm"
            >
              <img
                src={`${import.meta.env.BASE_URL}assets/logo.png`}
                alt={COMPANY_INFO.name[lang]}
                className="h-12 w-auto object-contain"
              />
            </a>
            <h3 className="mt-4 text-base font-bold text-white">
              {COMPANY_INFO.name[lang]}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              {COMPANY_INFO.tagline[lang]}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={onOpenProfile}
                className="min-h-11 inline-flex items-center gap-2 rounded-xl bg-gold-shimmer px-4 py-2 text-xs font-extrabold text-[#0B1117] transition-all hover:brightness-105 active:scale-[0.98]"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.footer.downloadProfile}</span>
              </button>
              <a
                href={COMPANY_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 inline-flex items-center gap-2 rounded-xl border border-[#C9A24D]/35 bg-[#C9A24D]/10 px-4 py-2 text-xs font-bold text-[#E8CA7A] transition-colors hover:bg-[#C9A24D] hover:text-[#0B1117]"
              >
                <span>{copy.footer.followFacebook}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={COMPANY_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-11 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold text-slate-200 transition-colors hover:border-[#C9A24D]/50 hover:text-[#E8CA7A]"
              >
                <span>{copy.footer.followInstagram}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold text-white">{copy.footer.quickLinks}</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#/" onClick={(e) => handleLink(e, '/')} className="transition-colors hover:text-[#E8CA7A]">
                  {lang === 'ar' ? 'الرئيسية' : 'Home'}
                </a>
              </li>
              <li>
                <a href="#/services" onClick={(e) => handleLink(e, '/services')} className="transition-colors hover:text-[#E8CA7A]">
                  {lang === 'ar' ? 'الخدمات والمعدات' : 'Services & Equipment'}
                </a>
              </li>
              <li>
                <a href="#/projects" onClick={(e) => handleLink(e, '/projects')} className="transition-colors hover:text-[#E8CA7A]">
                  {lang === 'ar' ? 'المشاريع والفيديو' : 'Projects & Media'}
                </a>
              </li>
              <li>
                <a href="#/tools" onClick={(e) => handleLink(e, '/tools')} className="transition-colors hover:text-[#E8CA7A]">
                  {lang === 'ar' ? 'الحاسبة والصيانة' : 'Tools & AMC'}
                </a>
              </li>
              <li>
                <a href="#/contact" onClick={(e) => handleLink(e, '/contact')} className="transition-colors hover:text-[#E8CA7A]">
                  {lang === 'ar' ? 'طلب عرض سعر' : 'Request Quote'}
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold text-white">{copy.footer.ourServices}</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <button
                    type="button"
                    onClick={() => onSelectServiceAndGo(svc.id)}
                    className="text-start transition-colors hover:text-[#E8CA7A]"
                  >
                    {svc.shortTitle[lang]}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Branches & Contact Info */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold text-white">{copy.footer.contactUs}</h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                <div className="flex flex-col items-start gap-1">
                  <a
                    href={`tel:${COMPANY_INFO.phoneHref}`}
                    dir="ltr"
                    className="inline-block font-semibold text-white transition-colors hover:text-[#E8CA7A] tabular-nums"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                  <a
                    href={`tel:${COMPANY_INFO.landlineHref}`}
                    className="inline-flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-300 transition-colors hover:text-[#E8CA7A] tabular-nums"
                  >
                    <span dir="ltr">{COMPANY_INFO.landlineDisplay}</span>
                    <span>({lang === 'ar' ? 'أرضي' : 'Landline'})</span>
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  dir="ltr"
                  className="inline-block text-slate-200 transition-colors hover:text-[#E8CA7A]"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                <a
                  href={COMPANY_INFO.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="inline-block text-slate-200 transition-colors hover:text-[#E8CA7A]"
                >
                  goldenwire.net
                </a>
              </li>
              {COMPANY_INFO.branches.map((branch, idx) => (
                <li key={idx}>
                  {branch.mapUrl ? (
                    <a
                      href={branch.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-2.5 rounded-lg transition-colors hover:text-[#D4AF37]"
                    >
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37] transition-transform group-hover:scale-110" aria-hidden="true" />
                      <div>
                        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E8CA7A] group-hover:text-[#D4AF37]">
                          <span>{branch.label[lang]}</span>
                          <ExternalLink className="h-3 w-3 opacity-70 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                        </div>
                        <div className="text-xs leading-relaxed text-slate-300 transition-colors group-hover:text-[#D4AF37]">
                          {branch.address[lang]}
                        </div>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-start gap-2.5 rounded-lg">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                      <div>
                        <div className="text-xs font-bold text-[#E8CA7A]">
                          {branch.label[lang]}
                        </div>
                        <div className="text-xs leading-relaxed text-slate-300">
                          {branch.address[lang]}
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              ))}
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                <span className="text-xs text-slate-300">
                  {COMPANY_INFO.workingHours[lang]}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Executive Leadership Strip */}
        <div className="mt-10 border-t border-white/10 pt-8">
          <div className="mb-3.5 text-xs font-extrabold uppercase tracking-wider text-[#D4AF37]">
            {lang === 'ar' ? 'الإدارة العليا' : 'Executive Leadership'}
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:max-w-3xl">
            {COMPANY_INFO.leadership.map((leader) => (
              <div
                key={leader.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition-colors hover:border-[#C9A24D]/40"
              >
                <div>
                  <div className="text-sm font-bold text-white">
                    {leader.name[lang]}
                  </div>
                  <div className="text-xs font-semibold text-[#D4AF37]">
                    {leader.role[lang]}
                  </div>
                </div>
                {leader.email && (
                  <a
                    href={`mailto:${leader.email}`}
                    dir="ltr"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#C9A24D]/50 hover:text-[#E8CA7A]"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                    <span>{leader.email}</span>
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            {copy.footer.rights} • {new Date().getFullYear()}
          </p>
          <p dir="ltr" className="text-slate-500">
            Golden Wire Electronic Equipment Trading — Amman &amp; Madaba, Jordan
          </p>
        </div>
      </div>
    </footer>
  );
}
