import { CalendarDays, ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import heroImage from '../assets/images/hero_groomed_dog_1782131522369.jpg';

interface HeroProps {
  onOpenBooking: () => void;
}

export default function Hero({ onOpenBooking }: HeroProps) {
  return (
    <section 
      id="home" 
      className="relative min-h-screen pt-28 pb-16 flex items-center bg-gradient-to-b from-brand-50 via-cream-50 to-white overflow-hidden"
    >
      {/* Decorative Bubble Backgrounds */}
      <div className="absolute top-[20%] left-[8%] w-12 h-12 rounded-full bg-brand-200/40 blur-sm animate-float"></div>
      <div className="absolute bottom-[20%] left-[45%] w-20 h-20 rounded-full bg-brand-100/50 blur-md animate-float-delayed"></div>
      <div className="absolute top-[40%] right-[5%] w-16 h-16 rounded-full bg-cream-200/50 blur-sm animate-float"></div>
      <div className="absolute top-[10%] right-[35%] w-10 h-10 rounded-full bg-brand-200/30 blur-xs animate-float-delayed"></div>

      {/* Decorative Wave/Sand Accent at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-cream-100/30 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content Left */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-8 text-center lg:text-left">
            
            {/* Super Header Tag */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-100 border border-brand-200/60 self-center lg:self-start text-xs font-bold text-slate-800"
            >
              <Sparkles size={13} className="text-brand-500 fill-brand-300" />
              <span>Cape Town's Rated Pet Boutique</span>
            </motion.div>

            {/* Main Headline */}
            <div className="space-y-4">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-display text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 leading-[1.1] tracking-tight"
                id="hero-main-title"
              >
                Professional Dog <br />
                <span className="text-brand-700 relative inline">
                  Grooming
                  <svg className="absolute -bottom-2 left-0 w-full h-3 text-brand-300" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0,5 Q50,10 100,5" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
                  </svg>
                </span> That Keeps <br className="hidden sm:inline" />
                Tails Wagging
              </motion.h1>

              {/* Subheadline */}
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-sans font-medium"
                id="hero-subtitle"
              >
                Gentle, caring grooming services for dogs of all breeds in Cape Town. We focus on a stress-free environment using advanced therapeutic pampering.
              </motion.p>
            </div>

            {/* CTAs */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
              id="hero-cta-buttons"
            >
              <button
                onClick={onOpenBooking}
                className="w-full sm:w-auto bg-brand-500 hover:bg-brand-600 active:scale-95 text-slate-950 font-bold px-8 py-4 rounded-2xl text-sm transition-all shadow-xl shadow-brand-100 hover:shadow-brand-250/30 flex items-center justify-center gap-2 cursor-pointer"
                id="hero-btn-book"
              >
                <CalendarDays size={18} />
                Book an Appointment
              </button>
              
              <a
                href="#services"
                className="w-full sm:w-auto bg-cream-105 hover:bg-cream-200 border-2 border-cream-205 text-slate-800 font-bold px-8 py-4 rounded-2xl text-sm transition-all flex items-center justify-center gap-2 hover:border-cream-300 group"
                id="hero-btn-services"
              >
                View Services
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </a>
            </motion.div>

            {/* Bullet Highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap justify-center lg:justify-start gap-x-6 gap-y-2 pt-4 text-xs font-semibold text-slate-500"
            >
              <span className="flex items-center gap-1.5">✓ 8+ Years Experience</span>
              <span className="flex items-center gap-1.5">✓ Zero Force Handling</span>
              <span className="flex items-center gap-1.5">✓ Constantia & Surrounds</span>
            </motion.div>
          </div>

          {/* Hero Image Right */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative"
            id="hero-image-block"
          >
            {/* Highlight Cards */}
            <div className="absolute -left-6 top-16 bg-white/90 backdrop-blur shadow-xl rounded-2xl p-3.5 border border-cream-250 flex items-center gap-3 z-10 animate-float-delayed max-w-[200px]">
              <span className="text-2xl">🐶</span>
              <div>
                <p className="font-bold text-slate-800 text-xs">Happy Pups</p>
                <p className="text-[10px] text-slate-500 font-medium">100% stress-free care</p>
              </div>
            </div>

            <div className="absolute -right-4 bottom-12 bg-white/90 backdrop-blur shadow-xl rounded-2xl p-3.5 border border-cream-250 flex items-center gap-3 z-10 animate-float max-w-[180px]">
              <span className="text-2xl">🧼</span>
              <div>
                <p className="font-bold text-slate-800 text-xs">Organic Suds</p>
                <p className="text-[10px] text-slate-500 font-medium">Eco-friendly & clean</p>
              </div>
            </div>

            {/* Circular background blob */}
            <div className="absolute inset-0 bg-brand-300 rounded-[40px] rotate-3 scale-[0.98] blur-xs"></div>

            {/* Frame container */}
            <div className="relative aspect-[4/3] lg:aspect-[1/1] overflow-hidden rounded-[36px] border-[6px] border-white shadow-2xl bg-slate-100">
              <img 
                src={heroImage} 
                alt="A beautifully groomed fluffy Samoyed dog looking extremely happy inside Paws & Bubbles Cape Town salon" 
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
