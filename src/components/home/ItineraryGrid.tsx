'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { TOURS, Tour } from '@/data/tours';
import { Clock, CheckCircle2, ChevronRight, MessageCircle, Sparkles, MapPin } from 'lucide-react';

export default function ItineraryGrid() {
  return (
    <div className="w-full">
      {/* 4-Card Comparison Grid: Compact & Optimized for Mobile */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7 lg:gap-8">
        {TOURS.map((tour: Tour, idx: number) => {
          const isPopular = tour.slug === '8-days';
          const nights = tour.durationDays - 1;

          return (
            <motion.div
              key={tour.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className={`group bg-white rounded-2xl sm:rounded-3xl overflow-hidden border transition-all duration-300 flex flex-col justify-between hover:shadow-xl ${
                isPopular
                  ? 'border-emerald-500/50 shadow-md ring-1 ring-emerald-500/20'
                  : 'border-slate-200/90 shadow-sm hover:border-slate-300'
              }`}
            >
              <div>
                {/* Tour Hero Image Banner: Ultra-compact on Mobile (h-36), Rich on Desktop */}
                <div className="relative h-36 sm:h-48 md:aspect-[16/9] md:h-auto w-full overflow-hidden bg-slate-900">
                  <Image
                    src={tour.heroImage}
                    alt={tour.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-black/30" />

                  {/* Top Badges */}
                  <div className="absolute top-2.5 left-2.5 right-2.5 sm:top-4 sm:left-4 sm:right-4 flex items-center justify-between gap-2 font-montserrat">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 sm:px-3 sm:py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md text-white text-[11px] sm:text-xs font-semibold border border-white/20 shadow">
                      <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-400" />
                      <span>{tour.durationDays}D / {nights}N</span>
                    </span>

                    {isPopular && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 sm:px-3 sm:py-1.5 rounded-full bg-emerald-500 text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider shadow-lg">
                        <Sparkles className="w-3 h-3" />
                        Popular
                      </span>
                    )}
                  </div>

                  {/* Bottom Image Overlay: Travel Style & Starting Price */}
                  <div className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-4 sm:left-4 sm:right-4 flex items-end justify-between text-white">
                    <span className="text-[11px] sm:text-xs font-montserrat font-medium text-emerald-300 bg-emerald-950/90 backdrop-blur-sm px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md border border-emerald-500/30 truncate max-w-[55%]">
                      {tour.travelStyle}
                    </span>
                    <div className="text-right bg-slate-950/85 backdrop-blur-sm px-2 py-0.5 sm:px-3 sm:py-1.5 rounded-lg sm:rounded-xl border border-white/10 font-montserrat shrink-0">
                      <span className="text-[10px] sm:text-[11px] uppercase text-slate-300 block font-bold tracking-wider leading-none">
                        From
                      </span>
                      <p className="font-playfair text-lg sm:text-2xl font-bold text-white leading-none mt-0.5">
                        ${tour.startingPriceUSD}
                        <span className="text-[10px] sm:text-[11px] font-montserrat font-normal text-slate-300 ml-1">/ person</span>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Tour Card Content: Highly Compact Spacing on Mobile */}
                <div className="p-3.5 sm:p-5 space-y-2.5 sm:space-y-3">
                  <div>
                    <h3 className="font-playfair text-lg sm:text-2xl font-medium text-slate-900 group-hover:text-emerald-700 transition-colors leading-tight sm:leading-snug">
                      {tour.title}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm mt-0.5 sm:mt-1 line-clamp-1 sm:line-clamp-2 leading-relaxed font-lato">
                      {tour.subtitle}
                    </p>
                  </div>

                  {/* Route Trajectory: Single-line on Mobile, Wrapped Pills on Desktop */}
                  <div className="font-montserrat">
                    <p className="hidden sm:flex text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5 items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>Route:</span>
                    </p>

                    {/* Desktop / Tablet Pills */}
                    <div className="hidden sm:flex flex-wrap gap-1.5 items-center">
                      {tour.route.slice(0, 4).map((stop, i, arr) => (
                        <span
                          key={i}
                          className="inline-flex items-center text-xs bg-slate-100/90 text-slate-800 px-2.5 py-1 rounded-md font-medium border border-slate-200"
                        >
                          {stop}
                          {i < arr.length - 1 && (
                            <span className="ml-1 text-emerald-600 font-bold">&rarr;</span>
                          )}
                        </span>
                      ))}
                      {tour.route.length > 4 && (
                        <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
                          +{tour.route.length - 4} more
                        </span>
                      )}
                    </div>

                    {/* Mobile Compact Trajectory Badge */}
                    <div className="sm:hidden flex items-center gap-1.5 text-xs text-slate-600 bg-slate-100/80 border border-slate-200/90 rounded-lg px-2.5 py-1.5">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span className="font-semibold text-slate-800 shrink-0">Route:</span>
                      <span className="truncate font-medium text-slate-700">
                        {tour.route.slice(0, 3).join(' → ')}
                        {tour.route.length > 3 && ` +${tour.route.length - 3} more`}
                      </span>
                    </div>
                  </div>

                  {/* Key Highlights Checklist: Top 1 on Mobile, 2 on Desktop */}
                  <div className="pt-2 sm:pt-2.5 border-t border-slate-100 space-y-1 font-lato">
                    {tour.highlights.slice(0, 1).map((hl, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="truncate">{hl}</span>
                      </div>
                    ))}
                    {tour.highlights.slice(1, 2).map((hl, i) => (
                      <div key={i} className="hidden sm:flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span className="truncate">{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions: Streamlined Side-by-Side Grid */}
              <div className="px-3.5 py-2.5 sm:px-6 sm:py-3.5 grid grid-cols-2 gap-2 sm:gap-2.5 border-t border-slate-100 bg-slate-50/70 font-montserrat">
                <Link
                  href={`/tours/${tour.slug}`}
                  className="btn-press inline-flex items-center justify-center gap-1.5 px-3 py-2 sm:py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold transition-all shadow active:scale-95 group/btn"
                >
                  <span>View Details</span>
                  <ChevronRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                </Link>

                <a
                  href={`https://wa.me/94751851587?text=Hello%20Travinz!%20I%20am%20interested%20in%20the%20${encodeURIComponent(
                    tour.title
                  )}%20(${tour.durationDays}%20Days).%20Please%20share%20details.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press inline-flex items-center justify-center gap-1.5 px-3 py-2 sm:py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-bold transition-all shadow active:scale-95"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
