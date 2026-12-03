'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Menu, X, ChevronRight, Compass } from 'lucide-react';
import { useTripPlanner } from '@/context/TripPlannerContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { openPlanner } = useTripPlanner();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll on mobile when menu drawer is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Destinations', href: '/destinations' },
    { name: 'About Us', href: '/about-us' },
    { name: 'Tours', href: '/tours' },
    { name: 'Experiences', href: '/experiences' },
    { name: 'Contact Us', href: '/contact-us' },
  ];

  return (
    <>
      {/* Main Navigation Bar */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-slate-950/90 backdrop-blur-md shadow-lg py-3.5 border-b border-white/10'
            : 'bg-gradient-to-b from-black/50 via-black/20 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          {/* Brand Logo with Emerald Accent */}
          <Link href="/" className="group flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shadow-sm group-hover:scale-105 transition-transform">
              <Compass className="w-5 h-5 text-emerald-400 animate-[spin_25s_linear_infinite]" />
            </div>
            <div className="flex flex-col">
              <span className="font-playfair text-2xl md:text-3xl tracking-wider text-white font-medium">
                TRAVINZ
              </span>
              <span className="text-xs uppercase tracking-[0.22em] text-ocean-300 font-montserrat font-bold">
                Tourism &bull; Ceylon
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-slate-100 hover:text-ocean-300 text-sm font-montserrat font-medium tracking-wide transition-colors duration-200"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Action CTAs (Emerald WhatsApp + Ocean Blue Trip Planner) */}
          <div className="hidden sm:flex items-center space-x-3 font-montserrat">
            <a
              href="https://wa.me/94751851587?text=Hello%20Travinz!%20I%20would%20like%20to%20inquire%20about%20a%20tailor-made%20Sri%20Lanka%20itinerary."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-emerald-600/90 hover:bg-emerald-600 active:scale-95 text-white text-xs font-semibold border border-emerald-400/30 transition-all duration-200 shadow-sm"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={openPlanner}
              className="btn-press inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ocean-600 hover:bg-ocean-500 active:scale-95 text-white text-xs font-semibold uppercase tracking-wider transition-all duration-200 shadow-md hover:scale-[1.02]"
            >
              <span>Plan Trip</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="btn-press lg:hidden p-2 rounded-lg text-white hover:text-ocean-300 active:scale-90 transition-transform focus:outline-none"
            aria-label="Toggle Navigation"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu with Framer Motion Slide & Stagger Animation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0, y: -20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[100] flex flex-col justify-between p-6 overflow-y-auto"
            style={{ backgroundColor: '#090d16' }}
          >
            {/* Top Brand & Close Bar */}
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-white/10">
                <Link
                  href="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="btn-press flex items-center gap-3 active:scale-95 transition-transform"
                >
                  <div className="w-10 h-10 rounded-full bg-emerald-950 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                    <Compass className="w-5 h-5 text-emerald-400 animate-[spin_25s_linear_infinite]" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-playfair text-xl tracking-wider text-white font-bold">
                      TRAVINZ
                    </span>
                    <span className="text-xs uppercase tracking-[0.2em] text-ocean-400 font-montserrat font-bold">
                      Tourism &bull; Ceylon
                    </span>
                  </div>
                </Link>

                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="btn-press w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 active:bg-white/30 active:scale-90 text-white flex items-center justify-center transition-all border border-white/15"
                  aria-label="Close Menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-sm text-slate-300 tracking-wide mt-3 mb-6 font-montserrat font-medium">
                Where Every Journey is Expertly Curated
              </p>

              {/* High-Contrast Navigation Links with Staggered Slide */}
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  visible: { transition: { staggerChildren: 0.04, delayChildren: 0.06 } },
                }}
                className="flex flex-col space-y-1 font-montserrat"
              >
                {navLinks.map((link) => (
                  <motion.div
                    key={link.name}
                    variants={{
                      hidden: { opacity: 0, x: -14 },
                      visible: { opacity: 1, x: 0, transition: { duration: 0.22, ease: 'easeOut' } },
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="btn-press flex items-center justify-between px-3.5 py-3.5 rounded-xl text-base font-semibold text-white hover:text-ocean-300 hover:bg-white/5 active:bg-white/10 active:scale-[0.98] transition-all border-b border-white/5 last:border-b-0"
                    >
                      <span className="tracking-wide">{link.name}</span>
                      <ChevronRight className="w-4 h-4 text-emerald-400" />
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Bottom Hotlines & Action CTAs */}
            <div className="mt-8 pt-6 border-t border-white/10 space-y-4">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 space-y-2.5">
                <p className="text-xs uppercase tracking-wider text-slate-300 font-bold font-montserrat">
                  Direct Travel Hotlines
                </p>
                <a
                  href="tel:+491521286091"
                  className="btn-press flex items-center justify-between text-xs hover:text-ocean-300 active:scale-[0.98] py-1 border-b border-white/5 transition-all"
                >
                  <span className="flex items-center gap-2 text-slate-300">
                    <span>🇩🇪</span> <span>Germany:</span>
                  </span>
                  <span className="font-semibold text-white tracking-wide">+49 1521 286091</span>
                </a>
                <a
                  href="tel:+94751851587"
                  className="btn-press flex items-center justify-between text-xs hover:text-emerald-300 active:scale-[0.98] py-1 transition-all"
                >
                  <span className="flex items-center gap-2 text-slate-300">
                    <span>🇱🇰</span> <span>Sri Lanka:</span>
                  </span>
                  <span className="font-semibold text-white tracking-wide">+94 75 185 1587</span>
                </a>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <a
                  href="https://wa.me/94751851587?text=Hello%20Travinz!%20I%20would%20like%20to%20inquire%20about%20a%20tailor-made%20Sri%20Lanka%20itinerary."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-semibold text-xs text-center shadow-lg shadow-emerald-950/50 transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    openPlanner();
                  }}
                  className="btn-press flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-ocean-600 hover:bg-ocean-500 active:scale-95 text-white font-semibold text-xs text-center uppercase tracking-wider shadow-lg shadow-ocean-950/50 transition-all"
                >
                  <span>Plan Trip</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
