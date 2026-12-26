interface AicLogoProps {
  variant?: 'header' | 'hero' | 'footer';
  className?: string;
}

export function AicLogo({ variant = 'header', className = '' }: AicLogoProps) {
  if (variant === 'footer') {
    return (
      <div
        className={`flex flex-col items-center justify-center shrink-0 select-none ${className}`}
        aria-label="Logo AIC Attività Intellettive Creative"
      >
        <span
          className="font-logo font-bold uppercase text-white tracking-[-0.03em] leading-[0.88] text-[42px]"
          style={{ fontStretch: 'condensed' }}
        >
          AIC
        </span>
        <span className="font-condensed font-semibold text-white/95 text-[7.5px] leading-none tracking-[0.01em] mt-1 whitespace-nowrap">
          Attività Intellettive Creative
        </span>
      </div>
    );
  }

  if (variant === 'hero') {
    return (
      <div
        className={`bg-aic-navy flex flex-col items-center justify-between aspect-square w-[210px] sm:w-[228px] px-4 pt-6 pb-4 select-none ${className}`}
        aria-label="Logo AIC Attività Intellettive Creative"
      >
        <div className="flex-1 flex items-center justify-center w-full">
          <span
            className="font-logo font-bold uppercase text-white tracking-[-0.025em] leading-[0.82] text-[134px] sm:text-[146px]"
          >
            AIC
          </span>
        </div>
        <span className="font-condensed font-semibold text-white text-[13px] sm:text-[14px] leading-none tracking-[0.01em] whitespace-nowrap">
          Attività Intellettive Creative
        </span>
      </div>
    );
  }

  return (
    <div
      className={`bg-aic-navy flex flex-col items-center justify-between w-[48px] h-[48px] shrink-0 px-1 pt-1.5 pb-1 select-none ${className}`}
      aria-label="Logo AIC Attività Intellettive Creative"
    >
      <span className="font-logo font-bold uppercase text-white tracking-[-0.03em] leading-[0.85] text-[31px]">
        AIC
      </span>
      <span className="font-condensed font-semibold text-white text-[4.1px] leading-none tracking-[0em] whitespace-nowrap">
        Attività Intellettive Creative
      </span>
    </div>
  );
}
