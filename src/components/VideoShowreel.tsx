import { useState, useEffect, useCallback } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Film,
  ArrowUpLeft,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';
import type { Lang, PageRoute } from '../types';
import { SHOWCASE_ITEMS } from '../data/companyData';

interface VideoShowreelProps {
  lang: Lang;
  mode?: 'banner' | 'full';
  onNavigate?: (route: PageRoute) => void;
}

const CHAPTER_IDS = [
  'project-01',
  'project-05',
  'project-13',
  'project-14',
  'project-16',
  'project-18',
];

const CHAPTER_DURATION_MS = 6000;

export function VideoShowreel({
  lang,
  mode = 'full',
  onNavigate,
}: VideoShowreelProps) {
  const chapters = CHAPTER_IDS.map((id) =>
    SHOWCASE_ITEMS.find((item) => item.id === id)
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;
  const current = chapters[index] ?? chapters[0];

  const goNext = useCallback(() => {
    setIndex((prev) => (prev + 1) % chapters.length);
    setProgress(0);
  }, [chapters.length]);

  const goPrev = useCallback(() => {
    setIndex((prev) => (prev - 1 + chapters.length) % chapters.length);
    setProgress(0);
  }, [chapters.length]);

  useEffect(() => {
    if (!playing) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    const stepMs = 80;
    const increment = (stepMs / CHAPTER_DURATION_MS) * 100;

    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev + increment >= 100) {
          setIndex((cur) => (cur + 1) % chapters.length);
          return 0;
        }
        return prev + increment;
      });
    }, stepMs);

    return () => window.clearInterval(timer);
  }, [playing, chapters.length]);

  const handleSelectChapter = (idx: number) => {
    setIndex(idx);
    setProgress(0);
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-[#C9A24D]/30 bg-[#0B1117] text-white shadow-2xl shadow-black/30">
      {/* Top Cinema Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#121A24]/95 px-5 py-3.5 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#C9A24D]/15 text-[#E8CA7A] ring-1 ring-[#C9A24D]/35">
            <Film className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#E8CA7A]">
              {lang === 'ar' ? 'العرض المرئي لمشاريع السلك الذهبي' : 'Golden Wire Engineering Showreel'}
            </div>
            <div className="text-[11px] text-slate-400">
              {lang === 'ar'
                ? 'لقطات ميدانية حقيقية • مراكز بيانات • شبكات Fluke • مولدات'
                : 'Authentic Field Footage • Data Centers • Fluke Testing • Power'}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span
            dir="ltr"
            className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-bold text-[#E8CA7A] tabular-nums"
          >
            {String(index + 1).padStart(2, '0')} / {String(chapters.length).padStart(2, '0')}
          </span>
          {mode === 'banner' && onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('/projects')}
              className="min-h-9 inline-flex items-center gap-1.5 rounded-lg bg-gold-shimmer px-3 py-1.5 text-xs font-extrabold text-[#0B1117] transition-all hover:brightness-105 active:scale-[0.98]"
            >
              <span>{lang === 'ar' ? 'كامل المشاريع' : 'Full Gallery'}</span>
              <ArrowIcon className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Main Cinema Viewport */}
      <div className="relative aspect-[16/9] max-h-[540px] w-full overflow-hidden bg-[#06090D]">
        <img
          key={current.id}
          src={current.image}
          alt={current.imageAlt[lang]}
          className={`h-full w-full object-cover object-center ${
            playing ? 'animate-ken-burns' : 'animate-ken-burns-paused'
          }`}
        />

        {/* Luxury Vignette & Gradient Overlay */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1117] via-[#0B1117]/30 to-black/25" />

        {/* Live Chapter Caption Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            {current.standardsUsed.slice(0, 3).map((std) => (
              <span
                key={std}
                dir="ltr"
                className="inline-flex items-center gap-1 rounded-md border border-[#C9A24D]/40 bg-[#0B1117]/80 px-2.5 py-0.5 text-[11px] font-bold text-[#E8CA7A] backdrop-blur-md"
              >
                <CheckCircle2 className="h-3 w-3 text-[#D4AF37]" aria-hidden="true" />
                <span>{std}</span>
              </span>
            ))}
          </div>

          <h3 className="mt-3 max-w-3xl text-lg font-extrabold text-white sm:text-2xl lg:text-3xl">
            {current.title[lang]}
          </h3>
          <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-slate-200 sm:text-sm line-clamp-2">
            {current.summary[lang]}
          </p>

          {/* Controls Bar */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? 'Pause showreel' : 'Play showreel'}
                className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-xl bg-gold-shimmer text-[#0B1117] shadow-lg transition-all hover:brightness-105 active:scale-[0.96]"
              >
                {playing ? (
                  <Pause className="h-5 w-5 fill-current" />
                ) : (
                  <Play className="h-5 w-5 fill-current" />
                )}
              </button>

              <button
                type="button"
                onClick={goPrev}
                aria-label={lang === 'ar' ? 'الفصل السابق' : 'Previous chapter'}
                className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white backdrop-blur-md transition-colors hover:border-[#C9A24D]/50 hover:bg-white/20"
              >
                <SkipBack className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label={lang === 'ar' ? 'الفصل التالي' : 'Next chapter'}
                className="min-h-11 min-w-11 inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white backdrop-blur-md transition-colors hover:border-[#C9A24D]/50 hover:bg-white/20"
              >
                <SkipForward className="h-4 w-4" />
              </button>
            </div>

            {/* Segmented Chapter Progress Bars */}
            <div className="flex flex-1 items-center gap-1.5 min-w-[160px] max-w-md">
              {chapters.map((chap, idx) => (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => handleSelectChapter(idx)}
                  aria-label={`${lang === 'ar' ? 'فصل' : 'Chapter'} ${idx + 1}: ${chap.title[lang]}`}
                  className="group relative h-2 flex-1 overflow-hidden rounded-full bg-white/20"
                >
                  <span
                    className="block h-full rounded-full bg-gold-shimmer transition-all duration-100"
                    style={{
                      width:
                        idx < index
                          ? '100%'
                          : idx === index
                          ? `${progress}%`
                          : '0%',
                    }}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Chapter Thumbnails Strip (Full Mode) */}
      {mode === 'full' && (
        <div className="grid grid-cols-2 gap-2 border-t border-white/10 bg-[#121A24] p-3 sm:grid-cols-3 lg:grid-cols-6">
          {chapters.map((chap, idx) => {
            const active = idx === index;
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => handleSelectChapter(idx)}
                className={`group flex items-center gap-2.5 rounded-xl border p-2 text-start transition-all ${
                  active
                    ? 'border-[#D4AF37] bg-[#C9A24D]/15 text-white'
                    : 'border-white/8 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:bg-white/[0.07]'
                }`}
              >
                <img
                  src={chap.image}
                  alt={chap.imageAlt[lang]}
                  loading="lazy"
                  className="h-10 w-12 shrink-0 rounded-lg object-cover"
                />
                <span className="text-[11px] font-bold leading-tight line-clamp-2">
                  {chap.title[lang]}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
