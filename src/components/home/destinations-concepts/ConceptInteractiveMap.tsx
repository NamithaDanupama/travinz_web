'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Clock, ShieldCheck, ChevronRight, Compass } from 'lucide-react';

interface RouteStop {
  id: string;
  name: string;
  badge: string;
  driveTime: string;
  elevation: string;
  summary: string;
  highlights: string[];
  image: string;
  itinerarySlug: string;
  coords: { x: number; y: number }; // Percentage coordinates on SVG map
}

const STOPS: RouteStop[] = [
  {
    id: 'colombo',
    name: 'Colombo & Coastal Gateway',
    badge: 'Stop 01 • Airport Arrival',
    driveTime: '30 mins from Bandaranaike Airport (CMB)',
    elevation: 'Sea Level (Warm & Breezy)',
    summary: 'Executive VIP airport reception by your dedicated chauffeur. Unwind at oceanfront luxury resorts or explore heritage Dutch architecture.',
    highlights: ['VIP Airport Meet & Assist', 'Historic Dutch Hospital Dining', 'Galle Face Green Sunsets'],
    image: 'https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=900&q=80',
    itinerarySlug: '6-days',
    coords: { x: 28, y: 58 },
  },
  {
    id: 'sigiriya',
    name: 'Sigiriya & Cultural Citadel',
    badge: 'Stop 02 • UNESCO Heritage',
    driveTime: '3.5h scenic highway & tropical village drive',
    elevation: 'Central Plains • Warm & Tropical',
    summary: 'Rise early with your private chauffeur to climb the gravity-defying 5th-century Lion Rock fortress before the heat, followed by an open-top elephant safari.',
    highlights: ['Lion Rock UNESCO Fortress', 'Golden Dambulla Cave Frescoes', 'Minneriya Wild Elephant Gathering'],
    image: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=900&q=80',
    itinerarySlug: '8-days',
    coords: { x: 50, y: 32 },
  },
  {
    id: 'kandy',
    name: 'Kandy & Sacred Foothills',
    badge: 'Stop 03 • Royal Kingdom',
    driveTime: '2h scenic drive through spice gardens',
    elevation: '500m Altitude • Mild & Pleasant',
    summary: 'The spiritual heart of Ceylon. Your chauffeur escorts you through royal botanical gardens and reserved-seating cultural drum ceremonies at the Temple of the Sacred Tooth.',
    highlights: ['Temple of the Sacred Tooth Relic', 'Royal Peradeniya Botanical Gardens', 'Kandy Lake Sunset Strolls'],
    image: 'https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=900&q=80',
    itinerarySlug: '8-days',
    coords: { x: 52, y: 50 },
  },
  {
    id: 'ella',
    name: 'Ella & Highland Tea Valleys',
    badge: 'Stop 04 • Cloud Forest & Rail',
    driveTime: 'Scenic Blue Mountain Train (Chauffeur transfers luggage)',
    elevation: '1,050m Altitude • Cool Mountain Air',
    summary: 'Board the world-famous blue train with pre-reserved observation tickets while your chauffeur securely drives your luggage to your private tea bungalow.',
    highlights: ['Nine Arch Colonial Rail Bridge', 'Little Adam’s Peak Sunrise Hike', 'Highland Tea Tasting & Factory'],
    image: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=900&q=80',
    itinerarySlug: '8-days',
    coords: { x: 65, y: 65 },
  },
  {
    id: 'yala',
    name: 'Yala Safari Frontier',
    badge: 'Stop 05 • Big Cat Wilderness',
    driveTime: '2h drive descending into coastal wilderness',
    elevation: 'Dry Coastal Lowlands',
    summary: 'Board a custom 4x4 safari jeep with a certified wildlife naturalist to track leopards, sloth bears, and wild tuskers in the dunes bordering the Indian Ocean.',
    highlights: ['Private 4x4 Leopard Safari', 'Sloth Bears & Saltwater Crocodiles', 'Luxury Glamping Sanctuaries'],
    image: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=900&q=80',
    itinerarySlug: '12-days',
    coords: { x: 74, y: 80 },
  },
  {
    id: 'galle',
    name: 'Galle Fort & Southern Coast',
    badge: 'Stop 06 • Coastal Finale',
    driveTime: '2.5h scenic southern coastal drive',
    elevation: 'Oceanfront • Warm & Breezy',
    summary: 'Stroll cobblestone 17th-century European ramparts, explore boutique gem ateliers, and take a private catamaran out into the deep blue waters to witness wild blue whales.',
    highlights: ['Galle Fort UNESCO Bastions', 'Mirissa Blue Whale Catamarans', 'Coconut Tree Hill Sunset'],
    image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=900&q=80',
    itinerarySlug: '14-days',
    coords: { x: 38, y: 88 },
  },
];

