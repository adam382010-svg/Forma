"use client";

import React, { useState, useEffect } from "react";
import { Mail, Instagram, Clock, AlertCircle } from "lucide-react";

export default function Applications() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [appStatus, setAppStatus] = useState("upcoming"); // "upcoming" | "active" | "closed"
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const updateApplicationState = () => {
      // Phase 2 Schedule:
      // Start: November 27, 2026 at 6:00 PM Riyadh Time / AST (UTC+3)
      // Deadline: December 12, 2026 at 6:00 PM Riyadh Time / AST (UTC+3)
      const phase2Start = new Date("2026-11-27T18:00:00+03:00").getTime();
      const phase2End = new Date("2026-12-12T18:00:00+03:00").getTime();
      const now = new Date().getTime();

      if (now < phase2Start) {
        setAppStatus("upcoming");
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      } else if (now >= phase2End) {
        setAppStatus("closed");
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      } else {
        setAppStatus("active");
        const difference = phase2End - now;
        return {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }
    };

    setTimeLeft(updateApplicationState());

    const timer = setInterval(() => {
      setTimeLeft(updateApplicationState());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const applicationLinks = [
    {
      title: "Delegate Applications",
      url: "https://docs.google.com/forms/d/1CxXOHDJ5yGRbC9weV6AJl3EFbeaze1rGQESco0Fxv5Y/viewform?pli=1&pli=1&edit_requested=true",
    },
  ];

  const currentStatus = mounted ? appStatus : "upcoming";
  const isActive = currentStatus === "active";
  const isClosed = currentStatus === "closed";
  const isUpcoming = currentStatus === "upcoming";

  return (
    <section id="applications" aria-label="FormaMUN Delegate Applications and Registration Portal - Best Model United Nations in Riyadh and Saudi Arabia" className="relative py-24 bg-[#0B192C] overflow-hidden border-t border-[#E2C799]/10">
      {/* Background blueprint elements */}
      <div className="absolute inset-0 blueprint-grid-fine opacity-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-sans tracking-[0.3em] uppercase text-[#E2C799] font-semibold">
            Registration
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white tracking-wide mt-2 font-bold drop-shadow-md">
            {isActive
              ? "PHASE TWO IS OUT!"
              : isClosed
              ? "DELEGATE APPLICATIONS ARE CLOSED"
              : "DELEGATE APPLICATIONS ARE CLOSED"}
          </h2>
          <p className="font-sans text-slate-300 text-sm md:text-base mt-4 max-w-2xl mx-auto leading-relaxed">
            {isActive
              ? "Apply now to represent your assigned nation as a delegate at FormaMUN 2026-2027. Submit your Phase Two application below before the deadline."
              : isClosed
              ? "The Phase Two delegate application deadline for FormaMUN 2026-2027 has passed. Follow our official platforms for upcoming announcements and future opportunities."
              : "Phase One delegate applications have concluded. Phase Two delegate applications will open on November 27, 2026 at 6:00 PM (AST)."}
          </p>
          <div className="w-16 h-[1px] bg-[#E2C799] mx-auto mt-4 opacity-55"></div>
        </div>

        <div className="max-w-4xl mx-auto flex flex-col items-center">
          
          {/* Countdown Timer Box */}
          <div className="w-full mb-12 p-6 sm:p-8 rounded-xl bg-[#060E1A]/80 border border-[#E2C799]/25 backdrop-blur-md shadow-[0_0_30px_rgba(226,199,153,0.05)] text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#E2C799]/40"></div>
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#E2C799]/40"></div>

            <div className="flex items-center justify-center gap-2 mb-4 text-[#E2C799]">
              {isActive ? (
                <>
                  <Clock className="w-4 h-4 animate-pulse" />
                  <span className="font-mono text-xs uppercase tracking-[0.25em] font-semibold">
                    Applications Close: December 12 at 6:00 PM (AST)
                  </span>
                </>
              ) : isClosed ? (
                <>
                  <AlertCircle className="w-4 h-4 text-red-400" />
                  <span className="font-mono text-xs uppercase tracking-[0.25em] font-semibold text-red-400">
                    Applications Closed: December 12 at 6:00 PM (AST)
                  </span>
                </>
              ) : (
                <>
                  <Clock className="w-4 h-4 text-[#E2C799]" />
                  <span className="font-mono text-xs uppercase tracking-[0.25em] font-semibold text-[#E2C799]">
                    Phase Two Opens: November 27 at 6:00 PM (AST)
                  </span>
                </>
              )}
            </div>

            <div className="grid grid-cols-4 gap-3 sm:gap-6 max-w-xl mx-auto">
              {[
                { label: "Days", value: mounted ? timeLeft.days : 0 },
                { label: "Hours", value: mounted ? timeLeft.hours : 0 },
                { label: "Minutes", value: mounted ? timeLeft.minutes : 0 },
                { label: "Seconds", value: mounted ? timeLeft.seconds : 0 },
              ].map((item, index) => (
                <div
                  key={index}
                  className={`flex flex-col items-center p-3 sm:p-4 rounded-lg bg-[#0A192F]/90 border ${
                    !isActive ? "border-slate-800 opacity-60" : "border-[#E2C799]/15"
                  } shadow-inner`}
                >
                  <span className={`font-serif text-2xl sm:text-4xl font-extrabold tracking-tight ${
                    !isActive ? "text-slate-400" : "text-[#E2C799]"
                  }`}>
                    {String(item.value).padStart(2, "0")}
                  </span>
                  <span className="font-mono text-[9px] sm:text-xs uppercase tracking-widest text-slate-400 mt-1">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Rectangular Application Button */}
          <div className="flex justify-center w-full mb-12">
            <div className="w-full max-w-md">
              {applicationLinks.map((app, idx) =>
                isActive ? (
                  <a
                    key={idx}
                    href={app.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative p-8 bg-[#060E1A]/90 border border-[#E2C799]/25 hover:border-[#E2C799] shadow-lg transition-all duration-300 flex flex-col justify-between items-center text-center min-h-[170px] rounded-lg hover:shadow-[0_0_30px_rgba(226,199,153,0.1)] hover:-translate-y-0.5"
                  >
                    <h3 className="font-serif text-2xl font-bold text-white group-hover:text-[#E2C799] transition-colors mb-6">
                      {app.title}
                    </h3>

                    <div className="w-full py-3.5 px-4 bg-[#E2C799]/10 border border-[#E2C799]/40 group-hover:bg-[#E2C799] group-hover:text-[#060E1A] text-[#E2C799] font-serif text-sm tracking-widest font-bold uppercase transition-all duration-300 text-center rounded">
                      APPLY NOW
                    </div>
                  </a>
                ) : (
                  <div
                    key={idx}
                    className="group relative p-8 bg-[#060E1A]/60 border border-slate-800/80 shadow-lg flex flex-col justify-between items-center text-center min-h-[170px] opacity-60 cursor-not-allowed select-none rounded-lg"
                  >
                    <h3 className="font-serif text-2xl font-bold text-slate-400 mb-6">
                      {app.title}
                    </h3>

                    <div className="w-full py-3.5 px-4 bg-slate-800/40 border border-slate-700/50 text-slate-400 font-serif text-sm tracking-widest font-bold uppercase text-center rounded">
                      {isUpcoming ? "OPENS NOV 27 AT 6:00 PM" : "APPLICATIONS CLOSED"}
                    </div>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Contact & Social Links */}
          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center pt-8 border-t border-slate-800/80">
            <a
              href="https://instagram.com/forma_mun"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center space-x-3 px-6 py-3 border border-[#E2C799]/30 hover:border-[#E2C799]/70 text-white hover:text-[#E2C799] rounded bg-[#060E1A]/40 transition-all duration-300 font-serif text-xs tracking-widest uppercase hover:scale-[1.02]"
            >
              <Instagram className="w-4 h-4 text-[#E2C799]" />
              <span>@forma_mun</span>
            </a>

            <a
              href="mailto:formamun26@gmail.com"
              className="inline-flex items-center justify-center space-x-3 px-6 py-3 border border-[#E2C799]/30 hover:border-[#E2C799]/70 text-white hover:text-[#E2C799] rounded bg-[#060E1A]/40 transition-all duration-300 font-serif text-xs tracking-widest uppercase hover:scale-[1.02]"
            >
              <Mail className="w-4 h-4 text-[#E2C799]" />
              <span>formamun26@gmail.com</span>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
