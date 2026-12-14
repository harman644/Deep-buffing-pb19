import { motion } from 'motion/react';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { STUDIO_IMAGES, STUDIO_INFO } from '../data/studioContent';

export function HeroSection() {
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
              'linear-gradient(180deg, rgba(3,3,3,0.68) 0%, rgba(3,3,3,0.42) 45%, rgba(3,3,3,0.92) 88%, #030303 100%)',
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
          className="max-w-4xl"
        >
          <p className="text-xs sm:text-[13px] font-medium tracking-[0.32em] uppercase text-[#C8CDD3] mb-4 sm:mb-5">
            DR PB19 PRESENTS <span className="mx-2 text-[#ED101B]">·</span>{' '}
            <span className="text-[#FFD500]">BARNALA</span>
          </p>

          <h1 className="font-garamond text-4xl sm:text-6xl lg:text-[74px] font-semibold leading-[1.02] tracking-[-0.01em] text-white uppercase">
            <span className="text-[#ED101B]">PASSION</span> FOR CARS.
            <br />
            DETAILING{' '}
            <span className="italic font-normal text-[#FFD500]">BEYOND LIMITS.</span>
          </h1>

          <p className="mt-5 sm:mt-6 max-w-xl text-sm sm:text-base text-[#C8CDD3] leading-relaxed tracking-wide">
            Premium Automotive Detailing. Advanced Paint Protection. Professional Vehicle Care.
          </p>

          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <a
              href="#booking"
              className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-[#ED101B] text-white text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#c90d16] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD500]"
            >
              <span>BOOK YOUR DETAILING</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#services"
              className="inline-flex items-center justify-center gap-3 px-7 py-4 border border-[#C8CDD3]/40 bg-[#030303]/55 backdrop-blur-sm text-white text-xs font-medium tracking-[0.2em] uppercase hover:border-[#FFD500] hover:text-[#FFD500] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD500]"
            >
              <span>EXPLORE OUR SERVICES</span>
            </a>
          </div>
        </motion.div>

        {/* Bottom Studio Bar & Scroll Indicator */}
        <div className="mt-14 sm:mt-16 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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
