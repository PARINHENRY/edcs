/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ArrowRight, Flame, Users, Calendar, Trophy } from "lucide-react";

interface HeroProps {
  onJoinNextMatch: () => void;
  onExploreGames: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onJoinNextMatch, onExploreGames }) => {
  return (
    <section className="relative overflow-hidden bg-slate-900 text-white py-20 lg:py-32">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#f97316_1px,transparent_1px)] [background-size:16px_16px]"></div>
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-orange-500 rounded-full filter blur-[120px] opacity-25"></div>
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-blue-500 rounded-full filter blur-[120px] opacity-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold uppercase tracking-widest animate-pulse mx-auto lg:mx-0">
              <Flame className="w-4.5 h-4.5 shrink-0" />
              <span>East Delhi's Premier Sports Community</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-none">
              Play. <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">Connect.</span> Compete.
            </h1>

            <p className="text-base sm:text-lg md:text-xl text-slate-300 font-medium max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Join exciting community sports games organized by East Delhi Sports Club. Play at quality venues, contribute a fair share of the booking cost, improve your skills, and become part of East Delhi's fastest-growing sports community.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={onJoinNextMatch}
                className="group px-7 py-4 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 text-white font-extrabold text-sm sm:text-base hover:from-orange-600 hover:to-amber-600 shadow-xl shadow-orange-500/20 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Join Next Match</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onExploreGames}
                className="px-7 py-4 rounded-xl border border-slate-700 hover:border-slate-500 bg-slate-800/40 text-slate-200 hover:text-white font-bold text-sm sm:text-base hover:bg-slate-800/80 active:scale-95 transition-all flex items-center justify-center cursor-pointer"
              >
                Explore Games
              </button>
            </div>

            {/* Quick trust metrics */}
            <div className="grid grid-cols-3 gap-4 pt-4 sm:pt-8 max-w-lg mx-auto lg:mx-0 border-t border-slate-800/60">
              <div>
                <span className="block text-2xl sm:text-3xl font-black text-white">1,200+</span>
                <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Players</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-black text-orange-500">350+</span>
                <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Games Played</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-black text-white">9</span>
                <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Active Sports</span>
              </div>
            </div>
          </div>

          {/* Graphical Collage / Side Visual */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <div className="relative mx-auto max-w-[400px] lg:max-w-none">
              {/* Main premium illustration card */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-800 ring-1 ring-white/10 aspect-square">
                <img
                  src="https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80"
                  alt="Sports Arena Action"
                  className="w-full h-full object-cover filter brightness-90 hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/20 to-transparent"></div>
                
                {/* Floating card inside image */}
                <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-slate-900/90 backdrop-blur-md border border-white/10 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-orange-500/20 border border-orange-500/30 flex items-center justify-center text-orange-400">
                      <Trophy className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-white uppercase tracking-wider">Matchday Spotlight</h4>
                      <p className="text-[11px] text-slate-400 mt-0.5 font-medium">Badminton Doubles @ Yamuna Complex</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative mini cards */}
              <div className="absolute -top-6 -left-6 p-4 rounded-2xl bg-slate-800/95 border border-white/10 shadow-xl hidden sm:flex items-center gap-3 animate-bounce" style={{ animationDuration: "6s" }}>
                <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-white">8 Joined</span>
                  <span className="text-[9px] text-slate-400">Spots filling fast!</span>
                </div>
              </div>

              <div className="absolute -bottom-6 -right-6 p-4 rounded-2xl bg-slate-800/95 border border-white/10 shadow-xl hidden sm:flex items-center gap-3 animate-bounce" style={{ animationDuration: "8s" }}>
                <div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-xs font-bold text-white">Every Saturday</span>
                  <span className="text-[9px] text-slate-400">Rain or Shine</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
