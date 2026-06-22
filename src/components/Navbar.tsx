import { useState, useEffect } from 'react';
import { Menu, X, Scissors, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onOpenBooking: () => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Simple intersection tracker for active state highlighting
      const sections = ['home', 'about', 'services', 'why-us', 'gallery', 'testimonials', 'faq', 'contact'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'Gallery', href: '#gallery', id: 'gallery' },
    { name: 'Testimonials', href: '#testimonials', id: 'testimonials' },
    { name: 'FAQ', href: '#faq', id: 'faq' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled 
            ? 'bg-cream-50/80 backdrop-blur-md shadow-sm border-b border-cream-200/50 py-3' 
            : 'bg-transparent py-5'
        }`}
        id="main-navbar"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-2.5 group" id="navbar-logo-link">
              <div className="bg-brand-500 text-slate-900 p-2 rounded-xl transition-transform duration-300 group-hover:rotate-12 flex items-center justify-center">
                <Scissors size={20} className="stroke-[2.2]" />
              </div>
              <div>
                <span className="font-display font-black text-lg md:text-xl text-slate-900 tracking-tight block">
                  Paws & Bubbles
                </span>
                <span className="text-[10px] uppercase tracking-widest font-bold text-cream-500 -mt-1 block">
                  Dog Grooming Cape Town
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-7">
              <ul className="flex items-center gap-6" id="desktop-nav-menu">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      className={`text-xs font-bold uppercase tracking-wider transition-colors relative py-2 ${
                        activeSection === link.id
                          ? 'text-brand-600'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {link.name}
                      {activeSection === link.id && (
                        <motion.span
                          layoutId="activeIndicator"
                          className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-500 rounded-full"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                    </a>
                  </li>
                ))}
              </ul>

              {/* Booking CTA button */}
              <button
                onClick={onOpenBooking}
                className="bg-brand-500 hover:bg-brand-600 active:scale-95 text-slate-950 px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider shadow-md shadow-brand-100 hover:shadow-brand-250/20 transition-all flex items-center gap-1.5 cursor-pointer"
                id="navbar-cta-book"
              >
                <Calendar size={14} className="stroke-[2.2]" />
                Book Now
              </button>
            </div>

            {/* Mobile menu trigger */}
            <div className="flex items-center lg:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-slate-700 hover:text-slate-900 p-1.5 rounded-lg hover:bg-cream-100/60 transition-colors cursor-pointer"
                aria-label="Toggle Menu"
                id="mobile-menu-trigger"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-cream-100 border-b border-cream-200/50 overflow-hidden"
              id="mobile-nav-drawer"
            >
              <div className="px-4 pt-2 pb-6 space-y-2">
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-3 rounded-xl text-sm font-semibold uppercase tracking-wider transition-colors ${
                      activeSection === link.id
                        ? 'bg-brand-100 text-brand-700'
                        : 'text-slate-600 hover:bg-cream-200/40 hover:text-slate-900'
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
                
                <div className="pt-4 px-4">
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      onOpenBooking();
                    }}
                    className="w-full bg-brand-500 hover:bg-brand-600 text-slate-950 font-bold py-3.5 rounded-xl text-sm flex items-center justify-center gap-2 shadow-lg cursor-pointer transition-all"
                    id="mobile-nav-cta-book"
                  >
                    <Calendar size={16} />
                    Book Grooming Session
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
