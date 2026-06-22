import React, { useState } from 'react';
import { Scissors, Bath, Compass, Sparkles, Baby, Wind, Check, ChevronRight, AlertCircle } from 'lucide-react';
import { SERVICES } from '../data';
import { GroomingService } from '../types';

interface ServicesProps {
  onSelectService: (serviceId: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'grooming' | 'care' | 'specialty'>('all');

  const filteredServices = SERVICES.filter(service => {
    if (activeCategory === 'all') return true;
    return service.category === activeCategory;
  });

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Scissors':
        return <Scissors size={20} className="w-5 h-5" />;
      case 'ShowerHead':
        return <Bath size={20} className="w-5 h-5" />;
      case 'Compass':
        return <Compass size={20} className="w-5 h-5" />;
      case 'Sparkles':
        return <Sparkles size={20} className="w-5 h-5" />;
      case 'Baby':
        return <Baby size={20} className="w-5 h-5" />;
      case 'Wind':
        return <Wind size={20} className="w-5 h-5" />;
      default:
        return <Scissors size={20} className="w-5 h-5" />;
    }
  };

  return (
    <section id="services" className="py-24 bg-cream-100/30 border-y border-cream-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-100 text-xs font-bold text-brand-700">
            <Scissors size={12} />
            <span>Our Menu</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight" id="services-main-title">
            Gentle, Professional Grooming For Your Dog
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-sans font-medium">
            Explore our curated selection of styling packages and therapy solutions. Every session is designed around stress-free schedules with warm care.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12" id="services-category-tabs">
          {[
            { id: 'all', label: 'All Services' },
            { id: 'grooming', label: 'Styling & Washes' },
            { id: 'care', label: 'Essential Hygiene' },
            { id: 'specialty', label: 'Specialty Care' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id as any)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider border cursor-pointer transition-all ${
                activeCategory === tab.id
                  ? 'bg-brand-500 border-brand-500 text-slate-950 font-bold shadow-lg shadow-brand-100/60'
                  : 'bg-white border-cream-200 text-slate-600 hover:bg-cream-100 hover:text-slate-800'
              }`}
              id={`tab-service-${tab.id}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="services-grid">
          {filteredServices.map(service => (
            <div
              key={service.id}
              className="bg-white rounded-3xl border border-cream-200 p-6 flex flex-col justify-between shadow-xs hover:shadow-xl hover:scale-[1.02] transform transition-all duration-300 relative group"
              id={`service-card-${service.id}`}
            >
              {/* Top Accent Icon & Badging */}
              <div className="flex items-start justify-between mb-6">
                <div className="p-3.5 rounded-2xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-500 group-hover:text-slate-900">
                  {getServiceIcon(service.icon)}
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase font-extrabold tracking-widest text-[#a48443] bg-cream-100 px-2.5 py-1 rounded-full block">
                    {service.category === 'grooming' ? 'Groom / Wash' : service.category === 'care' ? 'Hygiene' : 'Specialty'}
                  </span>
                  <span className="text-[10px] text-slate-400 font-semibold block mt-1.5 flex items-center justify-end gap-1">
                    ⏱ {service.duration}
                  </span>
                </div>
              </div>

              {/* Title & Description */}
              <div className="space-y-4 flex-1">
                <div>
                  <h3 className="font-display font-bold text-slate-900 text-xl group-hover:text-brand-800 transition-colors">
                    {service.name}
                  </h3>
                  <div className="flex items-baseline mt-1 gap-1">
                    <span className="text-slate-400 text-xs font-semibold">Starting from</span>
                    <strong className="text-slate-900 font-display text-xl font-extrabold">R{service.startingPrice}</strong>
                  </div>
                </div>

                <p className="text-slate-500 text-xs leading-relaxed font-medium">
                  {service.description}
                </p>

                {/* Benefits Checkmarks */}
                <ul className="space-y-2 pt-2 border-t border-cream-100">
                  {service.features.slice(0, 3).map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-[11px] font-semibold text-slate-800">
                      <span className="w-4 h-4 bg-green-50 text-green-600 rounded-full flex items-center justify-center text-[10px]">
                        ✓
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                  {service.features.length > 3 && (
                    <li className="text-[10px] font-bold text-brand-600 italic">
                      + Includes {service.features.length - 3} other hygiene steps
                    </li>
                  )}
                </ul>
              </div>

              {/* Card Footer CTA */}
              <div className="pt-6 mt-6 border-t border-cream-100 flex items-center justify-between">
                <button
                  onClick={() => onSelectService(service.id)}
                  className="bg-brand-500 group-hover:bg-brand-600 text-slate-950 font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-xl transition-all w-full flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer shadow-md shadow-brand-100/50"
                  id={`btn-service-buy-${service.id}`}
                >
                  Book This Service
                  <ChevronRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Helpful pricing small note */}
        <div className="mt-12 bg-cream-100/60 p-4 rounded-2xl flex items-start gap-3 max-w-2xl mx-auto border border-cream-200">
          <AlertCircle size={18} className="text-cream-600 shrink-0 mt-0.5" />
          <p className="text-[11px] text-slate-600 leading-relaxed font-semibold">
            Pricing estimate guides are designed for standard breeds. Dynamic variations apply at check-in depending on coat severity, matting density, and custom-scissored detail styles. All our treatments use hypoallergenic ingredients safe for sensitive skin.
          </p>
        </div>

      </div>
    </section>
  );
}
