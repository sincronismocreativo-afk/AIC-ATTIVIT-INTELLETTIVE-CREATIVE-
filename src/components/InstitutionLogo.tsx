import {
  resolveInstitutionLogos,
  type InstitutionLogoItem,
} from '../data/bookCovers';

interface InstitutionLogoBadgeProps {
  logo: InstitutionLogoItem;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<InstitutionLogoBadgeProps['size']>, string> = {
  xs: 'h-6 w-[44px] p-0.5',
  sm: 'h-8 w-[60px] p-1',
  md: 'h-11 w-[84px] p-1',
  lg: 'h-14 w-[112px] p-1.5',
};

export function InstitutionLogoBadge({
  logo,
  size = 'sm',
  className = '',
}: InstitutionLogoBadgeProps) {
  return (
    <span
      title={logo.alt}
      className={`inline-flex items-center justify-center rounded border border-aic-line shrink-0 overflow-hidden ${logo.bgClass} ${SIZE_CLASSES[size]} ${className}`}
    >
      <img
        src={logo.src}
        alt={logo.alt}
        loading="lazy"
        className="max-h-full max-w-full w-auto h-auto object-contain"
      />
    </span>
  );
}

interface InstitutionLogoBannerProps {
  logo: InstitutionLogoItem;
  heightClass?: string;
  className?: string;
}

export function InstitutionLogoBanner({
  logo,
  heightClass = 'h-[88px]',
  className = '',
}: InstitutionLogoBannerProps) {
  return (
    <div
      className={`w-full ${heightClass} rounded border border-aic-line overflow-hidden flex items-center justify-center p-2 ${logo.bgClass} ${className}`}
    >
      <img
        src={logo.src}
        alt={logo.alt}
        loading="lazy"
        className="max-h-full max-w-full w-auto h-auto object-contain"
      />
    </div>
  );
}

interface InstitutionLogoRowProps {
  text: string;
  size?: 'xs' | 'sm' | 'md';
  preferDarkIcbsa?: boolean;
  className?: string;
  darkSurface?: boolean;
}

export function InstitutionLogoRow({
  text,
  size = 'sm',
  preferDarkIcbsa = false,
  className = '',
  darkSurface = false,
}: InstitutionLogoRowProps) {
  const logos = resolveInstitutionLogos(text, { preferDarkIcbsa });
  if (logos.length === 0) return null;

  return (
    <div
      className={`inline-flex flex-wrap items-center gap-1.5 ${className}`}
      aria-label="Loghi istituzionali corrispondenti"
    >
      {logos.map((logo) => (
        <InstitutionLogoBadge
          key={logo.id}
          logo={logo}
          size={size}
          className={darkSurface ? 'border-white/30 shadow-xs' : ''}
        />
      ))}
    </div>
  );
}
