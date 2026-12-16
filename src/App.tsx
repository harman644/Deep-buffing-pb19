/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection, type PageView } from './components/HeroSection';
import { AboutAndSignature } from './components/AboutAndSignature';
import { ServicesSection } from './components/ServicesSection';
import { GalleryAndInstagram } from './components/GalleryAndInstagram';
import { BookingAndContact } from './components/BookingAndContact';
import { Footer } from './components/Footer';
import { AllServicesPage } from './components/AllServicesPage';
import { DentingPaintingPage } from './components/DentingPaintingPage';
import { HomeServicePage } from './components/HomeServicePage';
import { QuickServicesIndex } from './components/QuickServicesIndex';

function getPageFromHash(): PageView {
  const hash = window.location.hash;
  if (hash === '#/all-services') return 'all-services';
  if (hash === '#/denting-painting') return 'denting-painting';
  if (hash === '#/home-service') return 'home-service';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>(() =>
    typeof window !== 'undefined' ? getPageFromHash() : 'home'
  );
  const [selectedService, setSelectedService] = useState<string>('PPF');

  useEffect(() => {
    const onHashChange = () => {
      const next = getPageFromHash();
      setCurrentPage(next);
      if (next !== 'home') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageView, sectionId?: string) => {
    setCurrentPage(page);

    if (page === 'all-services') {
      window.location.hash = '/all-services';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (page === 'denting-painting') {
      window.location.hash = '/denting-painting';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (page === 'home-service') {
      window.location.hash = '/home-service';
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Returning to home page or scrolling to a section on home
    if (window.location.hash.startsWith('#/')) {
      window.history.replaceState(null, '', sectionId ? `#${sectionId}` : '#home');
    }

    setTimeout(() => {
      if (sectionId) {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 40);
  };

  const handleSelectService = (serviceValue: string) => {
    setSelectedService(serviceValue);
    handleNavigate('home', 'booking');
  };

  return (
    <div className="min-h-screen bg-[#030303] text-white selection:bg-[#ED101B] selection:text-white">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      <main>
        {currentPage === 'all-services' && (
          <AllServicesPage
            onNavigate={handleNavigate}
            onSelectService={handleSelectService}
          />
        )}

        {currentPage === 'denting-painting' && (
          <DentingPaintingPage
            onNavigate={handleNavigate}
            onSelectService={handleSelectService}
          />
        )}

        {currentPage === 'home-service' && (
          <HomeServicePage
            onNavigate={handleNavigate}
            onSelectService={handleSelectService}
          />
        )}

        {currentPage === 'home' && (
          <>
            <HeroSection onNavigate={handleNavigate} />
            <QuickServicesIndex
              onSelectService={handleSelectService}
              onNavigate={handleNavigate}
            />
            <AboutAndSignature onSelectService={handleSelectService} />
            <ServicesSection
              onSelectService={handleSelectService}
              onNavigate={handleNavigate}
            />
            <GalleryAndInstagram />
            <BookingAndContact preselectedService={selectedService} />
          </>
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
