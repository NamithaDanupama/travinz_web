'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Compass, Sparkles } from 'lucide-react';

interface WorldItem {
  id: string;
  number: string;
  title: string;
  region: string;
  tagline: string;
  badge: string;
  image: string;
  highlights: string[];
  itineraryLink: string;
}

const WORLDS: WorldItem[] = [
  {
    id: 'ancient',
    number: '01',
    title: 'The Ancient Kingdom',
    region: 'Cultural Triangle',
    tagline: 'Gravity-defying rock citadels and sacred cave frescoes preserved across 2,500 years.',
    badge: 'UNESCO Citadel • 5th Century',
    image: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1000&q=85',
    highlights: ['Sigiriya Lion Rock', 'Dambulla Golden Caves', 'Minneriya Wild Elephants'],
    itineraryLink: '/tours/8-days',
  },
  {
    id: 'highlands',
    number: '02',
    title: 'Highland Tea & Rail',
    region: 'Central Highlands',
    tagline: 'Misty cloud forests, colonial mountain train bridges, and century-old emerald tea estates.',
    badge: '1,800m Altitude • Blue Train',
    image: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=1000&q=85',
    highlights: ['Nine Arch Bridge', 'Scenic Mountain Train', 'Boutique Tea Bungalows'],
    itineraryLink: '/tours/8-days',
  },
  {
    id: 'safari',
    number: '03',
    title: 'The Wild Frontier',
    region: 'Southern Wilderness',
    tagline: 'Untamed coastal scrublands where big cats roam free beside crashing turquoise waves.',
    badge: 'World’s Highest Leopard Density',
    image: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1000&q=85',
    highlights: ['Yala Leopard Safari', 'Sloth Bears & Tuskers', 'Luxury Glamping Under Stars'],
    itineraryLink: '/tours/12-days',
  },
  {
    id: 'coastal',
    number: '04',
    title: 'The Golden Coast',
    region: 'Southern & West Coast',
    tagline: 'Living 17th-century cobblestone Dutch fortresses, coconut palm hills, and blue whale waters.',
    badge: 'Colonial Ramparts & Marine Haven',
    image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1000&q=85',
    highlights: ['Galle Fort Ramparts', 'Mirissa Catamaran Whales', 'Private Beachfront Villas'],
    itineraryLink: '/tours/14-days',
  },
];

export default function ConceptFourWorlds() {
  return (
    <div className="w-full">
      {/* 4 Portrait Editorial Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {WORLDS.map((world, idx) => (
          <motion.div
            key={world.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="group relative rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 h-[460px] sm:h-[500px] flex flex-col justify-between bg-slate-950 border border-slate-200/40"
          >
            {/* Background Image with Cinematic Ken-Burns Effect */}
            <Image
              src={world.image}
              alt={world.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out opacity-85 group-hover:opacity-95"
            />

            {/* Gradient Scrims: Dark top vignette and deep bottom gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-black/30 pointer-events-none" />

            {/* Top Bar: Number & Region Badge */}
            <div className="relative z-10 p-5 flex items-center justify-between">
              <span className="font-playfair text-2xl font-bold text-emerald-300/90 tracking-wider">
                {world.number}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-white text-[11px] font-semibold font-montserrat border border-white/20">
                <Compass className="w-3 h-3 text-emerald-400" />
                {world.region}
              </span>
            </div>

            {/* Bottom Content Area */}
            <div className="relative z-10 p-5 sm:p-6 space-y-2.5">
              <span className="inline-block text-[11px] font-bold font-montserrat uppercase tracking-wider text-emerald-300 drop-shadow">
                {world.badge}
              </span>

              <h3 className="font-playfair text-2xl sm:text-3xl font-medium text-white group-hover:text-emerald-200 transition-colors leading-tight drop-shadow-md">
                {world.title}
              </h3>

              <p className="text-slate-200 text-xs sm:text-sm font-lato leading-relaxed line-clamp-2 drop-shadow">
                {world.tagline}
              </p>

              {/* Highlights Micro-Pills */}
              <div className="pt-1 flex flex-wrap gap-1.5 font-montserrat">
                {world.highlights.slice(0, 2).map((h, i) => (
                  <span
                    key={i}
                    className="text-[10px] sm:text-[11px] font-semibold bg-white/15 backdrop-blur-md text-white px-2 py-0.5 rounded-md border border-white/10 truncate max-w-[95%]"
                  >
                    {h}
                  </span>
                ))}
              </div>

              {/* Action Button */}
              <div className="pt-2 border-t border-white/10 font-montserrat">
                <Link
                  href={world.itineraryLink}
                  className="btn-press inline-flex items-center justify-between w-full text-xs font-bold text-white group-hover:text-emerald-300 transition-colors py-1"
                >
                  <span>Explore Curated Tours</span>
                  <div className="w-6 h-6 rounded-full bg-white/10 group-hover:bg-emerald-500 text-white flex items-center justify-center transition-all">
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
