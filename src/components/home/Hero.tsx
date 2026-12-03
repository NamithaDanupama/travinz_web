'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Compass, MessageCircle, ChevronRight, ShieldCheck, MapPin, Calendar, ArrowDown } from 'lucide-react';

export default function Hero() {
  const [selectedDuration, setSelectedDuration] = useState('8-days');

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-slate-950">
      {/* Background Image: Locked solid in place with light, vibrant shading */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=2000&q=85"
          alt="Sigiriya Rock Fortress and Tropical Sri Lanka Landscape"
          fill
          priority
          className="object-cover object-center"
        />
        {/* Luminous tropical overlay with deep fade at the bottom for seamless sheet overlap */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-black/20 to-black/35" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Semantic H1 Tag with Crisp Text Shadow */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium text-white tracking-tight leading-[1.14] max-w-4xl text-balance drop-shadow-[0_2px_14px_rgba(0,0,0,0.6)]"
        >
          Where Every Journey is <span className="text-emerald-400 font-medium">Expertly Curated</span>
        </motion.h1>

        {/* Subtitle with Soft Text Shadow */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 text-base sm:text-lg md:text-xl text-slate-100 max-w-2xl font-normal font-sans leading-relaxed text-balance drop-shadow-[0_1px_8px_rgba(0,0,0,0.5)]"
        >
          Discover Sri Lanka through tailor-made itineraries, private luxury chauffeurs, and authentic local access. Travel designed by you, perfected by our local specialists.
        </motion.p>

        {/* Action Triggers: Ocean Blue + Emerald */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto font-montserrat"
        >
          <Link
            href="/#itineraries"
            className="btn-press w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-ocean-600 hover:bg-ocean-500 active:scale-95 text-white text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-lg shadow-ocean-600/30 hover:scale-105"
          >
            <span>Explore Curated Itineraries</span>
            <ChevronRight className="w-4 h-4" />
          </Link>

          <a
            href="https://wa.me/94751851587?text=Hello%20Travinz!%20I%20am%20planning%20a%20Sri%20Lanka%20trip%20and%20would%20like%20a%20custom%20quote."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-lg shadow-emerald-600/30 hover:scale-105"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
        </motion.div>

        {/* Quick Route Selector Bar */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 w-full max-w-3xl bg-slate-900/85 backdrop-blur-md rounded-2xl p-4 sm:p-5 shadow-2xl border border-white/10"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
            
            <div className="flex items-center gap-3 px-4 py-2.5 bg-white/5 rounded-xl border border-white/5 text-left">
              <Calendar className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-300 font-montserrat font-semibold">Duration</p>
                <select
                  value={selectedDuration}
                  onChange={(e) => setSelectedDuration(e.target.value)}
                  className="bg-transparent text-white text-sm sm:text-base font-semibold focus:outline-none cursor-pointer w-full font-lato"
                >
                  <option value="6-days" className="bg-slate-900 text-white">6 Days Highlights</option>
                  <option value="8-days" className="bg-slate-900 text-white">8 Days Classic</option>
                  <option value="12-days" className="bg-slate-900 text-white">12 Days Grand Odyssey</option>
                  <option value="14-days" className="bg-slate-900 text-white">14 Days Sanctuary</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-3 px-4 py-2.5 bg-white/5 rounded-xl border border-white/5 text-left">
              <MapPin className="w-5 h-5 text-ocean-400 shrink-0" />
              <div>
                <p className="text-xs uppercase tracking-wider text-slate-300 font-montserrat font-semibold">Route Style</p>
                <p className="text-white text-sm sm:text-base font-semibold truncate font-lato">Private Chauffeur Tour</p>
              </div>
            </div>

            <Link
              href={`/tours/${selectedDuration}`}
              className="btn-press flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-ocean-600 hover:from-emerald-500 hover:to-ocean-500 active:scale-95 text-white text-sm font-bold uppercase tracking-wider font-montserrat transition-all shadow-md hover:scale-[1.02]"
            >
              <span>View Itinerary</span>
              <ChevronRight className="w-4 h-4" />
            </Link>

          </div>
        </motion.div>

        {/* 3 Value Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-6 text-slate-200 text-sm font-medium font-lato"
        >
          <div className="flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Dedicated Modern Fleet & Chauffeurs</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <Compass className="w-4 h-4 text-ocean-400" />
            <span>100% Tailor-Made Flexible Routes</span>
          </div>
          <div className="hidden md:flex items-center justify-center gap-2">
            <span className="text-sm">🇩🇪 🇱🇰</span>
            <span>English & German Speaking Support</span>
          </div>
        </motion.div>

        {/* Bouncing Scroll Hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="mt-8 flex flex-col items-center gap-1 text-slate-300"
        >
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-slate-300 font-montserrat">
            Scroll to Explore
          </span>
          <ArrowDown className="w-4 h-4 text-emerald-400 animate-bounce" />
        </motion.div>

      </div>
    </section>
  );
}
