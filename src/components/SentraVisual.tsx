import React, { useState } from 'react';
import { SentraType } from '../types/paud';

interface SentraVisualProps {
  sentra: SentraType;
  alt: string;
  className?: string;
}

const SENTRA_IMAGE_MAP: Partial<Record<SentraType, string>> = {
  'Sentra Balok & Konstruksi':
    '/src/assets/images/sentra_balok_konstruksi_1797031315712.jpg',
  'Sentra Bahan Alam & Sains':
    '/src/assets/images/sentra_bahan_alam_1797031317239.jpg',
  'Sentra Seni & Kreasi':
    '/src/assets/images/sentra_seni_kreasi_1797031317574.jpg',
  'Sentra Main Peran':
    '/src/assets/images/sentra_main_peran_1797031317197.jpg',
  'Sentra Persiapan':
    '/src/assets/images/sentra_persiapan_1797031317906.jpg',
  'Sentra Gerak & Musik':
    '/src/assets/images/sentra_gerak_musik_1797031319032.jpg',
};

const SentraBlueprintSVG: React.FC<{ sentra: SentraType }> = ({ sentra }) => {
  const isImtaq = sentra === 'Sentra Imtaq & Budi Pekerti';

  return (
    <svg
      viewBox="0 0 400 300"
      className="h-full w-full bg-emerald-50/60"
      role="img"
      aria-label={`Diagram rancangan tata letak ${sentra}`}
    >
      <defs>
        <pattern
          id="grid-blueprint"
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 24 0 L 0 0 0 24"
            fill="none"
            stroke="#D1FAE5"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="400" height="300" fill="url(#grid-blueprint)" />

      {/* Karpet / Alas Sentra */}
      <rect
        x="36"
        y="32"
        width="328"
        height="236"
        rx="16"
        fill="#FFFFFF"
        stroke="#A7F3D0"
        strokeWidth="2"
      />

      {isImtaq ? (
        <>
          {/* Jalur Tali Rami & Batu Pipih */}
          <path
            d="M 70 215 Q 150 175 210 205 T 330 185"
            fill="none"
            stroke="#D97706"
            strokeWidth="3"
            strokeDasharray="6 4"
          />
          <ellipse cx="95" cy="204" rx="18" ry="11" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.5" />
          <ellipse cx="165" cy="189" rx="18" ry="11" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.5" />
          <ellipse cx="235" cy="203" rx="18" ry="11" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.5" />
          <ellipse cx="305" cy="190" rx="18" ry="11" fill="#CBD5E1" stroke="#64748B" strokeWidth="1.5" />

          {/* Layar Wayang Bayangan & Senter */}
          <rect x="210" y="58" width="124" height="82" rx="8" fill="#FEF3C7" stroke="#059669" strokeWidth="2" />
          <circle cx="255" cy="99" r="16" fill="#0F172A" opacity="0.75" />
          <path d="M 285 118 L 298 84 L 311 118 Z" fill="#0F172A" opacity="0.75" />
          <circle cx="155" cy="99" r="14" fill="#FDE68A" stroke="#D97706" strokeWidth="2" />
          <path d="M 169 94 L 210 72 L 210 126 L 169 104 Z" fill="#FEF3C7" opacity="0.55" />

          {/* Kartu Nilai Baik */}
          <rect x="64" y="64" width="64" height="44" rx="6" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <rect x="64" y="116" width="64" height="44" rx="6" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="96" y="90" textAnchor="middle" fontSize="10" fontWeight="600" fill="#065F46">
            Salam
          </text>
          <text x="96" y="142" textAnchor="middle" fontSize="10" fontWeight="600" fill="#065F46">
            Tolong
          </text>
          <text x="272" y="156" textAnchor="middle" fontSize="10" fontWeight="600" fill="#475569">
            Layar Cerita &amp; Pijakan Batu
          </text>
        </>
      ) : (
        <>
          <rect x="70" y="70" width="90" height="70" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <circle cx="240" cy="110" r="38" fill="#D1FAE5" stroke="#059669" strokeWidth="2" />
          <rect x="110" y="170" width="180" height="48" rx="10" fill="#F1F5F9" stroke="#64748B" strokeWidth="1.5" />
          <text x="200" y="198" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0F172A">
            {sentra}
          </text>
        </>
      )}

      <text x="200" y="252" textAnchor="middle" fontSize="11" fontWeight="600" fill="#065F46">
        Skema Penataan · {sentra}
      </text>
    </svg>
  );
};

export const SentraVisual: React.FC<SentraVisualProps> = ({
  sentra,
  alt,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);
  const src = SENTRA_IMAGE_MAP[sentra];

  if (!src || hasError) {
    return (
      <div className={`overflow-hidden bg-slate-100 ${className}`}>
        <SentraBlueprintSVG sentra={sentra} />
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-slate-100 ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setHasError(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
};
