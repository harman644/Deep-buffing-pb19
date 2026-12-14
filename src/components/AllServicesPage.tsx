import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Check, MessageCircle } from 'lucide-react';
import {
  DENTING_PAINTING_DATA,
  HOME_SERVICE_DATA,
  IMPORTED_PRODUCTS_SERVICE,
  PROFESSIONAL_SERVICES,
  STUDIO_IMAGES,
  buildWhatsAppUrl,
  type TechnicalVisualVariant,
} from '../data/studioContent';
import { StudioImage, TechnicalDetailingVisual } from './StudioMedia';
import type { PageView } from './HeroSection';

interface AllServicesPageProps {
  onNavigate: (page: PageView, sectionId?: string) => void;
  onSelectService: (serviceValue: string) => void;
}

interface UnifiedNumberedService {
  number: string;
  anchorId: string;
  title: string;
  description: string;
  highlights: string[];
  bookingValue: string;
  image?: string;
  imageAlt: string;
  technicalVariant?: TechnicalVisualVariant;
  isDentingPainting?: boolean;
  isHomeService?: boolean;
}

export function AllServicesPage({
  onNavigate,
  onSelectService,
}: AllServicesPageProps) {
  const numberedServices: UnifiedNumberedService[] = [
    ...PROFESSIONAL_SERVICES.map((s) => ({
      number: s.number,
      anchorId: `dir-${s.number}`,
      title: s.title,
      description: s.description,
      highlights: s.highlights,
      bookingValue: s.bookingValue,
      image: s.image,
      imageAlt: s.imageAlt,
      technicalVariant: s.technicalVariant,
    })),
    {
      number: IMPORTED_PRODUCTS_SERVICE.number,
      anchorId: 'dir-10',
      title: IMPORTED_PRODUCTS_SERVICE.title,
      description: IMPORTED_PRODUCTS_SERVICE.description,
      highlights: [...IMPORTED_PRODUCTS_SERVICE.highlights],
      bookingValue: 'Complete Car Detailing',
      image: IMPORTED_PRODUCTS_SERVICE.image,
      imageAlt: IMPORTED_PRODUCTS_SERVICE.imageAlt,
    },
    {
      number: '11',
      anchorId: 'dir-11',
      title: DENTING_PAINTING_DATA.title,
      description: DENTING_PAINTING_DATA.intro,
      highlights: [
        'Panel Dent Removal & Gap Alignment',
        'Bumper & Bodywork Restoration',
        'Color-Matched Automotive Painting',
        'High-Gloss Clear Coat & Post-Paint Rubbing',
      ],
      bookingValue: 'Denting & Painting',
      image: STUDIO_IMAGES.graphene,
      imageAlt: 'Color-matched automotive painting and glossy clear-coat finish',
      isDentingPainting: true,
    },
    {
      number: '12',
      anchorId: 'dir-12',
      title: HOME_SERVICE_DATA.title,
      description: HOME_SERVICE_DATA.intro,
      highlights: [
        'Doorstep Premium Foam & Steam Wash',
        'On-Site Interior Dry & Deep Cleaning',
        'Minor Rubbing & Gloss Touch-Ups',
        'Studio Pickup & Drop-Off in Barnala',
      ],
      bookingValue: 'Home Service',
      image: STUDIO_IMAGES.importedProducts,
      imageAlt: 'Portable detailing kit for Deep Rubbing PB19 Barnala home service',
      isHomeService: true,
    },
  ];

  const scrollToServiceNumber = (anchorId: string) => {
    const el = document.getElementById(anchorId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#030303] pt-28 pb-24">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 border-b border-[#242424]">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#C8CDD3] hover:text-[#FFD500] transition-colors mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-[#ED101B]" />
          <span>BACK TO STUDIO HOME</span>
        </button>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#ED101B] mb-3">
              NUMBERED STUDIO SERVICE DIRECTORY
            </p>
            <h1 className="font-garamond text-4xl sm:text-6xl lg:text-7xl font-semibold text-white uppercase leading-[1.02]">
              ALL SERVICES{' '}
              <span className="italic font-normal text-[#FFD500] tabular-nums">01 — 12</span>
            </h1>
          </div>
          <p className="max-w-md text-sm sm:text-[15px] text-[#C8CDD3] leading-relaxed">
            Every specialized detailing, paint protection, interior care, denting-painting, and
            doorstep home service offered at Deep Rubbing PB19 Barnala, organized sequentially by
            number.
          </p>
        </div>

        {/* Quick-Jump Number Index Strip (01 to 12) */}
        <div
          className="mt-10 pt-8 border-t border-[#242424]"
          aria-label="Quick jump to service number"
        >
          <p className="text-[10px] tracking-[0.26em] uppercase text-[#C8CDD3]/70 mb-4">
            SELECT A NUMBER TO JUMP DIRECTLY
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-12 gap-2">
            {numberedServices.map((svc) => (
              <button
                key={svc.number}
                type="button"
                onClick={() => scrollToServiceNumber(svc.anchorId)}
                className="group flex flex-col items-start p-3 bg-[#101010] border border-[#242424] hover:border-[#FFD500] transition-colors text-left cursor-pointer"
              >
                <span className="font-garamond italic text-2xl text-[#FFD500] group-hover:text-[#ED101B] transition-colors tabular-nums">
                  {svc.number}
                </span>
                <span className="mt-1 text-[10px] tracking-[0.12em] uppercase text-[#C8CDD3] line-clamp-1 w-full">
                  {svc.title.split(' ')[0]}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Numbered Services List (01 – 11) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 space-y-8">
        {numberedServices.map((svc, idx) => {
          const whatsappUrl = buildWhatsAppUrl(
            `Hello Deep Rubbing PB19, I would like details and pricing for Service ${svc.number} — ${svc.title}.`
          );

          return (
            <motion.article
              key={svc.number}
              id={svc.anchorId}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45 }}
              className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 bg-[#101010] border border-[#242424] hover:border-[#ED101B]/50 transition-colors overflow-hidden items-stretch"
            >
              {/* Oversized Number Column */}
              <div className="lg:col-span-2 bg-[#080808] border-b lg:border-b-0 lg:border-r border-[#242424] p-6 sm:p-8 flex lg:flex-col items-center lg:items-start justify-between">
                <div>
                  <span className="text-[10px] tracking-[0.26em] uppercase text-[#C8CDD3]/65 block mb-1">
                    SERVICE NO.
                  </span>
                  <span className="font-garamond italic text-5xl sm:text-6xl font-semibold text-[#FFD500] tabular-nums leading-none">
                    {svc.number}
                  </span>
                </div>
                <span className="text-[11px] tracking-[0.2em] uppercase text-[#ED101B] tabular-nums">
                  {idx + 1 < 10 ? `0${idx + 1}` : idx + 1} / 12
                </span>
              </div>

              {/* Service Content Column */}
              <div className="lg:col-span-6 p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <h2 className="font-garamond text-2xl sm:text-4xl font-semibold text-white uppercase leading-tight">
                    {svc.title}
                  </h2>
                  <p className="mt-4 text-sm sm:text-[15px] text-[#C8CDD3] leading-relaxed">
                    {svc.description}
                  </p>

                  <ul className="mt-6 pt-5 border-t border-[#242424] grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5">
                    {svc.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#C8CDD3]">
                        <Check className="w-4 h-4 text-[#FFD500] mt-0.5 shrink-0" strokeWidth={1.8} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-[#242424] flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectService(svc.bookingValue)}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#ED101B] text-white text-xs font-semibold tracking-[0.18em] uppercase hover:bg-[#c90d16] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>BOOK SERVICE {svc.number}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 border border-[#242424] text-[#C8CDD3] text-xs font-medium tracking-[0.18em] uppercase hover:border-[#FFD500] hover:text-white transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#FFD500]" />
                    <span>WHATSAPP</span>
                  </a>

                  {svc.isDentingPainting && (
                    <button
                      type="button"
                      onClick={() => onNavigate('denting-painting')}
                      className="inline-flex items-center gap-2 px-4 py-3 text-xs font-semibold tracking-[0.18em] uppercase text-[#FFD500] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>OPEN FULL DENTING &amp; PAINTING PAGE</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}

                  {svc.isHomeService && (
                    <button
                      type="button"
                      onClick={() => onNavigate('home-service')}
                      className="inline-flex items-center gap-2 px-4 py-3 text-xs font-semibold tracking-[0.18em] uppercase text-[#FFD500] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>OPEN HOME SERVICE PAGE</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Service Media Column */}
              <div className="lg:col-span-4 relative min-h-[240px] bg-[#080808] overflow-hidden group border-t lg:border-t-0 lg:border-l border-[#242424]">
                {svc.image ? (
                  <StudioImage
                    src={svc.image}
                    alt={svc.imageAlt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                ) : (
                  <TechnicalDetailingVisual
                    variant={svc.technicalVariant ?? 'steam-wash'}
                    title={svc.title}
                  />
                )}
              </div>
            </motion.article>
          );
        })}
      </section>
    </div>
  );
}
