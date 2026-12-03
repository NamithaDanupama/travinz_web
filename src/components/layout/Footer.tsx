'use client';

import Link from 'next/link';
import { Compass, Phone, Mail, MapPin, MessageCircle, Award, ArrowUpRight, ArrowUp } from 'lucide-react';
import { TOURS } from '@/data/tours';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Highlight Banner: Ocean Teal to Emerald */}
        <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 rounded-3xl p-8 md:p-12 border border-emerald-500/20 mb-16 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold uppercase tracking-widest mb-3 border border-emerald-500/30">
              GO FAR &bull; GO FINE &bull; GO TRAVINZ
            </span>
            <h3 className="font-serif text-2xl md:text-3xl lg:text-4xl font-normal text-white leading-tight">
              Ready to Design Your Dream Journey in Sri Lanka?
            </h3>
            <p className="text-slate-300 text-sm md:text-base mt-2">
              Speak directly with our local destination specialists. We reply promptly with a free, fully customized itinerary & quote.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <a
              href="https://wa.me/94751851587?text=Hello%20Travinz!%20I%20am%20ready%20to%20plan%20my%20Sri%20Lanka%20journey."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-semibold text-sm transition-all shadow-md"
            >
              <MessageCircle className="w-4 h-4 text-white" />
              <span>Chat on WhatsApp</span>
            </a>
            <Link
              href="/#custom-journey"
              className="btn-press inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/15 active:scale-95 text-white font-medium text-sm border border-white/15 transition-all backdrop-blur-sm"
            >
              <span>Trip Customizer Wizard</span>
              <ArrowUpRight className="w-4 h-4 text-emerald-400" />
            </Link>
          </div>
        </div>

        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-14 border-b border-white/10">
          
          {/* Brand & Credentials */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-950 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <Compass className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="font-playfair text-2xl font-bold tracking-wider text-white">TRAVINZ</span>
                <span className="text-xs uppercase tracking-[0.2em] text-ocean-300 font-bold font-montserrat">Tourism &bull; Ceylon</span>
              </div>
            </div>

            <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
              Operating since 2016, Travinz is a premier inbound destination management company crafting authentic, bespoke Sri Lankan journeys with private chauffeured luxury.
            </p>

            <div className="flex items-center gap-2 pt-2 text-xs text-emerald-400 font-medium">
              <Award className="w-4 h-4" />
              <span>10 Years in the Industry</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-base text-white mb-4">Explore</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/" className="hover:text-emerald-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/destinations" className="hover:text-emerald-400 transition-colors">
                  Destinations
                </Link>
              </li>
              <li>
                <Link href="/about-us" className="hover:text-emerald-400 transition-colors">
                  About Us & Leadership
                </Link>
              </li>
              <li>
                <Link href="/tours" className="hover:text-emerald-400 transition-colors">
                  Itineraries & Tours
                </Link>
              </li>
              <li>
                <Link href="/experiences" className="hover:text-emerald-400 transition-colors">
                  Guest Experiences & Feedbacks
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className="hover:text-emerald-400 transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Curated Itineraries */}
          <div>
            <h4 className="font-serif text-base text-white mb-4">Curated Itineraries</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              {TOURS.map((tour) => (
                <li key={tour.id}>
                  <Link
                    href={`/tours/${tour.slug}`}
                    className="hover:text-ocean-300 transition-colors flex items-center justify-between group"
                  >
                    <span>{tour.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-emerald-400" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Support */}
          <div>
            <h4 className="font-serif text-base text-white mb-4">Direct Support</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-ocean-400 mt-0.5 shrink-0" />
                <div className="flex flex-col text-xs">
                  <span className="text-slate-500">Germany Office:</span>
                  <a href="tel:+491521286091" className="text-white hover:text-ocean-300 font-medium">
                    🇩🇪 +49 1521 286091
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <div className="flex flex-col text-xs">
                  <span className="text-slate-500">Sri Lanka 24/7 Hotline:</span>
                  <a href="tel:+94751851587" className="text-white hover:text-emerald-400 font-medium">
                    🇱🇰 +94 75 185 1587
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <div className="flex flex-col text-xs">
                  <span className="text-slate-500">Email Inquiries:</span>
                  <a href="mailto:info@travinztourism.com" className="text-white hover:text-emerald-400 font-medium">
                    info@travinztourism.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                <span className="text-xs text-slate-400">
                  Colombo, Sri Lanka &bull; Munich, Germany
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>
            &copy; {new Date().getFullYear()} Travinz Tourism. All Rights Reserved. Reg No: PV 0023910.
          </p>
          <div className="flex items-center space-x-6">
            <Link href="/terms-and-conditions" className="hover:text-slate-300 transition-colors">
              Terms & Conditions
            </Link>
            <Link href="/privacy-policy" className="hover:text-slate-300 transition-colors">
              Privacy Policy
            </Link>
            <a href="https://wa.me/94751851587" className="text-emerald-400 hover:text-emerald-300">
              WhatsApp Support
            </a>
            <button
              onClick={() => {
                if (typeof window !== 'undefined') {
                  const lenis = (window as any).lenis;
                  if (lenis) {
                    lenis.scrollTo(0, { duration: 1.2 });
                  } else {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }
              }}
              className="btn-press inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 active:scale-90 text-slate-300 hover:text-white transition-all text-xs"
              aria-label="Back to Top of Page"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
