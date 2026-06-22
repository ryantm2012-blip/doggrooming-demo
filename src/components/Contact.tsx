import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, AlertCircle, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    breed: '',
    message: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Mobile number is required';
    if (!formData.message.trim()) newErrors.message = 'Message body is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate sending high quality contact message to salon database
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', phone: '', breed: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden">
      {/* Background circle blobs */}
      <div className="absolute top-[20%] right-[10%] w-72 h-72 bg-brand-50 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[10%] left-[5%] w-60 h-60 bg-cream-100/50 rounded-full blur-2xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-brand-100 text-xs font-bold text-brand-700">
            <Mail size={13} />
            <span>Connect with Us</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight" id="contact-main-title">
            Visit Our Cape Town Boutique Salon
          </h2>
          <p className="text-sm sm:text-base text-slate-500 font-sans font-medium">
            We are nestled in the heart of Constantia. Send our grooming desk a note, give us a ring, or drive by!
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12" id="contact-outer-block">
          
          {/* Info Panels (Left side) */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between" id="contact-info-panel-left">
            
            {/* Quick Contacts details */}
            <div className="space-y-6 text-left">
              <h3 className="font-display text-2xl font-bold text-slate-900">Salon Contact Details</h3>
              <p className="text-slate-500 text-xs sm:text-sm font-medium">Feel free to reach out. We usually reply to emails and contact requests within 1 hours during trade business time.</p>

              <div className="space-y-4 pt-2">
                {/* Map location */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Address</h4>
                    <p className="text-slate-500 text-xs font-semibold mt-1">
                      42 Constantia Main Road, Constantia, Cape Town, 7806, South Africa
                    </p>
                  </div>
                </div>

                {/* Ring phone */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Phone size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Phone Phone</h4>
                    <p className="text-slate-500 text-xs font-semibold mt-1 hover:text-brand-700 transition-colors">
                      <a href="tel:+27217894567">+27 (0) 21 789 4567</a>
                    </p>
                  </div>
                </div>

                {/* Email hello */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Email Address</h4>
                    <p className="text-slate-500 text-xs font-semibold mt-1 hover:text-brand-700 transition-colors">
                      <a href="mailto:hello@pawsandbubbles.co.za">hello@pawsandbubbles.co.za</a>
                    </p>
                  </div>
                </div>

                {/* Hours table */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-100 text-brand-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Clock size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider">Grooming Hours</h4>
                    <p className="text-slate-550 text-xs font-medium mt-1">
                      Monday – Saturday: 08:00 – 17:00 <br />
                      Sundays & SA Public Holidays: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Embedded Frame */}
            <div className="bg-cream-100/50 p-3 rounded-3xl border border-cream-205 flex flex-col overflow-hidden" id="google-maps-frame-container">
              <div className="relative w-full aspect-[16/10] bg-slate-150 rounded-2xl overflow-hidden shadow-inner font-sans text-xs">
                {/* Standard Google maps center in Constantia */}
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13221.721447669286!2d18.435345791334062!3d-34.02001550978921!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1dcc42dc3d702e5b%3A0xe104ff47cbd4a7a8!2sConstantia%2C%20Cape%20Town!5e0!3m2!1sen!2sza!4v1780000000000!5m2!1sen!2sza"
                  width="100%"
                  height="100%"
                  className="border-0 opacity-90 hover:opacity-100 transition-opacity"
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  title="Paws & Bubbles Constantia Map location"
                ></iframe>
              </div>
              <div className="p-2 pt-3 flex justify-between items-center text-xs">
                <span className="text-slate-500 font-semibold italic">📍 Nestled near Constantia Village</span>
                <a 
                  href="https://maps.google.com/?q=Constantia,Cape+Town" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-brand-700 hover:underline font-bold text-[11px] block text-right"
                  id="directions-link"
                >
                  Direct directions ↗
                </a>
              </div>
            </div>

          </div>

          {/* Contact Form card (Right side) */}
          <div className="lg:col-span-7 bg-cream-50/50 border border-cream-205 rounded-[32px] p-8 md:p-10 text-left relative" id="contact-form-container-right">
            
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form 
                  key="contact-form"
                  onSubmit={handleSubmit} 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="space-y-1">
                    <h3 className="font-display text-2xl font-bold text-slate-900">Send an Online Inquiry</h3>
                    <p className="text-xs text-slate-500 font-medium">Have a specific request? Drop us a line and our manager will consult you shortly.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">My Full Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Sipho Nkosi"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: '' });
                        }}
                        className={`w-full bg-white border rounded-xl px-4 py-3 text-xs sm:text-sm placeholder-slate-400 focus:ring-2 focus:ring-brand-400 focus:outline-none transition-all ${
                          errors.name ? 'border-red-400' : 'border-slate-200'
                        }`}
                        id="contact-name-input"
                      />
                      {errors.name && (
                        <p className="text-red-500 text-[10px] mt-1 flex items-center gap-1">
                          <AlertCircle size={10} /> {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">Email Address</label>
                      <input
                        type="email"
                        placeholder="e.g. sipho@gmail.com"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: '' });
                        }}
                        className={`w-full bg-white border rounded-xl px-4 py-3 text-xs sm:text-sm placeholder-slate-400 focus:ring-2 focus:ring-brand-400 focus:outline-none transition-all ${
                          errors.email ? 'border-red-400' : 'border-slate-200'
                        }`}
                        id="contact-email-input"
                      />
                      {errors.email && (
                        <p className="text-red-500 text-[10px] mt-1 flex items-center gap-1">
                          <AlertCircle size={10} /> {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">Mobile Phone</label>
                      <input
                        type="tel"
                        placeholder="e.g. 082 123 4567"
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData({ ...formData, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: '' });
                        }}
                        className={`w-full bg-white border rounded-xl px-4 py-3 text-xs sm:text-sm placeholder-slate-400 focus:ring-2 focus:ring-brand-400 focus:outline-none transition-all ${
                          errors.phone ? 'border-red-400' : 'border-slate-200'
                        }`}
                        id="contact-phone-input"
                      />
                      {errors.phone && (
                        <p className="text-red-500 text-[10px] mt-1 flex items-center gap-1">
                          <AlertCircle size={10} /> {errors.phone}
                        </p>
                      )}
                    </div>

                    {/* Pet Breed size */}
                    <div>
                      <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">Pet Breed (Optional)</label>
                      <input
                        type="text"
                        placeholder="e.g. Beagle, Pug"
                        value={formData.breed}
                        onChange={(e) => setFormData({ ...formData, breed: e.target.value })}
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm placeholder-slate-400 focus:ring-2 focus:ring-brand-400 focus:outline-none transition-all"
                        id="contact-breed-input"
                      />
                    </div>
                  </div>

                  {/* Message body */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">My Message</label>
                    <textarea
                      placeholder="Hi Paws & Bubbles! I would like to get a pricing estimate for my very thick-coated Golden Doodle..."
                      rows={5}
                      value={formData.message}
                      onChange={(e) => {
                        setFormData({ ...formData, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: '' });
                      }}
                      className={`w-full bg-white border rounded-xl px-4 py-3 text-xs sm:text-sm placeholder-slate-400 focus:ring-2 focus:ring-brand-400 focus:outline-none transition-all ${
                        errors.message ? 'border-red-400' : 'border-slate-200'
                      }`}
                      id="contact-message-body"
                    ></textarea>
                    {errors.message && (
                      <p className="text-red-500 text-[10px] mt-1 flex items-center gap-1">
                        <AlertCircle size={10} /> {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit buttons */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-slate-950 font-bold px-8 py-4 rounded-xl text-xs sm:text-sm transition-all shadow-md shadow-brand-100 flex items-center justify-center gap-2 cursor-pointer w-full"
                      id="contact-submit-btn"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin h-5 w-5 text-slate-950" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Delivering message...
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          Send Message Request
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="success-form"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12 space-y-6 flex flex-col justify-center items-center h-full min-h-[400px]"
                  id="contact-success-box"
                >
                  <div className="w-16 h-16 bg-green-150 text-green-600 rounded-full flex items-center justify-center mb-2 animate-bounce">
                    <CheckCircle size={36} className="stroke-[2.5]" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-extrabold text-slate-900 flex items-center justify-center gap-1.5">
                      Message Delivered! <Sparkles size={20} className="text-brand-500 fill-brand-300" />
                    </h3>
                    <p className="text-slate-500 text-xs sm:text-sm max-w-sm mx-auto leading-relaxed">
                      Thank you! We have logged your request. Our Constantia grooming team will review your message details and phone or email you back back very shortly.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="bg-slate-150 hover:bg-slate-200 text-slate-800 font-bold px-6 py-2.5 rounded-lg text-xs tracking-wider uppercase transition-all cursor-pointer"
                    id="reset-contact-form"
                  >
                    Send Another Note
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

        </div>
      </div>
    </section>
  );
}
