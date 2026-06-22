import { Star, Quote, MessageSquare } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background sand curve */}
      <div className="absolute left-0 bottom-0 right-0 h-48 bg-cream-100/30 -skew-y-2 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-xs font-bold text-brand-700">
            <MessageSquare size={13} />
            <span>Customer Testimonials</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight" id="testimonials-main-title">
            Loved By Cape Town Dogs & Their Humans
          </h2>
          <p className="text-sm sm:text-base text-slate-500 font-sans font-medium">
            Hear from our wonderful community of pet parents who trust our safe, gentle grooming salon.
          </p>
        </div>

        {/* Testimonials Grid (2x2) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8" id="testimonials-grid">
          {TESTIMONIALS.map(testimonial => (
            <div
              key={testimonial.id}
              className="bg-cream-50/40 border border-cream-205 rounded-3xl p-8 relative flex flex-col justify-between hover:bg-white hover:border-brand-200 hover:shadow-xl hover:scale-[1.01] transition-all duration-300"
              id={`testimonial-card-${testimonial.id}`}
            >
              {/* Giant quote decorator */}
              <span className="absolute top-4 right-6 text-cream-200 opacity-60">
                <Quote size={56} className="rotate-180 fill-current" />
              </span>

              {/* Review Text */}
              <div className="space-y-4 relative z-10 text-left">
                {/* 5 Star Rating */}
                <div className="flex gap-1" id={`stars-${testimonial.id}`}>
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} size={15} className="fill-brand-500 stroke-brand-500 text-brand-500" />
                  ))}
                </div>

                <p className="text-slate-650 text-xs sm:text-sm leading-relaxed font-semibold">
                  "{testimonial.review}"
                </p>
              </div>

              {/* Author & Dog details */}
              <div className="flex items-center gap-4 pt-6 mt-6 border-t border-cream-200/50 text-left relative z-10">
                {/* Profile Pic of Client / Avatar */}
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-md bg-slate-100 shrink-0">
                  <img
                    src={testimonial.avatarUrl}
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div>
                  <h4 className="font-display font-black text-slate-900 text-sm">{testimonial.name}</h4>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-semibold text-slate-500 mt-0.5">
                    <span>Parent to <strong className="text-brand-700">{testimonial.dogName}</strong></span>
                    <span className="text-slate-300">•</span>
                    <span className="text-cream-500 bg-cream-100 px-2 py-0.5 rounded-full text-[9px] uppercase font-bold">{testimonial.dogBreed}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 block mt-1">Reviewed: {testimonial.date}</span>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Average Google rating overview ribbon */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-6 text-center text-slate-800 text-xs font-black bg-cream-100/50 p-6 rounded-3xl max-w-lg mx-auto border border-cream-200">
          <span className="text-3xl">⭐ 4.9</span>
          <div className="text-left space-y-0.5">
            <p className="font-bold text-slate-900 text-sm">Average Google Business Rating</p>
            <p className="text-slate-500 text-xs font-semibold">Based on 180+ verified local guest evaluations in SA</p>
          </div>
        </div>

      </div>
    </section>
  );
}
