"use client";

import React from "react";
import Image from "next/image";
import { Award, Utensils, Store } from "lucide-react";

const partnerSections = [
  {
    id: "sponsors-list",
    title: "Sponsors",
    icon: Award,
    items: [
      { name: "Almarai", logo: "/partners/almarai.png" },
      { name: "Kinza", logo: "/partners/kinza.png" },
      { name: "KDD", logo: "/partners/kdd.png" },
      { name: "Red Bull", logo: "/partners/red-bull.png" },
      { name: "Zoi Ice Tea", logo: "/partners/zoi.png" },
      { name: "Al Batal", logo: "/partners/al-batal.png" },
    ],
  },
  {
    id: "catering-list",
    title: "Catering",
    icon: Utensils,
    items: [
      { name: "AlBaik", logo: "/partners/albaik.png" },
      { name: "Hardee's", logo: "/partners/hardees.png" },
      { name: "Pizza Hut", logo: "/partners/pizza-hut.png" },
      { name: "KFC", logo: "/partners/kfc.png" },
    ],
  },
  {
    id: "attendees-list",
    title: "Attendees",
    icon: Store,
    items: [
      { name: "Regal Burgers", logo: "/partners/regal-burgers.png" },
      { name: "Candy Joy", logo: "/partners/candy-joy.png" },
      { name: "Pasters Pasta", logo: "/partners/pasters-pasta.png" },
      { name: "Whoa Tea", logo: "/partners/whoa-tea.png" },
      { name: "YLY", logo: "/partners/yly.png" },
    ],
  },
];

export default function Sponsors() {
  return (
    <section
      id="sponsors"
      aria-label="FormaMUN Sponsors, Attendees, and Catering Collaborations"
      className="relative py-24 bg-[#0A192F] overflow-hidden border-t border-[#E2C799]/10"
    >
      {/* Background blueprint grid */}
      <div className="absolute inset-0 blueprint-grid opacity-30 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-sans tracking-[0.3em] uppercase text-[#E2C799] font-semibold">
            Collaboration
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-white tracking-wide mt-2">
            Sponsors, Attendees, and Catering
          </h2>
          <div className="w-16 h-[1px] bg-[#E2C799] mx-auto mt-4 opacity-55"></div>
        </div>

        {/* Categorized Sub-Sections */}
        <div className="space-y-14">
          {partnerSections.map((section) => {
            const SectionIcon = section.icon;
            return (
              <div key={section.id} id={section.id}>
                {/* Category Subheading */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 rounded bg-[#E2C799]/10 border border-[#E2C799]/20 text-[#E2C799] shrink-0">
                    <SectionIcon className="w-5 h-5 stroke-[1.5]" />
                  </div>
                  <h3 className="font-serif text-2xl md:text-3xl text-[#E2C799] font-bold tracking-wide">
                    {section.title}
                  </h3>
                  <div className="flex-1 h-px bg-gradient-to-r from-[#E2C799]/30 to-transparent" />
                </div>

                {/* Partner Cards Grid — 2-column on mobile, responsive multi-column on larger screens */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5">
                  {section.items.map((item) => (
                    <article
                      key={item.name}
                      className="relative p-4 sm:p-5 rounded-lg bg-[#060E1A]/70 border border-[#E2C799]/15 backdrop-blur-sm shadow-lg overflow-hidden group hover:border-[#E2C799]/45 hover:shadow-[0_0_20px_rgba(226,199,153,0.08)] transition-all duration-300 transform hover:scale-[1.02] flex flex-col items-center justify-center text-center"
                    >
                      {/* Corner markings matching Committees & Executive Board cards */}
                      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#E2C799]/25 pointer-events-none" />
                      <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[#E2C799]/25 pointer-events-none" />

                      {/* Circular Brand Logo */}
                      <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border border-[#E2C799]/30 group-hover:border-[#E2C799]/75 shadow-[0_0_20px_rgba(226,199,153,0.1)] group-hover:shadow-[0_0_25px_rgba(226,199,153,0.2)] transition-all duration-300 mb-3.5 shrink-0 bg-[#0A192F]">
                        <Image
                          src={item.logo}
                          alt={`FormaMUN ${section.title} - ${item.name} logo`}
                          fill
                          sizes="(max-width: 640px) 80px, 96px"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      {/* Brand / Restaurant Name */}
                      <h4 className="font-serif text-xs sm:text-sm font-bold text-white tracking-wider uppercase group-hover:text-[#E2C799] transition-colors duration-300 leading-snug">
                        {item.name}
                      </h4>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
