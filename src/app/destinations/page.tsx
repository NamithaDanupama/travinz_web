import Image from 'next/image';
import Link from 'next/link';
import { DESTINATIONS } from '@/data/destinations';
import { MapPin, CheckCircle2, ChevronRight, MessageCircle, Calendar } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Top Travel Destinations in Sri Lanka | Sigiriya, Kandy, Ella, Yala',
  description:
    'Discover the most iconic regions of Sri Lanka. From the ancient UNESCO fortress of Sigiriya to misty tea valleys in Ella and wild leopard safaris in Yala.',
};

export default function DestinationsPage() {
  return (
    <div className="pt-32 pb-24 bg-slate-50/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs sm:text-sm font-bold font-montserrat uppercase tracking-widest mb-3">
            Island Geography
          </span>
          <h1 className="font-playfair text-4xl sm:text-5xl font-medium text-slate-900 tracking-tight">
            Iconic Sri Lankan Destinations
          </h1>
          <p className="mt-4 text-slate-700 text-base md:text-lg font-lato leading-relaxed">
            Sri Lanka’s compact geography lets you travel from mist-shrouded mountain cloud forests to tropical leopard savannas and golden surf beaches in just a few hours.
          </p>
        </div>

        {/* Destination List Cards */}
        <div className="space-y-16">
          {DESTINATIONS.map((dest, idx) => (
            <div
              key={dest.id}
              id={dest.id}
              className={`bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200/80 grid grid-cols-1 lg:grid-cols-12 ${
                idx % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Image Column */}
              <div
                className={`lg:col-span-6 relative min-h-[350px] lg:min-h-full ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <Image
                  src={dest.image}
                  alt={dest.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 left-4 z-10 font-montserrat">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-950/75 backdrop-blur-md text-white text-xs sm:text-sm font-semibold border border-white/20">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    {dest.region}
                  </span>
                </div>
              </div>

              {/* Content Column */}
              <div
                className={`lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between ${
                  idx % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                <div className="space-y-4">
                  <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-800 font-montserrat">
                    {dest.tagline}
                  </p>
                  <h2 className="font-playfair text-3xl sm:text-4xl font-medium text-slate-900">
                    {dest.name}
                  </h2>
                  <p className="text-slate-700 text-base sm:text-lg leading-relaxed font-lato">
                    {dest.description}
                  </p>

                  <div className="pt-2">
                    <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-600 font-montserrat mb-3">
                      Key Experiences & Sights:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-lato">
                      {dest.highlights.map((h, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-slate-800">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span className="font-medium">{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {dest.bestSeason && (
                    <div className="pt-2">
                      <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 bg-slate-100 px-3.5 py-1.5 rounded-lg border border-slate-200/80 font-montserrat">
                        <Calendar className="w-4 h-4 text-emerald-600" />
                        <span>{dest.bestSeason}</span>
                      </span>
                    </div>
                  )}
                </div>

                <div className="pt-8 mt-6 border-t border-slate-100 flex flex-wrap items-center gap-3 font-montserrat">
                  <Link
                    href={`/#custom-journey`}
                    className="btn-press inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 hover:bg-slate-800 active:scale-95 text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all"
                  >
                    <span>Include in My Trip</span>
                    <ChevronRight className="w-4 h-4 text-emerald-400" />
                  </Link>

                  <a
                    href={`https://wa.me/94751851587?text=Hello%20Travinz!%20I%20would%20like%20to%20visit%20${encodeURIComponent(
                      dest.name
                    )}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-50 text-emerald-800 hover:bg-emerald-100 active:scale-95 border border-emerald-200 text-xs sm:text-sm font-bold transition-all"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-600" />
                    <span>Ask a Specialist</span>
                  </a>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
