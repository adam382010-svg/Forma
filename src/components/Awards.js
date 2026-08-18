"use client";

import React from "react";
import Image from "next/image";
import { Award, Gavel, Landmark, Sparkles } from "lucide-react";

export default function Awards() {
  return (
    <section id="awards" className="relative py-16 lg:py-24 bg-[#060E1A] overflow-hidden">
      {/* Background blueprint grid */}
      <div className="absolute inset-0 blueprint-grid opacity-20 pointer-events-none" />

      {/* Decorative ambient gold lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-gradient-to-r from-[#E2C799]/10 via-[#F3E5AB]/5 to-transparent blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 lg:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E2C799]/10 border border-[#E2C799]/30 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#E2C799]" />
            <span className="text-xs font-sans tracking-[0.25em] uppercase text-[#E2C799] font-semibold">
              Recognition & Excellence
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-5xl text-white tracking-wide">
            Prize Fund & Awards
          </h2>
          <p className="font-sans text-slate-400 text-sm mt-3 uppercase tracking-widest">
            Recognizing exceptional diplomacy, leadership, and performance at FormaMUN 2026.
          </p>
          <div className="w-16 h-[1px] bg-[#E2C799] mx-auto mt-4 opacity-55" />
        </div>

        {/* Main Banner Visual Frame - Exact Match to Provided Design */}
        <div className="relative rounded-2xl overflow-hidden border border-[#E2C799]/30 bg-[#0B192C]/90 shadow-[0_0_50px_rgba(226,199,153,0.15)] group transition-all duration-500 hover:border-[#E2C799]/60">
          
          {/* Subtle Corner Accents */}
          <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-[#E2C799]/60 z-20 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-[#E2C799]/60 z-20 pointer-events-none" />
          <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[#E2C799]/60 z-20 pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-[#E2C799]/60 z-20 pointer-events-none" />

          {/* Banner Image Display */}
          <div className="relative w-full aspect-[2.35/1] min-h-[260px] sm:min-h-[360px] md:min-h-[440px] lg:min-h-[500px]">
            <Image
              src="/awards-banner.png"
              alt="FormaMUN 15,000 SAR Prize Fund Agreement - Best EB, Grand Chair, Best Delegates"
              fill
              priority
              className="object-contain md:object-cover object-center transform transition-transform duration-700 group-hover:scale-[1.01]"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
            />
          </div>
        </div>

        {/* Highlight Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
          {/* Best EB */}
          <div className="p-5 rounded-xl bg-[#060E1A]/80 border border-[#E2C799]/20 backdrop-blur-md flex items-center gap-4 hover:border-[#E2C799]/50 transition-colors">
            <div className="p-3 rounded-full bg-[#E2C799]/10 border border-[#E2C799]/30 text-[#E2C799] shrink-0">
              <Landmark className="w-6 h-6 stroke-[1.5]" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">Award Category</span>
              <h4 className="font-serif text-lg font-bold text-[#E2C799] tracking-wider">Best EB</h4>
              <p className="text-xs text-slate-300 mt-0.5">Excellence in executive board leadership & coordination</p>
            </div>
          </div>

          {/* Grand Chair */}
          <div className="p-5 rounded-xl bg-[#060E1A]/80 border border-[#E2C799]/20 backdrop-blur-md flex items-center gap-4 hover:border-[#E2C799]/50 transition-colors">
            <div className="p-3 rounded-full bg-[#E2C799]/10 border border-[#E2C799]/30 text-[#E2C799] shrink-0">
              <Gavel className="w-6 h-6 stroke-[1.5]" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">Award Category</span>
              <h4 className="font-serif text-lg font-bold text-[#E2C799] tracking-wider">Grand Chair</h4>
              <p className="text-xs text-slate-300 mt-0.5">Outstanding committee moderation, procedure & debate guidance</p>
            </div>
          </div>

          {/* Best Delegates */}
          <div className="p-5 rounded-xl bg-[#060E1A]/80 border border-[#E2C799]/20 backdrop-blur-md flex items-center gap-4 hover:border-[#E2C799]/50 transition-colors">
            <div className="p-3 rounded-full bg-[#E2C799]/10 border border-[#E2C799]/30 text-[#E2C799] shrink-0">
              <Award className="w-6 h-6 stroke-[1.5]" />
            </div>
            <div>
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block">Award Category</span>
              <h4 className="font-serif text-lg font-bold text-[#E2C799] tracking-wider">Best Delegates</h4>
              <p className="text-xs text-slate-300 mt-0.5">Distinguished diplomacy, speechcraft & resolution negotiation</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
