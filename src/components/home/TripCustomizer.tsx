'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MessageCircle, Sparkles, Check } from 'lucide-react';

export default function TripCustomizer() {
  const [step, setStep] = useState(1);
  const [duration, setDuration] = useState('7 - 10 Days');
  const [month, setMonth] = useState('December - February (Peak Season)');
  const [styles, setStyles] = useState<string[]>(['Cultural Heritage', 'Wildlife Safari']);
  const [travelers, setTravelers] = useState('Couple (2 Adults)');
  const [hotelTier, setHotelTier] = useState('4-Star Boutique & Heritage Lodges');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [notes, setNotes] = useState('');

  const toggleStyle = (style: string) => {
    if (styles.includes(style)) {
      setStyles(styles.filter((s) => s !== style));
    } else {
      setStyles([...styles, style]);
    }
  };

  const generateWhatsAppMessage = () => {
    const text = `Hello Travinz! I just used your Custom Journey Builder:%0A%0A` +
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
    // Clean, crisp canvas with vibrant emerald & ocean blue accents
    <section id="custom-journey" className="py-24 bg-white text-slate-900 relative overflow-hidden border-y border-slate-200/80">
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with Scroll-In Animation */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-ocean-50 text-ocean-800 text-xs sm:text-sm font-bold font-montserrat uppercase tracking-widest mb-3 border border-ocean-200">
            <Sparkles className="w-4 h-4 text-ocean-600" />
            <span>Interactive Trip Planner</span>
          </span>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-medium text-slate-900 tracking-tight">
            Design Your Custom Sri Lankan Journey
          </h2>
          <p className="mt-3 text-slate-700 text-base md:text-lg max-w-xl mx-auto font-lato leading-relaxed">
            Tell us your travel style and preferences in 3 quick steps. We’ll craft a personalized proposal with a dedicated private chauffeur.
          </p>

          {/* Stepper Indicator */}
          <div className="flex items-center justify-center gap-3 mt-8 font-montserrat">
            {[1, 2, 3].map((s) => (
              <button
                key={s}
                onClick={() => setStep(s)}
                className={`btn-press flex items-center gap-2 px-5 py-2 rounded-full text-xs sm:text-sm font-bold transition-all active:scale-95 ${
                  step === s
                    ? 'bg-slate-900 text-white shadow-sm'
                    : step > s
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                    : 'bg-slate-100 text-slate-600 border border-slate-200'
                }`}
              >
                <span>Step {s}</span>
                {step > s && <Check className="w-4 h-4 text-emerald-700" />}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Wizard Box with Scroll-In Animation */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="bg-slate-50 rounded-3xl p-6 sm:p-10 shadow-lg border border-slate-200/90"
        >
          
          {/* Step 1: Duration & Timing */}
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <h3 className="font-playfair text-xl sm:text-2xl text-slate-900 font-medium">
                Step 1: When & How Long Do You Plan to Travel?
              </h3>

              <div>
                <label className="block text-xs uppercase tracking-wider text-slate-500 mb-2 font-medium">
                  Ideal Trip Length
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {['5 - 7 Days', '7 - 10 Days', '10 - 14 Days', '15+ Days'].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDuration(d)}
                      className={`btn-press p-3 rounded-xl text-xs sm:text-sm font-semibold transition-all border active:scale-95 ${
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
                <label className="block text-xs uppercase tracking-wider text-slate-500 mb-2 font-medium">
                  Preferred Travel Month / Season
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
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

              <div className="pt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="btn-press px-6 py-3 rounded-full bg-ocean-600 hover:bg-ocean-500 active:scale-95 text-white text-xs font-semibold uppercase tracking-wider transition-all shadow"
                >
                  Continue to Step 2 &rarr;
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Travel Styles & Preferences */}
          {step === 2 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <h3 className="font-serif text-xl sm:text-2xl text-slate-900 font-normal">
                Step 2: What Experiences Intrigue You Most?
              </h3>
              <p className="text-xs text-slate-500">Select all that apply:</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { name: 'Cultural Heritage', desc: 'Ancient Sigiriya, Dambulla Caves, Kandy Temple' },
                  { name: 'Wildlife Safari', desc: 'Yala Leopards, Minneriya Elephants & Whale Watching' },
                  { name: 'Scenic Tea Country', desc: 'Nine Arch Bridge, Blue Train & Ella Hikes' },
                  { name: 'Coastal Beach & Surf', desc: 'Mirissa, Galle Fort, Secret Coves & Relaxation' },
                  { name: 'Luxury Ayurvedic Wellness', desc: 'Herbal Spas, Yoga Sanctuaries & Organic Cuisine' },
                  { name: 'Culinary & Village Encounters', desc: 'Traditional clay pot feasts & spice markets' },
                ].map((item) => {
                  const isSelected = styles.includes(item.name);
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() => toggleStyle(item.name)}
                      className={`btn-press p-4 rounded-xl text-left border transition-all active:scale-[0.98] ${
                        isSelected
                          ? 'bg-emerald-50 border-emerald-500 text-slate-900 shadow-sm'
                          : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100/70'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-sm text-slate-900">{item.name}</span>
                        {isSelected && <Check className="w-4 h-4 text-emerald-600" />}
                      </div>
                      <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                    </button>
                  );
                })}
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-slate-500 mb-2 font-medium">
                  Hotel Style
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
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

              <div className="pt-4 flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="btn-press px-5 py-2.5 rounded-full bg-slate-200 text-slate-700 text-xs font-medium hover:bg-slate-300 active:scale-95 transition-all"
                >
                  &larr; Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="btn-press px-6 py-3 rounded-full bg-ocean-600 hover:bg-ocean-500 active:scale-95 text-white text-xs font-semibold uppercase tracking-wider transition-all shadow"
                >
                  Continue to Step 3 &rarr;
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Traveler Info & Dispatch */}
          {step === 3 && (
            <div className="space-y-6 animate-in fade-in duration-300">
              <h3 className="font-serif text-xl sm:text-2xl text-slate-900 font-normal">
                Step 3: Who is Traveling?
              </h3>

              <div>
                <label className="block text-xs uppercase tracking-wider text-slate-500 mb-2 font-medium">
                  Party Size
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {['Solo Traveler', 'Couple (2 Adults)', 'Family with Kids', 'Private Group (4+)'].map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTravelers(t)}
                      className={`btn-press p-3 rounded-xl text-xs font-semibold border active:scale-95 transition-all ${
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-500 mb-1 font-medium">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="e.g. Thomas Müller"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-ocean-500"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-slate-500 mb-1 font-medium">
                    WhatsApp Number or Email
                  </label>
                  <input
                    type="text"
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    placeholder="e.g. +49 171 1234567"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-ocean-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-slate-500 mb-1 font-medium">
                  Any Specific Requests or Must-See Places? (Optional)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. We love photography and would like a quiet boutique stay in Ella."
                  className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:border-ocean-500"
                />
              </div>

              {/* Action Buttons: Emerald WhatsApp & Ocean Submit */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="btn-press px-5 py-2.5 rounded-full bg-slate-200 text-slate-700 text-xs font-medium hover:bg-slate-300 active:scale-95 transition-all w-full sm:w-auto"
                >
                  &larr; Back
                </button>

                <div className="flex flex-col sm:flex-row gap-2.5 w-full sm:w-auto">
                  <a
                    href={generateWhatsAppMessage()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-semibold text-xs uppercase tracking-wider transition-all shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send Plan via WhatsApp</span>
                  </a>

                  <a
                    href={`mailto:info@travinztourism.com?subject=Custom%20Trip%20Inquiry%20for%20${encodeURIComponent(
                      clientName || 'Sri Lanka'
                    )}&body=${encodeURIComponent(
                      `Name: ${clientName}\nContact: ${clientPhone}\nDuration: ${duration}\nPeriod: ${month}\nTravel Styles: ${styles.join(
                        ', '
                      )}\nParty: ${travelers}\nHotels: ${hotelTier}\nNotes: ${notes}`
                    )}`}
                    className="btn-press inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-ocean-600 hover:bg-ocean-500 active:scale-95 text-white font-semibold text-xs uppercase tracking-wider transition-all shadow-sm"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Submit via Email</span>
                  </a>
                </div>
              </div>
            </div>
          )}

        </motion.div>

      </div>
    </section>
  );
}
