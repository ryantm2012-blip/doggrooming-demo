import React, { useState } from 'react';
import { X, Calendar, User, Phone, Mail, Check, AlertCircle, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES } from '../data';
import { BookingDetails } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedServiceId?: string;
}

export default function BookingModal({ isOpen, onClose, preSelectedServiceId }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<BookingDetails>>({
    serviceId: preSelectedServiceId || SERVICES[0].id,
    dogName: '',
    dogBreed: '',
    dogSize: 'medium',
    ownerName: '',
    ownerPhone: '',
    ownerEmail: '',
    preferredDate: '',
    preferredTimeSlot: 'morning',
    specialNotes: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [ticketNumber, setTicketNumber] = useState('');

  // Handle service pre-selection update if initial props change
  React.useEffect(() => {
    if (preSelectedServiceId) {
      setFormData(prev => ({ ...prev, serviceId: preSelectedServiceId }));
    }
  }, [preSelectedServiceId]);

  const selectedService = SERVICES.find(s => s.id === formData.serviceId) || SERVICES[0];

  // Logic to calculate exact estimate based on dog size
  // Small: base price, Medium: +R50, Large: +R120, Giant: +R200, except for nails/ear which has flat rates!
  const calculateEstimatedPrice = () => {
    const base = selectedService.startingPrice;
    if (selectedService.id === 'nail-trim' || selectedService.id === 'ear-cleaning') {
      return base; // flat rate
    }
    switch (formData.dogSize) {
      case 'small':
        return base;
      case 'medium':
        return base + 50;
      case 'large':
        return base + 120;
      case 'giant':
        return base + 220;
      default:
        return base;
    }
  };

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.dogName?.trim()) newErrors.dogName = "Dog's name is required";
    if (!formData.dogBreed?.trim()) newErrors.dogBreed = "Breed is required (e.g. Maltese, Lab)";
    if (!formData.preferredDate) newErrors.preferredDate = "Please choose a booking date";
    
    // Check if selected date is in the past
    if (formData.preferredDate) {
      const selectedDate = new Date(formData.preferredDate);
      const today = new Date();
      today.setHours(0,0,0,0);
      if (selectedDate < today) {
        newErrors.preferredDate = "Grooming date cannot be in the past";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.ownerName?.trim()) newErrors.ownerName = "Your name is required";
    if (!formData.ownerPhone?.trim()) newErrors.ownerPhone = "Phone number is required";
    if (!formData.ownerEmail?.trim()) {
      newErrors.ownerEmail = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.ownerEmail)) {
      newErrors.ownerEmail = "Please enter a valid email address";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep1()) {
      setStep(2);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep2()) return;

    setLoading(true);

    // Simulate sending high-fidelity booking down to our fictional database
    setTimeout(() => {
      const randomTicket = 'PB-' + Math.floor(100000 + Math.random() * 900000);
      setTicketNumber(randomTicket);
      setLoading(false);
      setStep(3);
    }, 1500);
  };

  const resetAndClose = () => {
    setStep(1);
    setFormData({
      serviceId: SERVICES[0].id,
      dogName: '',
      dogBreed: '',
      dogSize: 'medium',
      ownerName: '',
      ownerPhone: '',
      ownerEmail: '',
      preferredDate: '',
      preferredTimeSlot: 'morning',
      specialNotes: ''
    });
    setErrors({});
    onClose();
  };

  const handleShareToWhatsApp = () => {
    const msg = `Hi Paws & Bubbles! My name is ${formData.ownerName}. I would like to confirm my grooming reservation:\n\n` +
      `🎟️ Reference: ${ticketNumber}\n` +
      `🐶 Pet: ${formData.dogName} (${formData.dogBreed}, ${formData.dogSize} size)\n` +
      `✂️ Service: ${selectedService.name}\n` +
      `🗓️ Date: ${formData.preferredDate} (${formData.preferredTimeSlot === 'morning' ? 'Morning 8am - 12pm' : 'Afternoon 1pm - 5pm'})\n` +
      `💰 Est. Price: R${calculateEstimatedPrice()}\n\n` +
      `Please let me know if these details are confirmed! Thank you.`;
    
    window.open(`https://wa.me/27712345678?text=${encodeURIComponent(msg)}`, '_blank');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm" id="booking-modal-overlay">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden border border-cream-100 flex flex-col relative"
        id="booking-modal-card"
      >
        {/* Close Button */}
        <button
          onClick={resetAndClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-2 rounded-full hover:bg-slate-50 transition-all z-10 cursor-pointer"
          id="close-booking-modal-btn"
        >
          <X size={20} />
        </button>

        {/* Header Ribbon */}
        <div className="bg-brand-50 p-6 border-b border-cream-200/50 flex items-center gap-3">
          <div className="bg-brand-500 text-white p-3 rounded-2xl">
            <Calendar size={22} className="stroke-[2.2]" />
          </div>
          <div>
            <h3 className="font-display text-xl font-bold text-slate-900">Book Grooming Session</h3>
            <p className="text-sm text-slate-500">Cape Town's Stress-free Grooming Sanctuary</p>
          </div>
        </div>

        {/* Step Indicators */}
        {step < 3 && (
          <div className="bg-cream-100/50 px-8 py-3 flex items-center justify-start gap-4 border-b border-cream-200/30 text-xs">
            <span className={`flex items-center gap-2 font-medium ${step === 1 ? 'text-brand-600' : 'text-slate-400'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center border font-bold ${step === 1 ? 'border-brand-600 bg-brand-50' : 'border-slate-300'}`}>1</span>
              Pet & Schedule
            </span>
            <span className="h-px w-8 bg-cream-300"></span>
            <span className={`flex items-center gap-2 font-medium ${step === 2 ? 'text-brand-600' : 'text-slate-400'}`}>
              <span className={`w-5 h-5 rounded-full flex items-center justify-center border font-bold ${step === 2 ? 'border-brand-600 bg-brand-50' : 'border-slate-300'}`}>2</span>
              Contact Details
            </span>
          </div>
        )}

        <div className="p-8 flex-1 overflow-y-auto">
          {step === 1 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              {/* Service & Scale Picker */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">Select Treatment</label>
                  <select
                    value={formData.serviceId}
                    onChange={(e) => setFormData({ ...formData, serviceId: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-250 rounded-xl px-4 py-3 text-sm text-slate-800 font-medium focus:ring-2 focus:ring-brand-400 focus:outline-none"
                    id="booking-service-select"
                  >
                    {SERVICES.map(s => (
                      <option key={s.id} value={s.id}>{s.name} (Starts R{s.startingPrice})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">My Dog Size</label>
                  <div className="grid grid-cols-4 gap-1.5" id="dog-size-selection-grid">
                    {(['small', 'medium', 'large', 'giant'] as const).map(size => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setFormData({ ...formData, dogSize: size })}
                        className={`py-3 text-center rounded-xl text-xs font-semibold capitalize border transition-all cursor-pointer ${
                          formData.dogSize === size
                            ? 'bg-brand-500 border-brand-500 text-slate-950 font-bold shadow-md shadow-brand-100'
                            : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-800'
                        }`}
                        id={`btn-size-${size}`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Dog Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">Dog's Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Barney"
                    value={formData.dogName}
                    onChange={(e) => {
                      setFormData({ ...formData, dogName: e.target.value });
                      if (errors.dogName) setErrors({ ...errors, dogName: '' });
                    }}
                    className={`w-full bg-slate-50 border rounded-xl px-4 py-3 text-sm placeholder-slate-400 focus:ring-2 focus:ring-brand-400 focus:outline-none focus:bg-white transition-all ${
                      errors.dogName ? 'border-red-400' : 'border-slate-200'
                    }`}
                    id="booking-dogname-input"
                  />
                  {errors.dogName && (
                    <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.dogName}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">Dog's Breed</label>
                  <input
                    type="text"
                    placeholder="e.g. Cocker Spaniel, Poodle"
                    value={formData.dogBreed}
                    onChange={(e) => {
                      setFormData({ ...formData, dogBreed: e.target.value });
                      if (errors.dogBreed) setErrors({ ...errors, dogBreed: '' });
                    }}
                    className={`w-full bg-slate-50 border rounded-xl px-4 py-3 text-sm placeholder-slate-400 focus:ring-2 focus:ring-brand-400 focus:outline-none focus:bg-white transition-all ${
                      errors.dogBreed ? 'border-red-400' : 'border-slate-200'
                    }`}
                    id="booking-dogbreed-input"
                  />
                  {errors.dogBreed && (
                    <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.dogBreed}
                    </p>
                  )}
                </div>
              </div>

              {/* Date and Time preference */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">Preferred Date</label>
                  <input
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => {
                      setFormData({ ...formData, preferredDate: e.target.value });
                      if (errors.preferredDate) setErrors({ ...errors, preferredDate: '' });
                    }}
                    className={`w-full bg-slate-50 border rounded-xl px-4 py-3 text-sm text-slate-700 font-medium focus:ring-2 focus:ring-brand-400 focus:outline-none focus:bg-white transition-all ${
                      errors.preferredDate ? 'border-red-400' : 'border-slate-200'
                    }`}
                    id="booking-date-input"
                  />
                  {errors.preferredDate && (
                    <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.preferredDate}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">Preferred Time Segment</label>
                  <div className="grid grid-cols-2 gap-2" id="booking-timeslot-group">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, preferredTimeSlot: 'morning' })}
                      className={`py-3 text-center rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        formData.preferredTimeSlot === 'morning'
                          ? 'bg-slate-900 border-slate-900 text-white shadow-md'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-850'
                      }`}
                      id="btn-time-morning"
                    >
                      ☀ Morning (8am - 12pm)
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, preferredTimeSlot: 'afternoon' })}
                      className={`py-3 text-center rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        formData.preferredTimeSlot === 'afternoon'
                          ? 'bg-slate-900 border-slate-900 text-white shadow-md'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-850'
                      }`}
                      id="btn-time-afternoon"
                    >
                      🌙 Afternoon (1pm - 5pm)
                    </button>
                  </div>
                </div>
              </div>

              {/* Estimate Breakdown summary */}
              <div className="bg-cream-100 p-4 rounded-2xl flex items-center justify-between border border-cream-200/50">
                <div className="text-slate-600 text-xs space-y-1">
                  <p className="font-semibold text-slate-700 uppercase tracking-wider">Dynamic Pricing Summary</p>
                  <p>Treatment Base: R{selectedService.startingPrice}</p>
                  {selectedService.id !== 'nail-trim' && selectedService.id !== 'ear-cleaning' && (
                    <p>Size adjustment ({formData.dogSize}): {formData.dogSize === 'small' ? 'None (Inc. Base)' : formData.dogSize === 'medium' ? '+R50' : formData.dogSize === 'large' ? '+R120' : '+R220'}</p>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Est. Price</p>
                  <p className="font-display text-2xl font-bold text-brand-700">R{calculateEstimatedPrice()}</p>
                </div>
              </div>

              {/* Button */}
              <div className="flex justify-end pt-4">
                <button
                  type="button"
                  onClick={handleNext}
                  className="bg-brand-500 hover:bg-brand-600 text-slate-950 font-bold px-8 py-3.5 rounded-xl text-sm transition-all shadow-lg shadow-brand-100/50 hover:shadow-brand-200/60 flex items-center gap-2 cursor-pointer"
                  id="booking-step1-next"
                >
                  Continue to Contact Details
                </button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.form onSubmit={handleSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              {/* Owner Info */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">Pet Owner Full Name</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                    <User size={16} />
                  </span>
                  <input
                    type="text"
                    placeholder="e.g. Liam Nkosi"
                    value={formData.ownerName}
                    onChange={(e) => {
                      setFormData({ ...formData, ownerName: e.target.value });
                      if (errors.ownerName) setErrors({ ...errors, ownerName: '' });
                    }}
                    className={`w-full bg-slate-50 border rounded-xl pl-10 pr-4 py-3 text-sm placeholder-slate-400 focus:ring-2 focus:ring-brand-400 focus:outline-none focus:bg-white transition-all ${
                      errors.ownerName ? 'border-red-400' : 'border-slate-200'
                    }`}
                    id="booking-ownername-input"
                  />
                </div>
                {errors.ownerName && (
                  <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.ownerName}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">Mobile Number (WhatsApp Preferred)</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                      <Phone size={16} />
                    </span>
                    <input
                      type="tel"
                      placeholder="e.g. 071 234 5678"
                      value={formData.ownerPhone}
                      onChange={(e) => {
                        setFormData({ ...formData, ownerPhone: e.target.value });
                        if (errors.ownerPhone) setErrors({ ...errors, ownerPhone: '' });
                      }}
                      className={`w-full bg-slate-50 border rounded-xl pl-10 pr-4 py-3 text-sm placeholder-slate-400 focus:ring-2 focus:ring-brand-400 focus:outline-none focus:bg-white transition-all ${
                        errors.ownerPhone ? 'border-red-400' : 'border-slate-200'
                      }`}
                      id="booking-ownerphone-input"
                    />
                  </div>
                  {errors.ownerPhone && (
                    <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.ownerPhone}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">Email Address</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-400">
                      <Mail size={16} />
                    </span>
                    <input
                      type="email"
                      placeholder="e.g. liam@gmail.com"
                      value={formData.ownerEmail}
                      onChange={(e) => {
                        setFormData({ ...formData, ownerEmail: e.target.value });
                        if (errors.ownerEmail) setErrors({ ...errors, ownerEmail: '' });
                      }}
                      className={`w-full bg-slate-50 border rounded-xl pl-10 pr-4 py-3 text-sm placeholder-slate-400 focus:ring-2 focus:ring-brand-400 focus:outline-none focus:bg-white transition-all ${
                        errors.ownerEmail ? 'border-red-400' : 'border-slate-200'
                      }`}
                      id="booking-owneremail-input"
                    />
                  </div>
                  {errors.ownerEmail && (
                    <p className="text-red-500 text-xs mt-1.5 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.ownerEmail}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wider mb-2">Special Care Instructions (Optional)</label>
                <textarea
                  placeholder="e.g. Nervous around loud metal shears, skin allergies, needs extra warm water, or has painful hips..."
                  rows={3}
                  value={formData.specialNotes}
                  onChange={(e) => setFormData({ ...formData, specialNotes: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm placeholder-slate-400 focus:ring-2 focus:ring-brand-400 focus:outline-none focus:bg-white transition-all"
                  id="booking-notes-input"
                ></textarea>
              </div>

              {/* Submitting Buttons */}
              <div className="flex items-center justify-between border-t border-slate-100 pt-6">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-slate-500 hover:text-slate-800 text-sm font-semibold transition-all cursor-pointer"
                  id="booking-step2-back"
                >
                  Back to Step 1
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-slate-950 font-bold px-8 py-3.5 rounded-xl text-sm transition-all shadow-lg shadow-brand-100/50 hover:shadow-brand-200/60 flex items-center gap-2 cursor-pointer"
                  id="booking-step2-submit"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-5 w-5 text-slate-950" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Securing Slot...
                    </span>
                  ) : (
                    'Confirm Online Appointment'
                  )}
                </button>
              </div>
            </motion.form>
          )}

          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-6 space-y-6"
            >
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                <Check size={32} className="stroke-[3]" />
              </div>

              <div className="space-y-2">
                <h4 className="font-display text-2xl font-bold text-slate-900 flex items-center justify-center gap-1.5">
                  Tail is Wagging! <Sparkles size={20} className="text-brand-500 fill-brand-300" />
                </h4>
                <p className="text-slate-500 text-sm max-w-md mx-auto">
                  We have received your request, <strong>{formData.ownerName}</strong>! Our Cape Town boutique grooming desk will confirm your slot within 30 minutes.
                </p>
              </div>

              {/* Ticket details */}
              <div className="bg-cream-100/80 border border-brand-200 p-6 rounded-2xl max-w-sm mx-auto shadow-inner text-left space-y-3 font-sans text-xs relative overflow-hidden">
                <span className="absolute -right-3 -bottom-3 text-brand-100 opacity-60">
                  <svg className="w-24 h-24 stroke-current fill-none" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" strokeWidth="1" />
                  </svg>
                </span>

                <div className="flex justify-between border-b border-cream-200 pb-2">
                  <span className="text-slate-400 uppercase tracking-widest font-semibold text-[9px]">Reference Code</span>
                  <span className="font-mono font-bold text-brand-700 text-sm">{ticketNumber}</span>
                </div>

                <div className="space-y-1.5 text-slate-700">
                  <p>🐶 <strong>Pet:</strong> {formData.dogName} ({formData.dogBreed} - <span className="capitalize">{formData.dogSize}</span>)</p>
                  <p>✂️ <strong>Service:</strong> {selectedService.name}</p>
                  <p>🗓️ <strong>Timeslot:</strong> {formData.preferredDate} ({formData.preferredTimeSlot === 'morning' ? 'Morning' : 'Afternoon'})</p>
                  <p className="border-t border-cream-200/50 pt-2 text-slate-800 text-xs font-semibold flex justify-between">
                    <span>Est. Price:</span>
                    <span className="text-brand-800">R{calculateEstimatedPrice()}</span>
                  </p>
                </div>
              </div>

              <p className="text-slate-400 text-[10px] max-w-xs mx-auto italic">
                *Payment is processed at the salon in Cape Town (card, cash, or SnapScan accepted).
              </p>

              {/* Success Actions */}
              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
                <button
                  type="button"
                  onClick={handleShareToWhatsApp}
                  className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-3 rounded-xl text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md active:scale-95"
                  id="share-booking-to-wa"
                >
                  🚀 Confirm on WhatsApp
                </button>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold px-6 py-3 rounded-xl text-xs transition-all cursor-pointer"
                  id="close-booking-success-btn"
                >
                  Done, back to Home
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
