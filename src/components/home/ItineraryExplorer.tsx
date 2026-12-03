'use client';

import { motion } from 'framer-motion';
import ItineraryGrid from './ItineraryGrid';
import { useTripPlanner } from '@/context/TripPlannerContext';

export default function ItineraryExplorer() {
  const { openPlanner } = useTripPlanner();
  return (
    <section id="itineraries" className="py-10 sm:py-16 md:py-24 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10 md:space-y-12">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-montserrat font-bold uppercase tracking-widest mb-2 sm:mb-3">
            Handcrafted Ceylon Journeys
          </span>
          <h2 className="font-playfair text-2xl sm:text-3xl md:text-5xl font-medium text-slate-900 tracking-tight">
            Our Signature Itineraries
          </h2>
          <p className="mt-2 sm:mt-3 text-slate-600 text-xs sm:text-sm md:text-base font-lato leading-relaxed max-w-2xl mx-auto">
            Compare our curated private journeys side-by-side. Every tour is fully flexible and led by our certified private chauffeur-guides.
          </p>
        </motion.div>

        {/* 4-Card Comparison Grid */}
        <ItineraryGrid />

        {/* Tailor-Made Assistance Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white rounded-2xl p-5 sm:p-7 md:p-8 border border-slate-200/90 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-5 sm:gap-6 text-center sm:text-left"
        >
          <div>
            <h4 className="font-playfair text-lg sm:text-xl md:text-2xl font-medium text-slate-900">
              Looking for a custom duration or bespoke luxury route?
            </h4>
            <p className="text-slate-600 text-xs sm:text-sm mt-1 font-lato">
              Our travel specialists will design an itinerary tailored to your exact party size, pace, and interests.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 sm:gap-3 shrink-0 font-montserrat w-full sm:w-auto">
            <button
              type="button"
              onClick={openPlanner}
              className="btn-press flex-1 sm:flex-initial text-center px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold transition-all shadow active:scale-95"
            >
              Build Custom Trip
            </button>
            <a
              href="https://wa.me/94751851587?text=Hello%20Travinz!%20I%20would%20like%20to%20plan%20a%20custom%20tour%20in%20Sri%20Lanka."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press flex-1 sm:flex-initial text-center px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-all shadow active:scale-95"
            >
              Talk to Specialist
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
