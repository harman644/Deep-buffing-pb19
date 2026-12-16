import { ArrowRight } from 'lucide-react';
import {
  DENTING_PAINTING_DATA,
  HOME_SERVICE_DATA,
  IMPORTED_PRODUCTS_SERVICE,
  PROFESSIONAL_SERVICES,
} from '../data/studioContent';
import type { PageView } from './HeroSection';

interface QuickServicesIndexProps {
  onSelectService: (serviceValue: string) => void;
  onNavigate: (page: PageView, sectionId?: string) => void;
}

interface SimpleServiceRow {
  num: number;
  title: string;
  summary: string;
  bookingValue: string;
  pageTarget?: PageView;
  sectionAnchor?: string;
}

export function QuickServicesIndex({
  onSelectService,
  onNavigate,
}: QuickServicesIndexProps) {
  const rows: SimpleServiceRow[] = [
    ...PROFESSIONAL_SERVICES.map((svc, idx) => ({
      num: idx + 1,
      title: svc.title,
      summary: svc.highlights.slice(0, 2).join(' · '),
      bookingValue: svc.bookingValue,
      sectionAnchor: svc.id,
    })),
    {
      num: 10,
      title: IMPORTED_PRODUCTS_SERVICE.title,
      summary: 'Imported Compounds · Precision Polishing Equipment',
      bookingValue: 'Complete Car Detailing',
      sectionAnchor: 'service-imported-products',
    },
    {
      num: 11,
      title: DENTING_PAINTING_DATA.title,
      summary: 'Panel Dent Removal · Color-Matched Painting',
      bookingValue: 'Denting & Painting',
      pageTarget: 'denting-painting',
    },
    {
      num: 12,
      title: HOME_SERVICE_DATA.title,
      summary: 'Doorstep Foam & Steam Wash · Pickup & Drop-Off',
      bookingValue: 'Home Service',
      pageTarget: 'home-service',
    },
  ];

  const handleRowClick = (row: SimpleServiceRow) => {
    if (row.pageTarget) {
      onNavigate(row.pageTarget);
      return;
    }
    if (row.sectionAnchor) {
      const el = document.getElementById(row.sectionAnchor);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    onSelectService(row.bookingValue);
  };

  return (
    <section
      id="all-services-overview"
      className="bg-[#030303] py-16 sm:py-24 border-t border-[#242424]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#ED101B] mb-2">
              OUR SERVICES
            </p>
            <h2 className="font-garamond text-3xl sm:text-5xl font-semibold text-white uppercase leading-tight">
              ALL SERVICES{' '}
              <span className="italic font-normal text-[#FFD500]">LINE BY LINE</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('all-services')}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-[#FFD500] hover:text-white transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
          >
            <span>VIEW FULL SERVICES PAGE</span>
            <ArrowRight className="w-4 h-4 text-[#ED101B]" />
          </button>
        </div>

        {/* Clean 2-Column Line-Wise Grid: 1 | 2, 3 | 4, ... */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#242424] border border-[#242424]">
          {rows.map((row) => (
            <div
              key={row.num}
              className="group bg-[#080808] hover:bg-[#101010] transition-colors px-6 py-5 sm:px-8 sm:py-6 flex items-center justify-between gap-4"
            >
              <button
                type="button"
                onClick={() => handleRowClick(row)}
                className="flex items-baseline gap-4 sm:gap-5 text-left min-w-0 flex-1 cursor-pointer focus-visible:outline-none"
              >
                <span className="font-garamond italic text-2xl sm:text-3xl font-semibold text-[#FFD500] tabular-nums shrink-0 w-9">
                  {row.num}.
                </span>
                <div className="min-w-0">
                  <h3 className="font-garamond text-xl sm:text-2xl font-semibold text-white group-hover:text-[#FFD500] transition-colors uppercase leading-snug truncate">
                    {row.title}
                  </h3>
                  <p className="text-xs text-[#C8CDD3]/75 mt-0.5 truncate">{row.summary}</p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onSelectService(row.bookingValue)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-[#242424] text-[10px] font-semibold tracking-[0.18em] uppercase text-[#C8CDD3] hover:border-[#ED101B] hover:bg-[#ED101B] hover:text-white transition-colors shrink-0 whitespace-nowrap cursor-pointer"
              >
                <span>BOOK</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
