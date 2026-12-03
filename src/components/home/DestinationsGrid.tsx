'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles, Layers, Eye } from 'lucide-react';
import ConceptFourWorlds from './destinations-concepts/ConceptFourWorlds';
import ConceptInteractiveMap from './destinations-concepts/ConceptInteractiveMap';
import ConceptCinematicSlider from './destinations-concepts/ConceptCinematicSlider';
import ConceptDreamFilter from './destinations-concepts/ConceptDreamFilter';

type ConceptKey = 'all' | 'worlds' | 'map' | 'slider' | 'filter';

export default function DestinationsGrid() {
  const [selectedConcept, setSelectedConcept] = useState<ConceptKey>('all');

  return (
    <section id="destinations-showcase" className="py-20 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="max-w-3xl">
            <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-montserrat font-bold uppercase tracking-wider mb-2.5">
              Explore Ceylon
            </span>
            <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-medium text-slate-900 tracking-tight leading-tight">
              The Enchantment of Sri Lanka
            </h2>
            <p className="mt-2.5 text-slate-600 text-sm sm:text-base font-lato leading-relaxed">
              From misty emerald cloud forests and 5th-century royal rock citadels to wild leopard frontiers and turquoise whale bays.
            </p>
          </div>

          <Link
            href="/destinations"
            className="btn-press inline-flex items-center gap-2 text-xs sm:text-sm font-bold font-montserrat text-emerald-700 hover:text-emerald-800 active:scale-95 transition-all group shrink-0"
          >
            <span>View All Regional Guides</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </motion.div>

        {/* Interactive Concept Switcher Banner */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-slate-900 rounded-2xl p-3.5 sm:p-4 text-white shadow-xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4 font-montserrat"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs uppercase font-bold tracking-wider text-emerald-400">
                Live Concept Preview
              </p>
              <p className="text-slate-300 text-xs font-lato hidden sm:block">
                Choose a concept to preview in isolation, or view all 4 stacked:
              </p>
            </div>
          </div>

          {/* Toggle Buttons */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            <button
              onClick={() => setSelectedConcept('all')}
              className={`btn-press inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedConcept === 'all'
                  ? 'bg-emerald-500 text-white shadow'
                  : 'bg-white/10 text-slate-300 hover:bg-white/15'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>All 4 Stacked</span>
            </button>

            <button
              onClick={() => setSelectedConcept('worlds')}
              className={`btn-press inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedConcept === 'worlds'
                  ? 'bg-emerald-500 text-white shadow'
                  : 'bg-white/10 text-slate-300 hover:bg-white/15'
              }`}
            >
              <span>1. 4 Worlds</span>
            </button>

            <button
              onClick={() => setSelectedConcept('map')}
              className={`btn-press inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedConcept === 'map'
                  ? 'bg-emerald-500 text-white shadow'
                  : 'bg-white/10 text-slate-300 hover:bg-white/15'
              }`}
            >
              <span>2. Route Map</span>
            </button>

            <button
              onClick={() => setSelectedConcept('slider')}
              className={`btn-press inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedConcept === 'slider'
                  ? 'bg-emerald-500 text-white shadow'
                  : 'bg-white/10 text-slate-300 hover:bg-white/15'
              }`}
            >
              <span>3. Cinematic Slider</span>
            </button>

            <button
              onClick={() => setSelectedConcept('filter')}
              className={`btn-press inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedConcept === 'filter'
                  ? 'bg-emerald-500 text-white shadow'
                  : 'bg-white/10 text-slate-300 hover:bg-white/15'
              }`}
            >
              <span>4. Dream Filter</span>
            </button>
          </div>
        </motion.div>

        {/* Dynamic Display Area */}
        <div className="space-y-16">
          
          {/* Concept 1: Four Worlds of Ceylon */}
          {(selectedConcept === 'all' || selectedConcept === 'worlds') && (
            <div className="space-y-4">
              {selectedConcept === 'all' && (
                <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
                  <span className="text-xs font-bold font-montserrat uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
                    Option 1: The 4 Worlds of Ceylon (Editorial Story Panels)
                  </span>
                  <span className="text-xs text-slate-500 font-lato hidden sm:inline">
                    &bull; Tall luxury portrait cards highlighting Sri Lanka&apos;s 4 diverse ecosystems
                  </span>
                </div>
              )}
              <ConceptFourWorlds />
            </div>
          )}

          {/* Concept 2: Interactive Chauffeur Route Map */}
          {(selectedConcept === 'all' || selectedConcept === 'map') && (
            <div className="space-y-4">
              {selectedConcept === 'all' && (
                <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
                  <span className="text-xs font-bold font-montserrat uppercase tracking-wider text-ocean-700 bg-ocean-50 px-2.5 py-1 rounded-md border border-ocean-200">
                    Option 2: Interactive Chauffeur Route Arc (Island Map & Stop Previews)
                  </span>
                  <span className="text-xs text-slate-500 font-lato hidden sm:inline">
                    &bull; Interactive map highlighting private chauffeur driving times, altitudes & logistics
                  </span>
                </div>
              )}
              <ConceptInteractiveMap />
            </div>
          )}

          {/* Concept 3: Cinematic Parallax Slider */}
          {(selectedConcept === 'all' || selectedConcept === 'slider') && (
            <div className="space-y-4">
              {selectedConcept === 'all' && (
                <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
                  <span className="text-xs font-bold font-montserrat uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200">
                    Option 3: Cinematic Full-Width Showcase Slider (Black Tomato Style)
                  </span>
                  <span className="text-xs text-slate-500 font-lato hidden sm:inline">
                    &bull; Immersive edge-to-edge photography with smooth crossfade and evocative story quotes
                  </span>
                </div>
              )}
              <ConceptCinematicSlider />
            </div>
          )}

          {/* Concept 4: Dream Filter Strip */}
          {(selectedConcept === 'all' || selectedConcept === 'filter') && (
            <div className="space-y-4">
              {selectedConcept === 'all' && (
                <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
                  <span className="text-xs font-bold font-montserrat uppercase tracking-wider text-purple-700 bg-purple-50 px-2.5 py-1 rounded-md border border-purple-200">
                    Option 4: &ldquo;Where Do You Dream of Going?&rdquo; (Interactive Filter Strip)
                  </span>
                  <span className="text-xs text-slate-500 font-lato hidden sm:inline">
                    &bull; Compact interactive category buttons with instant split photo & matching tour links
                  </span>
                </div>
              )}
              <ConceptDreamFilter />
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
