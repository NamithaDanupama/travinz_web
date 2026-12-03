'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowUpRight, MapPin, Sparkles } from 'lucide-react';

interface CinematicSlide {
  id: string;
  number: string;
  title: string;
  location: string;
  badge: string;
  teaser: string;
  image: string;
  itineraryLink: string;
}

const SLIDES: CinematicSlide[] = [
  {
    id: 'sigiriya',
    number: '01',
    title: 'The Sky Palace of King Kashyapa',
    location: 'Sigiriya • Cultural Triangle',
    badge: 'UNESCO 5th-Century Citadel',
    teaser: 'Ascend gravity-defying lion paws above emerald canopy mists to touch ruins that stood untouched across fifteen centuries.',
    image: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1800&q=85',
    itineraryLink: '/tours/8-days',
  },
  {
    id: 'ella',
    number: '02',
    title: 'Colonial Stone Arches in Cloud Valleys',
    location: 'Nine Arch Bridge • Ella Highlands',
    badge: '1,800m Altitude Mountain Rail',
    teaser: 'Feel the morning mountain chill as the iconic Ceylon blue locomotive cuts across stone viaducts wrapped in century-old tea estates.',
    image: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=1800&q=85',
    itineraryLink: '/tours/8-days',
  },
  {
    id: 'yala',
    number: '03',
    title: 'Where Big Cats Rule The Coastal Frontier',
    location: 'Yala National Park • Southern Wilderness',
    badge: 'World’s Densest Leopard Sanctuary',
    teaser: 'Private 4x4 open-air game drives tracking the Sri Lankan leopard across sunlit granite outcrops and coastal lagoons.',
    image: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1800&q=85',
    itineraryLink: '/tours/12-days',
  },
  {
    id: 'galle',
    number: '04',
    title: '17th-Century Bastions & Turquoise Bays',
    location: 'Galle Fort & Mirissa Coast',
    badge: 'Living Dutch Bastions & Whales',
    teaser: 'Wander cobblestone lanes lined with artisan gem studios before private catamarans cruise into the ocean to encounter blue whales.',
    image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1800&q=85',
    itineraryLink: '/tours/14-days',
  },
];

export default function ConceptCinematicSlider() {
  const [current, setCurrent] = useState(0);

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  };

  // Auto-advance slide every 7 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const slide = SLIDES[current];

  return (
    <div className="w-full relative rounded-3xl overflow-hidden shadow-2xl h-[500px] sm:h-[560px] md:h-[600px] bg-slate-950 border border-slate-800">
      {/* Background Image Carousel with Smooth Crossfade */}
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            sizes="100vw"
            priority
            className="object-cover object-center"
          />
          {/* Luminous Cinematic Vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-black/35" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-transparent to-slate-950/60" />
        </motion.div>
      </AnimatePresence>

      {/* Top Bar: Concept Badge & Slide Counter */}
      <div className="absolute top-5 left-5 right-5 sm:top-8 sm:left-8 sm:right-8 z-20 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-950/80 backdrop-blur-md text-emerald-300 text-xs font-bold font-montserrat uppercase tracking-wider border border-white/15">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          <span>Cinematic Travel Showcase</span>
        </span>

        <div className="flex items-center gap-2 bg-slate-950/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white font-montserrat text-xs font-bold">
          <span className="text-emerald-400">{slide.number}</span>
          <span className="text-slate-500">/</span>
          <span className="text-slate-400">04</span>
        </div>
      </div>

      {/* Main Content Overlay */}
      <div className="absolute inset-0 z-10 flex flex-col justify-end p-5 sm:p-8 md:p-12 max-w-3xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="space-y-3"
          >
            <div className="flex items-center gap-2 font-montserrat text-xs font-bold text-amber-300">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>{slide.location}</span>
              <span className="text-white/40">&bull;</span>
              <span className="text-emerald-300 uppercase tracking-wider text-[11px]">{slide.badge}</span>
            </div>

            <h3 className="font-playfair text-2xl sm:text-4xl md:text-5xl font-medium text-white leading-tight drop-shadow-md">
              {slide.title}
            </h3>

            <p className="text-slate-200 text-xs sm:text-sm md:text-base font-lato leading-relaxed max-w-2xl drop-shadow">
              {slide.teaser}
            </p>

            <div className="pt-2 flex items-center gap-3 font-montserrat">
              <Link
                href={slide.itineraryLink}
                className="btn-press inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-lg shadow-emerald-950/50"
              >
                <span>View Curated Itinerary</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Controls: Prev / Next & Thumbnails */}
      <div className="absolute bottom-5 right-5 sm:bottom-8 sm:right-8 z-20 flex items-center gap-2">
        <button
          onClick={prevSlide}
          className="btn-press w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-slate-900/85 hover:bg-slate-800 text-white flex items-center justify-center transition-all border border-white/20 active:scale-90"
          aria-label="Previous destination"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          onClick={nextSlide}
          className="btn-press w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-slate-900/85 hover:bg-slate-800 text-white flex items-center justify-center transition-all border border-white/20 active:scale-90"
          aria-label="Next destination"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
