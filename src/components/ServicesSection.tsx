import { motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  Sparkles,
  Shield,
  Layers,
  CarFront,
  Eye,
  Gauge,
} from 'lucide-react';
import {
  IMPORTED_PRODUCTS_SERVICE,
  PROFESSIONAL_SERVICES,
  WHY_CHOOSE_ITEMS,
  buildWhatsAppUrl,
} from '../data/studioContent';
import { StudioImage, TechnicalDetailingVisual } from './StudioMedia';

import type { PageView } from './HeroSection';

interface ServicesSectionProps {
  onSelectService: (serviceValue: string) => void;
  onNavigate: (page: PageView, sectionId?: string) => void;
}

const WHY_ICONS = [CarFront, Sparkles, Shield, Gauge, Layers, Eye];

export function ServicesSection({ onSelectService, onNavigate }: ServicesSectionProps) {
  return (
    <>
      {/* 07. ALL PROFESSIONAL SERVICES */}
      <section id="services" className="relative bg-[#030303] py-24 sm:py-32 border-t border-[#242424]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
            <div className="max-w-3xl">
              <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#ED101B] mb-4">
                COMPLETE STUDIO PORTFOLIO
              </p>
              <h2 className="font-garamond text-3xl sm:text-5xl lg:text-6xl font-semibold text-white uppercase leading-[1.06]">
                COMPLETE AUTOMOTIVE CARE.
                <br />
                BEYOND ORDINARY{' '}
                <span className="italic font-normal text-[#FFD500]">DETAILING.</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('all-services')}
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#FFD500]/60 text-[#FFD500] text-[11px] font-semibold tracking-[0.18em] uppercase hover:bg-[#FFD500] hover:text-[#030303] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>NUMBERED SERVICES PAGE (01–12)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('denting-painting')}
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#242424] text-[#C8CDD3] text-[11px] font-medium tracking-[0.18em] uppercase hover:border-[#ED101B] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>DENTING &amp; PAINTING</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#ED101B]" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('home-service')}
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#242424] text-[#C8CDD3] text-[11px] font-medium tracking-[0.18em] uppercase hover:border-[#FFD500] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>HOME SERVICE</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#FFD500]" />
              </button>
            </div>
          </div>

          {/* Services 01 – 09 */}
          <div className="space-y-8">
            {PROFESSIONAL_SERVICES.map((service, index) => {
              const isReversed = index % 2 === 1;
              const whatsappEnquiryUrl = buildWhatsAppUrl(
                `Hello Deep Rubbing PB19, I would like to enquire about ${service.title}.`
              );

              return (
                <motion.article
                  key={service.id}
                  id={service.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.5 }}
                  className="grid grid-cols-1 lg:grid-cols-12 border border-[#242424] bg-[#101010] overflow-hidden items-stretch"
                >
                  {/* Visual Panel */}
                  <div
                    className={`lg:col-span-5 relative min-h-[260px] sm:min-h-[320px] lg:min-h-[360px] bg-[#080808] overflow-hidden group ${
                      isReversed ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    {service.image ? (
                      <StudioImage
                        src={service.image}
                        alt={service.imageAlt}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <TechnicalDetailingVisual
                        variant={service.technicalVariant ?? 'steam-wash'}
                        title={service.title}
                      />
                    )}
                    <div className="absolute top-4 left-4 bg-[#030303]/85 border border-[#242424] px-3 py-1.5">
                      <span className="font-garamond italic text-base text-[#FFD500] tabular-nums">
                        {service.number}
                      </span>
                    </div>
                  </div>

                  {/* Editorial Detail Panel */}
                  <div
                    className={`lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between ${
                      isReversed ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-3 text-xs tracking-[0.22em] uppercase text-[#C8CDD3]/75 mb-3">
                        <span className="text-[#ED101B] tabular-nums">{service.number}</span>
                        <span aria-hidden="true">·</span>
                        <span>STUDIO SERVICE</span>
                      </div>

                      <h3 className="font-garamond text-2xl sm:text-4xl font-semibold text-white uppercase tracking-wide">
                        {service.title}
                      </h3>

                      <p className="mt-4 text-[15px] text-[#C8CDD3] leading-relaxed max-w-2xl">
                        {service.description}
                      </p>

                      {/* Service Scope Items */}
                      <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-6 border-t border-[#242424]">
                        {service.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2.5 text-sm text-[#C8CDD3]"
                          >
                            <Check className="w-4 h-4 text-[#FFD500] shrink-0" strokeWidth={1.75} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8 pt-6 border-t border-[#242424]/80 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => onSelectService(service.bookingValue)}
                        className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#ED101B] text-white text-xs font-semibold tracking-[0.18em] uppercase hover:bg-[#c90d16] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>BOOK {service.bookingValue.toUpperCase()}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <a
                        href={whatsappEnquiryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-3 border border-[#242424] text-[#C8CDD3] text-xs font-medium tracking-[0.18em] uppercase hover:border-[#FFD500] hover:text-white transition-colors whitespace-nowrap"
                      >
                        <span>WHATSAPP ENQUIRY</span>
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* 10 — SPECIAL IMPORTED PRODUCTS */}
          <motion.article
            id="service-imported-products"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="mt-12 border border-[#FFD500]/35 bg-[#101010] grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden"
          >
            <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-[420px] overflow-hidden group">
              <StudioImage
                src={IMPORTED_PRODUCTS_SERVICE.image}
                alt={IMPORTED_PRODUCTS_SERVICE.imageAlt}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 bg-[#030303]/85 border border-[#FFD500]/40 px-3 py-1.5">
                <span className="font-garamond italic text-base text-[#FFD500] tabular-nums">
                  {IMPORTED_PRODUCTS_SERVICE.number}
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#FFD500] mb-3">
                  {IMPORTED_PRODUCTS_SERVICE.subtitle}
                </p>
                <h3 className="font-garamond text-3xl sm:text-4xl font-semibold text-white uppercase">
                  {IMPORTED_PRODUCTS_SERVICE.title}
                </h3>
                <p className="mt-4 text-[15px] text-[#C8CDD3] leading-relaxed">
                  {IMPORTED_PRODUCTS_SERVICE.description}
                </p>

                <ul className="mt-6 space-y-3 pt-6 border-t border-[#242424]">
                  {IMPORTED_PRODUCTS_SERVICE.highlights.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-[#C8CDD3]">
                      <Check className="w-4 h-4 text-[#ED101B] mt-0.5 shrink-0" strokeWidth={1.8} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-[#242424]">
                <a
                  href="#booking"
                  className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.2em] uppercase text-[#FFD500] hover:text-white transition-colors"
                >
                  <span>SCHEDULE A STUDIO INSPECTION</span>
                  <ArrowRight className="w-4 h-4 text-[#ED101B]" />
                </a>
              </div>
            </div>
          </motion.article>
        </div>
      </section>

      {/* 09. WHY CHOOSE DEEP RUBBING PB19 */}
      <section className="relative bg-[#101010] py-24 sm:py-32 border-t border-[#242424]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
            <div>
              <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#ED101B] mb-3">
                THE PB19 STANDARD
              </p>
              <h2 className="font-garamond text-3xl sm:text-5xl font-semibold text-white uppercase leading-[1.08]">
                DETAILING IS OUR PASSION.
                <br />
                QUALITY IS OUR{' '}
                <span className="italic font-normal text-[#FFD500]">SIGNATURE.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm sm:text-[15px] text-[#C8CDD3] leading-relaxed">
              Every car receives dedicated bay time, methodical surface inspection, and disciplined
              hand craftsmanship.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#242424] border border-[#242424]">
            {WHY_CHOOSE_ITEMS.map((pillar, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="bg-[#030303] p-8 sm:p-10 flex flex-col justify-between gap-6 hover:bg-[#090909] transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="w-6 h-6 text-[#ED101B]" strokeWidth={1.35} />
                    <span className="font-garamond italic text-base text-[#C8CDD3]/60 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-garamond text-2xl font-semibold text-white tracking-wide">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm text-[#C8CDD3]/85 leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
