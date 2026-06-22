import React, { useState } from 'react';
import { Scissors, Instagram, Facebook, Sparkles, Send, Mail, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
    setTimeout(() => {
      setSubscribed(false);
    }, 4000);
  };

  return (
    <footer className="bg-slate-900 text-slate-350 pt-20 pb-10 relative overflow-hidden" id="main-footer">
      {/* Wave top border */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-400 via-brand-500 to-cream-400"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-slate-800">
          
          {/* Brand block (Col 1-4) */}
          <div className="lg:col-span-4 space-y-6 text-left">
            <a href="#home" className="flex items-center gap-2 group" id="footer-logo">
              <div className="bg-brand-500 text-slate-950 p-2 rounded-xl transition-transform group-hover:rotate-12 flex items-center justify-center">
                <Scissors size={18} className="stroke-[2.2]" />
              </div>
              <div>
                <span className="font-display font-black text-lg text-white tracking-tight block">
                  Paws & Bubbles
                </span>
                <span className="text-[9px] uppercase tracking-widest font-extrabold text-brand-400 -mt-0.5 block">
                  Premium Dog Grooming
                </span>
              </div>
            </a>
            
            <p className="text-slate-400 text-xs leading-relaxed font-semibold">
              Keeping Cape Town's tails wagging since 2018. Over 8 years of dedicated, safe, and stress-free grooming for dogs of all shapes, sizes and breeds.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3 pt-2" id="footer-social-links">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-brand-500 hover:text-slate-950 transition-all flex items-center justify-center text-slate-300"
                aria-label="Instagram Profile"
              >
                <Instagram size={16} />
              </a>
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-brand-500 hover:text-slate-950 transition-all flex items-center justify-center text-slate-300"
                aria-label="Facebook Profile"
              >
                <Facebook size={16} />
              </a>
              <a 
                href="https://wa.me/27712345678" 
                target="_blank" 
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-slate-800 hover:bg-brand-500 hover:text-slate-950 transition-all flex items-center justify-center text-slate-300 font-bold text-xs"
                style={{ fontSize: '15px' }}
                aria-label="WhatsApp chat Link"
              >
                💬
              </a>
            </div>
          </div>

          {/* Quick links (Col 5-7) */}
          <div className="lg:col-span-2 space-y-4 text-left">
            <h4 className="font-display text-white font-bold text-xs uppercase tracking-widest">Salon Menu</h4>
            <ul className="space-y-2.5 text-xs font-semibold" id="footer-menu-links">
              <li><a href="#about" className="hover:text-brand-400 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-brand-400 transition-colors">Our Services</a></li>
              <li><a href="#gallery" className="hover:text-brand-400 transition-colors">Transformations</a></li>
              <li><a href="#testimonials" className="hover:text-brand-400 transition-colors">Testimonials</a></li>
              <li><a href="#faq" className="hover:text-brand-400 transition-colors">FAQs</a></li>
            </ul>
          </div>

          {/* Business hours (Col 8-9) */}
          <div className="lg:col-span-3 space-y-4 text-left">
            <h4 className="font-display text-white font-bold text-xs uppercase tracking-widest">Our Openings</h4>
            <div className="space-y-2.5 text-xs text-slate-400 font-medium">
              <div className="flex justify-between border-b border-slate-800 pb-1.5">
                <span>Weekdays (Mon-Fri)</span>
                <span className="text-white font-semibold">08:00 – 17:00</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-1.5">
                <span>Saturday Sessions</span>
                <span className="text-white font-semibold">08:00 – 17:00</span>
              </div>
              <div className="flex justify-between text-brand-400 pb-1.5">
                <span>Sundays & Public Holidays</span>
                <span className="italic">Closed</span>
              </div>
              <p className="text-[10px] text-slate-500 italic leading-snug pt-1">
                *Booking in advance is highly recommended for Saturday treatments.
              </p>
            </div>
          </div>

          {/* Newsletter block (Col 10-12) */}
          <div className="lg:col-span-3 space-y-4 text-left" id="footer-newsletter-card">
            <h4 className="font-display text-white font-bold text-xs uppercase tracking-widest">Pup Newsletter</h4>
            <p className="text-xs text-slate-400 leading-normal font-semibold">Get premium styling tips, vet advice, and monthly promotions delivered straight to your inbox.</p>
            
            <form onSubmit={handleSubscribe} className="space-y-2 relative" id="newsletter-form">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Insert email..."
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError('');
                  }}
                  className="w-full bg-slate-800 text-white rounded-xl py-3 pl-4 pr-10 border border-slate-700/80 focus:border-brand-500 text-xs placeholder-slate-550 focus:outline-none"
                  id="newsletter-email-input"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-2 bg-brand-500 hover:bg-brand-600 text-slate-950 p-1.5 rounded-lg transition-transform active:scale-95 cursor-pointer flex items-center justify-center"
                  id="newsletter-submit-btn"
                >
                  <Send size={12} className="ml-0.5" />
                </button>
              </div>

              {/* Status alerts */}
              <AnimatePresence>
                {error && (
                  <motion.p 
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-red-400 text-[10px] pl-1 font-semibold"
                  >
                    {error}
                  </motion.p>
                )}
                {subscribed && (
                  <motion.div 
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="text-green-400 text-[11px] font-bold flex items-center gap-1 mt-1.5 pl-1"
                  >
                    <CheckCircle size={12} />
                    <span>Subscribed! Check inbox. 🌟</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </div>

        </div>

        {/* Legal & dynamic year */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 font-semibold" id="footer-credits-line">
          <p>© {new Date().getFullYear()} Paws & Bubbles Dog Grooming. All Rights Reserved.</p>
          <div className="flex gap-4 mt-4 sm:mt-0 uppercase tracking-widest text-[9px]">
            <span className="hover:text-slate-400 transition-colors">Constantia, SA</span>
            <span>•</span>
            <span className="hover:text-slate-400 transition-colors">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-400 transition-colors">Terms of Care</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
