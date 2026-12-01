import { useState, useEffect } from 'react';
import {
  ExternalLink,
  MapPin,
  Calendar,
  X,
  ZoomIn,
  ArrowLeftRight,
  Wrench,
  CheckCircle2,
  ArrowUpLeft,
  ArrowUpRight,
} from 'lucide-react';
import type { Lang, ServiceId, ShowcaseCategory, ShowcaseItem } from '../types';
import {
  BEFORE_AFTER_SHOWCASE,
  COMPANY_INFO,
  SHOWCASE_CATEGORIES,
  SHOWCASE_ITEMS,
} from '../data/companyData';
import { UI_COPY } from '../data/translations';
import { useReveal } from '../hooks/useReveal';

interface ShowcaseSectionProps {
  lang: Lang;
  onRequestSimilarProject: (services: ServiceId[], note: string, sourceLabel: string) => void;
}

export function ShowcaseSection({ lang, onRequestSimilarProject }: ShowcaseSectionProps) {
  const { ref, visible } = useReveal();
  const [filter, setFilter] = useState<ShowcaseCategory | 'all'>('all');
  const [selectedItem, setSelectedItem] = useState<ShowcaseItem | null>(null);
  const [sliderPos, setSliderPos] = useState(50);
  const copy = UI_COPY[lang];
  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const filteredItems =
    filter === 'all'
      ? SHOWCASE_ITEMS
      : SHOWCASE_ITEMS.filter((item) => item.category === filter);

  const handleRequestSimilar = (item: ShowcaseItem) => {
    const mappedServices: ServiceId[] =
      item.category === 'power' ? ['power'] : ['networking'];
    const note =
      lang === 'ar'
        ? `[استفسار عن مشروع مماثل] ${item.title.ar} — المعايير: ${item.standardsUsed.join(', ')}`
        : `[Similar Project Inquiry] ${item.title.en} — Standards: ${item.standardsUsed.join(', ')}`;
    setSelectedItem(null);
    onRequestSimilarProject(mappedServices, note, item.title[lang]);
  };

  return (
    <section id="showcase" className="bg-[#F0EDE6]/70 py-16 sm:py-24">
      <div
        ref={ref}
        className={`reveal ${visible ? 'reveal-visible' : ''} mx-auto max-w-7xl px-4 sm:px-6 lg:px-8`}
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#C9A24D]/15 px-3.5 py-1 text-xs font-bold text-[#8A6719] sm:text-sm">
              {copy.showcase.eyebrow}
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0B1117] sm:text-4xl">
              {copy.showcase.title}
            </h2>
            <p className="mt-3 text-base text-slate-600 sm:text-lg">
              {copy.showcase.subtitle}
            </p>
          </div>

          <a
            href={COMPANY_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-11 inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-[#0B1117]/15 bg-white px-4 py-2.5 text-sm font-bold text-[#0B1117] shadow-sm transition-all hover:border-[#C9A24D] hover:bg-[#0B1117] hover:text-white active:scale-[0.98]"
          >
            <span>{copy.showcase.visitFacebook}</span>
            <ExternalLink className="h-4 w-4 text-[#C9A24D]" aria-hidden="true" />
          </a>
        </div>

        {/* Interactive Before / After Infrastructure Transformation Card */}
        <div className="mt-10 overflow-hidden rounded-3xl border border-black/10 bg-[#0B1117] text-white shadow-xl">
          <div className="grid items-center lg:grid-cols-12">
            <div className="p-6 sm:p-8 lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C9A24D]/35 bg-[#C9A24D]/15 px-3 py-1 text-xs font-bold text-[#E8CA7A]">
                <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.showcase.sliderInstruction}</span>
              </span>
              <h3 className="mt-4 text-xl font-extrabold leading-snug text-white sm:text-2xl">
                {BEFORE_AFTER_SHOWCASE.title[lang]}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {BEFORE_AFTER_SHOWCASE.subtitle[lang]}
              </p>

              <div className="mt-6 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-bold text-[#E8CA7A]">
                  <span>{BEFORE_AFTER_SHOWCASE.beforeLabel[lang]}</span>
                  <span>{BEFORE_AFTER_SHOWCASE.afterLabel[lang]}</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={95}
                  value={sliderPos}
                  onChange={(e) => setSliderPos(Number(e.target.value))}
                  aria-label={copy.showcase.sliderInstruction}
                  className="gw-slider h-2 w-full cursor-ew-resize rounded-lg bg-white/20"
                />
              </div>
            </div>

            {/* Visual Split Comparison (forced dir="ltr" internally so clip math is deterministic) */}
            <div
              dir="ltr"
              className="relative aspect-[16/10] w-full overflow-hidden bg-[#121A24] select-none lg:col-span-7"
            >
              {/* After (Full Base Layer) */}
              <img
                src={BEFORE_AFTER_SHOWCASE.afterImage}
                alt={BEFORE_AFTER_SHOWCASE.afterLabel[lang]}
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />

              {/* Before (Clipped Layer) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img
                  src={BEFORE_AFTER_SHOWCASE.beforeImage}
                  alt={BEFORE_AFTER_SHOWCASE.beforeLabel[lang]}
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              {/* Divider Line & Handle */}
              <div
                className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#D4AF37] shadow-[0_0_12px_rgba(212,175,55,0.85)]"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#0B1117] bg-gold-shimmer text-[#0B1117] shadow-lg">
                  <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </div>

              {/* Labels */}
              <span className="pointer-events-none absolute left-3 top-3 rounded-lg bg-[#0B1117]/85 px-2.5 py-1 text-xs font-bold text-[#E8CA7A] backdrop-blur-sm">
                {BEFORE_AFTER_SHOWCASE.beforeLabel[lang]}
              </span>
              <span className="pointer-events-none absolute right-3 top-3 rounded-lg bg-[#0B1117]/85 px-2.5 py-1 text-xs font-bold text-emerald-300 backdrop-blur-sm">
                {BEFORE_AFTER_SHOWCASE.afterLabel[lang]}
              </span>

              {/* Transparent Full-Overlay Range Input for Direct Dragging */}
              <input
                type="range"
                min={5}
                max={95}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label={copy.showcase.sliderInstruction}
                className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-10 flex flex-wrap gap-2">
          {SHOWCASE_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilter(cat.id)}
              className={`min-h-10 rounded-xl px-4 py-2 text-sm font-semibold transition-all active:scale-[0.98] ${
                filter === cat.id
                  ? 'bg-[#0B1117] text-[#E8CA7A] shadow-sm'
                  : 'bg-white text-slate-700 hover:bg-white/80 ring-1 ring-black/8'
              }`}
            >
              {cat.label[lang]}
            </button>
          ))}
        </div>

        {/* Real Project Photography Grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-black/8 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/[0.08]"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(item)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#121A24] text-start focus-visible:outline-none"
                aria-label={`${copy.showcase.viewDetails}: ${item.title[lang]}`}
              >
                <img
                  src={item.image}
                  alt={item.imageAlt[lang]}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                <div className="absolute end-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1117]/70 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4 text-[#E8CA7A]" aria-hidden="true" />
                </div>
                <div className="absolute bottom-3 start-3 flex flex-wrap gap-1.5">
                  {item.tags.slice(0, 2).map((tag, idx) => (
                    <span
                      key={idx}
                      className="rounded-lg bg-[#0B1117]/85 px-2.5 py-1 text-xs font-semibold text-[#E8CA7A] backdrop-blur-sm"
                    >
                      {tag[lang]}
                    </span>
                  ))}
                </div>
              </button>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <div className="flex items-center gap-3 text-xs font-medium text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-[#967222]" aria-hidden="true" />
                      {item.date[lang]}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-[#967222]" aria-hidden="true" />
                      {item.location[lang]}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-[#0B1117] leading-snug">
                    {item.title[lang]}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.summary[lang]}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-black/6 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="text-sm font-bold text-[#8A6719] transition-colors hover:text-[#0B1117]"
                  >
                    {copy.showcase.viewDetails}
                  </button>
                  {item.sourceUrl && (
                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#0B1117]"
                    >
                      <span>{copy.showcase.sourcePost}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Structured Case Study Lightbox Modal */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="showcase-modal-title"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              className="min-h-11 min-w-11 absolute end-3 top-3 z-10 inline-flex items-center justify-center rounded-full bg-[#0B1117]/85 text-white backdrop-blur-sm transition-colors hover:bg-[#0B1117]"
              aria-label={copy.showcase.closeModal}
            >
              <X className="h-5 w-5" />
            </button>

            <div className="bg-[#0B1117]">
              <img
                src={selectedItem.image}
                alt={selectedItem.imageAlt[lang]}
                className="max-h-[420px] w-full object-contain"
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-500">
                <span>{selectedItem.date[lang]}</span>
                <span>•</span>
                <span>{selectedItem.location[lang]}</span>
              </div>
              <h3
                id="showcase-modal-title"
                className="mt-2 text-xl font-extrabold text-[#0B1117] sm:text-2xl"
              >
                {selectedItem.title[lang]}
              </h3>

              {/* Challenge & Solution Grid */}
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-black/8 bg-[#F8F7F4] p-4">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-[#8A6719]">
                    <Wrench className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.showcase.challengeHeading}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {selectedItem.challenge[lang]}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#C9A24D]/30 bg-[#0B1117] p-4 text-white">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-[#E8CA7A]">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>{copy.showcase.solutionHeading}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">
                    {selectedItem.solution[lang]}
                  </p>
                </div>
              </div>

              {/* Standards & Equipment Used */}
              <div className="mt-5">
                <div className="text-xs font-bold text-slate-500">
                  {copy.showcase.standardsHeading}
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {selectedItem.standardsUsed.map((std, idx) => (
                    <span
                      key={idx}
                      dir="ltr"
                      className="rounded-lg bg-[#F0EDE6] px-3 py-1 text-xs font-bold text-[#8A6719]"
                    >
                      {std}
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-black/8 pt-5">
                <button
                  type="button"
                  onClick={() => handleRequestSimilar(selectedItem)}
                  className="min-h-11 inline-flex items-center gap-2 rounded-xl bg-gold-shimmer px-5 py-2.5 text-sm font-extrabold text-[#0B1117] shadow-md transition-all hover:brightness-105 active:scale-[0.98]"
                >
                  <span>{copy.showcase.requestSimilar}</span>
                  <ArrowIcon className="h-4 w-4" aria-hidden="true" />
                </button>

                {selectedItem.sourceUrl && (
                  <a
                    href={selectedItem.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-11 inline-flex items-center gap-2 rounded-xl border border-black/15 px-4 py-2.5 text-sm font-bold text-[#0B1117] transition-colors hover:bg-[#F8F7F4]"
                  >
                    <span>{copy.showcase.sourcePost}</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
