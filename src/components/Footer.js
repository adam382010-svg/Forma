"use client";

import React from "react";
import { ArrowUp, Instagram, Mail } from "lucide-react";

export default function Footer() {
  const handleScrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#060E1A] border-t border-[#E2C799]/15 py-12 relative overflow-hidden">
      {/* Blueprint background accent */}
      <div className="absolute inset-0 blueprint-grid-fine opacity-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Info */}
          <div className="md:col-span-2">
            <a href="#" onClick={handleScrollToTop} className="flex items-center group mb-4">
              <span className="font-serif text-lg tracking-[0.2em] text-[#E2C799] font-bold">
                FORMA MUN
              </span>
            </a>
            <p className="text-xs text-slate-500 font-sans leading-relaxed max-w-sm">
              Saudi Arabia's premier student-led Model United Nations conference. Just as architecture transforms ideas into enduring realities, diplomacy transforms dialogue into meaningful solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-sm text-[#E2C799] tracking-widest uppercase mb-4 font-bold">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs font-sans">
              <li>
                <a href="#about" className="text-slate-400 hover:text-[#E2C799] transition-colors duration-300">About</a>
              </li>
              <li>
                <a href="#mission" className="text-slate-400 hover:text-[#E2C799] transition-colors duration-300">Mission & Vision</a>
              </li>
              <li>
                <a href="#experience" className="text-slate-400 hover:text-[#E2C799] transition-colors duration-300">Experience</a>
              </li>
              <li>
                <a href="#executive-board" className="text-slate-400 hover:text-[#E2C799] transition-colors duration-300">Executive Board</a>
              </li>
              <li>
                <a href="#committees" className="text-slate-400 hover:text-[#E2C799] transition-colors duration-300">Committees</a>
              </li>
              <li>
                <a href="#applications" className="text-slate-400 hover:text-[#E2C799] transition-colors duration-300">Applications</a>
              </li>
              <li>
                <a href="#sponsors" className="text-slate-400 hover:text-[#E2C799] transition-colors duration-300">Sponsors</a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-serif text-sm text-[#E2C799] tracking-widest uppercase mb-4 font-bold">
              Connect
            </h4>
            <ul className="space-y-3 text-xs font-sans">
              <li>
                <a
                  href="https://instagram.com/formamun"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 text-slate-400 hover:text-[#E2C799] transition-colors duration-300"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>@formamun</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:formamun26@gmail.com"
                  className="inline-flex items-center space-x-2 text-slate-400 hover:text-[#E2C799] transition-colors duration-300"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>formamun26@gmail.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900/80 flex flex-col sm:flex-row items-center justify-between text-xs font-sans text-slate-500">
          {/* Copyright: verbatim */}
          <p>© 2026 FormaMUN. All rights reserved.</p>
          
          <button
            onClick={handleScrollToTop}
            className="mt-4 sm:mt-0 inline-flex items-center space-x-2 text-[#E2C799] hover:text-[#F3E5AB] border border-[#E2C799]/20 hover:border-[#E2C799]/60 px-3 py-1.5 rounded transition-all duration-300 bg-[#0A192F]/40"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
