import { useEffect, useState } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { STUDIO_INFO } from '../data/studioContent';
import type { PageView } from './HeroSection';

interface NavbarProps {
  currentPage: PageView;
  onNavigate: (page: PageView, sectionId?: string) => void;
}

interface NavItem {
  label: string;
  page: PageView;
  sectionId?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'HOME', page: 'home', sectionId: 'home' },
  { label: 'ALL SERVICES', page: 'all-services' },
  { label: 'DENTING & PAINTING', page: 'denting-painting' },
  { label: 'HOME SERVICE', page: 'home-service' },
  { label: 'GALLERY', page: 'home', sectionId: 'gallery' },
  { label: 'CONTACT', page: 'home', sectionId: 'contact' },
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleItemClick = (item: NavItem) => {
    setMobileOpen(false);
    onNavigate(item.page, item.sectionId);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled || currentPage !== 'home'
            ? 'bg-[#030303]/95 backdrop-blur-md border-b border-[#ED101B]/35 py-3'
            : 'bg-gradient-to-b from-[#030303]/85 to-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6 lg:gap-8">
          {/* Zone 1: Left — Original DR PB19 Logo */}
          <button
            type="button"
            onClick={() => onNavigate('home', 'home')}
            className="flex items-center shrink-0 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ED101B]"
            aria-label="Deep Rubbing PB19 Home"
          >
            <img
              src={STUDIO_INFO.logoSrc}
              alt="Deep Rubbing PB19 Detailing Studio Logo"
              className="h-11 sm:h-12 w-auto object-contain rounded-sm"
            />
          </button>

          {/* Zone 2: Centre — Minimal Uppercase Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-7 text-[11px] font-medium tracking-[0.18em] text-[#C8CDD3]"
          >
            {NAV_ITEMS.map((item) => {
              const isPageActive =
                item.page !== 'home' && currentPage === item.page;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleItemClick(item)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:bg-[#ED101B] after:transition-all after:duration-200 focus-visible:outline-none ${
                    isPageActive
                      ? 'text-[#FFD500] after:w-full'
                      : 'hover:text-white after:w-0 hover:after:w-full'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Right — Single Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('home', 'booking')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-[11px] font-semibold tracking-[0.2em] uppercase bg-[#ED101B] text-white hover:bg-[#c90d16] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFD500]"
            >
              BOOK NOW
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-[#242424] bg-[#101010]/80 text-white hover:border-[#ED101B] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Luxury Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-[#030303]/98 backdrop-blur-lg flex flex-col justify-between p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Menu"
        >
          <div className="flex items-center justify-between border-b border-[#242424] pb-4">
            <img
              src={STUDIO_INFO.logoSrc}
              alt="Deep Rubbing PB19 Logo"
              className="h-12 w-auto object-contain"
            />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="w-11 h-11 inline-flex items-center justify-center border border-[#242424] text-[#C8CDD3] hover:text-white hover:border-[#ED101B] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-2 my-auto py-8">
            {NAV_ITEMS.map((item, idx) => {
              const isPageActive =
                item.page !== 'home' && currentPage === item.page;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleItemClick(item)}
                  className={`flex items-center justify-between py-3.5 border-b border-[#242424]/70 text-lg tracking-[0.18em] uppercase transition-colors text-left cursor-pointer ${
                    isPageActive
                      ? 'text-[#FFD500]'
                      : 'text-[#C8CDD3] hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-garamond italic text-sm text-[#ED101B] tabular-nums">
                    0{idx + 1}
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="space-y-3 pt-4 border-t border-[#242424]">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigate('home', 'booking');
              }}
              className="w-full min-h-[44px] flex items-center justify-center bg-[#ED101B] text-white text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#c90d16] transition-colors cursor-pointer"
            >
              BOOK NOW
            </button>
            <a
              href={STUDIO_INFO.phoneHref}
              className="w-full min-h-[44px] flex items-center justify-center gap-2 border border-[#242424] text-[#C8CDD3] text-xs tracking-[0.18em] uppercase hover:border-[#FFD500] hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4 text-[#FFD500]" />
              <span>CALL {STUDIO_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
