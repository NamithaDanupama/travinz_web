'use client';

import { motion } from 'framer-motion';
import { Compass, Car, ShieldCheck, Sparkles, Clock } from 'lucide-react';
import { SERVICES } from '@/data/tours';

export default function ServicesAndTrust() {
  const iconMap: Record<string, any> = {
    Compass: Compass,
    Car: Car,
    ShieldCheck: ShieldCheck,
    Sparkles: Sparkles,
  };

  return (
    <section id="why-travinz" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs sm:text-sm font-bold font-montserrat uppercase tracking-widest mb-3">
            The Travinz Standard
          </span>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-medium text-slate-900 tracking-tight">
            Why Discerning Travelers Choose Us
          </h2>
          <p className="mt-3 text-slate-700 text-base md:text-lg font-lato leading-relaxed">
            We move beyond standard bus excursions. Every trip is an artisanal collaboration between you and our seasoned Sri Lankan travel specialists.
          </p>
        </motion.div>

        {/* 4 Pillars Grid with Staggered Scroll-In Animation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((srv, idx) => {
            const Icon = iconMap[srv.icon] || Compass;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.55, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="bg-slate-50/70 rounded-3xl p-8 border border-slate-200/80 hover:bg-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 mb-6 shadow-sm">
                    <Icon className="w-6 h-6 text-emerald-600" />
                  </div>
                  <h3 className="font-playfair text-xl sm:text-2xl font-medium text-slate-900 mb-3">
                    {srv.title}
                  </h3>
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-lato">
                    {srv.description}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-200/60 flex items-center text-xs sm:text-sm font-bold font-montserrat text-emerald-800">
                  <span>Guaranteed Standard &bull; 0{idx + 1}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dual Support Banner (Rich oceanic teal & emerald) with Scroll-In Animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.65, delay: 0.2 }}
          className="mt-16 bg-gradient-to-r from-slate-950 via-emerald-950 to-slate-950 rounded-3xl p-8 sm:p-10 text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8 border border-emerald-500/20"
        >
          <div className="space-y-3 max-w-xl text-center lg:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs sm:text-sm font-bold font-montserrat uppercase tracking-wider border border-emerald-500/30">
              <Clock className="w-4 h-4 text-emerald-400" />
              <span>Direct Support &bull; Dual Time Zones</span>
            </span>
            <h3 className="font-playfair text-2xl sm:text-3xl font-medium text-white">
              European Reliability &bull; Local Sri Lankan Soul
            </h3>
            <p className="text-slate-200 text-sm sm:text-base font-lato leading-relaxed">
              With offices and representatives in Germany and Sri Lanka, you enjoy effortless consultation in your language and timezone, backed by our 24/7 on-the-ground concierge team while traveling.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto font-montserrat">
            <a
              href="tel:+491521286091"
              className="btn-press flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 active:scale-95 transition-all text-sm font-semibold"
            >
              <span className="text-2xl">🇩🇪</span>
              <div className="text-left">
                <span className="block text-xs uppercase text-slate-300 font-bold tracking-wider">Germany Line</span>
                <span className="font-bold text-white text-base">+49 1521 286091</span>
              </div>
            </a>

            <a
              href="tel:+94751851587"
              className="btn-press flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-emerald-600/90 hover:bg-emerald-600 active:scale-95 transition-all text-sm font-semibold shadow-md"
            >
              <span className="text-2xl">🇱🇰</span>
              <div className="text-left">
                <span className="block text-xs uppercase text-emerald-200 font-bold tracking-wider">Sri Lanka 24/7</span>
                <span className="font-bold text-white text-base">+94 75 185 1587</span>
              </div>
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
