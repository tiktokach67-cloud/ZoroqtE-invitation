import React from 'react';

/**
 * Custom Zoroqt Digital E-invitation Logo matching the exact hummingbird + calligraphic style
 * of the original header/footer/login brand mark, adapted cleanly for "ZOROQT".
 */
export const ZoroqtLogo: React.FC<{
  className?: string;
  variant?: 'default' | 'footer' | 'dark';
}> = ({ className = 'w-[190px] sm:w-[235px] lg:w-[250px]', variant = 'default' }) => {
  const mainText =
    variant === 'footer' ? '#4f3d2f' : variant === 'dark' ? '#c8a960' : '#8b684b';
  const subText =
    variant === 'footer' ? '#4a3a2d' : variant === 'dark' ? '#b89b5e' : '#6e523b';
  const flourish =
    variant === 'footer' ? '#5c4636' : variant === 'dark' ? '#dfc17b' : '#7b583b';

  return (
    <svg
      viewBox="0 0 380 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`h-auto select-none ${className}`}
      role="img"
      aria-label="Zoroqt Digital E-invitation"
    >
      {/* Left Hummingbird (Blue / Teal / Indigo) */}
      <g transform="translate(8, 6)">
        {/* Back wing */}
        <path
          d="M28 32 C16 14, 6 6, 2 4 C5 16, 12 28, 23 36 Z"
          fill="url(#leftWingBack)"
        />
        {/* Front wing */}
        <path
          d="M31 34 C15 20, 4 17, 0 18 C7 28, 17 36, 28 40 Z"
          fill="url(#leftWingFront)"
        />
        {/* Tail */}
        <path
          d="M24 48 C14 58, 6 66, 3 72 C12 68, 22 60, 29 51 Z"
          fill="url(#leftTail)"
        />
        {/* Body */}
        <path
          d="M25 36 C31 28, 41 26, 46 31 C49 35, 43 46, 31 52 C25 54, 22 44, 25 36 Z"
          fill="url(#leftBody)"
        />
        {/* Head & Beak */}
        <circle cx="45" cy="29" r="5.5" fill="#2d7b8e" />
        <circle cx="46.5" cy="28" r="1.2" fill="#1a1a1a" />
        <path d="M50 28 L68 21 L50 30.5 Z" fill="#4f5d6b" />
      </g>

      {/* ZOROQT Wordmark with Calligraphic Center 'O' */}
      <g>
        <text
          x="122"
          y="62"
          textAnchor="end"
          fontFamily="'Google Sans', sans-serif"
          fontWeight="700"
          fontSize="30"
          letterSpacing="2"
          fill={mainText}
        >
          ZOR
        </text>

        {/* Calligraphic Ornate 'O' Centerpiece (ZOR + O + QT = ZOROQT) */}
        <path
          d="M158 22 C139 22, 127 39, 130 57 C133 73, 148 80, 163 74 C179 67, 187 48, 181 33 C177 24, 168 22, 158 22 Z"
          stroke={flourish}
          strokeWidth="2.8"
          fill="none"
        />
        <path
          d="M145 52 C151 41, 164 42, 168 54 C172 66, 161 81, 145 84 C136 86, 129 83, 126 79"
          stroke={flourish}
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
        />

        <text
          x="190"
          y="62"
          textAnchor="start"
          fontFamily="'Google Sans', sans-serif"
          fontWeight="700"
          fontSize="30"
          letterSpacing="2"
          fill={mainText}
        >
          QT
        </text>

        {/* Subtitle */}
        <text
          x="185"
          y="99"
          textAnchor="middle"
          fontFamily="'Cormorant Garamond', Georgia, serif"
          fontWeight="700"
          fontSize="19"
          letterSpacing="0.4"
          fill={subText}
        >
          Digital E-invitation
        </text>
      </g>

      {/* Right Hummingbird (Emerald / Ruby / Warm Gold) */}
      <g transform="translate(372, 6) scale(-1, 1)">
        <path
          d="M28 32 C16 14, 6 6, 2 4 C5 16, 12 28, 23 36 Z"
          fill="url(#rightWingBack)"
        />
        <path
          d="M31 34 C15 20, 4 17, 0 18 C7 28, 17 36, 28 40 Z"
          fill="url(#rightWingFront)"
        />
        <path
          d="M24 48 C14 58, 6 66, 3 72 C12 68, 22 60, 29 51 Z"
          fill="url(#rightTail)"
        />
        <path
          d="M25 36 C31 28, 41 26, 46 31 C49 35, 43 46, 31 52 C25 54, 22 44, 25 36 Z"
          fill="url(#rightBody)"
        />
        <circle cx="45" cy="29" r="5.5" fill="#3a7d44" />
        <circle cx="46.5" cy="28" r="1.2" fill="#1a1a1a" />
        <path d="M50 28 L68 21 L50 30.5 Z" fill="#594a42" />
      </g>

      <defs>
        <linearGradient id="leftWingBack" x1="2" y1="4" x2="28" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8ecae6" />
          <stop offset="1" stopColor="#3a7ca5" />
        </linearGradient>
        <linearGradient id="leftWingFront" x1="0" y1="18" x2="31" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#5fa8d3" />
          <stop offset="1" stopColor="#2c5d7c" />
        </linearGradient>
        <linearGradient id="leftBody" x1="46" y1="28" x2="24" y2="53" gradientUnits="userSpaceOnUse">
          <stop stopColor="#56ab91" />
          <stop offset="0.6" stopColor="#4895ef" />
          <stop offset="1" stopColor="#3f37c9" />
        </linearGradient>
        <linearGradient id="leftTail" x1="29" y1="48" x2="3" y2="72" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4361ee" />
          <stop offset="1" stopColor="#7209b7" />
        </linearGradient>

        <linearGradient id="rightWingBack" x1="2" y1="4" x2="28" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f4a261" />
          <stop offset="1" stopColor="#bc4749" />
        </linearGradient>
        <linearGradient id="rightWingFront" x1="0" y1="18" x2="31" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#e76f51" />
          <stop offset="1" stopColor="#6a4c3b" />
        </linearGradient>
        <linearGradient id="rightBody" x1="46" y1="28" x2="24" y2="53" gradientUnits="userSpaceOnUse">
          <stop stopColor="#52b788" />
          <stop offset="0.65" stopColor="#d9ed92" />
          <stop offset="1" stopColor="#2d6a4f" />
        </linearGradient>
        <linearGradient id="rightTail" x1="29" y1="48" x2="3" y2="72" gradientUnits="userSpaceOnUse">
          <stop stopColor="#40916c" />
          <stop offset="1" stopColor="#1b4332" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export const AbaBadge: React.FC<{ className?: string }> = ({ className = 'h-7 w-auto' }) => (
  <svg viewBox="0 0 76 36" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="76" height="36" rx="6" fill="#005E7C" />
    <text
      x="35"
      y="23"
      textAnchor="middle"
      fontFamily="'Google Sans', sans-serif"
      fontWeight="700"
      fontSize="15"
      letterSpacing="0.8"
      fill="#FFFFFF"
    >
      ABA
    </text>
    <path d="M57 12 L61 15 L57 18 L55 15 Z" fill="#E31B23" />
  </svg>
);

export const KhqrBadge: React.FC<{ className?: string }> = ({ className = 'h-7 w-auto' }) => (
  <svg viewBox="0 0 84 36" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="84" height="36" rx="6" fill="#E1232E" />
    <text
      x="42"
      y="23"
      textAnchor="middle"
      fontFamily="'Google Sans', sans-serif"
      fontWeight="700"
      fontSize="14.5"
      letterSpacing="1"
      fill="#FFFFFF"
    >
      KHQR
    </text>
  </svg>
);

export const AbaKhqrCombinedIcon: React.FC<{ className?: string }> = ({ className = 'size-11' }) => (
  <svg viewBox="0 0 48 48" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="48" height="48" rx="10" fill="#005E7C" />
    <path d="M0 33 H48 V38 C48 43.523 43.523 48 38 48 H10 C4.477 48 0 43.523 0 38 V33 Z" fill="#E1232E" />
    <text x="23" y="22" textAnchor="middle" fontFamily="sans-serif" fontWeight="800" fontSize="12" fill="#FFF">
      ABA
    </text>
    <circle cx="38" cy="13" r="2" fill="#E1232E" />
    <text x="24" y="43" textAnchor="middle" fontFamily="sans-serif" fontWeight="700" fontSize="8.5" fill="#FFF">
      KHQR
    </text>
  </svg>
);

export const FeatureIllustration: React.FC<{
  type: 'link' | 'media' | 'date' | 'rsvp' | 'security';
  className?: string;
}> = ({ type, className = 'size-9 shrink-0' }) => {
  switch (type) {
    case 'link':
      return (
        <svg viewBox="0 0 44 44" className={className} fill="none">
          <rect x="6" y="16" width="32" height="22" rx="3" fill="#F8C662" stroke="#5A4638" strokeWidth="1.4" />
          <path d="M10 10 H34 V26 H10 Z" fill="#FFFDF9" stroke="#5A4638" strokeWidth="1.3" />
          <path
            d="M22 21 C22 21 17.5 17.8 17.5 15.2 C17.5 13.7 18.7 12.7 20 12.7 C21 12.7 21.7 13.3 22 14 C22.3 13.3 23 12.7 24 12.7 C25.3 12.7 26.5 13.7 26.5 15.2 C26.5 17.8 22 21 22 21 Z"
            fill="#F26B7A"
          />
          <path d="M6 17 L22 28 L38 17" stroke="#5A4638" strokeWidth="1.4" fill="none" />
        </svg>
      );
    case 'media':
      return (
        <svg viewBox="0 0 44 44" className={className} fill="none">
          <rect x="6" y="13" width="30" height="22" rx="4" fill="#E8EEF3" stroke="#5A4638" strokeWidth="1.4" />
          <rect x="10" y="10" width="8" height="3" rx="1" fill="#F7C35F" stroke="#5A4638" strokeWidth="1.2" />
          <circle cx="21" cy="24" r="6.5" fill="#7CC6FE" stroke="#5A4638" strokeWidth="1.4" />
          <circle cx="21" cy="24" r="2.8" fill="#FFF" />
          <path d="M35 8 L36.2 11 L39.2 12.2 L36.2 13.4 L35 16.4 L33.8 13.4 L30.8 12.2 L33.8 11 Z" fill="#F7B801" />
        </svg>
      );
    case 'date':
      return (
        <svg viewBox="0 0 44 44" className={className} fill="none">
          <rect x="7" y="10" width="30" height="26" rx="3.5" fill="#FFFDF9" stroke="#5A4638" strokeWidth="1.4" />
          <path d="M7 13.5 C7 11.57 8.57 10 10.5 10 H33.5 C35.43 10 37 11.57 37 13.5 V17 H7 V13.5 Z" fill="#F7C96E" stroke="#5A4638" strokeWidth="1.4" />
          <line x1="15" y1="7" x2="15" y2="12" stroke="#5A4638" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="29" y1="7" x2="29" y2="12" stroke="#5A4638" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="14" cy="23" r="1.5" fill="#9BB1C4" />
          <circle cx="22" cy="23" r="1.5" fill="#9BB1C4" />
          <circle cx="30" cy="23" r="1.5" fill="#9BB1C4" />
          <circle cx="14" cy="29.5" r="1.5" fill="#9BB1C4" />
          <path d="M22 32 C22 32 19 29.8 19 28 C19 27 19.8 26.3 20.7 26.3 C21.3 26.3 21.8 26.7 22 27.2 C22.2 26.7 22.7 26.3 23.3 26.3 C24.2 26.3 25 27 25 28 C25 29.8 22 32 22 32 Z" fill="#F26B7A" />
          <circle cx="30" cy="29.5" r="1.5" fill="#9BB1C4" />
        </svg>
      );
    case 'rsvp':
      return (
        <svg viewBox="0 0 44 44" className={className} fill="none">
          {/* Bride Dress */}
          <path d="M15 13 L18 19 L22 34 H10 L14 19 Z" fill="#FFF" stroke="#5A4638" strokeWidth="1.3" />
          <circle cx="16" cy="10" r="2.3" fill="#FAD2B8" stroke="#5A4638" strokeWidth="1.2" />
          {/* Groom Suit */}
          <rect x="25" y="15" width="10" height="19" rx="2" fill="#89B9E8" stroke="#5A4638" strokeWidth="1.3" />
          <path d="M28 15 L30 21 L32 15" fill="#FFF" />
          <line x1="30" y1="16" x2="30" y2="22" stroke="#E05A6D" strokeWidth="1.5" />
          <circle cx="30" cy="10" r="2.3" fill="#FAD2B8" stroke="#5A4638" strokeWidth="1.2" />
        </svg>
      );
    case 'security':
      return (
        <svg viewBox="0 0 44 44" className={className} fill="none">
          <path
            d="M22 6 L35 11 V21 C35 29.5 29.4 36.2 22 39 C14.6 36.2 9 29.5 9 21 V11 L22 6 Z"
            fill="#37A853"
            stroke="#267A3B"
            strokeWidth="1.5"
          />
          <path
            d="M16.5 22.5 L20.2 26.2 L28 18"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};

export const SocialIcon: React.FC<{ type: 'email' | 'phone' | 'telegram' | 'facebook' }> = ({ type }) => {
  switch (type) {
    case 'email':
      return (
        <svg viewBox="0 0 32 32" className="size-7" fill="none">
          <rect x="2" y="5" width="28" height="22" rx="4" fill="#FFFFFF" />
          <path d="M4 7 L16 16.5 L28 7" stroke="#EA4335" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M4 25 V8.5 L12 15" stroke="#EA4335" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M28 25 V8.5 L20 15" stroke="#EA4335" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case 'phone':
      return (
        <svg viewBox="0 0 32 32" className="size-7" fill="none">
          <rect x="2" y="2" width="28" height="28" rx="7" fill="#25D366" />
          <path
            d="M21.8 18.9 C21.2 18.6 19.6 17.8 19.2 17.7 C18.8 17.5 18.5 17.5 18.2 17.9 C17.9 18.3 17.2 19.1 16.9 19.4 C16.7 19.7 16.4 19.7 15.9 19.4 C14.1 18.5 12.8 17.4 11.7 15.5 C11.4 15 11.8 14.8 12.2 14.1 C12.4 13.8 12.3 13.5 12.2 13.3 C12.1 13 11.4 11.4 11.1 10.7 C10.8 10.1 10.5 10.2 10.2 10.2 H9.5 C9.1 10.2 8.6 10.4 8.3 10.8 C7.8 11.3 7.1 12.2 7.1 13.9 C7.1 15.6 8.3 17.3 8.5 17.6 C8.7 17.9 11.1 21.6 14.8 23.1 C17.4 24.2 18.4 24.1 19.6 23.9 C20.6 23.7 22.3 22.8 22.7 21.7 C23.1 20.6 23.1 19.7 22.9 19.5 C22.8 19.3 22.4 19.2 21.8 18.9 Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'telegram':
      return (
        <svg viewBox="0 0 32 32" className="size-7" fill="none">
          <rect x="2" y="2" width="28" height="28" rx="7" fill="#2AABEE" />
          <path
            d="M23.6 9.6 L7.8 15.7 C6.8 16.1 6.8 16.7 7.6 17 L11.7 18.3 L21.1 12.3 C21.6 12 22 12.2 21.7 12.5 L14.1 19.4 L13.8 23.6 C14.2 23.6 14.4 23.4 14.7 23.1 L16.7 21.2 L20.8 24.2 C21.6 24.6 22.1 24.4 22.3 23.4 L25 10.8 C25.3 9.8 24.5 9.2 23.6 9.6 Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 32 32" className="size-7" fill="none">
          <rect x="2" y="2" width="28" height="28" rx="7" fill="#1877F2" />
          <path
            d="M18.5 28 V18.5 H21.7 L22.2 14.8 H18.5 V12.4 C18.5 11.3 18.8 10.6 20.4 10.6 H22.3 V7.3 C21.9 7.2 20.8 7.1 19.5 7.1 C16.7 7.1 14.8 8.8 14.8 12 V14.8 H11.7 V18.5 H14.8 V28 H18.5 Z"
            fill="#FFFFFF"
          />
        </svg>
      );
  }
};

export const FlagIcon: React.FC<{ lang: 'km' | 'en'; className?: string }> = ({
  lang,
  className = 'w-4 h-3 rounded-[2px] shrink-0',
}) => {
  if (lang === 'km') {
    return (
      <svg viewBox="0 0 24 16" className={className}>
        <rect width="24" height="16" fill="#032EA1" />
        <rect y="4" width="24" height="8" fill="#E00025" />
        <path
          d="M8 10.5 H16 L15.2 8.2 H13.8 L13.4 6.5 L12.7 8.2 H12.4 L12 5.6 L11.6 8.2 H11.3 L10.6 6.5 L10.2 8.2 H8.8 Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 16" className={className}>
      <rect width="24" height="16" fill="#012169" />
      <path d="M0 0 L24 16 M24 0 L0 16" stroke="#FFF" strokeWidth="2.8" />
      <path d="M0 0 L24 16 M24 0 L0 16" stroke="#C8102E" strokeWidth="1.4" />
      <path d="M12 0 V16 M0 8 H24" stroke="#FFF" strokeWidth="4.6" />
      <path d="M12 0 V16 M0 8 H24" stroke="#C8102E" strokeWidth="2.6" />
    </svg>
  );
};