export default function ConceptInteractiveMap() {
  const [selectedStop, setSelectedStop] = useState<RouteStop>(STOPS[1]); // Default to Sigiriya

  return (
    <div className="w-full bg-slate-900 text-white rounded-3xl p-5 sm:p-8 md:p-10 border border-slate-800 shadow-xl overflow-hidden">
      {/* Concept Header */}
      <div className="max-w-2xl mb-8">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 text-emerald-300 text-xs font-bold font-montserrat uppercase tracking-wider border border-emerald-500/30 mb-2.5">
          <Compass className="w-3.5 h-3.5 text-emerald-400" />
          <span>Interactive Chauffeur Routing</span>
        </span>
        <h3 className="font-playfair text-2xl sm:text-3xl md:text-4xl font-medium text-white">
          Sri Lanka at a Glance: Seamless Private Connectivity
        </h3>
        <p className="mt-2 text-slate-300 text-xs sm:text-sm font-lato leading-relaxed">
          Tap any stop to preview how your dedicated executive chauffeur links ancient citadels, misty tea summits, and wild safari frontiers.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Interactive Map & Stops Navigation (lg:col-span-5) */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {/* Quick Route Stop Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2 font-montserrat">
            {STOPS.map((stop, idx) => {
              const isSelected = selectedStop.id === stop.id;
              return (
                <button
                  key={stop.id}
                  onClick={() => setSelectedStop(stop)}
                  className={`btn-press flex items-center gap-2 p-2.5 rounded-xl text-left border transition-all active:scale-95 ${
                    isSelected
                      ? 'bg-emerald-600 border-emerald-500 text-white shadow-md'
                      : 'bg-slate-800/80 border-slate-700/80 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 ${
                      isSelected ? 'bg-white text-emerald-800' : 'bg-slate-700 text-slate-300'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span className="text-xs font-semibold truncate">{stop.name.split('&')[0].trim()}</span>
                </button>
              );
            })}
          </div>

          {/* Stylized Island Map Canvas */}
          <div className="relative h-64 sm:h-72 w-full bg-slate-950/70 rounded-2xl border border-slate-800 p-4 flex items-center justify-center overflow-hidden">
            <svg
              viewBox="0 0 100 100"
              className="h-full w-auto max-w-full drop-shadow-[0_0_15px_rgba(16,185,129,0.15)]"
            >
              {/* Stylized Sri Lanka Island Polygon */}
              <path
                d="M 45 10 C 65 15, 75 35, 78 55 C 80 75, 65 92, 45 92 C 30 92, 22 75, 25 55 C 28 35, 35 15, 45 10 Z"
                fill="#0f172a"
                stroke="#334155"
                strokeWidth="1.2"
              />

              {/* Dotted Chauffeur Trajectory Path */}
              <polyline
                points="28,58 50,32 52,50 65,65 74,80 38,88 28,58"
                fill="none"
                stroke="#10b981"
                strokeWidth="1.2"
                strokeDasharray="2,2"
                className="opacity-70"
              />

              {/* Glowing Interactive Pins */}
              {STOPS.map((stop) => {
                const isSelected = selectedStop.id === stop.id;
                return (
                  <g
                    key={stop.id}
                    className="cursor-pointer transition-transform duration-300"
                    onClick={() => setSelectedStop(stop)}
                  >
                    {isSelected && (
                      <circle
                        cx={stop.coords.x}
                        cy={stop.coords.y}
                        r="5"
                        fill="#10b981"
                        className="animate-ping opacity-60"
                      />
                    )}
                    <circle
                      cx={stop.coords.x}
                      cy={stop.coords.y}
                      r={isSelected ? '3.5' : '2'}
                      fill={isSelected ? '#34d399' : '#94a3b8'}
                      stroke={isSelected ? '#ffffff' : '#475569'}
                      strokeWidth="0.8"
                    />
                  </g>
                );
              })}
            </svg>

            {/* Map Legend Hint */}
            <div className="absolute bottom-2.5 left-3 text-[10px] text-slate-400 font-montserrat flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Tap glowing pins to preview stop</span>
            </div>
          </div>
        </div>

        {/* Right Column: Detailed Preview Card of Selected Stop (lg:col-span-7) */}
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedStop.id}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="bg-slate-800/90 rounded-2xl border border-slate-700/80 overflow-hidden shadow-2xl flex flex-col sm:flex-row"
            >
              {/* Destination Image Banner */}
              <div className="relative h-48 sm:h-auto sm:w-5/12 shrink-0 bg-slate-950">
                <Image
                  src={selectedStop.image}
                  alt={selectedStop.name}
                  fill
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-slate-800/90" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-slate-950/80 backdrop-blur-md text-[11px] font-bold font-montserrat text-emerald-400 border border-white/10">
                  {selectedStop.badge}
                </span>
              </div>

              {/* Destination Content */}
              <div className="p-5 sm:p-6 sm:w-7/12 flex flex-col justify-between space-y-4">
                <div>
                  <h4 className="font-playfair text-xl sm:text-2xl font-medium text-white leading-tight">
                    {selectedStop.name}
                  </h4>

                  {/* Chauffeur Drive Time Pill */}
                  <div className="mt-2 flex items-center gap-1.5 text-xs text-amber-300 font-montserrat font-semibold bg-amber-950/40 border border-amber-500/20 px-2.5 py-1.5 rounded-lg">
                    <Clock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span className="truncate">{selectedStop.driveTime}</span>
                  </div>

                  <p className="mt-2.5 text-slate-300 text-xs sm:text-sm font-lato leading-relaxed">
                    {selectedStop.summary}
                  </p>

                  {/* Highlights Bullet List */}
                  <div className="mt-3 space-y-1.5 font-montserrat text-xs text-slate-300">
                    {selectedStop.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <MapPin className="w-3 h-3 text-emerald-400 shrink-0" />
                        <span className="truncate">{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Chauffeur Guarantee & Action Link */}
                <div className="pt-3 border-t border-slate-700/80 flex items-center justify-between gap-3 font-montserrat">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Dedicated Chauffeur Included</span>
                  </div>

                  <Link
                    href={`/tours/${selectedStop.itinerarySlug}`}
                    className="btn-press inline-flex items-center gap-1 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
                  >
                    <span>View Tours</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
