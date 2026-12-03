import Link from 'next/link';
import Image from 'next/image';
import { TOURS } from '@/data/tours';
import { Clock, CheckCircle2, ChevronRight, MessageCircle, Sparkles } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Curated Sri Lanka Tour Itineraries (6, 8, 12, 14 Days)',
  description:
    'Explore our handcrafted Sri Lanka tour packages with private luxury chauffeurs. Completely customizable routes featuring Sigiriya, Kandy, Ella, and Yala safari.',
};

export default function ToursPage() {
  return (
    <div className="pt-32 pb-24 bg-slate-50/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold uppercase tracking-widest mb-3">
            Handcrafted Journeys
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-slate-900 tracking-tight">
            Curated Sri Lanka Itineraries
          </h1>
          <p className="mt-4 text-slate-600 text-base md:text-lg">
            Every itinerary includes a dedicated modern air-conditioned vehicle, licensed professional chauffeur-guide, handpicked boutique hotels, and 24/7 localized support.
          </p>
        </div>

        {/* Tours List */}
        <div className="space-y-12">
          {TOURS.map((tour) => (
            <div
              key={tour.id}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-200/80 grid grid-cols-1 lg:grid-cols-12 hover:shadow-xl transition-all duration-300"
            >
              {/* Image Column */}
              <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-full bg-slate-950">
                <Image
                  src={tour.heroImage}
                  alt={tour.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute top-4 left-4 z-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-semibold uppercase tracking-wider shadow">
                    <Clock className="w-3.5 h-3.5" />
                    {tour.durationDays} Days / {tour.durationDays - 1} Nights
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 z-10 text-white">
                  <span className="text-xs text-slate-300">From</span>
                  <p className="font-serif text-2xl font-bold text-emerald-300">
                    ${tour.startingPriceUSD}{' '}
                    <span className="text-xs text-slate-200 font-normal">/ person</span>
                  </p>
                </div>
              </div>

              {/* Content Column */}
              <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-ocean-700 uppercase tracking-wider mb-2">
                    <Sparkles className="w-3.5 h-3.5 text-ocean-600" />
                    <span>{tour.travelStyle}</span>
                  </div>

                  <h2 className="font-serif text-2xl sm:text-3xl font-normal text-slate-900 mb-3">
                    {tour.title}
                  </h2>

                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {tour.overview}
                  </p>

                  {/* Route Stops */}
                  <div className="mb-6">
                    <p className="text-xs font-semibold uppercase text-slate-400 mb-2">
                      Key Destinations:
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {tour.route.map((r, i) => (
                        <span
                          key={i}
                          className="text-xs font-medium bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md"
                        >
                          {r}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Highlights */}
                  <div className="space-y-2 mb-8">
                    {tour.highlights.slice(0, 3).map((h, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <a
                    href={`https://wa.me/94751851587?text=Hello%20Travinz!%20I%20would%20like%20to%20inquire%20about%20the%20${encodeURIComponent(
                      tour.title
                    )}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white text-xs font-semibold transition-all shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Inquiry</span>
                  </a>

                  <Link
                    href={`/tours/${tour.slug}`}
                    className="btn-press w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-slate-900 hover:bg-slate-800 active:scale-95 text-white text-xs font-semibold uppercase tracking-wider transition-all"
                  >
                    <span>View Itinerary</span>
                    <ChevronRight className="w-4 h-4 text-emerald-400" />
                  </Link>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
