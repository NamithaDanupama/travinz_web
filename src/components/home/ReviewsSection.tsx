'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { REVIEWS, TRUST_METRICS } from '@/data/reviews';

export default function ReviewsSection() {
  return (
    <section className="py-24 bg-white relative">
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
            Verified Experiences
          </span>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-medium text-slate-900 tracking-tight">
            Memories That Last a Lifetime
          </h2>
          <p className="mt-3 text-slate-700 text-base md:text-lg font-lato leading-relaxed">
            Read what international travelers from Germany, the UK, and Switzerland have to say about their private journeys with Travinz.
          </p>

          {/* Rating Pill */}
          <div className="mt-6 inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-amber-50 border border-amber-200 text-slate-800 text-sm font-montserrat">
            <div className="flex text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400" />
              ))}
            </div>
            <span className="font-bold text-slate-900 text-sm">4.9 / 5.0</span>
            <span className="text-slate-300">&bull;</span>
            <span className="text-slate-700 text-xs font-semibold">Google Verified Inbound Partner</span>
          </div>
        </motion.div>

        {/* 4-Card Reviews Grid with Staggered Scroll-In Animation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {REVIEWS.map((rev, idx) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: (idx % 2) * 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="bg-slate-50/70 rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-slate-200 pointer-events-none" />

              <div className="space-y-4">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>

                <p className="text-slate-800 text-base sm:text-lg leading-relaxed font-lato">
                  &ldquo;{rev.text}&rdquo;
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-200/60 flex items-center justify-between font-montserrat">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{rev.flag}</span>
                    <h4 className="font-bold text-slate-900 text-base">{rev.author}</h4>
                  </div>
                  <p className="text-xs text-slate-600 font-medium mt-0.5">{rev.origin}</p>
                </div>

                <div className="text-right">
                  <span className="inline-block text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-md">
                    {rev.tourTaken}
                  </span>
                  <p className="text-xs text-slate-500 font-medium mt-1">{rev.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Metrics Bar: Deep Oceanic Slate with Scroll-In Animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="bg-slate-950 rounded-3xl p-8 sm:p-12 text-white border border-slate-800 shadow-xl"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
            {TRUST_METRICS.map((metric, idx) => (
              <div key={idx} className={idx > 0 ? 'pt-6 md:pt-0' : ''}>
                <p className="font-serif text-3xl sm:text-4xl font-normal text-emerald-400">
                  {metric.value}
                </p>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
