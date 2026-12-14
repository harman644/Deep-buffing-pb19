import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  MessageCircle,
  Phone,
  Layers,
} from 'lucide-react';
import {
  DENTING_PAINTING_DATA,
  STUDIO_IMAGES,
  STUDIO_INFO,
  buildWhatsAppUrl,
} from '../data/studioContent';
import { StudioImage } from './StudioMedia';
import type { PageView } from './HeroSection';

interface DentingPaintingPageProps {
  onNavigate: (page: PageView, sectionId?: string) => void;
  onSelectService: (serviceValue: string) => void;
}

export function DentingPaintingPage({
  onNavigate,
  onSelectService,
}: DentingPaintingPageProps) {
  const whatsappEstimateUrl = buildWhatsAppUrl(
    'Hello Deep Rubbing PB19, I would like a Denting & Painting estimate for my vehicle. I am sharing the photos/details here:'
  );

  return (
    <div className="min-h-screen bg-[#030303] pt-28 pb-24">
      {/* Page Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 border-b border-[#242424]">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#C8CDD3] hover:text-[#FFD500] transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#ED101B]" />
          <span>BACK TO STUDIO HOME</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <motion.div
            initial={{ opacity: 0.9, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div>
              <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#FFD500] mb-4">
                {DENTING_PAINTING_DATA.subtitle}
              </p>

              <h1 className="font-garamond text-4xl sm:text-6xl lg:text-7xl font-semibold text-white uppercase leading-[1.02]">
                DENTING &amp;{' '}
                <span className="italic font-normal text-[#ED101B]">PAINTING</span>
              </h1>

              <p className="mt-4 font-garamond text-2xl sm:text-3xl text-[#C8CDD3] uppercase">
                {DENTING_PAINTING_DATA.headline}
              </p>

              <p className="mt-6 text-[15px] sm:text-base text-[#C8CDD3] leading-relaxed max-w-2xl">
                {DENTING_PAINTING_DATA.intro}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onSelectService('Denting & Painting')}
                className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-[#ED101B] text-white text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#c90d16] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>BOOK DENTING &amp; PAINTING</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={whatsappEstimateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 border border-[#FFD500]/60 text-[#FFD500] text-xs font-semibold tracking-[0.18em] uppercase hover:bg-[#FFD500] hover:text-[#030303] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WHATSAPP DAMAGE PHOTOS</span>
              </a>

              <a
                href={STUDIO_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-4 border border-[#242424] text-[#C8CDD3] text-xs font-medium tracking-[0.18em] uppercase hover:border-white hover:text-white transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#ED101B]" />
                <span>{STUDIO_INFO.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>

          {/* Studio Visual & Multi-Layer Paint Architecture */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="relative flex-1 min-h-[280px] border border-[#242424] bg-[#101010] overflow-hidden group">
              <StudioImage
                src={STUDIO_IMAGES.graphene}
                alt="Freshly refinished black luxury vehicle panel under studio lighting at Deep Rubbing PB19"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030303]/85 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-5 right-5">
                <p className="text-[11px] tracking-[0.22em] uppercase text-[#FFD500]">
                  SEAMLESS FACTORY BLEND
                </p>
                <p className="font-garamond text-xl text-white mt-0.5">
                  Color-Matched Refinishing &amp; Clear-Coat Depth
                </p>
              </div>
            </div>

            {/* 4-Layer Studio Paint Stack Visual */}
            <div className="bg-[#101010] border border-[#242424] p-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] tracking-[0.22em] uppercase text-[#C8CDD3]">
                  4-LAYER REFINISH ARCHITECTURE
                </span>
                <Layers className="w-4 h-4 text-[#ED101B]" strokeWidth={1.5} />
              </div>
              <div className="space-y-2.5 text-xs">
                <div className="flex items-center justify-between py-2 border-b border-[#242424]">
                  <span className="text-[#FFD500] tracking-[0.14em] uppercase">
                    04 · High-Gloss Clear Coat
                  </span>
                  <span className="text-[#C8CDD3]/80">UV Shield &amp; Buffing</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[#242424]">
                  <span className="text-[#ED101B] tracking-[0.14em] uppercase">
                    03 · Color-Matched Basecoat
                  </span>
                  <span className="text-[#C8CDD3]/80">Factory Shade Blend</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-[#242424]">
                  <span className="text-white tracking-[0.14em] uppercase">
                    02 · Anti-Corrosion Primer
                  </span>
                  <span className="text-[#C8CDD3]/80">Leveling &amp; Adhesion</span>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[#C8CDD3] tracking-[0.14em] uppercase">
                    01 · Restored Metal / Bumper
                  </span>
                  <span className="text-[#C8CDD3]/80">Straightened Contours</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Numbered Denting & Painting Capabilities (01 – 06) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#ED101B] mb-3">
              STEP-BY-STEP RESTORATION
            </p>
            <h2 className="font-garamond text-3xl sm:text-5xl font-semibold text-white uppercase leading-[1.08]">
              BODYWORK TO{' '}
              <span className="italic font-normal text-[#FFD500]">SHOWROOM GLOSS.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#C8CDD3] leading-relaxed">
            Every panel goes through disciplined straightening, leveling, clean spray application,
            and final Deep Rubbing PB19 polishing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DENTING_PAINTING_DATA.stages.map((stage, idx) => (
            <motion.article
              key={stage.number}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.04 }}
              className="bg-[#101010] border border-[#242424] hover:border-[#ED101B]/65 transition-colors p-7 sm:p-8 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#242424]">
                  <span className="font-garamond italic text-3xl text-[#FFD500] tabular-nums">
                    {stage.number}
                  </span>
                  <span className="text-[10px] tracking-[0.22em] uppercase text-[#C8CDD3]/70">
                    STAGE {stage.number}
                  </span>
                </div>

                <h3 className="font-garamond text-2xl font-semibold text-white uppercase leading-snug">
                  {stage.title}
                </h3>

                <p className="mt-3 text-sm text-[#C8CDD3] leading-relaxed">
                  {stage.description}
                </p>
              </div>

              <ul className="mt-6 pt-5 border-t border-[#242424] space-y-2">
                {stage.details.map((detail) => (
                  <li key={detail} className="flex items-center gap-2.5 text-xs text-[#C8CDD3]">
                    <Check className="w-3.5 h-3.5 text-[#ED101B] shrink-0" strokeWidth={2} />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>

        {/* Bottom Studio Callout */}
        <div className="mt-14 p-8 sm:p-10 bg-[#101010] border border-[#242424] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <p className="text-[11px] tracking-[0.26em] uppercase text-[#FFD500] mb-2">
              FREE PHYSICAL INSPECTION AT BARNALA STUDIO
            </p>
            <h3 className="font-garamond text-2xl sm:text-4xl font-semibold text-white uppercase">
              NEED A PANEL REPAIR OR FULL BODY REPAINT?
            </h3>
            <p className="mt-2 text-sm text-[#C8CDD3]">
              Visit us at {STUDIO_INFO.fullAddress} or send photos on WhatsApp for a fast estimate.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onSelectService('Denting & Painting')}
              className="px-7 py-4 bg-[#ED101B] text-white text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#c90d16] transition-colors cursor-pointer whitespace-nowrap"
            >
              BOOK APPOINTMENT
            </button>
            <button
              type="button"
              onClick={() => onNavigate('all-services')}
              className="px-6 py-4 border border-[#242424] text-[#C8CDD3] text-xs font-medium tracking-[0.2em] uppercase hover:border-[#FFD500] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
            >
              VIEW ALL SERVICES (01–12)
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
