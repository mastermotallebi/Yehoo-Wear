import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'light', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {/* Attached Yehoo circular emblem preserved in original form, proportion, and colors */}
      <span
        className={`inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 aspect-square border ${
          compact ? 'w-9 h-9' : 'w-11 h-11'
        } ${isLightText ? 'border-[var(--brand-cream)]/30' : 'border-[var(--brand-border)]'}`}
      >
        <img
          src={BRAND.logoUrl}
          alt={BRAND.persianName}
          className="w-full h-full object-cover scale-[1.02]"
          referrerPolicy="no-referrer"
        />
      </span>

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight ${
            compact ? 'text-base' : 'text-lg'
          } ${isLightText ? 'text-[var(--brand-cream)]' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`font-brand-serif text-xs font-semibold tracking-[0.12em] mt-0.5 ${
              isLightText ? 'text-[var(--brand-cream)]/80' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
