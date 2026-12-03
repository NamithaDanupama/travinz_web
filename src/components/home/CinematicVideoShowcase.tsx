'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  MapPin, 
  Volume2, 
  VolumeX, 
  ChevronLeft, 
  ChevronRight, 
  ArrowDown
} from 'lucide-react';

interface VideoDestination {
  id: string;
  number: string;
  name: string;
  title: string;
  location: string;
  tagline: string;
  poster: string;
  video: string;
}

const DESTINATIONS: VideoDestination[] = [
  {
    id: 'sigiriya',
    number: '01',
    name: 'Sigiriya',
    title: 'The Citadel in the Clouds',
    location: 'Sigiriya • Cultural Triangle',
    tagline: 'A 5th-century royal sky fortress rising through morning jungle mists.',
    poster: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=2000&q=85',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-a-foggy-mountain-forest-41559-large.mp4',
  },
  {
    id: 'ella',
    number: '02',
    name: 'Ella & Nine Arch',
    title: 'The Alpine Cloud Forest & Rail',
    location: 'Nine Arch Bridge • Central Highlands',
    tagline: 'The iconic Ceylon blue locomotive cutting across emerald tea valleys.',
    poster: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?auto=format&fit=crop&w=2000&q=85',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-train-passing-through-nature-41555-large.mp4',
  },
  {
    id: 'yala',
    number: '03',
    name: 'Yala Safari',
    title: 'Untamed Safari Sanctuaries',
    location: 'Yala Wilderness • Southern Sanctuaries',
    tagline: 'Where wild leopards and tusker herds roam free beside coastal dunes.',
    poster: 'https://images.unsplash.com/photo-1581852017103-68ac6550407b?auto=format&fit=crop&w=2000&q=85',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-wild-elephant-walking-in-the-savannah-42777-large.mp4',
  },
  {
    id: 'galle',
    number: '04',
    name: 'Galle & Mirissa',
    title: '17th-Century Bastions & Ocean Bays',
    location: 'Galle Dutch Fort & Mirissa Coast',
    tagline: 'Cobblestone colonial ramparts meeting turquoise Indian Ocean surf.',
    poster: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=2000&q=85',
    video: 'https://assets.mixkit.co/videos/preview/mixkit-waves-coming-to-the-beach-5016-large.mp4',
  },
];

