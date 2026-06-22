import { Shield, Heart, Award, Users } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Soft background accents */}
      <div className="absolute right-0 top-0 w-80 h-80 bg-cream-100/45 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute left-10 bottom-0 w-60 h-60 bg-brand-50 rounded-full blur-2xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Images Grid Left */}
          <div className="lg:col-span-5 order-2 lg:order-1 relative" id="about-image-grid-container">
            {/* Absolute Badge */}
            <div className="absolute -top-4 -right-4 bg-brand-500 text-slate-950 font-bold px-5 py-5 rounded-2xl shadow-xl rotate-[10deg] flex flex-col items-center justify-center z-10 border border-brand-400">
              <span className="font-display text-2xl font-black leading-none">8+</span>
              <span className="text-[10px] uppercase font-extrabold tracking-wider mt-1 text-slate-800">Years Active</span>
            </div>

            {/* Main Picture Frame */}
            <div className="relative aspect-[3/4] max-w-[360px] mx-auto xl:max-w-none rounded-[32px] overflow-hidden border-[6px] border-cream-100 shadow-2xl bg-cream-50">
              <img 
                src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=650" 
                alt="Professional groomer cuddling a fluffy puppy with patience" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Soft decorative offset frame */}
            <div className="absolute -bottom-6 -left-6 w-1/2 aspect-[1/1] rounded-[24px] overflow-hidden border-4 border-white shadow-xl hidden sm:block">
              <img 
                src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=400" 
                alt="Two clean social dog breeds playing" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Text Content Right */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-8 text-left">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cream-100 border border-cream-200/50 text-xs font-bold text-cream-600">
                <Users size={13} />
                <span>Our Heritage</span>
              </div>
              
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight" id="about-main-title">
                Cape Town’s Dedicated Family-Owned Grooming Salon
              </h2>
              
              <p className="text-slate-650 text-sm sm:text-base leading-relaxed" id="about-intro-p">
                Founded in 2018 by the Peterson family in Cape Town, Paws & Bubbles was born out of a simple, powerful realization: dogs deserve grooming sessions that are positive, relaxed, and entirely stress-free. For over 8 years, our luxury boutique salon has provided gentle pet styling that prioritizes safety over speed.
              </p>
              
              <p className="text-slate-600 text-sm leading-relaxed">
                We are a dedicated team of passionate dog lovers and certified veterinary-trained pet groomers. Rather than using production-line methods with scary cages or chemical restraints, we provide bespoke, individualized hand-grooming. At Paws & Bubbles, keep your pet’s physical safety and emotional comfort at the center of all we do.
              </p>
            </div>

            {/* High-Level Feature Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2" id="about-features-container">
              
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center">
                  <Award size={18} className="stroke-[2.2]" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">Expert Team</h4>
                  <p className="text-slate-500 text-xs mt-1">Vet-trained groomers for all breed cuts.</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center">
                  <Shield size={18} className="stroke-[2.2]" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">Safe & Clean</h4>
                  <p className="text-slate-500 text-xs mt-1">Sterilized medical tubs after every session.</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center">
                  <Heart size={18} className="stroke-[2.2]" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">Gentle Handling</h4>
                  <p className="text-slate-500 text-xs mt-1">Zero restraints, positive rewards only.</p>
                </div>
              </div>

            </div>

            {/* Fictional Quote Card */}
            <div className="bg-cream-100/60 p-5 rounded-2xl border-l-[4px] border-brand-500 flex flex-col justify-between text-xs" id="about-quote-card">
              <p className="text-slate-700 italic font-medium leading-relaxed">
                "Our promise is humble and absolute: We will groom your dog at their own speed. If they need a break to play, cuddle, or sniff, they get it. Safety and comfort are non-negotiable."
              </p>
              <div className="flex items-center gap-2 mt-3 pt-3 border-t border-cream-200/50">
                <strong className="text-slate-800 text-xs">— Sarah Peterson, Salon Director</strong>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
