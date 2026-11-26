import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { SafeImage } from './SafeImage';
import { HERO_SLIDES } from '../data/company';

const AUTO_ADVANCE_MS = 6000;

export function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [loadedIndices, setLoadedIndices] = useState<Set<number>>(() => new Set([0]));
  const [isHoveredOrFocused, setIsHoveredOrFocused] = useState(false);
  const [isPausedManually, setIsPausedManually] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const slideCount = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIndex];

  useEffect(() => {
    const nextIdx = (activeIndex + 1) % slideCount;
    const prevIdx = (activeIndex - 1 + slideCount) % slideCount;
    const timer = window.setTimeout(() => {
      setLoadedIndices((prev) => {
        if (prev.has(activeIndex) && prev.has(nextIdx) && prev.has(prevIdx)) return prev;
        const next = new Set(prev);
        next.add(activeIndex);
        next.add(nextIdx);
        next.add(prevIdx);
        return next;
      });
    }, activeIndex === 0 ? 1200 : 100);
    return () => window.clearTimeout(timer);
  }, [activeIndex, slideCount]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const goToSlide = useCallback(
    (index: number) => {
      setActiveIndex(((index % slideCount) + slideCount) % slideCount);
    },
    [slideCount]
  );

  const goNext = useCallback(() => {
    goToSlide(activeIndex + 1);
  }, [activeIndex, goToSlide]);

  const goPrev = useCallback(() => {
    goToSlide(activeIndex - 1);
  }, [activeIndex, goToSlide]);

  useEffect(() => {
    if (prefersReducedMotion || isPausedManually || isHoveredOrFocused || slideCount <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPausedManually, isHoveredOrFocused, slideCount]);

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartXRef.current = touch.clientX;
    touchStartYRef.current = touch.clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    const startX = touchStartXRef.current;
    const startY = touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;
    if (startX === null || startY === null) return;

    const touch = e.changedTouches[0];
    if (!touch) return;

    const deltaX = touch.clientX - startX;
    const deltaY = touch.clientY - startY;
    if (Math.abs(deltaX) > 45 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    }
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Sunrise Enterprises Featured Industrial Showcase"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHoveredOrFocused(true)}
      onMouseLeave={() => setIsHoveredOrFocused(false)}
      onFocusCapture={() => setIsHoveredOrFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsHoveredOrFocused(false);
        }
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full bg-[#07192E] text-white overflow-hidden border-b-2 border-[#0065B3] min-h-[440px] h-[58vh] max-h-[580px] sm:min-h-[500px] sm:h-[66vh] sm:max-h-[620px] lg:min-h-[520px] lg:h-[75vh] lg:max-h-[min(720px,80vh)] flex items-end focus:outline-none group/slider"
    >
      {/* Full-width crossfading slide backgrounds — Image First */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          const shouldLoad = isActive || loadedIndices.has(idx);
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 ${
                prefersReducedMotion ? '' : 'transition-opacity duration-1000 ease-out'
              } ${isActive ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'}`}
            >
              {shouldLoad && (
                <SafeImage
                  src={slide.image}
                  alt={slide.imageAlt}
                  eager={idx === 0}
                  className={`w-full h-full object-cover ${
                    slide.imagePositionClass || 'object-center'
                  } ${
                    prefersReducedMotion
                      ? 'scale-100'
                      : isActive
                      ? 'scale-105 transition-transform duration-[7000ms] ease-out'
                      : 'scale-100 transition-transform duration-700 ease-out'
                  }`}
                />
              )}
            </div>
          );
        })}

        {/* Mobile bottom-to-top contrast scrim so the top portion showcases the photography clearly */}
        <div
          className="absolute inset-0 md:hidden z-10 bg-[linear-gradient(180deg,rgba(7,25,46,0.22)_0%,rgba(7,25,46,0.52)_40%,rgba(7,25,46,0.92)_78%,rgba(7,25,46,0.97)_100%)]"
        />

        {/* Desktop directional scrim: high-contrast Midnight Cobalt on left, clear bright products on right */}
        <div
          className="hidden md:block absolute inset-0 z-10 bg-[linear-gradient(95deg,rgba(7,25,46,0.92)_0%,rgba(7,25,46,0.78)_35%,rgba(7,25,46,0.34)_62%,rgba(7,25,46,0.06)_100%)]"
        />

        {/* Subtle bottom anchor scrim for crisp control bar & typography legibility */}
        <div
          className="absolute inset-0 z-10 bg-[linear-gradient(to_top,rgba(7,25,46,0.84)_0%,rgba(7,25,46,0.24)_38%,transparent_70%)]"
        />
      </div>

      {/* Desktop Left & Right Side Navigation Arrows */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous slide"
        className="hidden md:inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/25 bg-[#07192E]/75 hover:bg-[#0065B3] hover:border-[#F48221] text-white transition-all duration-200 absolute left-5 lg:left-8 top-1/2 -translate-y-1/2 z-30 shadow-lg cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={goNext}
        aria-label="Next slide"
        className="hidden md:inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/25 bg-[#07192E]/75 hover:bg-[#0065B3] hover:border-[#F48221] text-white transition-all duration-200 absolute right-5 lg:right-8 top-1/2 -translate-y-1/2 z-30 shadow-lg cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Main Content Container (Lower-Left Balanced Overlay — Image Stays Dominant) */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 md:px-16 lg:px-20 pb-6 sm:pb-8 lg:pb-10 pt-10">
        <div key={activeSlide.id} className="max-w-xl lg:max-w-2xl space-y-3 sm:space-y-4">
          <p className="text-xs sm:text-sm font-semibold text-[#F48221] tracking-wide banner-fade-up">
            {activeSlide.eyebrow}
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.35rem] font-bold tracking-tight leading-[1.08] text-white [text-wrap:balance] drop-shadow-sm banner-fade-up banner-delay-1">
            {activeSlide.headline}
          </h1>

          <p className="text-base sm:text-lg lg:text-xl font-semibold text-[#EBF4FC] leading-snug banner-fade-up banner-delay-2">
            {activeSlide.subtitle}
          </p>

          <p className="hidden sm:block text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl banner-fade-up banner-delay-2">
            {activeSlide.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1 sm:pt-2 banner-fade-up banner-delay-3">
            <Link
              to={activeSlide.ctaHref}
              className="btn-brand-primary px-5 py-3 sm:px-6 sm:py-3.5 text-sm whitespace-nowrap shadow-md"
            >
              <span>{activeSlide.ctaLabel}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to={activeSlide.secondaryCtaHref}
              className="btn-brand-accent px-5 py-3 sm:px-6 sm:py-3.5 text-sm whitespace-nowrap shadow-md"
            >
              <span>{activeSlide.secondaryCtaLabel}</span>
            </Link>
          </div>
        </div>

        {/* Bottom Pagination Dots & Slider Controls */}
        <div className="mt-6 sm:mt-8 pt-4 border-t border-white/20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 sm:gap-2" role="tablist" aria-label="Choose featured slide">
            {HERO_SLIDES.map((slide, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={`Slide ${idx + 1}: ${slide.headline}`}
                  onClick={() => goToSlide(idx)}
                  className="py-2 px-1 flex items-center cursor-pointer group/dot"
                >
                  <span
                    className={`block h-2.5 rounded-full transition-all duration-300 ${
                      isSelected
                        ? 'w-10 bg-[#F48221] shadow-[0_0_10px_rgba(244,130,33,0.55)]'
                        : 'w-2.5 bg-white/45 group-hover/dot:bg-white/85'
                    }`}
                  />
                </button>
              );
            })}
            <span className="ml-2 text-xs font-mono text-slate-200 tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} / {String(slideCount).padStart(2, '0')}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Mobile Previous/Next controls */}
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/25 bg-[#07192E]/85 hover:border-[#F48221] text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/25 bg-[#07192E]/85 hover:border-[#F48221] text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsPausedManually((p) => !p)}
              aria-label={isPausedManually ? 'Resume slide rotation' : 'Pause slide rotation'}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/25 bg-[#07192E]/85 hover:bg-[#0065B3] hover:border-[#F48221] text-white transition-colors cursor-pointer"
            >
              {isPausedManually ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
