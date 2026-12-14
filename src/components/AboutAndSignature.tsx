import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  BRAND_VALUES,
  SIGNATURE_SERVICES,
  STUDIO_IMAGES,
  STUDIO_INFO,
} from '../data/studioContent';
import { StudioImage } from './StudioMedia';

interface AboutAndSignatureProps {
  onSelectService: (serviceValue: string) => void;
}

export function AboutAndSignature({ onSelectService }: AboutAndSignatureProps) {
  return (
    <>
      {/* 06. ABOUT US */}
      <section id="about" className="relative bg-[#030303] py-24 sm:py-32 border-t border-[#242424]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            {/* Editorial Copy Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-between"
            >
              <div>
                <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#ED101B] mb-4">
                  THE DEEP RUBBING EXPERIENCE
                </p>

                <h2 className="font-garamond text-3xl sm:text-5xl font-semibold leading-[1.08] text-white uppercase">
                  WE DON’T JUST CLEAN CARS.
                  <br />
                  WE BRING BACK THEIR{' '}
                  <span className="italic font-normal text-[#FFD500]">BEAUTY.</span>
                </h2>

                <div className="mt-8 space-y-5 text-[15px] sm:text-base text-[#C8CDD3] leading-[1.75]">
                  <p>
                    At Deep Rubbing PB19, our passion for automobiles drives everything we do. We
                    believe every vehicle deserves professional care, attention to detail and a
                    refined finish.
                  </p>
                  <p>
                    From professional rubbing and polishing to ceramic coating, graphene coating and
                    paint protection film, we are dedicated to delivering quality-focused automotive
                    detailing.
                  </p>
                </div>
              </div>

              {/* Three Brand Values */}
              <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-[#242424]">
                {BRAND_VALUES.map((val) => (
                  <div key={val.index} className="space-y-2">
                    <div className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase">
                      <span className="font-garamond italic text-[#FFD500] tabular-nums">
                        {val.index}
                      </span>
                      <span className="text-[#242424]">—</span>
                      <span className="font-semibold text-white">{val.title}</span>
                    </div>
                    <p className="text-sm text-[#C8CDD3]/85 leading-relaxed">{val.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Workshop Visual + Brand Identity Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col gap-6"
            >
              <div className="relative flex-1 min-h-[340px] lg:min-h-[460px] overflow-hidden border border-[#242424] bg-[#101010] group">
                <StudioImage
                  src={STUDIO_IMAGES.rubbing}
                  alt="Precision rotary machine polishing at Deep Rubbing PB19 Barnala"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030303]/85 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[11px] tracking-[0.24em] uppercase text-[#FFD500]">
                      DETAILING STUDIO · BARNALA
                    </p>
                    <p className="font-garamond text-xl sm:text-2xl text-white mt-1">
                      Craftsmanship Under Controlled Studio Light
                    </p>
                  </div>
                </div>
              </div>

              {/* Authentic DR PB19 Identity Strip */}
              <div className="flex items-center justify-between gap-6 p-5 bg-[#101010] border border-[#242424]">
                <div className="flex items-center gap-4 min-w-0">
                  <img
                    src={STUDIO_INFO.logoSrc}
                    alt="Original Deep Rubbing PB19 Emblem"
                    className="h-14 w-auto object-contain shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-garamond text-lg sm:text-xl text-white tracking-wide truncate">
                      DEEP RUBBING PB19
                    </p>
                    <p className="text-xs text-[#C8CDD3]/80 tracking-[0.16em] uppercase mt-0.5 truncate">
                      {STUDIO_INFO.addressLine1} {STUDIO_INFO.addressLine2} Barnala
                    </p>
                  </div>
                </div>
                <a
                  href="#booking"
                  className="hidden sm:inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#FFD500] hover:text-white transition-colors shrink-0 whitespace-nowrap"
                >
                  <span>BOOK BAY</span>
                  <ArrowUpRight className="w-4 h-4 text-[#ED101B]" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 08. SIGNATURE SERVICES — FEATURED PRESENTATION */}
      <section className="relative bg-[#101010] py-24 sm:py-32 border-t border-[#242424]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#FFD500] mb-3">
                SIGNATURE PROTECTION & GLOSS
              </p>
              <h2 className="font-garamond text-3xl sm:text-5xl font-semibold text-white uppercase leading-[1.08]">
                THE <span className="text-[#ED101B]">FLAGSHIP</span> TREATMENTS
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-[15px] text-[#C8CDD3] leading-relaxed">
              Four signature automotive studio disciplines engineered to protect factory clear coat
              and maximize mirror depth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {SIGNATURE_SERVICES.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                className="group relative min-h-[380px] sm:min-h-[440px] bg-[#030303] border border-[#242424] hover:border-[#ED101B]/70 transition-colors duration-300 overflow-hidden flex flex-col justify-end"
              >
                <div className="absolute inset-0">
                  <StudioImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(3,3,3,0.18) 0%, rgba(3,3,3,0.58) 52%, rgba(3,3,3,0.96) 100%)',
                    }}
                  />
                </div>

                <div className="relative z-10 p-7 sm:p-9">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-garamond italic text-lg text-[#FFD500] tabular-nums">
                      {item.index}
                    </span>
                    <span className="text-[11px] tracking-[0.22em] uppercase text-[#C8CDD3]/80">
                      SIGNATURE STUDIO CARE
                    </span>
                  </div>

                  <h3 className="font-garamond text-3xl sm:text-4xl font-semibold text-white uppercase leading-tight">
                    {item.title}{' '}
                    <span className="italic font-normal text-[#ED101B]">{item.italicWord}</span>
                  </h3>

                  <p className="mt-3 text-sm sm:text-[15px] text-[#C8CDD3] leading-relaxed max-w-md">
                    {item.tagline}
                  </p>

                  <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => onSelectService(item.bookingValue)}
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-white hover:text-[#FFD500] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>BOOK THIS TREATMENT</span>
                      <ArrowUpRight className="w-4 h-4 text-[#ED101B]" />
                    </button>
                    <a
                      href="#services"
                      className="text-[11px] tracking-[0.18em] uppercase text-[#C8CDD3]/75 hover:text-white transition-colors whitespace-nowrap"
                    >
                      DETAILS
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
