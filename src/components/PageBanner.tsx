import type { ReactNode } from 'react';
import { Breadcrumbs } from './Breadcrumbs';
import { SafeImage } from './SafeImage';
import type { BreadcrumbEntry } from './SeoHead';

export type BannerObjectPosition =
  | 'center center'
  | 'right center'
  | 'center 48%'
  | 'center 35%';

const OBJECT_POSITION_CLASS: Record<BannerObjectPosition, string> = {
  'center center': 'object-center',
  'right center': 'object-right',
  'center 48%': 'object-[center_48%]',
  'center 35%': 'object-[center_35%]',
};

export interface PageBannerProps {
  title: string;
  description?: string;
  eyebrow?: string;
  breadcrumbs: BreadcrumbEntry[];
  backgroundImage: string;
  imageAlt?: string;
  objectPosition?: BannerObjectPosition;
  variant?: 'standard' | 'subtle';
  maxWidthClass?: string;
  actions?: ReactNode;
  rightSlot?: ReactNode;
  alignRightSlotEnd?: boolean;
}

export function PageBanner({
  title,
  description,
  eyebrow,
  breadcrumbs,
  backgroundImage,
  imageAlt = '',
  objectPosition = 'center center',
  variant = 'standard',
  maxWidthClass = 'max-w-7xl',
  actions,
  rightSlot,
  alignRightSlotEnd = false,
}: PageBannerProps) {
  const isSubtle = variant === 'subtle';
  const positionClass = OBJECT_POSITION_CLASS[objectPosition] ?? 'object-center';

  return (
    <section
      className={`relative bg-[#07192E] text-white overflow-hidden border-b-2 border-[#0065B3] flex items-center ${
        isSubtle
          ? 'min-h-[200px] sm:min-h-[240px] md:min-h-[270px] lg:min-h-[300px] py-10 sm:py-12'
          : 'min-h-[220px] sm:min-h-[270px] md:min-h-[320px] lg:min-h-[360px] py-10 sm:py-14 lg:py-16'
      }`}
    >
      {/* Full-width responsive background image + Midnight Cobalt directional scrim */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        <SafeImage
          src={backgroundImage}
          alt={imageAlt}
          eager
          className={`w-full h-full object-cover ${positionClass} banner-bg-reveal ${
            isSubtle ? 'opacity-30' : 'opacity-70 sm:opacity-75'
          }`}
        />

        {/* Mobile legibility overlay */}
        <div
          className={`absolute inset-0 md:hidden ${
            isSubtle
              ? 'bg-gradient-to-b from-[#07192E]/92 to-[#07192E]/88'
              : 'bg-gradient-to-b from-[#07192E]/92 via-[#07192E]/84 to-[#004E8C]/72'
          }`}
        />

        {/* Desktop directional scrim: high-contrast Midnight Cobalt on left, clear machinery visibility on right */}
        <div
          className={`hidden md:block absolute inset-0 ${
            isSubtle
              ? 'bg-gradient-to-r from-[#07192E]/96 via-[#07192E]/90 to-[#004E8C]/68'
              : 'bg-[linear-gradient(100deg,rgba(7,25,46,0.97)_0%,rgba(7,25,46,0.90)_42%,rgba(0,78,140,0.44)_76%,rgba(7,25,46,0.34)_100%)]'
          }`}
        />

        {/* Top and bottom edge grounding */}
        <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(7,25,46,0.65)_0%,transparent_45%,rgba(7,25,46,0.35)_100%)]" />

        {/* Subtle precision engineering grid & geometric metrology reticle */}
        <div className="absolute inset-0 bg-precision-grid-dark opacity-45" />
        <svg
          className="hidden lg:block absolute -right-12 -top-12 w-80 h-80 text-[#0065B3]/25"
          viewBox="0 0 320 320"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="160" cy="160" r="140" stroke="currentColor" strokeWidth="1" strokeDasharray="6 6" />
          <circle cx="160" cy="160" r="96" stroke="#F48221" strokeOpacity="0.22" strokeWidth="1" />
          <line x1="160" y1="8" x2="160" y2="312" stroke="currentColor" strokeWidth="0.75" />
          <line x1="8" y1="160" x2="312" y2="160" stroke="currentColor" strokeWidth="0.75" />
        </svg>
      </div>

      {/* Foreground Content */}
      <div className={`relative z-10 w-full ${maxWidthClass} mx-auto px-4 sm:px-6 lg:px-8`}>
        {rightSlot ? (
          <div
            className={`grid grid-cols-1 lg:grid-cols-12 gap-8 ${
              alignRightSlotEnd ? 'lg:items-end' : 'items-center'
            }`}
          >
            <div className="lg:col-span-7 space-y-3">
              <div className="banner-fade-up">
                <Breadcrumbs items={breadcrumbs} light />
              </div>
              {eyebrow && (
                <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#F48221] banner-fade-up banner-delay-1">
                  {eyebrow}
                </p>
              )}
              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.12] text-white [text-wrap:balance] banner-fade-up banner-delay-2">
                {title}
              </h1>
              {description && (
                <p className="text-sm sm:text-base lg:text-[1.0625rem] text-slate-200 leading-relaxed max-w-2xl banner-fade-up banner-delay-3">
                  {description}
                </p>
              )}
              {actions && (
                <div className="pt-2 flex flex-wrap items-center gap-3 banner-fade-up banner-delay-4">
                  {actions}
                </div>
              )}
            </div>

            <div className="lg:col-span-5 banner-fade-up banner-delay-2">{rightSlot}</div>
          </div>
        ) : (
          <div className="max-w-3xl space-y-3">
            <div className="banner-fade-up">
              <Breadcrumbs items={breadcrumbs} light />
            </div>
            {eyebrow && (
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#F48221] banner-fade-up banner-delay-1">
                {eyebrow}
              </p>
            )}
            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight leading-[1.12] text-white [text-wrap:balance] banner-fade-up banner-delay-2">
              {title}
            </h1>
            {description && (
              <p className="text-sm sm:text-base lg:text-[1.0625rem] text-slate-200 leading-relaxed banner-fade-up banner-delay-3">
                {description}
              </p>
            )}
            {actions && (
              <div className="pt-2 flex flex-wrap items-center gap-3 banner-fade-up banner-delay-4">
                {actions}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
