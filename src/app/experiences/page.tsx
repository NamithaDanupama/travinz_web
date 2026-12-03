import Image from 'next/image';
import Link from 'next/link';
import { REVIEWS } from '@/data/reviews';
import { Star, Quote, MessageCircle } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Guest Experiences & Verified Reviews | Travinz Tourism',
  description:
    'Read genuine travel stories and verified reviews from international guests who explored Sri Lanka with Travinz Tourism private chauffeurs.',
};

export default function ExperiencesPage() {
  const experiencesGallery = [
    {
      title: "Sunrise Above the Clouds at Sigiriya",
      tag: "Cultural Heritage",
      image: "https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?auto=format&fit=crop&w=1000&q=80",
      description: "Ascending the UNESCO rock fortress before the crowds arrive. The morning mist over the ancient water gardens is an unforgettable sight.",
    },
    {
      title: "The Iconic Blue Train to Ella",
      tag: "Scenic Highlands",
      image: "https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=1000&q=80",
      description: "Hanging out the train window through emerald green tea hills and curving over the historic Nine Arch Bridge viaduct.",
    },
    {
      title: "Spotting the Elusive Leopard in Yala",
      tag: "Wildlife Safaris",
      image: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=1000&q=80",
      description: "Early dawn 4x4 private safari tracking big cats and herds of wild elephants drinking by natural watering holes.",
    },
    {
      title: "Sunset Strolls along Galle Dutch Fort",
      tag: "Living History",
      image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?auto=format&fit=crop&w=1000&q=80",
      description: "Cobblestone alleys, colonial architecture, gelato, and crashing Indian Ocean waves along 400-year-old stone ramparts.",
    },
  ];

  return (
    <div className="pt-28 pb-24 bg-slate-50/70">
      
      {/* Hero */}
      <section className="relative min-h-[48vh] flex items-center justify-center py-20 bg-slate-950 text-white overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1578328819058-b69f3a3b0f6b?auto=format&fit=crop&w=2000&q=80"
          alt="Sri Lanka guest experiences - Travinz"
          fill
          priority
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold uppercase tracking-widest border border-emerald-500/30">
            Moments That Matter
          </span>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-white tracking-tight">
            Our Guest Experiences
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Real stories, unforgettable memories, and verified reviews from travelers who experienced the wonder of Sri Lanka with our local team.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 space-y-20">
        
        {/* Curated Moments Gallery */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
              Unfiltered Highlights
            </span>
            <h2 className="font-serif text-3xl font-normal text-slate-900 mt-2">
              Everyday Magic in Ceylon
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {experiencesGallery.map((exp, i) => (
              <div
                key={i}
                className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200/80 flex flex-col justify-between"
              >
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={exp.image}
                    alt={exp.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="text-xs font-bold uppercase tracking-wider bg-slate-950/80 text-white px-3 py-1 rounded-full backdrop-blur-sm font-montserrat">
                      {exp.tag}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-playfair text-xl font-medium text-slate-900 leading-snug">
                      {exp.title}
                    </h3>
                    <p className="text-slate-700 text-sm sm:text-base mt-2 leading-relaxed font-lato">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Verified Reviews Section */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-emerald-800 font-montserrat bg-emerald-100 px-3.5 py-1.5 rounded-full">
              Customer Feedbacks
            </span>
            <h2 className="font-playfair text-3xl sm:text-4xl font-medium text-slate-900 mt-3">
              What Our Travelers Say
            </h2>
            <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-200 text-slate-800 text-sm font-montserrat font-semibold">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <span>4.9 / 5.0 Average Rating &bull; Google Inbound Partner</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {REVIEWS.map((rev) => (
              <div
                key={rev.id}
                className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm flex flex-col justify-between relative"
              >
                <Quote className="absolute top-6 right-6 w-8 h-8 text-slate-200 pointer-events-none" />

                <div className="space-y-4">
                  <div className="flex text-amber-500">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>

                  <p className="text-slate-800 text-base sm:text-lg leading-relaxed font-lato">
                    &ldquo;{rev.text}&rdquo;
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between font-montserrat">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{rev.flag}</span>
                      <h4 className="font-bold text-slate-900 text-base">{rev.author}</h4>
                    </div>
                    <p className="text-xs text-slate-600 font-medium">{rev.origin}</p>
                  </div>

                  <div className="text-right">
                    <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-md border border-emerald-100">
                      {rev.tourTaken}
                    </span>
                    <p className="text-xs text-slate-500 font-medium mt-1">{rev.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Banner */}
        <div className="bg-gradient-to-r from-slate-950 via-emerald-950 to-slate-950 text-white rounded-3xl p-8 sm:p-12 text-center max-w-3xl mx-auto space-y-6 shadow-xl border border-emerald-500/20">
          <h3 className="font-serif text-3xl font-normal">
            Ready to Create Your Own Sri Lankan Story?
          </h3>
          <p className="text-slate-300 text-sm max-w-lg mx-auto">
            Contact our travel planners directly. We will craft a bespoke itinerary tailored to your dream pace and wishlist.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              href="/#custom-journey"
              className="btn-press px-8 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md"
            >
              Design Your Custom Journey
            </Link>
            <a
              href="https://wa.me/94751851587"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-press inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/15 active:scale-95 text-white font-medium text-xs border border-white/15 transition-all"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp Consultation</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
