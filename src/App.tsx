import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [preSelectedServiceId, setPreSelectedServiceId] = useState<string | undefined>(undefined);

  // Trigger booking with specific service card preloaded
  const handleSelectService = (serviceId: string) => {
    setPreSelectedServiceId(serviceId);
    setIsBookingOpen(true);
  };

  // Open booking empty or default
  const handleOpenGeneralBooking = () => {
    setPreSelectedServiceId(undefined);
    setIsBookingOpen(true);
  };

  return (
    <div className="relative font-sans antialiased text-slate-800 bg-cream-50 min-h-screen Selection:bg-brand-200 Selection:text-slate-900" id="paws-bubbles-root">
      
      {/* Navigation Bar */}
      <Navbar onOpenBooking={handleOpenGeneralBooking} />

      {/* Main Sections */}
      <main className="relative">
        {/* Hero Section */}
        <Hero onOpenBooking={handleOpenGeneralBooking} />

        {/* Brand Story About Section */}
        <About />

        {/* Grooming Treatments Section */}
        <Services onSelectService={handleSelectService} />

        {/* Why Choose Us feature lists */}
        <WhyChooseUs />

        {/* Grid dog Gallery and interactive Before-After slider */}
        <Gallery />

        {/* Owner Reviews Section */}
        <Testimonials />

        {/* Frequently Asked Questions */}
        <FAQ />

        {/* Business details, opening hours, message form & Cape town Map map */}
        <Contact />
      </main>

      {/* Footer corporate block with newsletter */}
      <Footer />

      {/* Floating Interactive WhatsApp Chat Box */}
      <WhatsAppButton />

      {/* Universal Booking Appointment scheduler */}
      <AnimatePresence>
        {isBookingOpen && (
          <BookingModal
            isOpen={isBookingOpen}
            onClose={() => setIsBookingOpen(false)}
            preSelectedServiceId={preSelectedServiceId}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
