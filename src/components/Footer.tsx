/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Activity, Instagram, Facebook, MessageSquare, ShieldCheck } from "lucide-react";

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-8 border-t border-slate-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Links Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-900">
          
          {/* Logo & Bio Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => onNavigate("home")}>
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-orange-500 to-amber-400 flex items-center justify-center text-white">
                <Activity className="w-5 h-5" />
              </div>
              <div>
                <span className="font-extrabold text-lg text-white block leading-none">EDSC</span>
                <span className="text-[9px] font-bold text-orange-500 uppercase tracking-widest block mt-0.5">East Delhi Sports Club</span>
              </div>
            </div>

            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              East Delhi's largest community-focused sports club. We organize regular friendly matches across premium arenas, helping individuals find balanced competitive games, play affordably, and forge healthy friendships.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center border border-slate-800 transition-all"
                aria-label="WhatsApp Hotline"
              >
                <MessageSquare className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com/eastdelhisportsclub"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center border border-slate-800 transition-all"
                aria-label="Instagram Link"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com/eastdelhisportsclub"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center border border-slate-800 transition-all"
                aria-label="Facebook Link"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-black text-white uppercase tracking-widest">
              Club Navigation
            </h4>
            <ul className="space-y-2.5 text-xs">
              {[
                { label: "Home Base", id: "home" },
                { label: "Upcoming Matches", id: "games" },
                { label: "Sports Offered", id: "sports" },
                { label: "Partner Complexes", id: "venues" },
                { label: "Our Gallery", id: "gallery" }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-white transition-colors cursor-pointer text-left font-medium"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-xs font-black text-white uppercase tracking-widest">
              Need Assistance?
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              We have coordinates setup across multiple Complexes in Surajmal Vihar, Akshardham, and Mayur Vihar.
            </p>
            <div className="text-xs space-y-1.5 font-medium">
              <span className="block text-slate-300">Hotline: +91 98765 43210</span>
              <span className="block text-slate-300">Support: info.edsc@gmail.com</span>
              <span className="block text-slate-500 uppercase tracking-wider text-[10px] mt-2">Active: 6:00 AM - 10:00 PM</span>
            </div>
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-2 text-[11px]">
            <span>&copy; {currentYear} East Delhi Sports Club (EDSC).</span>
            <span className="text-slate-700">|</span>
            <span className="text-slate-500">Play. Connect. Compete.</span>
          </div>

          {/* Legal / Policy links */}
          <div className="flex items-center gap-4 text-[11px]">
            <span className="hover:text-white transition-all cursor-pointer">Privacy Policy</span>
            <span className="text-slate-800">•</span>
            <span className="hover:text-white transition-all cursor-pointer">Terms & Conditions</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
