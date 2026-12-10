import React from 'react';
import { Coffee, CupSoda, ListFilter, Package } from 'lucide-react';

export const WhatsAppIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 16,
  color = '#25D366',
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM17.78 15.99C17.54 16.67 16.38 17.29 15.83 17.37C15.33 17.45 14.7 17.48 14 17.26C13.58 17.12 13.03 16.94 12.34 16.64C9.42 15.38 7.51 12.44 7.36 12.24C7.22 12.04 6.17 10.66 6.17 9.23C6.17 7.8 6.92 7.1 7.18 6.81C7.45 6.52 7.77 6.45 7.97 6.45C8.16 6.45 8.36 6.45 8.53 6.46C8.71 6.47 8.95 6.39 9.19 6.96C9.43 7.54 10.01 8.97 10.08 9.12C10.16 9.27 10.21 9.44 10.11 9.63C10.01 9.83 9.96 9.95 9.82 10.12C9.67 10.29 9.51 10.5 9.38 10.63C9.23 10.77 9.08 10.93 9.25 11.22C9.42 11.51 10.01 12.47 10.87 13.24C11.99 14.23 12.93 14.54 13.22 14.69C13.51 14.83 13.68 14.81 13.85 14.62C14.02 14.43 14.58 13.77 14.78 13.48C14.97 13.19 15.17 13.24 15.43 13.34C15.7 13.43 17.13 14.14 17.42 14.28C17.71 14.43 17.91 14.5 17.98 14.62C18.05 14.74 18.05 15.32 17.78 15.99Z"
      fill={color}
    />
  </svg>
);

export const InstagramIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 16,
  color = '#E1306C',
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" stroke={color} strokeWidth="2" />
    <circle cx="12" cy="12" r="4.2" stroke={color} strokeWidth="2" />
    <circle cx="17.4" cy="6.6" r="1.2" fill={color} />
  </svg>
);

export const TikTokIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 16,
  color = '#132219',
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M19.59 6.69A4.83 4.83 0 0 1 15.82 2h-3.4v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298 0 .595.042.88.125V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.04-.1Z"
      fill={color}
    />
  </svg>
);

export const GoogleIcon: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M21.8 12.23c0-.72-.06-1.41-.18-2.08H12v3.94h5.49a4.7 4.7 0 0 1-2.04 3.08v2.56h3.3c1.93-1.78 3.05-4.4 3.05-7.5Z"
      fill="#4285F4"
    />
    <path
      d="M12 22c2.75 0 5.06-.91 6.75-2.47l-3.3-2.56c-.91.61-2.08.97-3.45.97-2.65 0-4.9-1.79-5.7-4.2H2.89v2.64A10 10 0 0 0 12 22Z"
      fill="#34A853"
    />
    <path
      d="M6.3 13.74A6.01 6.01 0 0 1 5.98 12c0-.61.11-1.2.32-1.74V7.62H2.89A10 10 0 0 0 2 12c0 1.61.39 3.14 1.09 4.38l3.21-2.64Z"
      fill="#FBBC05"
    />
    <path
      d="M12 6.06c1.5 0 2.84.51 3.9 1.52l2.92-2.92C17.05 3.01 14.74 2 12 2a10 10 0 0 0-9.11 5.62l3.41 2.64c.8-2.41 3.05-4.2 5.7-4.2Z"
      fill="#EA4335"
    />
  </svg>
);

export const ProductPlaceholderIcon: React.FC<{
  type?: 'cup-soda' | 'coffee' | 'list-filter' | 'package';
  size?: number;
}> = ({ type = 'package', size = 22 }) => {
  switch (type) {
    case 'cup-soda':
      return <CupSoda size={size} strokeWidth={1.7} color="#55625a" />;
    case 'coffee':
      return <Coffee size={size} strokeWidth={1.7} color="#55625a" />;
    case 'list-filter':
      return <ListFilter size={size} strokeWidth={1.7} color="#55625a" />;
    default:
      return <Package size={size} strokeWidth={1.7} color="#55625a" />;
  }
};
