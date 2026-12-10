import React from 'react';

export type ProductVisualType = 'cup-soda' | 'coffee' | 'list-filter' | 'package';

interface ProductVisualProps {
  type?: ProductVisualType;
  size?: 'sm' | 'md' | 'lg';
  theme?: 'light' | 'dark';
  label?: string;
}

/**
 * Editorial SVG product artwork for Calanande accessories and brew gear.
 */
export const ProductVisual: React.FC<ProductVisualProps> = ({
  type = 'package',
  size = 'md',
  theme = 'light',
  label,
}) => {
  const px = size === 'sm' ? 40 : size === 'lg' ? 176 : 112;
  const fg = theme === 'dark' ? '#f9f6f0' : '#163022';
  const soft = theme === 'dark' ? 'rgba(249, 246, 240, 0.14)' : '#ebe1cf';
  const accent = '#b8923e';
  const stroke = theme === 'dark' ? '#f9f6f0' : '#163022';

  const renderSvg = () => {
    switch (type) {
      case 'cup-soda':
        return (
          <svg width={px} height={px} viewBox="0 0 120 120" fill="none" aria-hidden="true">
            <circle cx="60" cy="62" r="46" fill={soft} />
            {/* Tumbler lid */}
            <rect x="41" y="20" width="38" height="9" rx="4.5" fill={fg} />
            <rect x="47" y="15" width="26" height="6" rx="3" fill={accent} />
            {/* Tumbler body */}
            <path
              d="M42 29H78L73.5 96C73.2 100.4 69.5 103.8 65.1 103.8H54.9C50.5 103.8 46.8 100.4 46.5 96L42 29Z"
              fill={fg}
              stroke={stroke}
              strokeWidth="2"
            />
            {/* Gold heritage band */}
            <path d="M44 50H76L75 68H45L44 50Z" fill={accent} fillOpacity="0.22" />
            <circle cx="60" cy="59" r="6" stroke="#f9f6f0" strokeWidth="1.6" />
            <path d="M57.5 59H62.5" stroke="#f9f6f0" strokeWidth="1.6" strokeLinecap="round" />
            <text
              x="60"
              y="84"
              textAnchor="middle"
              fill="#f9f6f0"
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
            {/* Gentle steam */}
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
            {/* Handle */}
            <path
              d="M79 49H86C91.5 49 95 53.5 95 59C95 64.5 91.5 69 86 69H79"
              stroke={fg}
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            {/* Ceramic cup */}
            <path
              d="M36 44H80V73C80 85.15 70.15 95 58 95C45.85 95 36 85.15 36 73V44Z"
              fill={theme === 'dark' ? '#f9f6f0' : '#ffffff'}
              stroke={fg}
              strokeWidth="2.5"
            />
            {/* Coffee rim & crest */}
            <rect x="38" y="46" width="40" height="5" rx="2.5" fill={accent} fillOpacity="0.35" />
            <circle cx="58" cy="67" r="9" fill={fg} />
            <text
              x="58"
              y="70"
              textAnchor="middle"
              fill="#f9f6f0"
              fontSize="7"
              fontWeight="700"
              letterSpacing="0.8"
            >
              200
            </text>
            {/* Saucer */}
            <rect x="29" y="96" width="58" height="5" rx="2.5" fill={fg} />
          </svg>
        );

      case 'list-filter':
        return (
          <svg width={px} height={px} viewBox="0 0 120 120" fill="none" aria-hidden="true">
            <circle cx="60" cy="62" r="46" fill={soft} />
            {/* Paper filter cone peeking out */}
            <path
              d="M36 33L60 22L84 33L74 68H46L36 33Z"
              fill={theme === 'dark' ? '#ffffff' : '#f9f6f0'}
              stroke={accent}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* V60 dripper cone */}
            <path
              d="M31 38H89L68 78H52L31 38Z"
              fill={fg}
              stroke={stroke}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Rib lines */}
            <path d="M44 43L55 72" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
            <path d="M60 43V72" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
            <path d="M76 43L65 72" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
            {/* Base plate */}
            <rect x="41" y="78" width="38" height="6" rx="3" fill={accent} />
            {/* Server cup underneath */}
            <path
              d="M45 87H75L72 101C71.7 102.7 70.2 104 68.5 104H51.5C49.8 104 48.3 102.7 48 101L45 87Z"
              fill={theme === 'dark' ? 'rgba(255,255,255,0.22)' : '#ffffff'}
              stroke={fg}
              strokeWidth="2"
            />
          </svg>
        );

      default:
        return (
          <svg width={px} height={px} viewBox="0 0 120 120" fill="none" aria-hidden="true">
            <circle cx="60" cy="62" r="46" fill={soft} />
            {/* Airtight lid */}
            <rect x="35" y="25" width="50" height="10" rx="4" fill={accent} stroke={fg} strokeWidth="2" />
            <rect x="52" y="20" width="16" height="5" rx="2.5" fill={fg} />
            {/* Canister body */}
            <rect
              x="37"
              y="35"
              width="46"
              height="65"
              rx="10"
              fill={theme === 'dark' ? '#f9f6f0' : '#ffffff'}
              stroke={fg}
              strokeWidth="2.5"
            />
            {/* Label band */}
            <rect x="42" y="48" width="36" height="34" rx="6" fill={fg} />
            <circle cx="60" cy="61" r="6" fill={accent} />
            <text
              x="60"
              y="76"
              textAnchor="middle"
              fill="#f9f6f0"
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
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: size === 'sm' ? 0 : 8,
      }}
    >
      {renderSvg()}
      {label && size !== 'sm' && (
        <span
          style={{
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: '0.04em',
            color: theme === 'dark' ? '#dce4de' : 'var(--muted-slate)',
            textTransform: 'uppercase',
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
};
