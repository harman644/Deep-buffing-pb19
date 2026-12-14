import { useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Facebook,
  Film,
  Instagram,
  Play,
  X,
  ArrowUpRight,
} from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  REELS_SHOWCASE,
  STUDIO_INFO,
  type GalleryCategory,
  type GalleryItem,
  type ReelShowcaseItem,
} from '../data/studioContent';
import { StudioImage, TechnicalDetailingVisual } from './StudioMedia';

export function GalleryAndInstagram() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [activeMode, setActiveMode] = useState<'photos' | 'videos'>('photos');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeReel, setActiveReel] = useState<ReelShowcaseItem | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') {
      return GALLERY_ITEMS;
    }
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const currentLightboxItem: GalleryItem | null =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null && !activeReel) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
        setActiveReel(null);
      } else if (lightboxIndex !== null && e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (lightboxIndex !== null && e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, activeReel, filteredItems.length]);

  return (
    <>
      {/* 10. OUR WORK — TRANSFORMATION GALLERY */}
      <section id="our-work" className="relative bg-[#030303] py-24 sm:py-32 border-t border-[#242424]">
        <div id="gallery" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#FFD500] mb-3">
                STUDIO PORTFOLIO & PROCESS
              </p>
              <h2 className="font-garamond text-3xl sm:text-5xl lg:text-6xl font-semibold text-white uppercase leading-[1.06]">
                THE ART OF A{' '}
                <span className="italic font-normal text-[#ED101B]">PERFECT FINISH.</span>
              </h2>
            </div>

            {/* Segmented Mode Switcher: Photo Portfolio vs Video Gallery */}
            <div
              role="tablist"
              aria-label="Gallery View Mode"
              className="inline-flex items-center p-1 bg-[#101010] border border-[#242424] self-start lg:self-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeMode === 'photos'}
                onClick={() => setActiveMode('photos')}
                className={`px-5 py-2.5 text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors cursor-pointer whitespace-nowrap ${
                  activeMode === 'photos'
                    ? 'bg-[#ED101B] text-white'
                    : 'text-[#C8CDD3] hover:text-white'
                }`}
              >
                PORTFOLIO GALLERY
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeMode === 'videos'}
                onClick={() => setActiveMode('videos')}
                className={`inline-flex items-center gap-2 px-5 py-2.5 text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors cursor-pointer whitespace-nowrap ${
                  activeMode === 'videos'
                    ? 'bg-[#ED101B] text-white'
                    : 'text-[#C8CDD3] hover:text-white'
                }`}
              >
                <Film className="w-3.5 h-3.5" />
                <span>VIDEO GALLERY</span>
              </button>
            </div>
          </div>

          {activeMode === 'photos' ? (
            <>
              {/* Interactive Category Filters */}
              <div
                className="flex flex-wrap items-center gap-2 mb-10 pb-6 border-b border-[#242424]"
                role="group"
                aria-label="Filter gallery by service category"
              >
                {GALLERY_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      className={`px-4 py-2 text-[11px] tracking-[0.16em] uppercase transition-colors cursor-pointer whitespace-nowrap border ${
                        isActive
                          ? 'bg-[#FFD500] text-[#030303] border-[#FFD500] font-semibold'
                          : 'bg-[#101010] text-[#C8CDD3] border-[#242424] hover:border-[#C8CDD3]/50 hover:text-white'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              {/* Editorial Media Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map((item, idx) => {
                  const isWide = activeCategory === 'All' && idx === 0;
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ duration: 0.45 }}
                      className={`group relative text-left bg-[#101010] border border-[#242424] hover:border-[#ED101B]/70 transition-colors overflow-hidden cursor-pointer ${
                        isWide ? 'md:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                      }`}
                    >
                      {item.image ? (
                        <StudioImage
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      ) : (
                        <TechnicalDetailingVisual
                          variant={item.technicalVariant ?? 'steam-wash'}
                          title={item.title}
                        />
                      )}

                      <div
                        className="absolute inset-0 transition-opacity duration-300"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(3,3,3,0.08) 0%, rgba(3,3,3,0.38) 55%, rgba(3,3,3,0.94) 100%)',
                        }}
                      />

                      <div className="absolute top-4 right-4 w-9 h-9 bg-[#030303]/80 border border-[#242424] flex items-center justify-center text-[#C8CDD3] group-hover:border-[#FFD500] group-hover:text-[#FFD500] transition-colors">
                        <Expand className="w-4 h-4" />
                      </div>

                      <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
                        <div className="flex items-center gap-2 text-[11px] tracking-[0.18em] uppercase text-[#C8CDD3]/80 mb-1.5">
                          <span className="text-[#FFD500]">{item.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{item.stageNote}</span>
                        </div>
                        <h3 className="font-garamond text-xl sm:text-2xl font-semibold text-white leading-snug">
                          {item.title}
                        </h3>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </>
          ) : (
            /* Video & Reels Showcase Mode */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {REELS_SHOWCASE.map((reel) => (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => setActiveReel(reel)}
                  className="group relative aspect-[9/14] bg-[#101010] border border-[#242424] hover:border-[#ED101B] transition-colors overflow-hidden text-left cursor-pointer"
                >
                  <StudioImage
                    src={reel.image}
                    alt={reel.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(3,3,3,0.2) 0%, rgba(3,3,3,0.45) 55%, rgba(3,3,3,0.95) 100%)',
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="w-14 h-14 rounded-full bg-[#ED101B]/90 border border-white/25 flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-200">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </span>
                  </div>
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[11px] tracking-[0.18em] uppercase text-[#C8CDD3]">
                    <span>STUDIO REEL</span>
                    <span className="text-[#FFD500] tabular-nums">{reel.duration}</span>
                  </div>
                  <div className="absolute bottom-0 inset-x-0 p-5">
                    <p className="text-[11px] tracking-[0.18em] uppercase text-[#FFD500] mb-1">
                      {reel.category}
                    </p>
                    <h3 className="font-garamond text-xl font-semibold text-white leading-snug">
                      {reel.title}
                    </h3>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 11. INSTAGRAM INTEGRATION */}
      <section className="relative bg-[#101010] py-20 sm:py-28 border-t border-[#242424]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 text-xs tracking-[0.26em] uppercase text-[#FFD500] mb-3">
                <Instagram className="w-4 h-4 text-[#ED101B]" />
                <span>{STUDIO_INFO.instagramHandle}</span>
              </div>
              <h2 className="font-garamond text-3xl sm:text-5xl font-semibold text-white uppercase leading-[1.08]">
                FOLLOW THE <span className="italic font-normal text-[#ED101B]">PASSION</span> FOR CARS.
              </h2>
              <p className="mt-4 text-sm sm:text-[15px] text-[#C8CDD3] leading-relaxed">
                Explore our latest automotive transformations, detailing work and professional
                services.
              </p>
            </div>

            <a
              href={STUDIO_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-[#ED101B] text-white text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#c90d16] transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
            >
              <Instagram className="w-4 h-4" />
              <span>FOLLOW {STUDIO_INFO.instagramHandle.toUpperCase()}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          {/* Curated Instagram Showcase Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {REELS_SHOWCASE.map((post) => (
              <a
                key={`ig-${post.id}`}
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square bg-[#030303] border border-[#242424] hover:border-[#FFD500]/70 overflow-hidden transition-colors"
              >
                <StudioImage
                  src={post.image}
                  alt={`${post.title} — ${STUDIO_INFO.instagramHandle}`}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030303]/90 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                <div className="absolute top-3 right-3 text-white/80 group-hover:text-[#FFD500] transition-colors">
                  <Instagram className="w-4 h-4" />
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#FFD500]">
                    {post.category}
                  </p>
                  <p className="font-garamond text-lg text-white mt-0.5 line-clamp-1">
                    {post.highlight}
                  </p>
                </div>
              </a>
            ))}
          </div>

          {/* Facebook Page Showcase — Deep Jandhu (Barnala) */}
          <div className="mt-10 bg-[#030303] border border-[#242424] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 flex flex-col sm:flex-row sm:items-center gap-6">
              <div className="shrink-0 w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-[#FFD500] bg-[#030303] overflow-hidden p-1">
                <img
                  src={STUDIO_INFO.logoSrc}
                  alt="Deep Jandhu — Deep Rubbing PB19 Facebook Profile"
                  className="w-full h-full object-contain rounded-full"
                />
              </div>

              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] tracking-[0.22em] uppercase">
                  <span className="inline-flex items-center gap-1.5 text-[#FFD500] font-semibold">
                    <Facebook className="w-3.5 h-3.5 text-[#ED101B]" />
                    <span>OFFICIAL FACEBOOK PAGE</span>
                  </span>
                  <span aria-hidden="true" className="text-[#242424]">
                    ·
                  </span>
                  <span className="text-[#C8CDD3] tabular-nums">{STUDIO_INFO.facebookFollowers}</span>
                  <span aria-hidden="true" className="text-[#242424]">
                    ·
                  </span>
                  <span className="text-[#C8CDD3]">BARNALA</span>
                </div>

                <h3 className="font-garamond text-2xl sm:text-4xl font-semibold text-white">
                  {STUDIO_INFO.facebookName}{' '}
                  <span className="italic font-normal text-[#FFD500]">
                    · Deep Rubbing PB19
                  </span>
                </h3>

                <p className="text-sm text-[#C8CDD3]/90 leading-relaxed">
                  {STUDIO_INFO.facebookBio}
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end justify-end gap-3">
              <a
                href={STUDIO_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-white text-[#030303] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-[#FFD500] transition-colors whitespace-nowrap"
              >
                <Facebook className="w-4 h-4 text-[#ED101B]" />
                <span>FOLLOW ON FACEBOOK</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <span className="text-[11px] tracking-[0.16em] uppercase text-[#C8CDD3]/70 lg:text-right">
                Reels · Photos · Studio Updates
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Screen Photo Lightbox */}
      {currentLightboxItem && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#030303]/96 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={currentLightboxItem.title}
        >
          <div className="flex items-center justify-between gap-4 border-b border-[#242424] pb-4">
            <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#C8CDD3]">
              <span className="text-[#FFD500]">{currentLightboxItem.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {lightboxIndex + 1} / {filteredItems.length}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="w-11 h-11 inline-flex items-center justify-center border border-[#242424] text-white hover:border-[#ED101B] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative flex-1 my-4 flex items-center justify-center overflow-hidden">
            <button
              type="button"
              onClick={() =>
                setLightboxIndex(
                  (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                )
              }
              aria-label="Previous image"
              className="hidden sm:inline-flex w-12 h-12 items-center justify-center border border-[#242424] bg-[#101010]/85 text-white hover:border-[#FFD500] transition-colors mr-4 shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="max-w-5xl w-full max-h-[70vh] aspect-[16/10] bg-[#101010] border border-[#242424] overflow-hidden">
              {currentLightboxItem.image ? (
                <StudioImage
                  src={currentLightboxItem.image}
                  alt={currentLightboxItem.title}
                  className="w-full h-full object-contain bg-[#030303]"
                />
              ) : (
                <TechnicalDetailingVisual
                  variant={currentLightboxItem.technicalVariant ?? 'steam-wash'}
                  title={currentLightboxItem.title}
                />
              )}
            </div>

            <button
              type="button"
              onClick={() =>
                setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
              }
              aria-label="Next image"
              className="hidden sm:inline-flex w-12 h-12 items-center justify-center border border-[#242424] bg-[#101010]/85 text-white hover:border-[#FFD500] transition-colors ml-4 shrink-0 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="border-t border-[#242424] pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-garamond text-2xl text-white">{currentLightboxItem.title}</h3>
              <p className="text-sm text-[#C8CDD3]/85 mt-1">{currentLightboxItem.caption}</p>
            </div>
            <span className="text-xs tracking-[0.2em] uppercase text-[#C8CDD3]/70">
              {currentLightboxItem.stageNote}
            </span>
          </div>
        </div>
      )}

      {/* Video & Reel Showcase Modal */}
      {activeReel && (
        <div
          className="fixed inset-0 z-50 bg-[#030303]/96 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activeReel.title}
        >
          <div className="max-w-lg w-full bg-[#101010] border border-[#242424] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-[#242424]">
              <div className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-[#FFD500]">
                <Film className="w-4 h-4 text-[#ED101B]" />
                <span>{activeReel.category}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveReel(null)}
                aria-label="Close reel preview"
                className="w-10 h-10 inline-flex items-center justify-center border border-[#242424] text-white hover:border-[#ED101B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden bg-[#030303]">
              <motion.img
                src={activeReel.image}
                alt={activeReel.title}
                referrerPolicy="no-referrer"
                initial={{ scale: 1 }}
                animate={{ scale: 1.08 }}
                transition={{ duration: 8, repeat: Infinity, repeatType: 'reverse', ease: 'linear' }}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030303]/90 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="font-garamond text-2xl text-white">{activeReel.title}</p>
                <p className="text-xs text-[#C8CDD3] mt-1">{activeReel.highlight}</p>
              </div>
            </div>

            <div className="p-5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <span className="text-xs tracking-[0.16em] uppercase text-[#C8CDD3]/80">
                Watch studio reels on {STUDIO_INFO.instagramHandle}
              </span>
              <a
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#ED101B] text-white text-xs font-semibold tracking-[0.18em] uppercase hover:bg-[#c90d16] transition-colors whitespace-nowrap"
              >
                <Instagram className="w-4 h-4" />
                <span>OPEN INSTAGRAM REELS</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
