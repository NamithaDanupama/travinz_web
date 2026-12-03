import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { TOURS } from '@/data/tours';
import { Clock, CheckCircle2, XCircle, MessageCircle, Bed, ShieldCheck, MapPin } from 'lucide-react';
import type { Metadata } from 'next';

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return TOURS.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const tour = TOURS.find((t) => t.slug === params.slug);
  if (!tour) return { title: 'Tour Not Found' };

  return {
    title: `${tour.title} | Private Sri Lanka Tour`,
    description: tour.overview,
    openGraph: {
      title: `${tour.title} - Travinz Tourism Sri Lanka`,
      description: tour.overview,
      images: [{ url: tour.heroImage }],
    },
  };
}

export default function TourDetailPage({ params }: Props) {
  const tour = TOURS.find((t) => t.slug === params.slug);
  if (!tour) notFound();

  return (
    <div className="pt-28 pb-24 bg-slate-50/70">
      {/* Hero Banner */}
      <section className="relative min-h-[50vh] flex items-end pb-16 bg-slate-950 text-white overflow-hidden">
        <Image
          src={tour.heroImage}
          alt={tour.title}
          fill
          priority
          className="object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-semibold uppercase tracking-wider mb-4 shadow-sm">
            <Clock className="w-3.5 h-3.5" />
            <span>{tour.durationDays} Days / {tour.durationDays - 1} Nights</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal leading-tight max-w-4xl">
            {tour.title}
          </h1>

          <p className="mt-4 text-slate-300 text-base sm:text-lg max-w-2xl font-light">
            {tour.subtitle}
          </p>
        </div>
      </section>

      {/* Main Grid Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column: Itinerary Details */}
        <div className="lg:col-span-8 space-y-10">
          
          {/* Overview */}
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-sm space-y-4">
            <h2 className="font-serif text-2xl font-normal text-slate-900">
              Trip Overview
            </h2>
            <p className="text-slate-700 text-base leading-relaxed">
              {tour.overview}
            </p>

            {/* Route Stops */}
            <div className="pt-4 border-t border-slate-100">
              <span className="text-xs uppercase tracking-wider text-slate-400 font-bold block mb-2">
                Route Trajectory
              </span>
              <div className="flex flex-wrap gap-2">
                {tour.route.map((r, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center text-xs font-semibold bg-emerald-50 text-emerald-800 px-3 py-1.5 rounded-lg border border-emerald-100"
                  >
                    {r}
                    {i < tour.route.length - 1 && <span className="ml-2 text-ocean-600">&rarr;</span>}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Detailed Day-by-Day Program */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl font-normal text-slate-900">
                Tour Plan & Daily Itinerary
              </h2>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                100% Customizable
              </span>
            </div>

            <div className="space-y-4">
              {tour.itinerary.map((day) => (
                <div
                  key={day.day}
                  className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-3"
                >
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-md border border-emerald-100">
                      Day {day.day} &bull; {day.location}
                    </span>
                    {day.stay && (
                      <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 font-medium">
                        <Bed className="w-3.5 h-3.5 text-ocean-600" />
                        <span>Stay: {day.stay}</span>
                      </span>
                    )}
                  </div>

                  <h3 className="font-serif text-xl font-normal text-slate-900">
                    {day.title}
                  </h3>

                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                    {day.description}
                  </p>

                  <div className="pt-2 flex flex-wrap gap-2">
                    {day.highlights.map((h, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1.5 text-xs text-slate-700 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-md"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Inclusions & Exclusions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="font-serif text-xl font-normal text-slate-900 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>Tour Includes</span>
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {tour.included.map((inc, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold mt-0.5">&bull;</span>
                    <span>{inc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-4">
              <h3 className="font-serif text-xl font-normal text-slate-900 flex items-center gap-2">
                <XCircle className="w-5 h-5 text-rose-500" />
                <span>Tour Excludes</span>
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-700">
                {tour.excluded.map((exc, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-rose-500 font-bold mt-0.5">&bull;</span>
                    <span>{exc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Payment & Cancellation Policy */}
          <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-4">
            <h3 className="font-serif text-xl font-normal text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-ocean-600" />
              <span>Payment & Cancellation Policy</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-slate-700">
              <div className="space-y-2">
                <h4 className="font-semibold text-slate-900">Payment Policy</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  A deposit is required to confirm booking and secure vehicle & hotel reservations. Remaining balance can be completed 15 days prior to arrival or as agreed in your quote.
                </p>
              </div>
              <div className="space-y-2">
                <h4 className="font-semibold text-slate-900">Cancellation Policy</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Cancellations 30+ days prior to travel are eligible for refund minus administrative bank charges. Later cancellations are subject to partner hotel terms.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Sticky Booking Card */}
        <div className="lg:col-span-4">
          <div className="sticky top-28 bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 text-white rounded-3xl p-8 border border-emerald-500/20 shadow-2xl space-y-6">
            <div>
              <span className="text-xs uppercase tracking-wider text-slate-300 font-montserrat font-bold">Starting Price</span>
              <p className="font-playfair text-3xl sm:text-4xl font-bold text-emerald-400 mt-1">
                ${tour.startingPriceUSD}{' '}
                <span className="text-xs font-normal text-slate-300 font-montserrat">/ person</span>
              </p>
              <p className="text-xs text-slate-300 mt-1.5 font-lato leading-relaxed">
                Based on double occupancy. Price varies by hotel tier & season.
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/10 text-sm text-slate-300 font-lato">
              <div className="flex items-center justify-between">
                <span>Best Season:</span>
                <span className="font-semibold text-white">{tour.bestSeason}</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Transport:</span>
                <span className="font-semibold text-white">Private Luxury AC Vehicle</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Languages:</span>
                <span className="font-semibold text-white">English / German Guide</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-3 pt-2 font-montserrat">
              <a
                href={`https://wa.me/94751851587?text=Hello%20Travinz!%20I%20am%20interested%20in%20booking%20or%20customizing%20the%20${encodeURIComponent(
                  tour.title
                )}%20(Starting%20$${tour.startingPriceUSD}).`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Inquire on WhatsApp</span>
              </a>

              <Link
                href="/#custom-journey"
                className="btn-press w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-ocean-600 hover:bg-ocean-500 active:scale-95 text-white font-semibold text-xs uppercase tracking-wider transition-all shadow-md"
              >
                <span>Customize This Trip</span>
              </Link>
            </div>

            {/* Direct Phone Support */}
            <div className="pt-4 border-t border-white/10 text-xs space-y-2 text-slate-400">
              <p className="font-semibold text-white">Prefer to talk directly?</p>
              <a href="tel:+491521286091" className="btn-press flex items-center gap-2 hover:text-ocean-300 active:scale-95 transition-all">
                <span>🇩🇪 Germany:</span> <span className="font-semibold text-slate-200">+49 1521 286091</span>
              </a>
              <a href="tel:+94751851587" className="btn-press flex items-center gap-2 hover:text-emerald-300 active:scale-95 transition-all">
                <span>🇱🇰 Sri Lanka:</span> <span className="font-semibold text-slate-200">+94 75 185 1587</span>
              </a>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
