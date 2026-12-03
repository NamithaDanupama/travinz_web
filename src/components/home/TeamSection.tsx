'use client';

import { motion } from 'framer-motion';
import { TEAM_MEMBERS } from '@/data/team';
import { Award, MapPin } from 'lucide-react';
import Link from 'next/link';

export default function TeamSection() {
  return (
    <section className="py-24 bg-slate-50/70 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs sm:text-sm font-bold font-montserrat uppercase tracking-widest mb-3">
            Local Leadership & Expertise
          </span>
          <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-medium text-slate-900 tracking-tight">
            Meet Our Leadership Team
          </h2>
          <p className="mt-3 text-slate-700 text-base md:text-lg font-lato leading-relaxed">
            Backed by a decade in the industry, our founders and operations team ensure every tour is executed with precision, warmth, and genuine local pride.
          </p>
        </motion.div>

        {/* 3 Team Cards with Staggered Scroll-In Animation */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: idx * 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Monogram in rich Ceylon emerald/teal */}
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-700 to-ocean-800 text-white font-playfair text-xl font-bold flex items-center justify-center mb-6 shadow-md">
                  {member.name.split(' ').map((n) => n[0]).slice(0, 2).join('')}
                </div>

                <div className="flex items-center gap-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-700 font-montserrat mb-1">
                  <Award className="w-4 h-4 text-emerald-600" />
                  <span>{member.role}</span>
                </div>

                <h3 className="font-playfair text-2xl font-medium text-slate-900 mb-3">
                  {member.name}
                </h3>

                <p className="text-slate-700 text-sm sm:text-base leading-relaxed font-lato mb-6">
                  {member.bio}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm text-slate-600 font-montserrat">
                <span className="flex items-center gap-1.5 font-medium">
                  <MapPin className="w-4 h-4 text-emerald-600" />
                  {member.location}
                </span>
                <span className="font-bold text-ocean-700">Travinz Ceylon</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Banner with Motto */}
        <div className="mt-16 text-center">
          <p className="font-montserrat text-base sm:text-lg text-slate-900 font-bold tracking-widest uppercase">
            &ldquo;GO FAR ... GO FINE ... GO TRAVINZ&rdquo;
          </p>
          <div className="mt-3">
            <Link
              href="/about-us"
              className="btn-press inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-widest text-emerald-800 hover:text-emerald-900 active:scale-95 underline underline-offset-4 transition-all font-montserrat"
            >
              Read Full Company Story & Vision &rarr;
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
