import Image from 'next/image';
import Link from 'next/link';
import { TEAM_MEMBERS } from '@/data/team';
import { Compass, Heart, CheckCircle2, ChevronRight, Globe, MapPin } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Travinz Tourism | Our Story, Vision & Leadership Team',
  description:
    'Learn about Travinz Tourism, operating inbound journeys across Sri Lanka since 2016. Meet founders Maas Zayan Gunawijaya, Pradeep Rajapaksha, and our international concierge team.',
};

export default function AboutUsPage() {
  return (
    <div className="pt-28 pb-24 bg-slate-50/70">
      
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center py-20 bg-slate-950 text-white overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&w=2000&q=80"
          alt="Sri Lanka scenic highlands - Travinz Tourism"
          fill
          priority
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs sm:text-sm font-bold font-montserrat uppercase tracking-widest border border-emerald-500/30">
            10 Years In The Industry &bull; Founded 2016
          </span>

          <h1 className="font-playfair text-4xl sm:text-5xl md:text-6xl font-medium text-white tracking-tight leading-tight">
            Where Every Journey is <span className="text-emerald-400 font-medium">Expertly Curated</span>
          </h1>

          <p className="text-slate-200 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-lato">
            At Travinz Tourism, we are more than a travel agency — we are your dedicated gateway to the authentic wonders of Sri Lanka.
          </p>

          <p className="font-montserrat text-emerald-400 text-sm sm:text-base font-bold tracking-widest pt-2">
            GO FAR &bull; GO FINE &bull; GO TRAVINZ
          </p>
        </div>
      </section>

      {/* Main Story */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 space-y-16">
        
        {/* Story Section */}
        <div className="bg-white rounded-3xl p-8 sm:p-14 border border-slate-200/80 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
              Our Passion & Origins
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-slate-900 leading-tight">
              Crafting Experiences That Transcend the Ordinary
            </h2>
            <p className="text-slate-700 text-base leading-relaxed">
              Founded on a deep passion for travel and an intimate knowledge of our island home, we believe every journey should be a story of discovery, connection, and inspiration. We don’t just plan itineraries; we curate immersive experiences that reveal the true heart of Sri Lanka—its breathtaking landscapes, rich cultural tapestry, and the warm spirit of its people.
            </p>
            <p className="text-slate-700 text-base leading-relaxed">
              Our expertise lies in transforming your vision into reality with a strong focus on personalized service, comfort, and authenticity. From the moment you land until your departure, we handle every detail, ensuring your adventure becomes a collection of lifelong memories.
            </p>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 text-white rounded-2xl p-8 space-y-6 shadow-xl border border-emerald-500/20">
            <h3 className="font-serif text-2xl font-normal text-emerald-300">
              Unbeatable Value & Local Expertise
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              Operating directly from Sri Lanka allows us to offer exceptional value. We leverage our direct relationships with trusted local partners—from boutique hotels to certified naturalist guides—to provide genuine, high-quality experiences at reasonable prices, without hidden international markups.
            </p>
            <div className="space-y-2 pt-2 border-t border-white/10 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Zero middleman commission bloat</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Direct fleet ownership & private chauffeurs</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Dual European & Sri Lankan representation</span>
              </div>
            </div>
          </div>
        </div>

        {/* Vision & Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold">
              <Compass className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-slate-900">Our Vision</h3>
            <p className="text-slate-600 text-base leading-relaxed">
              To be the definitive gateway for the world’s most discerning travelers, transforming Sri Lanka into the premier destination for immersive, authentic, and transformative journeys.
            </p>
          </div>

          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-sm space-y-4">
            <div className="w-12 h-12 rounded-xl bg-ocean-50 text-ocean-800 flex items-center justify-center font-bold">
              <Heart className="w-6 h-6 text-ocean-600" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-slate-900">Our Mission</h3>
            <p className="text-slate-600 text-base leading-relaxed">
              To expertly guide and seamlessly support every inbound client in discovering the soul of Sri Lanka. We curate unparalleled experiences that blend majestic landscapes, profound cultural heritage, and genuine human connection.
            </p>
          </div>
        </div>

        {/* Team Members Section */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700">
              The People Behind Your Journey
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-slate-900 mt-2">
              Our Leadership Team
            </h2>
            <p className="text-slate-600 text-sm mt-2">
              Dedicated professionals combining years of tourism industry experience with deep local knowledge.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-700 to-ocean-800 text-white font-serif text-xl font-bold flex items-center justify-center mb-6 shadow-md">
                    {member.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                  </div>

                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 block mb-1">
                    {member.role}
                  </span>

                  <h3 className="font-serif text-2xl font-normal text-slate-900 mb-3">
                    {member.name}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {member.bio}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                    {member.location}
                  </span>
                  <span className="font-semibold text-ocean-700">Travinz Ceylon</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Overseas Partnership Model */}
        <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-xl space-y-6">
          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-ocean-500/20 text-ocean-300 text-xs font-semibold uppercase tracking-wider border border-ocean-500/30">
              <Globe className="w-3.5 h-3.5" />
              <span>International Collaboration</span>
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white">
              What Our Overseas Partnership Model Means for You
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              When you book through our overseas partners or European desk, you receive the combined benefit of convenient booking, payment security, and our unmatched local expertise. Your experience in Sri Lanka is delivered directly by the Travinz team, ensuring authentic, high-quality service from within the country with 24/7 dedicated in-country concierge care.
            </p>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-6 text-xs text-slate-400">
              <span>🇩🇪 Munich Support Desk</span>
              <span>&bull;</span>
              <span>🇱🇰 Colombo Operations HQ</span>
            </div>

            <Link
              href="/#custom-journey"
              className="btn-press inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-emerald-600 to-ocean-600 hover:from-emerald-500 hover:to-ocean-500 active:scale-95 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md"
            >
              <span>Start Planning with Our Team</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
