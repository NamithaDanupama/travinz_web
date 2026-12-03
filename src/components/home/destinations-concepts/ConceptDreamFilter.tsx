'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowRight, Sparkles, Calendar, MapPin } from 'lucide-react';

interface ExperienceCategory {
  id: string;
  emoji: string;
  name: string;
  headline: string;
  description: string;
  season: string;
  tours: string;
  tourSlug: string;
  perks: string[];
  image: string;
}

const CATEGORIES: ExperienceCategory[] = [
  {
    id: 'heritage',
    emoji: '🏛️',
    name: 'Ancient Citadels',
    headline: 'Sigiriya, Sacred Caves & Millennium Kingdoms',
    description: 'Immerse in 2,500 years of living Buddhist civilization. Climb sky-high rock citadels, wander colossal stupa complexes, and marvel at preserved cave frescoes.',
    season: 'Peak: Dec – Apr',
    tours: 'Included in 8-Day & 14-Day Tours',
    tourSlug: '8-days',
    perks: ['Pre-booked sunrise fast-track passes', 'Certified archaeological guide commentary', 'Private air-conditioned village transfers'],
    image: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'tea-country',
    emoji: '🚂',
    name: 'Misty Tea Country',
    headline: 'Alpine Cloud Valleys & The Scenic Blue Train',
    description: 'Breathe crisp 1,800m mountain air amongst emerald Ceylon tea estates. Cross towering stone viaducts and unwind beside colonial fireplaces in heritage bungalows.',
    season: 'Peak: Jan – May',
    tours: 'Included in 6-Day & 8-Day Tours',
    tourSlug: '8-days',
    perks: ['Reserved 1st-class observation train tickets', 'Chauffeur handles all heavy luggage separately', 'Private artisanal high-tea factory tasting'],
    image: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'safari',
    emoji: '🐆',
    name: 'Wildlife Frontiers',
    headline: 'Big Cat Leopards & Ocean Whale Sanctuaries',
    description: 'Sri Lanka is the undisputed safari jewel of Asia. Encounter wild leopards prowling granite boulders in Yala and witness hundreds of wild elephants gathering at Minneriya.',
    season: 'Peak: Feb – Jul',
    tours: 'Included in 8-Day & 12-Day Tours',
    tourSlug: '12-days',
    perks: ['Private 4x4 open-top game drive vehicles', 'Experienced wildlife tracker & naturalist', 'Exclusive sunrise & golden hour park entries'],
    image: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'beaches',
    emoji: '🏖️',
    name: 'Golden Coastlines',
    headline: '17th-Century Bastions & Turquoise Palm Arcs',
    description: 'From the European cobblestone ramparts of Galle Fort to the swaying coconut palms of Mirissa and secret beach coves along the Indian Ocean.',
    season: 'Peak: Nov – Apr',
    tours: 'Included in 12-Day & 14-Day Tours',
    tourSlug: '14-days',
    perks: ['Private catamaran blue whale sailing', 'Handpicked boutique seaside retreats', 'Flexible sunset dinner & beach drop-offs'],
    image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1200&q=85',
  },
  {
    id: 'wellness',
    emoji: '🌿',
    name: 'Ayurveda & Wellness',
    headline: 'Holistic Sanctuaries & Organic Ceylon Flavors',
    description: 'Restore body and mind with 5,000-year-old healing traditions. Experience authentic herbal steam baths, sunrise yoga pavilions, and clay pot farm-to-table cuisine.',
    season: 'Year-Round Rejuvenation',
    tours: 'Customizable in All Itineraries',
    tourSlug: '14-days',
    perks: ['Certified Ayurvedic doctor consultations', 'Rare herbal oil treatments & steam baths', 'Tranquil boutique forest wellness hideaways'],
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=85',
  },
];

export default function ConceptDreamFilter() {
  const [activeTab, setActiveTab] = useState(CATEGORIES[0]);

  return (
    <div className="w-full bg-slate-50 rounded-3xl p-5 sm:p-8 md:p-10 border border-slate-200/90 shadow-lg space-y-6">
      {/* Header & Filter Pills */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ocean-100 text-ocean-800 text-xs font-bold font-montserrat uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 text-ocean-600" />
              <span>Interactive Travel Filter</span>
            </span>
            <h3 className="font-playfair text-2xl sm:text-3xl font-medium text-slate-900 leading-tight">
              Where Does Your Heart Dream of Going?
            </h3>
          </div>
        </div>

        {/* Horizontal Category Pill Strip */}
        <div className="flex flex-wrap gap-2 font-montserrat">
          {CATEGORIES.map((cat) => {
            const isSelected = activeTab.id === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat)}
                className={`btn-press inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all border active:scale-95 ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100/80'
                }`}
              >
                <span>{cat.emoji}</span>
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Category Showcase Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12"
        >
          {/* Left/Top: High-Res Panorama (lg:col-span-7) */}
          <div className="relative h-56 sm:h-72 lg:h-auto lg:col-span-7 bg-slate-900 overflow-hidden">
            <Image
              src={activeTab.image}
              alt={activeTab.headline}
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-black/25" />

            {/* In-Image Tag */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white font-montserrat">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-xs font-semibold border border-white/20">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                <span>{activeTab.name}</span>
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-xs font-semibold text-amber-300 border border-white/20">
                <Calendar className="w-3.5 h-3.5 text-amber-400" />
                <span>{activeTab.season}</span>
              </span>
            </div>
          </div>

          {/* Right/Bottom: Information & Tour Matching (lg:col-span-5) */}
          <div className="p-5 sm:p-7 lg:col-span-5 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-xs uppercase font-bold tracking-wider font-montserrat text-emerald-600 block mb-1">
                {activeTab.tours}
              </span>

              <h4 className="font-playfair text-xl sm:text-2xl font-medium text-slate-900 leading-snug">
                {activeTab.headline}
              </h4>

              <p className="mt-2 text-slate-600 text-xs sm:text-sm font-lato leading-relaxed">
                {activeTab.description}
              </p>

              {/* Perks List */}
              <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 font-montserrat">
                <p className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                  Travinz Chauffeur Privilege:
                </p>
                {activeTab.perks.map((perk, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="truncate">{perk}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Action Link */}
            <div className="pt-2 font-montserrat">
              <Link
                href={`/tours/${activeTab.tourSlug}`}
                className="btn-press inline-flex items-center justify-center gap-2 w-full py-3 px-5 rounded-xl bg-slate-900 hover:bg-slate-800 active:scale-95 text-white text-xs font-bold uppercase tracking-wider transition-all shadow"
              >
                <span>Explore Itineraries In This Region</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
