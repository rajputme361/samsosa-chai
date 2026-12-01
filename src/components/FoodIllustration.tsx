import React, { useState } from 'react';
import { IllustrationType } from '../config/shopConfig';

interface FoodIllustrationProps {
  type: IllustrationType;
  label: string;
}

export const FoodIllustration: React.FC<FoodIllustrationProps> = ({ type, label }) => {
  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden select-none"
      style={{
        background:
          'radial-gradient(circle at 50% 42%, #FEF3C7 0%, #FDE68A 38%, #F6E6CE 100%)',
      }}
      aria-label={label}
      role="img"
    >
      {/* Subtle brass plate ring */}
      <svg
        viewBox="0 0 320 240"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id={`shadow-${type}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#451A03" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#451A03" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="brassRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EAB308" />
            <stop offset="50%" stopColor="#B45309" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
          <linearGradient id="warmClay" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#C26D3D" />
            <stop offset="100%" stopColor="#7C2D12" />
          </linearGradient>
        </defs>

        {/* Soft table shadow */}
        <ellipse cx="160" cy="182" rx="98" ry="22" fill={`url(#shadow-${type})`} />

        {type === 'rasgulla' && (
          <g>
            {/* Handcrafted earthen/brass katori bowl */}
            <path d="M72 132 C72 178, 248 178, 248 132 Z" fill="url(#warmClay)" />
            <ellipse cx="160" cy="132" rx="88" ry="20" fill="#FEFCE8" stroke="url(#brassRim)" strokeWidth="4" />
            {/* Sugar syrup sheen */}
            <ellipse cx="160" cy="136" rx="76" ry="14" fill="#FEF9C3" opacity="0.8" />
            {/* Rasgulla spheres */}
            <circle cx="128" cy="126" r="24" fill="#FFFDF7" stroke="#E5E0D5" strokeWidth="1.5" />
            <circle cx="192" cy="126" r="24" fill="#FFFDF7" stroke="#E5E0D5" strokeWidth="1.5" />
            <circle cx="160" cy="108" r="26" fill="#FFFFFF" stroke="#E5E0D5" strokeWidth="1.5" />
            <circle cx="152" cy="99" r="6" fill="#FFFFFF" opacity="0.9" />
            {/* Saffron & pistachio garnish */}
            <path d="M156 90 Q162 84 168 89" stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round" />
            <ellipse cx="165" cy="94" rx="4" ry="2" fill="#65A30D" transform="rotate(-20 165 94)" />
            <ellipse cx="125" cy="112" rx="3.5" ry="2" fill="#65A30D" transform="rotate(15 125 112)" />
          </g>
        )}

        {type === 'besan-laddu' && (
          <g>
            {/* Hammered brass thali */}
            <ellipse cx="160" cy="152" rx="96" ry="28" fill="#FDE68A" stroke="url(#brassRim)" strokeWidth="5" />
            <ellipse cx="160" cy="152" rx="80" ry="20" fill="#FEF3C7" stroke="#D97706" strokeWidth="1" strokeDasharray="3 4" />
            {/* Besan Laddu Pyramid */}
            <circle cx="126" cy="140" r="26" fill="#EAB308" />
            <circle cx="194" cy="140" r="26" fill="#CA8A04" />
            <circle cx="160" cy="146" r="27" fill="#F59E0B" />
            <circle cx="144" cy="110" r="25" fill="#FBBF24" />
            <circle cx="177" cy="112" r="25" fill="#F59E0B" />
            <circle cx="160" cy="84" r="25" fill="#FBBF24" />
            {/* Textured specks & pistachios */}
            <circle cx="154" cy="78" r="2" fill="#B45309" opacity="0.4" />
            <circle cx="168" cy="88" r="1.8" fill="#B45309" opacity="0.4" />
            <ellipse cx="160" cy="68" rx="6" ry="3" fill="#4D7C0F" transform="rotate(-15 160 68)" />
            <ellipse cx="164" cy="70" rx="5" ry="2.5" fill="#FEF3C7" transform="rotate(20 164 70)" />
            <ellipse cx="125" cy="126" rx="5" ry="2.5" fill="#4D7C0F" />
          </g>
        )}

        {type === 'milk-cake' && (
          <g>
            <ellipse cx="160" cy="156" rx="94" ry="26" fill="#FEF3C7" stroke="url(#brassRim)" strokeWidth="4" />
            {/* Layered Milk Cake blocks with caramelized center */}
            <g transform="translate(92, 92)">
              <rect x="0" y="18" width="56" height="42" rx="4" fill="#D97706" />
              <rect x="0" y="29" width="56" height="18" fill="#78350F" opacity="0.65" />
              <rect x="0" y="12" width="56" height="10" rx="3" fill="#FDE68A" />
              <ellipse cx="28" cy="16" rx="7" ry="3" fill="#65A30D" />
            </g>
            <g transform="translate(166, 98)">
              <rect x="0" y="18" width="58" height="42" rx="4" fill="#B45309" />
              <rect x="0" y="29" width="58" height="18" fill="#451A03" opacity="0.65" />
              <rect x="0" y="12" width="58" height="10" rx="3" fill="#FEF08A" />
              <ellipse cx="29" cy="16" rx="6" ry="2.8" fill="#65A30D" />
            </g>
            <g transform="translate(128, 72)">
              <rect x="0" y="18" width="62" height="44" rx="4" fill="#D97706" stroke="#FFFBEB" strokeWidth="1" />
              <rect x="0" y="30" width="62" height="20" fill="#78350F" opacity="0.7" />
              <rect x="0" y="10" width="62" height="12" rx="3" fill="#FEF3C7" />
              <ellipse cx="26" cy="15" rx="6" ry="2.5" fill="#4D7C0F" transform="rotate(-12 26 15)" />
              <ellipse cx="36" cy="15" rx="5" ry="2" fill="#FFFBEB" transform="rotate(15 36 15)" />
            </g>
          </g>
        )}

        {type === 'mawa-peda' && (
          <g>
            <ellipse cx="160" cy="154" rx="94" ry="26" fill="#FFFBEB" stroke="url(#brassRim)" strokeWidth="4.5" />
            {/* Creamy saffron Mawa Pedas with thumbprint */}
            <g transform="translate(100, 114)">
              <ellipse cx="26" cy="24" rx="26" ry="16" fill="#FDE047" />
              <ellipse cx="26" cy="18" rx="24" ry="14" fill="#FEF08A" />
              <ellipse cx="26" cy="16" rx="10" ry="6" fill="#F59E0B" opacity="0.5" />
              <path d="M23 15 Q26 12 30 16" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" />
            </g>
            <g transform="translate(168, 114)">
              <ellipse cx="26" cy="24" rx="26" ry="16" fill="#EAB308" />
              <ellipse cx="26" cy="18" rx="24" ry="14" fill="#FDE047" />
              <ellipse cx="26" cy="16" rx="10" ry="6" fill="#D97706" opacity="0.5" />
              <ellipse cx="26" cy="15" rx="4" ry="2.2" fill="#65A30D" />
            </g>
            <g transform="translate(134, 88)">
              <ellipse cx="26" cy="24" rx="27" ry="17" fill="#FACC15" />
              <ellipse cx="26" cy="18" rx="25" ry="15" fill="#FEF9C3" />
              <ellipse cx="26" cy="16" rx="11" ry="6.5" fill="#F59E0B" opacity="0.55" />
              <ellipse cx="23" cy="15" rx="4.5" ry="2.2" fill="#4D7C0F" transform="rotate(-20 23 15)" />
              <path d="M27 17 Q31 12 34 16" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" />
            </g>
          </g>
        )}

        {type === 'namkeen' && (
          <g>
            {/* Brass katori with crispy sev & masala peanuts */}
            <path d="M84 128 C84 176, 236 176, 236 128 Z" fill="url(#brassRim)" />
            <ellipse cx="160" cy="128" rx="76" ry="18" fill="#B45309" />
            {/* Mound of crunchy namkeen */}
            <path d="M96 128 Q160 66 224 128 Z" fill="#F59E0B" />
            {/* Crispy sev strands */}
            <path d="M116 118 Q130 104 146 116" stroke="#FEF08A" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M148 102 Q165 88 182 104" stroke="#FDE047" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M168 120 Q188 106 204 120" stroke="#FEF08A" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M132 124 Q152 110 170 124" stroke="#D97706" strokeWidth="3.5" strokeLinecap="round" />
            {/* Masala peanuts & curry leaves */}
            <ellipse cx="144" cy="112" rx="6" ry="4" fill="#9A3412" />
            <ellipse cx="176" cy="114" rx="6" ry="4" fill="#9A3412" />
            <ellipse cx="160" cy="96" rx="5" ry="3.5" fill="#7C2D12" />
            <ellipse cx="156" cy="116" rx="7" ry="3" fill="#4D7C0F" transform="rotate(-25 156 116)" />
          </g>
        )}

        {type === 'shail' && (
          <g>
            {/* Warm ceramic serving plate with golden house-special crispy snacks & chutneys */}
            <ellipse cx="160" cy="150" rx="94" ry="28" fill="#FFFDF7" stroke="#D97706" strokeWidth="3" />
            <ellipse cx="160" cy="149" rx="74" ry="20" fill="#FEF3C7" />
            {/* Crispy golden snack bites */}
            <path d="M108 138 Q126 96 154 134 Z" fill="#EA580C" />
            <path d="M140 142 Q164 88 194 136 Z" fill="#D97706" />
            <path d="M174 140 Q196 104 214 138 Z" fill="#F59E0B" />
            {/* Garnish coriander & green chili */}
            <circle cx="158" cy="118" r="3" fill="#FEF08A" />
            <circle cx="168" cy="124" r="2.5" fill="#FEF08A" />
            <path d="M192 146 Q216 142 224 134" stroke="#15803D" strokeWidth="4.5" strokeLinecap="round" />
            {/* Small chutney katori */}
            <ellipse cx="110" cy="148" rx="18" ry="7" fill="#15803D" stroke="#B45309" strokeWidth="2" />
          </g>
        )}

        {type === 'cold-drinks' && (
          <g>
            {/* Chilled glass & bottle with ice cubes and lemon */}
            <rect x="112" y="72" width="44" height="96" rx="8" fill="#FFFBEB" stroke="#9A3412" strokeWidth="2.5" />
            <rect x="116" y="96" width="36" height="68" rx="4" fill="#D97706" opacity="0.88" />
            {/* Ice cubes */}
            <rect x="120" y="102" width="14" height="14" rx="3" fill="#FFFBEB" opacity="0.8" transform="rotate(-10 127 109)" />
            <rect x="134" y="114" width="14" height="14" rx="3" fill="#FFFBEB" opacity="0.7" transform="rotate(12 141 121)" />
            {/* Straw */}
            <path d="M142 152 L152 54 L168 48" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            {/* Second chilled bottle */}
            <path d="M180 62 L192 62 L194 84 L204 102 L204 166 C204 168 202 170 198 170 L174 170 C170 170 168 168 168 166 L168 102 L178 84 Z" fill="#15803D" stroke="#14532D" strokeWidth="2" />
            <rect x="171" y="116" width="30" height="22" fill="#FEF08A" />
            {/* Fizz bubbles */}
            <circle cx="128" cy="142" r="2.5" fill="#FEF9C3" />
            <circle cx="138" cy="134" r="2" fill="#FEF9C3" />
          </g>
        )}
      </svg>
    </div>
  );
};

interface SafeFoodImageProps {
  src?: string;
  illustration?: IllustrationType;
  alt: string;
  className?: string;
}

export const SafeFoodMedia: React.FC<SafeFoodImageProps> = ({
  src,
  illustration,
  alt,
  className = 'w-full h-full object-cover',
}) => {
  const [hasError, setHasError] = useState(false);

  if (src && !hasError) {
    return (
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
        loading="lazy"
      />
    );
  }

  return (
    <FoodIllustration
      type={illustration || 'shail'}
      label={alt}
    />
  );
};
