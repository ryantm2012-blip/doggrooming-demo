import React, { useState } from 'react';
import { Camera, Eye, X, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'small' | 'large' | 'puppy' | 'transformation'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [sliderPosition, setSliderPosition] = useState(50); // Before/After slider ratio

  // Filtering logic
  const filteredItems = GALLERY_ITEMS.filter(item => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'transformation') return item.beforeUrl !== undefined;
    return item.category === activeFilter;
  });

  const handleNextLightbox = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
  };

  const handlePrevLightbox = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
  };

  // Drag handler for Before/After slider
  const handleSliderMove = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    const container = e.currentTarget.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const x = clientX - container.left;
    const percentage = Math.max(0, Math.min(100, (x / container.width) * 100));
    setSliderPosition(percentage);
  };

  return (
    <section id="gallery" className="py-24 bg-cream-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-xs font-bold text-brand-700">
            <Camera size={13} />
            <span>Our Proud Transformations</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight" id="gallery-main-title">
            Some of Cape Town's Freshly Groomed Pups
          </h2>
          <p className="text-sm sm:text-base text-slate-500 font-sans font-medium">
            Take a look at the happy smiles, fluffy tails, and neat styling cuts from our real grooming sessions.
          </p>
        </div>

        {/* Filters Panel */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12" id="gallery-filter-panel">
          {[
            { id: 'all', label: 'Show All' },
            { id: 'transformation', label: 'Transformations 🔄' },
            { id: 'small', label: 'Small Breeds' },
            { id: 'large', label: 'Large Breeds' },
            { id: 'puppy', label: 'Puppies 🐾' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id as any)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider border cursor-pointer transition-all ${
                activeFilter === tab.id
                  ? 'bg-brand-500 border-brand-500 text-slate-950 font-bold shadow-lg shadow-brand-100/60'
                  : 'bg-white border-cream-205 text-slate-650 hover:bg-cream-100 hover:text-slate-800'
              }`}
              id={`tab-gal-${tab.id}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Featured Interactive Before/After Card */}
        {activeFilter === 'transformation' || activeFilter === 'all' ? (
          <div className="mb-12 max-w-3xl mx-auto" id="gallery-slider-featured-block">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center mb-4">
              ✨ Interactive Slider: Slide left/right to reveal before-after grooming
            </p>
            <div 
              className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden border-4 border-white shadow-2xl bg-slate-900 select-none cursor-ew-resize"
              onMouseMove={handleSliderMove}
              onTouchMove={handleSliderMove}
              id="before-after-interactive-panel"
            >
              {/* After Image (Full background) */}
              <img 
                src="https://images.unsplash.com/photo-1591946614720-90a587da4a36?q=80&w=1200&auto=format&fit=crop" 
                alt="After style clean fluffy Goldendoodle puppy" 
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                referrerPolicy="no-referrer"
              />
              <span className="absolute bottom-4 right-4 bg-green-500/90 text-white font-bold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full z-10 shadow-md">
                After Grooming
              </span>

              {/* Before Image (Clipping slider) */}
              <div 
                className="absolute inset-y-0 left-0 right-0 overflow-hidden pointer-events-none"
                style={{ width: `${sliderPosition}%` }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?q=80&w=1200&auto=format&fit=crop" 
                  alt="Scruffy wet soapy Goldendoodle puppy in bath container" 
                  className="absolute inset-0 w-full h-full object-cover max-w-none"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-4 left-4 bg-slate-900/95 text-white font-bold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full z-10 shadow-md">
                  Before Wash
                </span>
              </div>

              {/* Central Divider Handle Slider lines */}
              <div 
                className="absolute inset-y-0 w-1 bg-white cursor-ew-resize shadow-md flex items-center justify-center"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="w-8 h-8 rounded-full bg-white text-slate-800 shadow-xl flex items-center justify-center border-2 border-brand-500 text-xs font-bold leading-none select-none pointer-events-none">
                  ↔
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {/* Gallery Image Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          id="gallery-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => {
              // Skip representation of the transformation image inside standard grids if we are in 'transform' tab,
              // or handle normally
              const isTransform = item.beforeUrl !== undefined;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  key={item.id}
                  onClick={() => setLightboxIndex(index)}
                  className="group relative bg-white rounded-3xl overflow-hidden border border-cream-200 aspect-[4/3] shadow-xs cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all"
                  id={`gallery-item-${item.id}`}
                >
                  <img 
                    src={item.url} 
                    alt={item.alt} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-550"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Hover Overlay detail panel */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end text-left">
                    <span className="text-[9px] uppercase font-black text-brand-400 tracking-widest mb-1 shadow-sm flex items-center gap-1">
                      <Sparkles size={10} className="fill-brand-400 text-brand-400" />
                      {item.category === 'large' ? 'Large Breed' : item.category === 'small' ? 'Small Breed' : item.category === 'puppy' ? 'Puppy' : isTransform ? 'Transformation' : 'Breed styling'}
                    </span>
                    <h4 className="font-display font-bold text-white text-base">
                      {item.title || 'Fresh Cut'}
                    </h4>
                    <p className="text-slate-350 text-[10px] mt-1 line-clamp-2">
                      {item.description || 'Gentle treatment and double suds warm wash.'}
                    </p>
                    <div className="mt-3 flex items-center gap-1.5 text-xs text-white bg-brand-500/40 border border-brand-400/30 w-fit px-3 py-1 rounded-full text-[10px] font-bold">
                      <Eye size={12} />
                      <span>Zoom View</span>
                    </div>
                  </div>

                  {/* Transformation double circle badge icon on card */}
                  {isTransform && (
                    <span className="absolute top-4 left-4 bg-brand-500 text-slate-950 font-extrabold text-[10px] uppercase tracking-wider px-3 py-1.5 rounded-full shadow-md">
                      🔄 Transformation
                    </span>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Beautiful Lightbox Modal */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxIndex(null)}
              className="fixed inset-0 bg-slate-950/95 z-50 flex flex-col items-center justify-center p-4"
              id="gallery-lightbox-overlay"
            >
              {/* Close Floating Trigger */}
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-6 right-6 text-slate-300 hover:text-white bg-slate-800/80 p-3 rounded-full hover:scale-105 transition-all z-10 cursor-pointer"
                id="close-lightbox-btn"
              >
                <X size={24} />
              </button>

              {/* Lightbox Main Container Box */}
              <div 
                className="relative max-w-4xl w-full flex flex-col items-center justify-center h-full max-h-[85vh]"
                onClick={(e) => e.stopPropagation()}
                id="lightbox-content-box"
              >
                {/* Arrow Left */}
                <button
                  onClick={handlePrevLightbox}
                  className="absolute left-2 sm:-left-16 bg-slate-800/80 text-white p-3.5 rounded-full hover:bg-slate-700 transition-all cursor-pointer z-10"
                  id="lightbox-arrow-left"
                >
                  <ChevronLeft size={24} />
                </button>

                {/* Primary Photo Wrapper */}
                <div className="w-full bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col sm:flex-row max-h-[500px]">
                  
                  {/* Image section */}
                  <div className="flex-1 aspect-[4/3] bg-slate-950 relative overflow-hidden">
                    <img 
                      src={filteredItems[lightboxIndex].url} 
                      alt={filteredItems[lightboxIndex].alt} 
                      className="w-full h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Metadata Sidebar detail block */}
                  <div className="w-full sm:w-[280px] bg-slate-900 p-6 flex flex-col justify-between text-left border-t sm:border-t-0 sm:border-l border-slate-800">
                    <div className="space-y-4">
                      <span className="text-[9px] uppercase font-black text-brand-400 tracking-wider bg-slate-800/60 px-2 py-1 rounded-full">
                        {filteredItems[lightboxIndex].category} breed care
                      </span>
                      <h3 className="font-display font-bold text-white text-lg">
                        {filteredItems[lightboxIndex].title || 'Fresh Grooming'}
                      </h3>
                      <p className="text-slate-400 text-xs leading-relaxed">
                        {filteredItems[lightboxIndex].description || 'Double warm-water wash, luxury massage, standard trim and nail filing.'}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-800 text-[10px] text-slate-500 font-semibold space-y-1">
                      <p>✓ Done at our Cape Town salon</p>
                      <p>✓ Lavender stress-free hygiene wash</p>
                      <p className="text-slate-400 mt-2">Showing {lightboxIndex + 1} of {filteredItems.length}</p>
                    </div>
                  </div>

                </div>

                {/* Arrow Right */}
                <button
                  onClick={handleNextLightbox}
                  className="absolute right-2 sm:-right-16 bg-slate-800/80 text-white p-3.5 rounded-full hover:bg-slate-700 transition-all cursor-pointer z-10"
                  id="lightbox-arrow-right"
                >
                  <ChevronRight size={24} />
                </button>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
