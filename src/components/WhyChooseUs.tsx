import { Award, ShieldCheck, HeartHandshake, CalendarDays, CheckCircle } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data';

export default function WhyChooseUs() {
  const getWhyIcon = (iconName: string) => {
    switch (iconName) {
      case 'Award':
        return <Award className="stroke-[2] text-brand-700" size={26} />;
      case 'ShieldCheck':
        return <ShieldCheck className="stroke-[2] text-brand-700" size={26} />;
      case 'HeartHandshake':
        return <HeartHandshake className="stroke-[2] text-brand-700" size={26} />;
      case 'CalendarDays':
        return <CalendarDays className="stroke-[2] text-brand-700" size={26} />;
      default:
        return <Award className="stroke-[2] text-brand-700" size={26} />;
    }
  };

  return (
    <section id="why-us" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative bubbles */}
      <div className="absolute top-[10%] left-[5%] w-16 h-16 rounded-full bg-brand-50/65 animate-float"></div>
      <div className="absolute bottom-[10%] right-[5%] w-24 h-24 rounded-full bg-cream-100/50 animate-float-delayed"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-100 text-xs font-bold text-brand-700">
            <CheckCircle size={13} />
            <span>Why Choose Us</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight" id="why-main-title">
            Crafting Warm Grooming Experiences
          </h2>
          <p className="text-sm sm:text-base text-slate-500 font-sans font-medium">
            We hold ourselves to a stricter standard of pet safety, emotional care, hygiene, and dynamic style accuracy.
          </p>
        </div>

        {/* Feature Cards Grid (4 Columns) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8" id="why-us-grid">
          {WHY_CHOOSE_US.map((card, index) => (
            <div
              key={index}
              className="bg-cream-100/30 border border-cream-205 rounded-3xl p-6 hover:bg-white hover:border-brand-300 hover:shadow-xl hover:scale-[1.03] transition-all duration-300 group flex flex-col justify-start text-left"
              id={`why-card-${index}`}
            >
              {/* Icon container */}
              <div className="w-14 h-14 bg-brand-100 text-brand-700 rounded-2xl flex items-center justify-center mb-6 transition-all group-hover:bg-brand-500 group-hover:text-slate-950">
                {getWhyIcon(card.iconName)}
              </div>

              {/* Title & description */}
              <div className="space-y-2">
                <h3 className="font-display font-extrabold text-slate-900 text-lg group-hover:text-brand-700 transition-colors">
                  {card.title}
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed font-semibold">
                  {card.description}
                </p>
              </div>

            </div>
          ))}
        </div>

        {/* Dynamic Trust Fact ribbon */}
        <div className="mt-16 bg-brand-50 border border-brand-150 p-6 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 max-w-4xl mx-auto text-left">
          <div className="space-y-1">
            <p className="font-display font-bold text-slate-900 text-base">Cape Town's Leading Animal-Welfare Groomers</p>
            <p className="text-xs text-slate-500 font-medium">We work closely with local veterinary practices to ensure all high-health standards are strictly maintained.</p>
          </div>
          <div className="flex gap-4 shrink-0 text-slate-800 text-xs font-black">
            <div className="bg-white border px-4 py-2.5 rounded-xl text-center shadow-xs">
              <span className="block text-brand-600 text-lg font-black leading-none">100%</span>
              <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Cruelty-Free</span>
            </div>
            <div className="bg-white border px-4 py-2.5 rounded-xl text-center shadow-xs">
              <span className="block text-brand-600 text-lg font-black leading-none">2,500+</span>
              <span className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Groomed Pups</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
