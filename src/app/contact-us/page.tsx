'use client';

import { useState } from 'react';
import { Mail, MessageCircle, Clock, Send, CheckCircle2 } from 'lucide-react';

export default function ContactUsPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    duration: '8 Days',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-32 pb-24 bg-slate-50/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold uppercase tracking-widest mb-3">
            Get in Touch
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-slate-900 tracking-tight">
            Contact Travinz Tourism
          </h1>
          <p className="mt-4 text-slate-600 text-base md:text-lg">
            Have questions about an itinerary or need a custom quotation? Reach out directly via phone, WhatsApp, or through our quick inquiry form.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Direct Support Channels */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Phone Card Germany */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex items-start gap-4">
              <span className="text-3xl">🇩🇪</span>
              <div className="space-y-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  European Inquiries (Germany)
                </span>
                <p className="font-bold text-slate-900 text-lg">
                  <a href="tel:+491521286091" className="hover:text-ocean-600">
                    +49 1521 286091
                  </a>
                </p>
                <p className="text-xs text-slate-500">
                  Direct consultation in German and English during European business hours.
                </p>
              </div>
            </div>

            {/* Phone Card Sri Lanka */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex items-start gap-4">
              <span className="text-3xl">🇱🇰</span>
              <div className="space-y-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Sri Lanka 24/7 Concierge Hotline
                </span>
                <p className="font-bold text-slate-900 text-lg">
                  <a href="tel:+94751851587" className="hover:text-emerald-600">
                    +94 75 185 1587
                  </a>
                </p>
                <p className="text-xs text-slate-500">
                  Round-the-clock local in-country assistance and WhatsApp concierge.
                </p>
              </div>
            </div>

            {/* WhatsApp Direct */}
            <a
              href="https://wa.me/94751851587?text=Hello%20Travinz!%20I%20would%20like%20to%20plan%20a%20Sri%20Lanka%20trip."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press block bg-gradient-to-r from-emerald-700 to-teal-800 hover:from-emerald-600 hover:to-teal-700 active:scale-[0.98] text-white rounded-3xl p-6 sm:p-8 shadow-xl transition-all"
            >
              <div className="flex items-center gap-3 mb-2">
                <MessageCircle className="w-6 h-6 text-white" />
                <h3 className="font-serif text-xl font-normal text-white">Chat Live on WhatsApp</h3>
              </div>
              <p className="text-emerald-100 text-xs sm:text-sm">
                Fastest way to get personalized tour suggestions, photos, and live route quotes.
              </p>
            </a>

            {/* Email & Office */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-4 text-sm text-slate-600">
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-emerald-600 shrink-0" />
                <a href="mailto:info@travinztourism.com" className="hover:underline font-medium text-slate-900">
                  info@travinztourism.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-ocean-600 shrink-0" />
                <span>Operating Since 2016 &bull; Licensed Inbound DMC</span>
              </div>
            </div>

          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-sm">
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-slate-900 mb-2">
                Send Us a Message
              </h2>
              <p className="text-slate-600 text-sm mb-8">
                Fill in your details below and a travel specialist will respond within 12 hours.
              </p>

              {submitted ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h3 className="font-serif text-xl font-bold text-slate-900">Thank You!</h3>
                  <p className="text-slate-700 text-sm">
                    Your inquiry has been received. Our team will contact you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider font-semibold text-slate-500 mb-1">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-ocean-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider font-semibold text-slate-500 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-ocean-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider font-semibold text-slate-500 mb-1">
                        Phone / WhatsApp (Optional)
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+49 ..."
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-ocean-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider font-semibold text-slate-500 mb-1">
                        Estimated Trip Duration
                      </label>
                      <select
                        value={formData.duration}
                        onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-ocean-500 bg-white"
                      >
                        <option value="6 Days">6 Days Highlights</option>
                        <option value="8 Days">8 Days Classic</option>
                        <option value="12 Days">12 Days Grand Odyssey</option>
                        <option value="14 Days">14 Days Ultimate</option>
                        <option value="Custom">Custom Duration</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider font-semibold text-slate-500 mb-1">
                      Your Message or Travel Questions
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about the destinations, activities, or dates you have in mind..."
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-ocean-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-press w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-ocean-600 hover:bg-ocean-500 active:scale-95 text-white font-semibold text-xs uppercase tracking-wider transition-all shadow-md"
                  >
                    <Send className="w-4 h-4 text-white" />
                    <span>Send Inquiry Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
