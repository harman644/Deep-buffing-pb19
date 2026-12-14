import { motion } from 'motion/react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { STUDIO_IMAGES, STUDIO_INFO } from '../data/studioContent';

export type PageView = 'home' | 'all-services' | 'denting-painting' | 'home-service';

interface HeroSectionProps {
  onNavigate: (page: PageView, sectionId?: string) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex flex-col justify-end pb-14 sm:pb-20 pt-28 overflow-hidden bg-[#030303]"
    >
      {/* Cinematic Background Studio Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={STUDIO_IMAGES.heroSuv}
          alt="Glossy black luxury SUV inside Deep Rubbing PB19 detailing studio"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-[1.02]"
        />
        {/* Measured Dark Contrast Scrim */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(3,3,3,0.72) 0%, rgba(3,3,3,0.46) 45%, rgba(3,3,3,0.93) 88%, #030303 100%)',
          }}
        />
        {/* Subtle Racing Red Studio Ambient Glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 75% 42%, rgba(237, 16, 27, 0.14) 0%, transparent 55%)',
          }}
        />
      </div>

      {/* Main Editorial Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0.92, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-5xl"
        >
          <p className="text-xs sm:text-[13px] font-medium tracking-[0.32em] uppercase text-[#C8CDD3] mb-4">
            DR PB19 PRESENTS <span className="mx-2 text-[#ED101B]">·</span>{' '}
            <span className="text-[#FFD500]">DETAILING STUDIO</span>
          </p>

          {/* Prominent Oversized Studio Title */}
          <h1 className="font-garamond text-5xl sm:text-7xl lg:text-[88px] font-semibold leading-[0.95] tracking-[-0.015em] text-white uppercase">
            DEEP RUBBING <span className="text-[#FFD500]">PB19</span>
            <span className="block mt-1 text-3xl sm:text-5xl lg:text-[58px] tracking-[0.06em] text-[#ED101B]">
              BARNALA
            </span>
          </h1>

          {/* Signature Tagline */}
          <p className="mt-5 font-garamond text-2xl sm:text-3xl lg:text-4xl font-medium leading-[1.15] text-[#C8CDD3] uppercase">
            <span className="text-white">PASSION FOR CARS.</span>{' '}
            <span className="italic font-normal text-[#FFD500]">DETAILING BEYOND LIMITS.</span>
          </p>

          <p className="mt-4 max-w-xl text-sm sm:text-base text-[#C8CDD3] leading-relaxed tracking-wide">
            Premium Automotive Detailing. Advanced Paint Protection. Professional Denting, Painting
            &amp; Doorstep Home Service.
          </p>

          <div className="mt-8 sm:mt-10 flex flex-wrap items-stretch sm:items-center gap-3.5">
            <a
              href="#booking"
              className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-[#ED101B] text-white text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#c90d16] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD500]"
            >
              <span>BOOK YOUR DETAILING</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => onNavigate('all-services')}
              className="inline-flex items-center justify-center gap-3 px-6 py-4 border border-[#C8CDD3]/40 bg-[#030303]/55 backdrop-blur-sm text-white text-xs font-medium tracking-[0.2em] uppercase hover:border-[#FFD500] hover:text-[#FFD500] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD500]"
            >
              <span>ALL SERVICES (01–12)</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('denting-painting')}
              className="inline-flex items-center justify-center gap-3 px-5 py-4 border border-[#242424] bg-[#101010]/75 text-[#C8CDD3] text-xs font-medium tracking-[0.2em] uppercase hover:border-[#ED101B] hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED101B]"
            >
              <span>DENTING &amp; PAINTING</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('home-service')}
              className="inline-flex items-center justify-center gap-3 px-5 py-4 border border-[#242424] bg-[#101010]/75 text-[#FFD500] text-xs font-medium tracking-[0.2em] uppercase hover:border-[#FFD500] hover:text-white transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD500]"
            >
              <span>HOME SERVICE</span>
            </button>
          </div>
        </motion.div>

        {/* Bottom Studio Bar & Scroll Indicator */}
        <div className="mt-12 sm:mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs tracking-[0.18em] uppercase text-[#C8CDD3]/80">
            <span>{STUDIO_INFO.brandName}</span>
            <span aria-hidden="true" className="text-[#ED101B]">
              ·
            </span>
            <span>{STUDIO_INFO.fullAddress}</span>
          </div>

          <a
            href="#about"
            className="inline-flex items-center gap-3 text-[11px] tracking-[0.26em] uppercase text-[#C8CDD3] hover:text-[#FFD500] transition-colors self-start sm:self-auto"
          >
            <span>SCROLL TO EXPLORE</span>
            <span className="inline-flex items-center justify-center w-7 h-7 border border-[#242424] bg-[#101010]/70">
              <ChevronDown className="w-3.5 h-3.5 text-[#ED101B]" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
