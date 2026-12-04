import { useState, useEffect, useCallback } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Film,
  ArrowUpLeft,
  ArrowUpRight,
} from 'lucide-react';
import type { Lang, PageRoute } from '../types';
import { SHOWREEL_SLIDES } from '../data/companyData';

interface VideoShowreelProps {
  lang: Lang;
  mode?: 'banner' | 'full';
  onNavigate?: (route: PageRoute) => void;
}

const CHAPTER_DURATION_MS = 3200;

export function VideoShowreel({
  lang,
  mode = 'full',
  onNavigate,
}: VideoShowreelProps) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;
  const current = SHOWREEL_SLIDES[index] ?? SHOWREEL_SLIDES[0];

  const goNext = useCallback(() => {
    setIndex((prev) => (prev + 1) % SHOWREEL_SLIDES.length);
    setProgress(0);
  }, []);

  const goPrev = useCallback(() => {
    setIndex((prev) => (prev - 1 + SHOWREEL_SLIDES.length) % SHOWREEL_SLIDES.length);
    setProgress(0);
  }, []);

  useEffect(() => {
    if (!playing) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    const stepMs = 50;
    const increment = (stepMs / CHAPTER_DURATION_MS) * 100;

    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev + increment >= 100) {
          setIndex((cur) => (cur + 1) % SHOWREEL_SLIDES.length);
          return 0;
        }
        return prev + increment;
      });
    }, stepMs);

    return () => window.clearInterval(timer);
  }, [playing]);

  const handleSelectChapter = (idx: number) => {
    setIndex(idx);
    setProgress(0);
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0B1117] text-white shadow-2xl shadow-black/25">
      {/* Clean Minimal Cinema Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#121A24]/90 px-5 py-3.5 sm:px-7">
        <div className="flex items-center gap-2.5">
          <Film className="h-4 w-4 text-[#E8CA7A]" aria-hidden="true" />
          <span className="text-xs font-bold tracking-wide text-slate-200 sm:text-sm">
            {lang === 'ar'
              ? 'العرض المرئي الهندسي — السلك الذهبي'
              : 'Golden Wire Engineering Showreel'}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span
            dir="ltr"
            className="text-xs font-bold text-[#E8CA7A] tabular-nums"
          >
            {String(index + 1).padStart(2, '0')} / {String(SHOWREEL_SLIDES.length).padStart(2, '0')}
          </span>
          {mode === 'banner' && onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('/projects')}
              className="min-h-9 inline-flex items-center gap-1.5 rounded-xl bg-gold-shimmer px-3.5 py-1.5 text-xs font-extrabold text-[#0B1117] transition-all hover:brightness-105 active:scale-[0.98]"
            >
              <span>{lang === 'ar' ? 'كامل المشاريع' : 'View Portfolio'}</span>
              <ArrowIcon className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Main Responsive Cinema Viewport */}
      <div className="relative min-h-[340px] sm:min-h-[400px] md:aspect-[16/9] md:min-h-0 max-h-[540px] w-full overflow-hidden bg-[#06090D]">
        <img
          key={current.id}
          src={current.image}
          alt={current.title[lang]}
          className={`absolute inset-0 h-full w-full object-cover object-center ${
            playing ? 'animate-ken-burns' : 'animate-ken-burns-paused'
          }`}
        />

        {/* Soft Cinema Gradient */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1117]/95 via-[#0B1117]/40 to-[#0B1117]/15" />

        {/* Caption & Controls */}
        <div className="relative z-10 flex min-h-[340px] sm:min-h-[400px] md:h-full md:min-h-full flex-col justify-end p-4 sm:p-8 lg:p-10">
          <div>
            <span
              dir="ltr"
              className="inline-block rounded-lg border border-[#C9A24D]/40 bg-[#0B1117]/75 px-3 py-1 text-xs font-bold text-[#E8CA7A] backdrop-blur-md"
            >
              {current.badge}
            </span>
          </div>

          <h3 className="mt-2.5 max-w-3xl text-base font-extrabold leading-snug text-white sm:mt-3 sm:text-2xl lg:text-3xl">
            {current.title[lang]}
          </h3>
          <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-slate-200/90 sm:text-sm">
            {current.subtitle[lang]}
          </p>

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

            {/* Segmented Chapter Progress */}
            <div className="flex flex-1 items-center gap-1.5 min-w-[160px] max-w-md">
              {SHOWREEL_SLIDES.map((chap, idx) => (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => handleSelectChapter(idx)}
                  aria-label={`${lang === 'ar' ? 'فصل' : 'Chapter'} ${idx + 1}: ${chap.title[lang]}`}
                  className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/25"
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

      {/* Chapter Thumbnails (Full Mode) */}
      {mode === 'full' && (
        <div className="grid grid-cols-2 gap-2.5 border-t border-white/10 bg-[#121A24] p-3.5 sm:grid-cols-3 lg:grid-cols-6">
          {SHOWREEL_SLIDES.map((chap, idx) => {
            const active = idx === index;
            return (
              <button
                key={chap.id}
                type="button"
                onClick={() => handleSelectChapter(idx)}
                className={`flex items-center gap-2.5 rounded-xl border p-2 text-start transition-all ${
                  active
                    ? 'border-[#D4AF37] bg-[#C9A24D]/15 text-white'
                    : 'border-white/8 bg-white/[0.03] text-slate-300 hover:border-white/20 hover:bg-white/[0.07]'
                }`}
              >
                <img
                  src={chap.image}
                  alt={chap.title[lang]}
                  loading="lazy"
                  className="h-10 w-14 shrink-0 rounded-lg object-cover"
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
