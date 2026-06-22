import React, { useState } from 'react';
import { HelpCircle, ChevronDown, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQS } from '../data';

export default function FAQ() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'general' | 'services' | 'health-safety'>('all');

  const handleToggle = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const filteredFaqs = FAQS.filter(faq => {
    if (activeTab === 'all') return true;
    return faq.category === activeTab;
  });

  return (
    <section id="faq" className="py-24 bg-cream-100/20 border-t border-cream-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-100 text-xs font-bold text-brand-700">
            <HelpCircle size={13} />
            <span>Got Questions?</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight" id="faq-main-title">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-slate-500 font-sans font-medium">
            Everything you need to know about preparing your dog for a safe, stress-free grooming day.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center items-center gap-1.5 mb-10" id="faq-category-tabs">
          {[
            { id: 'all', label: 'All FAQs' },
            { id: 'general', label: 'General Care' },
            { id: 'services', label: 'Treatments & Styling' },
            { id: 'health-safety', label: 'Health & Safety' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                setExpandedIndex(null); // Close active so user can re-open safely
              }}
              className={`px-4 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider border cursor-pointer transition-all ${
                activeTab === tab.id
                  ? 'bg-slate-900 border-slate-900 text-white shadow-md'
                  : 'bg-white border-cream-205 text-slate-500 hover:bg-cream-100 hover:text-slate-800'
              }`}
              id={`btn-faq-tab-${tab.id}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Accordions Block */}
        <div className="space-y-4 text-left" id="faq-accordion-group">
          {filteredFaqs.map((faq, index) => {
            const isExpanded = expandedIndex === index;
            return (
              <div
                key={index}
                className="bg-white border border-cream-205 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300"
                id={`faq-item-card-${index}`}
              >
                {/* Trigger Row */}
                <button
                  type="button"
                  onClick={() => handleToggle(index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-slate-950 font-bold text-sm sm:text-base outline-none cursor-pointer focus:bg-slate-50 relative grow text-left"
                  aria-expanded={isExpanded}
                  id={`btn-trigger-faq-${index}`}
                >
                  <span className="pr-4 flex items-center gap-2">
                    <span className="text-brand-500"><Sparkles size={14} className="fill-brand-500" /></span>
                    {faq.question}
                  </span>
                  
                  <span className={`p-1 text-slate-400 border border-slate-100 rounded-lg shrink-0 transition-transform duration-300 ${isExpanded ? 'rotate-180 bg-brand-50 text-brand-600' : 'rotate-0'}`}>
                    <ChevronDown size={18} />
                  </span>
                </button>

                {/* Collapsible content */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden bg-cream-51/30"
                      id={`faq-collapsible-content-${index}`}
                    >
                      <div className="px-6 pb-6 pt-2 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-cream-100">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Call desk notice */}
        <div className="mt-12 text-center text-xs text-slate-500 font-semibold">
          Still have a unique question about your dog's temperament or medical health? <br />
          <a href="#contact" className="text-brand-600 hover:underline font-bold">Contact our friendly salon desk directly</a> or start a rapid conversation via <a href="#home" className="text-green-600 hover:underline font-bold">WhatsApp Chat</a>.
        </div>

      </div>
    </section>
  );
}
