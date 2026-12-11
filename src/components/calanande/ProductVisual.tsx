import type { ProductPlaceholderIcon } from '@/types/value-objects';

interface ProductVisualProps {
  type?: ProductPlaceholderIcon;
  size?: 'sm' | 'md' | 'lg';
  theme?: 'light' | 'dark';
  label?: string;
}

/** Editorial SVG product artwork for Calanande accessories and brew gear. */
export function ProductVisual({
  type = 'package',
  size = 'md',
  theme = 'light',
  label,
}: ProductVisualProps) {
  const px = size === 'sm' ? 40 : size === 'lg' ? 176 : 112;
  const fg = theme === 'dark' ? 'var(--color-background)' : 'var(--color-primary)';
  const soft = theme === 'dark' ? 'oklch(0.973 0.01 85 / 0.14)' : 'var(--color-gold-warm)';
  const accent = 'var(--color-gold)';
  const stroke = theme === 'dark' ? 'var(--color-background)' : 'var(--color-primary)';
  const surfaceFill = theme === 'dark' ? 'var(--color-background)' : 'var(--color-card)';

  const renderSvg = () => {
    switch (type) {
      case 'cup-soda':
        return (
          <svg width={px} height={px} viewBox="0 0 120 120" fill="none" aria-hidden="true">
            <circle cx="60" cy="62" r="46" fill={soft} />
            <rect x="41" y="20" width="38" height="9" rx="4.5" fill={fg} />
            <rect x="47" y="15" width="26" height="6" rx="3" fill={accent} />
            <path
              d="M42 29H78L73.5 96C73.2 100.4 69.5 103.8 65.1 103.8H54.9C50.5 103.8 46.8 100.4 46.5 96L42 29Z"
              fill={fg}
              stroke={stroke}
              strokeWidth="2"
            />
            <path d="M44 50H76L75 68H45L44 50Z" fill={accent} fillOpacity="0.22" />
            <circle cx="60" cy="59" r="6" stroke="var(--color-background)" strokeWidth="1.6" />
            <path
              d="M57.5 59H62.5"
              stroke="var(--color-background)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <text
              x="60"
              y="84"
              textAnchor="middle"
              fill="var(--color-background)"
              fontSize="7"
              fontWeight="700"
              letterSpacing="1.4"
            >
              500ML
            </text>
          </svg>
        );

      case 'coffee':
        return (
          <svg width={px} height={px} viewBox="0 0 120 120" fill="none" aria-hidden="true">
            <circle cx="60" cy="64" r="46" fill={soft} />
            <path
              d="M49 32C49 27 53 26 53 21"
              stroke={accent}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M60 29C60 24 64 23 64 18"
              stroke={accent}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M71 32C71 27 75 26 75 21"
              stroke={accent}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M79 49H86C91.5 49 95 53.5 95 59C95 64.5 91.5 69 86 69H79"
              stroke={fg}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path
              d="M36 44H80V73C80 85.15 70.15 95 58 95C45.85 95 36 85.15 36 73V44Z"
              fill={surfaceFill}
              stroke={fg}
              strokeWidth="2.5"
            />
            <rect x="38" y="46" width="40" height="5" rx="2.5" fill={accent} fillOpacity="0.35" />
            <circle cx="58" cy="67" r="9" fill={fg} />
            <text
              x="58"
              y="70"
              textAnchor="middle"
              fill="var(--color-background)"
              fontSize="7"
              fontWeight="700"
              letterSpacing="0.8"
            >
              200
            </text>
            <rect x="29" y="96" width="58" height="5" rx="2.5" fill={fg} />
          </svg>
        );

      case 'list-filter':
        return (
          <svg width={px} height={px} viewBox="0 0 120 120" fill="none" aria-hidden="true">
            <circle cx="60" cy="62" r="46" fill={soft} />
            <path
              d="M36 33L60 22L84 33L74 68H46L36 33Z"
              fill={surfaceFill}
              stroke={accent}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M31 38H89L68 78H52L31 38Z"
              fill={fg}
              stroke={stroke}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M44 43L55 72" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
            <path d="M60 43V72" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
            <path d="M76 43L65 72" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
            <rect x="41" y="78" width="38" height="6" rx="3" fill={accent} />
            <path
              d="M45 87H75L72 101C71.7 102.7 70.2 104 68.5 104H51.5C49.8 104 48.3 102.7 48 101L45 87Z"
              fill={theme === 'dark' ? 'oklch(1 0 0 / 0.22)' : 'var(--color-card)'}
              stroke={fg}
              strokeWidth="2"
            />
          </svg>
        );

      default:
        return (
          <svg width={px} height={px} viewBox="0 0 120 120" fill="none" aria-hidden="true">
            <circle cx="60" cy="62" r="46" fill={soft} />
            <rect
              x="35"
              y="25"
              width="50"
              height="10"
              rx="4"
              fill={accent}
              stroke={fg}
              strokeWidth="2"
            />
            <rect x="52" y="20" width="16" height="5" rx="2.5" fill={fg} />
            <rect
              x="37"
              y="35"
              width="46"
              height="65"
              rx="10"
              fill={surfaceFill}
              stroke={fg}
              strokeWidth="2.5"
            />
            <rect x="42" y="48" width="36" height="34" rx="6" fill={fg} />
            <circle cx="60" cy="61" r="6" fill={accent} />
            <text
              x="60"
              y="76"
              textAnchor="middle"
              fill="var(--color-background)"
              fontSize="7"
              fontWeight="700"
              letterSpacing="1"
            >
              680ML
            </text>
          </svg>
        );
    }
  };

  return (
    <div
      className="flex flex-col items-center justify-center"
      style={{ gap: size === 'sm' ? 0 : 8 }}
    >
      {renderSvg()}
      {label && size !== 'sm' && (
        <span
          className={
            theme === 'dark'
              ? 'text-footer-light text-[11px] font-semibold tracking-wider uppercase'
              : 'text-foreground-muted text-[11px] font-semibold tracking-wider uppercase'
          }
        >
          {label}
        </span>
      )}
    </div>
  );
}
ProductVisual.displayName = 'ProductVisual';
