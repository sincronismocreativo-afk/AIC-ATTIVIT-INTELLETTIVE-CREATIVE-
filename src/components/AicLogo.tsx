import { BRAND_LOGOS } from '../data/bookCovers';

interface AicLogoProps {
  variant?: 'header' | 'hero' | 'footer';
  className?: string;
}

export function AicLogo({ variant = 'header', className = '' }: AicLogoProps) {
  if (variant === 'footer') {
    return (
      <div
        className={`w-[68px] h-[68px] shrink-0 overflow-hidden rounded-[2px] border border-white/20 bg-[#000b33] flex items-center justify-center ${className}`}
        aria-label={BRAND_LOGOS.aic.alt}
      >
        <img
          src={BRAND_LOGOS.aic.src}
          alt={BRAND_LOGOS.aic.alt}
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  if (variant === 'hero') {
    return (
      <div
        className={`aspect-square w-[210px] sm:w-[228px] overflow-hidden bg-[#000b33] border border-aic-line shadow-xs flex items-center justify-center ${className}`}
        aria-label={BRAND_LOGOS.aic.alt}
      >
        <img
          src={BRAND_LOGOS.aic.src}
          alt={BRAND_LOGOS.aic.alt}
          className="w-full h-full object-contain"
        />
      </div>
    );
  }

  return (
    <div
      className={`w-[48px] h-[48px] shrink-0 overflow-hidden bg-[#000b33] flex items-center justify-center ${className}`}
      aria-label={BRAND_LOGOS.aic.alt}
    >
      <img
        src={BRAND_LOGOS.aic.src}
        alt={BRAND_LOGOS.aic.alt}
        className="w-full h-full object-contain"
      />
    </div>
  );
}
