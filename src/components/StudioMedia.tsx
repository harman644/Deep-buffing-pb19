import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import type { TechnicalVisualVariant } from '../data/studioContent';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function StudioImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'Deep Rubbing PB19',
}: StudioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="w-full h-full bg-[#101010] border border-[#242424] flex flex-col items-center justify-center p-6 text-center">
        <ShieldCheck className="w-8 h-8 text-[#ED101B] mb-3" strokeWidth={1.3} />
        <p className="font-garamond text-lg text-[#C8CDD3] tracking-wide">{fallbackTitle}</p>
      </div>
    );
  }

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

interface TechnicalDetailingVisualProps {
  variant: TechnicalVisualVariant;
  title: string;
}

export function TechnicalDetailingVisual({ variant, title }: TechnicalDetailingVisualProps) {
  return (
    <div
      className="relative w-full h-full bg-[#080808] overflow-hidden flex items-center justify-center select-none"
      aria-label={title}
    >
      {/* Subtle architectural carbon grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, #242424 1px, transparent 1px), linear-gradient(to bottom, #242424 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      {/* Measured studio radial lighting */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(237, 16, 27, 0.12) 0%, rgba(255, 213, 0, 0.05) 35%, rgba(3, 3, 3, 0.92) 75%)',
        }}
      />

      {variant === 'steam-wash' && (
        <svg viewBox="0 0 320 220" className="relative z-10 w-4/5 h-4/5" fill="none">
          <path
            d="M40 165 C100 135, 220 135, 280 165"
            stroke="#C8CDD3"
            strokeWidth="1.5"
            strokeOpacity="0.65"
          />
          <path
            d="M65 178 C115 152, 205 152, 255 178"
            stroke="#242424"
            strokeWidth="1.5"
          />
          <path d="M115 135 Q105 95 125 65" stroke="#FFFFFF" strokeWidth="1.5" strokeOpacity="0.7" strokeDasharray="4 4" />
          <path d="M160 130 Q150 85 168 48" stroke="#FFD500" strokeWidth="1.75" strokeOpacity="0.85" />
          <path d="M205 135 Q195 95 215 65" stroke="#ED101B" strokeWidth="1.5" strokeOpacity="0.85" strokeDasharray="4 4" />
          <circle cx="168" cy="48" r="3" fill="#FFD500" />
          <circle cx="125" cy="65" r="2.5" fill="#C8CDD3" />
          <circle cx="215" cy="65" r="2.5" fill="#ED101B" />
        </svg>
      )}

      {variant === 'foam-wash' && (
        <svg viewBox="0 0 320 220" className="relative z-10 w-4/5 h-4/5" fill="none">
          <path
            d="M36 145 Q160 95 284 145"
            stroke="#C8CDD3"
            strokeWidth="1.5"
            strokeOpacity="0.7"
          />
          <circle cx="95" cy="108" r="18" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.2" />
          <circle cx="132" cy="92" r="24" stroke="#FFD500" strokeOpacity="0.6" strokeWidth="1.4" />
          <circle cx="176" cy="88" r="28" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="1.4" />
          <circle cx="222" cy="104" r="19" stroke="#ED101B" strokeOpacity="0.65" strokeWidth="1.4" />
          <circle cx="155" cy="126" r="12" stroke="#C8CDD3" strokeOpacity="0.4" strokeWidth="1.2" />
          <path d="M56 168 H264" stroke="#ED101B" strokeOpacity="0.4" strokeWidth="1" />
        </svg>
      )}

      {variant === 'dry-cleaning' && (
        <svg viewBox="0 0 320 220" className="relative z-10 w-4/5 h-4/5" fill="none">
          {/* Precision seat contour & stitching grid */}
          <path
            d="M112 48 L124 128 L108 172 H212 L196 128 L208 48 Z"
            stroke="#C8CDD3"
            strokeWidth="1.5"
            strokeOpacity="0.7"
          />
          <path d="M132 62 H188 M130 84 H190 M128 106 H192" stroke="#242424" strokeWidth="1.5" />
          <path d="M118 142 H202" stroke="#FFD500" strokeWidth="1.5" strokeOpacity="0.8" />
          <path d="M160 48 V172" stroke="#ED101B" strokeWidth="1" strokeDasharray="3 4" strokeOpacity="0.7" />
        </svg>
      )}

      {variant === 'deep-cleaning' && (
        <svg viewBox="0 0 320 220" className="relative z-10 w-4/5 h-4/5" fill="none">
          {/* Cockpit & console symmetry */}
          <rect x="64" y="64" width="192" height="92" rx="4" stroke="#C8CDD3" strokeOpacity="0.55" strokeWidth="1.4" />
          <circle cx="110" cy="110" r="24" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="1.5" />
          <circle cx="110" cy="110" r="8" stroke="#ED101B" strokeWidth="1.5" />
          <rect x="154" y="88" width="76" height="44" stroke="#FFD500" strokeOpacity="0.7" strokeWidth="1.3" />
          <path d="M166 102 H218 M166 118 H206" stroke="#C8CDD3" strokeOpacity="0.55" strokeWidth="1.2" />
        </svg>
      )}

      {variant === 'underbody-coating' && (
        <svg viewBox="0 0 320 220" className="relative z-10 w-4/5 h-4/5" fill="none">
          {/* Vehicle chassis frame & protective shield */}
          <path
            d="M52 108 L84 88 H236 L268 108 L254 134 H66 Z"
            stroke="#C8CDD3"
            strokeWidth="1.5"
            strokeOpacity="0.75"
          />
          <path d="M92 108 H228" stroke="#ED101B" strokeWidth="1.8" strokeOpacity="0.85" />
          <path d="M124 88 V134 M196 88 V134" stroke="#242424" strokeWidth="1.5" />
          <path d="M62 154 H258" stroke="#FFD500" strokeWidth="1.5" strokeDasharray="6 4" strokeOpacity="0.85" />
          <circle cx="96" cy="134" r="10" stroke="#C8CDD3" strokeWidth="1.4" />
          <circle cx="224" cy="134" r="10" stroke="#C8CDD3" strokeWidth="1.4" />
        </svg>
      )}

      {/* Subtle corner studio crosshair */}
      <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[10px] tracking-[0.22em] uppercase text-[#C8CDD3]/70">
        <span>DR PB19 STUDIO BAY</span>
        <span className="text-[#FFD500]">PRECISION CARE</span>
      </div>
    </div>
  );
}
