'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, MessageCircle, Sparkles, Check, ChevronRight, ChevronLeft } from 'lucide-react';

interface TripPlannerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function TripPlannerModal({ isOpen, onClose }: TripPlannerModalProps) {
  const [step, setStep] = useState(1);
  const [duration, setDuration] = useState('7 - 10 Days');
  const [month, setMonth] = useState('December - February (Peak Season)');
  const [styles, setStyles] = useState<string[]>(['Cultural Heritage', 'Wildlife Safari']);
  const [travelers, setTravelers] = useState('Couple (2 Adults)');
  const [hotelTier, setHotelTier] = useState('4-Star Boutique & Heritage Lodges');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [notes, setNotes] = useState('');

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const toggleStyle = (style: string) => {
    if (styles.includes(style)) {
      setStyles(styles.filter((s) => s !== style));
    } else {
      setStyles([...styles, style]);
    }
  };

  const generateWhatsAppMessage = () => {
    const text =
      `Hello Travinz! I just used your Custom Journey Builder:%0A%0A` +
      `👤 Name: ${clientName || 'Traveler'}%0A` +
      `⏱ Duration: ${duration}%0A` +
      `📅 Travel Period: ${month}%0A` +
      `✨ Travel Styles: ${styles.join(', ')}%0A` +
      `👥 Party: ${travelers}%0A` +
      `🏨 Accommodation: ${hotelTier}%0A` +
      (notes ? `📝 Special Wishes: ${notes}%0A` : '') +
      `%0APlease share your suggested itinerary and custom quote.`;
    return `https://wa.me/94751851587?text=${text}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-5 md:p-6 overflow-y-auto">
          {/* Backdrop Scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-slate-200/90 overflow-hidden flex flex-col max-h-[90vh] my-auto"
          >
            {/* Modal Header */}
            <div className="relative px-5 pt-6 pb-4 sm:px-8 sm:pt-8 sm:pb-5 border-b border-slate-100 bg-slate-50/70 shrink-0">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="btn-press absolute top-4 right-4 sm:top-6 sm:right-6 w-9 h-9 rounded-full bg-slate-200/80 hover:bg-slate-300 text-slate-700 flex items-center justify-center transition-all focus:outline-none"
                aria-label="Close trip planner"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="max-w-xl">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ocean-100 text-ocean-800 text-[11px] sm:text-xs font-bold font-montserrat uppercase tracking-wider mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-ocean-600" />
                  <span>Interactive Trip Planner</span>
                </span>
                <h2 className="font-playfair text-xl sm:text-2xl md:text-3xl font-medium text-slate-900 leading-tight">
                  Design Your Custom Sri Lankan Journey
                </h2>
                <p className="mt-1 text-slate-600 text-xs sm:text-sm font-lato leading-relaxed">
                  Tailor your dream trip in 3 quick steps. We’ll craft a personalized proposal with a certified private chauffeur.
                </p>
              </div>

              {/* Stepper Indicator */}
              <div className="flex items-center gap-2 mt-4 font-montserrat">
                {[1, 2, 3].map((s) => (
                  <button
                    key={s}
                    onClick={() => setStep(s)}
                    className={`btn-press flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                      step === s
                        ? 'bg-slate-900 text-white shadow-sm'
                        : step > s
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                        : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <span>Step {s}</span>
                    {step > s && <Check className="w-3.5 h-3.5 text-emerald-700" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Modal Body: Scrollable Content */}
            <div data-lenis-prevent className="p-5 sm:p-8 overflow-y-auto space-y-6 flex-1">
              {/* Step 1: Duration & Season */}
              {step === 1 && (
                <div className="space-y-5 animate-in fade-in duration-200">
                  <h3 className="font-playfair text-lg sm:text-xl text-slate-900 font-medium">
                    Step 1: When & How Long Do You Plan to Travel?
                  </h3>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-500 mb-2 font-montserrat font-bold">
                      Ideal Trip Length
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {['5 - 7 Days', '7 - 10 Days', '10 - 14 Days', '15+ Days'].map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setDuration(d)}
                          className={`btn-press p-3 rounded-xl text-xs sm:text-sm font-semibold transition-all border active:scale-95 font-montserrat ${
                            duration === d
                              ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-500 mb-2 font-montserrat font-bold">
                      Preferred Travel Month / Season
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-montserrat">
                      {[
                        'December - February (Peak Season)',
                        'March - May (Warm & Sunny)',
                        'July - August (Esala Perahera Festival)',
                        'September - November (Lush Greenery)',
                        'Dates are Flexible',
                      ].map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setMonth(m)}
                          className={`btn-press p-3 rounded-xl text-xs font-medium text-left transition-all border active:scale-95 ${
                            month === m
                              ? 'bg-ocean-600 text-white border-ocean-600 font-semibold shadow-sm'
                              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Travel Styles & Preferences */}
              {step === 2 && (
                <div className="space-y-5 animate-in fade-in duration-200">
                  <div>
                    <h3 className="font-playfair text-lg sm:text-xl text-slate-900 font-medium">
                      Step 2: What Experiences Intrigue You Most?
                    </h3>
                    <p className="text-xs text-slate-500 font-lato mt-0.5">Select all that apply:</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[
                      { name: 'Cultural Heritage', desc: 'Ancient Sigiriya, Dambulla Caves, Kandy Temple' },
                      { name: 'Wildlife Safari', desc: 'Yala Leopards, Minneriya Elephants & Whales' },
                      { name: 'Scenic Tea Country', desc: 'Nine Arch Bridge, Blue Train & Ella Hikes' },
                      { name: 'Coastal Beach & Surf', desc: 'Mirissa, Galle Fort & Secret Coves' },
                      { name: 'Luxury Wellness', desc: 'Herbal Spas, Yoga Sanctuaries & Organic Cuisine' },
                      { name: 'Culinary Encounters', desc: 'Clay pot feasts & local spice markets' },
                    ].map((item) => {
                      const isSelected = styles.includes(item.name);
                      return (
                        <button
                          key={item.name}
                          type="button"
                          onClick={() => toggleStyle(item.name)}
                          className={`btn-press p-3.5 rounded-xl text-left border transition-all active:scale-[0.98] ${
                            isSelected
                              ? 'bg-emerald-50 border-emerald-500 text-slate-900 shadow-sm'
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100/70'
                          }`}
                        >
                          <div className="flex items-center justify-between font-montserrat">
                            <span className="font-semibold text-xs sm:text-sm text-slate-900">{item.name}</span>
                            {isSelected && <Check className="w-4 h-4 text-emerald-600 shrink-0" />}
                          </div>
                          <p className="text-xs text-slate-500 mt-1 font-lato">{item.desc}</p>
                        </button>
                      );
                    })}
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-500 mb-2 font-montserrat font-bold">
                      Hotel Style
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-montserrat">
                      {[
                        '4-Star Boutique & Heritage Lodges',
                        '5-Star Luxury Resorts & Tea Bungalows',
                        'Comfortable 3-Star Eco Lodges',
                      ].map((tier) => (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setHotelTier(tier)}
                          className={`btn-press p-3 rounded-xl text-xs font-medium text-left border active:scale-95 transition-all ${
                            hotelTier === tier
                              ? 'bg-slate-900 text-white border-slate-900 font-semibold shadow-sm'
                              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {tier}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Traveler Info & Dispatch */}
              {step === 3 && (
                <div className="space-y-5 animate-in fade-in duration-200">
                  <h3 className="font-playfair text-lg sm:text-xl text-slate-900 font-medium">
                    Step 3: Who is Traveling?
                  </h3>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-500 mb-2 font-montserrat font-bold">
                      Party Size
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-montserrat">
                      {['Solo Traveler', 'Couple (2 Adults)', 'Family with Kids', 'Private Group (4+)'].map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setTravelers(t)}
                          className={`btn-press p-2.5 rounded-xl text-xs font-semibold border active:scale-95 transition-all ${
                            travelers === t
                              ? 'bg-slate-900 text-white border-slate-900'
                              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 font-montserrat">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-slate-500 mb-1 font-bold">
                        Your Name
                      </label>
                      <input
                        type="text"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="e.g. Thomas Müller"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-xs sm:text-sm font-lato focus:outline-none focus:border-ocean-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-slate-500 mb-1 font-bold">
                        WhatsApp Number or Email
                      </label>
                      <input
                        type="text"
                        value={clientPhone}
                        onChange={(e) => setClientPhone(e.target.value)}
                        placeholder="e.g. +49 171 1234567"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-xs sm:text-sm font-lato focus:outline-none focus:border-ocean-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-slate-500 mb-1 font-montserrat font-bold">
                      Any Specific Requests or Must-See Places? (Optional)
                    </label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. We love photography, would like scenic train tickets and a boutique stay in Ella."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-xs sm:text-sm font-lato focus:outline-none focus:border-ocean-500"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer Controls */}
            <div className="px-5 py-4 sm:px-8 sm:py-4.5 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between gap-3 shrink-0 font-montserrat">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="btn-press inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-200 text-slate-700 text-xs font-semibold hover:bg-slate-300 active:scale-95 transition-all"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
              ) : (
                <div />
              )}

              {step < 3 ? (
                <button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  className="btn-press inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-ocean-600 hover:bg-ocean-500 active:scale-95 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md"
                >
                  <span>Continue to Step {step + 1}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                  <a
                    href={generateWhatsAppMessage()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </a>

                  <a
                    href={`mailto:info@travinztourism.com?subject=Custom%20Trip%20Inquiry%20for%20${encodeURIComponent(
                      clientName || 'Sri Lanka'
                    )}&body=${encodeURIComponent(
                      `Name: ${clientName}\nContact: ${clientPhone}\nDuration: ${duration}\nPeriod: ${month}\nTravel Styles: ${styles.join(
                        ', '
                      )}\nParty: ${travelers}\nHotels: ${hotelTier}\nNotes: ${notes}`
                    )}`}
                    className="btn-press inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-ocean-600 hover:bg-ocean-500 active:scale-95 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-sm"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit via Email</span>
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
