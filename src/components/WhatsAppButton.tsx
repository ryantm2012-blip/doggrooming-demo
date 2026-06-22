import React, { useState, useEffect } from 'react';
import { MessageCircle, X, Send, PawPrint } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    // Show a gentle notification bubble after 5 seconds
    const timer = setTimeout(() => {
      setShowNotification(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    // Encode message for WhatsApp link
    const encodedMessage = encodeURIComponent(message);
    const phoneNumber = '27712345678'; // Simulated South African number for Paws & Bubbles
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setMessage('');
    setIsOpen(false);
  };

  const notifyUserOfQuickPrompt = (txt: string) => {
    setMessage(txt);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none" id="whatsapp-widget-container">
      {/* Alert Bubble */}
      <AnimatePresence>
        {showNotification && !isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="pointer-events-auto mb-3 max-w-xs bg-white rounded-2xl p-4 shadow-xl border border-cream-200 text-sm flex items-start gap-3 relative mr-2"
          >
            <button
              onClick={() => setShowNotification(false)}
              className="absolute top-2 right-2 text-slate-400 hover:text-slate-600 transition-colors"
              id="close-whatsapp-notif"
            >
              <X size={14} />
            </button>
            <div className="bg-brand-100 p-2 rounded-full self-start text-brand-600 mt-1">
              <PawPrint size={16} />
            </div>
            <div>
              <p className="font-semibold text-slate-800">Paws & Bubbles Cape Town</p>
              <p className="text-slate-500 text-xs mt-0.5">Hey there! 👋 Need to book a grooming slot for your pup? Chat with us directly!</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main WhatsApp Interactive Box */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="pointer-events-auto mb-3 w-[340px] bg-slate-900 text-white rounded-2xl shadow-2xl border border-slate-700 overflow-hidden mr-2"
            id="whatsapp-chatbox"
          >
            {/* Header */}
            <div className="bg-slate-800 p-4 border-b border-slate-700 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-brand-400 flex items-center justify-center text-slate-900 font-bold overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?graphics=avatar&w=80&auto=format&fit=crop" 
                      alt="Groomer Liezel" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-slate-800 rounded-full"></span>
                </div>
                <div>
                  <h4 className="font-semibold text-white leading-tight">Liezel (Head Groomer)</h4>
                  <p className="text-green-400 text-xs flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span> Online & Ready
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-white transition-colors"
                id="close-whatsapp-chat"
              >
                <X size={20} />
              </button>
            </div>

            {/* Chat Area */}
            <div className="p-4 bg-slate-950 aspect-[5/4] overflow-y-auto space-y-4">
              <div className="bg-slate-800 text-slate-100 p-3 rounded-2xl rounded-tl-none max-w-[85%] text-xs">
                <p>Hello! Welcome to Paws & Bubbles! 🐾</p>
                <p className="mt-1">I can help you schedule a session, get a price estimate, or answer any breed-specific queries. What is your pup’s name?</p>
              </div>

              {/* Suggestions */}
              <div className="space-y-1.5 mt-2">
                <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">Quick Prompts</p>
                <button
                  onClick={() => notifyUserOfQuickPrompt('Hi Liezel, I would like to book a Full Groom Package for my Golden Retriever please.')}
                  className="block text-left text-xs bg-slate-800/50 hover:bg-slate-800 p-2 rounded-lg text-brand-300 w-full border border-slate-700/50 transition-colors"
                >
                  "Book Full Groom Package 🐕"
                </button>
                <button
                  onClick={() => notifyUserOfQuickPrompt('Hi Liezel, what is your next available slot for a small Pomeranian in Constantia?')}
                  className="block text-left text-xs bg-slate-800/50 hover:bg-slate-800 p-2 rounded-lg text-brand-300 w-full border border-slate-700/50 transition-colors"
                >
                  "Check available puppy slots 🗓️"
                </button>
              </div>
            </div>

            {/* Input Footer */}
            <form onSubmit={handleSend} className="p-3 bg-slate-900 border-t border-slate-800 flex items-center gap-2">
              <input
                type="text"
                placeholder="Type your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="flex-1 bg-slate-800 border border-slate-700 rounded-full px-4 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-brand-400"
                id="whatsapp-text-input"
              />
              <button
                type="submit"
                disabled={!message.trim()}
                className="bg-brand-500 hover:bg-brand-600 active:scale-95 disabled:opacity-50 text-slate-900 p-2 rounded-full transition-all cursor-pointer flex items-center justify-center"
                id="whatsapp-submit-btn"
              >
                <Send size={14} className="ml-0.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WhatsApp Button Accent */}
      <button
        onClick={() => {
          setIsOpen(!isOpen);
          setShowNotification(false);
        }}
        className="pointer-events-auto bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 animate-bounce flex items-center justify-center relative focus:outline-none group cursor-pointer"
        aria-label="Chat on WhatsApp"
        id="whatsapp-floating-trigger"
      >
        <MessageCircle size={30} className="stroke-[2.2]" />
        {/* Unread dot */}
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 text-[9px] text-white font-bold items-center justify-center">1</span>
        </span>
      </button>
    </div>
  );
}