export default function CinematicVideoShowcase() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [videoFailed, setVideoFailed] = useState<Record<string, boolean>>({});
  const videoRef = useRef<HTMLVideoElement>(null);
  const touchStartX = useRef<number>(0);
  const touchEndX = useRef<number>(0);

  const current = DESTINATIONS[currentIndex];

  // Auto-advance slides every 8 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === DESTINATIONS.length - 1 ? 0 : prev + 1));
    }, 8000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const goToSlide = (idx: number) => {
    setCurrentIndex(idx);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? DESTINATIONS.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === DESTINATIONS.length - 1 ? 0 : prev + 1));
  };

  const handleVideoError = (id: string) => {
    setVideoFailed((prev) => ({ ...prev, [id]: true }));
  };

  // Mobile Touch Swipe Handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  };

  return (
    <section 
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="relative w-full h-[100dvh] min-h-[100dvh] overflow-hidden bg-slate-950 flex flex-col justify-between select-none"
    >
      {/* Background Video / Animated High-Res Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 w-full h-full"
          >
            {videoFailed[current.id] ? (
              // High-res Image Fallback with Ken-Burns Motion
              <Image
                src={current.poster}
                alt={current.title}
                fill
                priority
                sizes="100vw"
                className="object-cover object-center scale-105 transition-transform duration-[8000ms] ease-out"
              />
            ) : (
              // Ambient Autoplaying Video Stream
              <video
                ref={videoRef}
                autoPlay
                loop
                muted={isMuted}
                playsInline
                poster={current.poster}
                onError={() => handleVideoError(current.id)}
                className="w-full h-full object-cover object-center"
              >
                <source src={current.video} type="video/mp4" />
              </video>
            )}

            {/* Cinematic Gradient Scrim: Lighter in center for pure video clarity, subtle vignetting for text */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-black/35" />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-transparent to-slate-950/40" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Top Header Bar: Clean & Minimalist */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-8 sm:pt-10 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-950/70 backdrop-blur-md text-emerald-300 text-xs font-bold font-montserrat uppercase tracking-wider border border-white/15 shadow-md">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          <span>The Beauty of Ceylon</span>
        </span>

        {/* Audio Mute & Navigation Buttons */}
        <div className="flex items-center gap-2.5">
          {/* Sound Toggle */}
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="btn-press inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/70 backdrop-blur-md text-white text-xs font-semibold font-montserrat border border-white/15 hover:bg-slate-900 transition-all"
            aria-label={isMuted ? 'Unmute video audio' : 'Mute video audio'}
          >
            {isMuted ? (
              <>
                <VolumeX className="w-3.5 h-3.5 text-slate-400" />
                <span className="hidden sm:inline text-slate-300 text-[11px]">Sound Off</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden sm:inline text-emerald-300 text-[11px]">Sound On</span>
              </>
            )}
          </button>

          {/* Discreet Prev / Next Slide Controls */}
          <div className="flex items-center gap-1">
            <button
              onClick={prevSlide}
              className="btn-press w-8 h-8 rounded-full bg-slate-950/70 backdrop-blur-md text-white flex items-center justify-center border border-white/15 hover:bg-slate-900 transition-all active:scale-90"
              aria-label="Previous destination"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextSlide}
              className="btn-press w-8 h-8 rounded-full bg-slate-950/70 backdrop-blur-md text-white flex items-center justify-center border border-white/15 hover:bg-slate-900 transition-all active:scale-90"
              aria-label="Next destination"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Focus: Pure Cinematic Typography (No Buttons, No Bullets, Unobstructed Video) */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-12 sm:pb-16 flex flex-col justify-end">
        <div className="max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="space-y-2.5"
            >
              {/* Location Tag */}
              <div className="flex items-center gap-2 font-montserrat text-xs sm:text-sm font-bold text-amber-300 drop-shadow">
                <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 shrink-0" />
                <span className="tracking-wide">{current.location}</span>
              </div>

              {/* Title: Big, Bold, Evocative */}
              <h2 className="font-playfair text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-medium text-white leading-[1.1] drop-shadow-[0_2px_18px_rgba(0,0,0,0.8)]">
                {current.title}
              </h2>

              {/* Tagline: Single Poetic Line */}
              <p className="text-slate-100 text-sm sm:text-base md:text-lg font-lato leading-relaxed drop-shadow-[0_1px_8px_rgba(0,0,0,0.7)] max-w-2xl">
                {current.tagline}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Bar: Minimalist Dash Indicators & Scroll Cue */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-6 sm:pb-8 flex items-center justify-between">
        {/* Sleek Minimalist Dash Indicators (Replaces bulky buttons) */}
        <div className="flex items-center gap-2.5 font-montserrat">
          {DESTINATIONS.map((dest, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={dest.id}
                onClick={() => goToSlide(idx)}
                className="btn-press group flex items-center gap-2 py-2 focus:outline-none"
                aria-label={`Jump to ${dest.name}`}
              >
                <div className="relative w-10 sm:w-16 h-1 rounded-full bg-white/25 overflow-hidden transition-all group-hover:bg-white/40">
                  {isActive && (
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 8, ease: 'linear' }}
                      className="absolute inset-0 bg-emerald-400 origin-left"
                    />
                  )}
                </div>
                <span className={`text-[11px] font-bold hidden sm:inline transition-colors ${
                  isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-300'
                }`}>
                  {dest.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Ambient Slide Counter & Scroll Hint */}
        <div className="flex items-center gap-4 text-slate-300 font-montserrat text-xs">
          <div className="hidden sm:flex items-center gap-1.5 text-slate-400 text-xs">
            <span className="text-white font-bold">{current.number}</span>
            <span>/</span>
            <span>04</span>
          </div>

          <div className="flex items-center gap-1.5 text-slate-300 animate-pulse">
            <span className="text-[11px] uppercase tracking-wider font-semibold hidden md:inline">
              Scroll for Itineraries
            </span>
            <ArrowDown className="w-3.5 h-3.5 text-emerald-400" />
          </div>
        </div>
      </div>
    </section>
  );
}
