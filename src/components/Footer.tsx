import { Instagram, MapPin, Phone } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioContent';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'PPF', href: '#service-ppf' },
  { label: 'Ceramic Coating', href: '#service-ceramic' },
  { label: 'Graphene Coating', href: '#service-graphene' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  return (
    <footer className="bg-[#030303] border-t border-[#242424] pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-[#242424]">
          {/* Brand Logo & Tagline */}
          <div className="lg:col-span-5 space-y-5">
            <a href="#home" className="inline-block">
              <img
                src={STUDIO_INFO.logoSrc}
                alt="Deep Rubbing PB19 Detailing Studio Logo"
                className="h-20 w-auto object-contain"
              />
            </a>
            <p className="font-garamond text-2xl sm:text-3xl font-semibold text-white uppercase leading-tight">
              PASSION FOR CARS.
              <br />
              DETAILING <span className="italic font-normal text-[#FFD500]">BEYOND LIMITS.</span>
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-4">
            <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#ED101B] mb-5">
              NAVIGATION
            </p>
            <ul className="grid grid-cols-2 gap-y-3 gap-x-6 text-sm text-[#C8CDD3]">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="hover:text-[#FFD500] transition-colors whitespace-nowrap"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Studio Info */}
          <div className="lg:col-span-3 space-y-4">
            <p className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#ED101B] mb-5">
              STUDIO DETAILS
            </p>

            <a
              href={STUDIO_INFO.phoneHref}
              className="flex items-center gap-3 text-sm text-[#C8CDD3] hover:text-white transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#FFD500] shrink-0" />
              <span>{STUDIO_INFO.phoneDisplay}</span>
            </a>

            <div className="flex items-start gap-3 text-sm text-[#C8CDD3]">
              <MapPin className="w-4 h-4 text-[#ED101B] mt-0.5 shrink-0" />
              <span>Barnala, Punjab, India.</span>
            </div>

            <a
              href={STUDIO_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-sm text-[#C8CDD3] hover:text-[#FFD500] transition-colors"
            >
              <Instagram className="w-4 h-4 text-[#FFD500] shrink-0" />
              <span>{STUDIO_INFO.instagramHandle}</span>
            </a>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] tracking-[0.2em] uppercase text-[#C8CDD3]/65">
          <p>© 2026 DEEP RUBBING PB19. ALL RIGHTS RESERVED.</p>
          <p>BARNALA · PUNJAB · INDIA</p>
        </div>
      </div>
    </footer>
  );
}
