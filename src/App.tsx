/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutAndSignature } from './components/AboutAndSignature';
import { ServicesSection } from './components/ServicesSection';
import { GalleryAndInstagram } from './components/GalleryAndInstagram';
import { BookingAndContact } from './components/BookingAndContact';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedService, setSelectedService] = useState<string>('PPF');

  const handleSelectService = (serviceValue: string) => {
    setSelectedService(serviceValue);
    const bookingEl = document.getElementById('booking');
    if (bookingEl) {
      bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#030303] text-white selection:bg-[#ED101B] selection:text-white">
      <Navbar />
      <main>
        <HeroSection />
        <AboutAndSignature onSelectService={handleSelectService} />
        <ServicesSection onSelectService={handleSelectService} />
        <GalleryAndInstagram />
        <BookingAndContact preselectedService={selectedService} />
      </main>
      <Footer />
    </div>
  );
}
