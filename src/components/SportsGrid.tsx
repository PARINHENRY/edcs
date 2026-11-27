/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { SPORTS_LIST } from "../data/mockData";
import {
  Activity,
  Trophy,
  Flame,
  Target,
  Circle,
  Sparkles,
  Tv,
  Shield,
  Zap,
  ArrowRight
} from "lucide-react";

// Icon mapping helper
const IconMap: { [key: string]: React.FC<any> } = {
  Activity: Activity,
  ShieldAlert: Shield,
  Trophy: Trophy,
  Flame: Flame,
  Zap: Zap,
  Target: Target,
  Circle: Circle,
  Sparkles: Sparkles,
  Tv: Tv
};

interface SportsGridProps {
  onSelectSport: (sportName: string) => void;
}

export const SportsGrid: React.FC<SportsGridProps> = ({ onSelectSport }) => {
  return (
    <section id="sports" className="py-20 sm:py-28 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-500 block">
            Offered Sports
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Discover Your Favorite Games
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium">
            We support multiple professional & casual sports disciplines. Click any category to filter and view active upcoming matches near you.
          </p>
        </div>

        {/* Sports Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SPORTS_LIST.map((sport) => {
            const IconComponent = IconMap[sport.icon] || Activity;
            return (
              <div
                key={sport.name}
                className="group relative rounded-2xl overflow-hidden border border-slate-200/60 dark:border-slate-800/60 bg-slate-50 dark:bg-slate-900/40 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                {/* Header Image with overlay */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={sport.image}
                    alt={sport.name}
                    className="w-full h-full object-cover filter brightness-90 group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent"></div>
                  
                  {/* Category Pill Tag */}
                  <div className="absolute top-4 left-4 px-3 py-1 bg-slate-900/75 backdrop-blur-sm rounded-full text-[10px] font-bold text-white uppercase tracking-wider flex items-center gap-1.5 border border-white/10">
                    <IconComponent className="w-3.5 h-3.5 text-orange-400" />
                    <span>{sport.name}</span>
                  </div>

                  {/* Count Indicator */}
                  <div className="absolute bottom-4 left-4 text-white font-bold text-xs">
                    {sport.matchesCount} Upcoming Matches
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 space-y-4">
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    {sport.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed min-h-[40px]">
                    {sport.description}
                  </p>
                  
                  <button
                    onClick={() => onSelectSport(sport.name)}
                    className="w-full py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-orange-500/50 hover:bg-orange-500/5 text-slate-700 dark:text-slate-300 hover:text-orange-500 font-bold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Explore Matches</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
