/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Users, CalendarCheck, MapPin, Heart, Trophy } from "lucide-react";

export const CommunityStats: React.FC = () => {
  const stats = [
    {
      icon: <Users className="w-5 h-5 text-orange-500" />,
      value: "1,200+",
      label: "Community Members",
      description: "Delhi's sports fans playing matches daily"
    },
    {
      icon: <CalendarCheck className="w-5 h-5 text-emerald-500" />,
      value: "350+",
      label: "Games Organized",
      description: "Successfully moderated friendly matchups"
    },
    {
      icon: <Trophy className="w-5 h-5 text-orange-500" />,
      value: "9",
      label: "Sports Offered",
      description: "Badminton, Pickleball, Football, and more"
    },
    {
      icon: <MapPin className="w-5 h-5 text-emerald-500" />,
      value: "4+",
      label: "Partner Complexes",
      description: "Top DDA complexes and private arenas"
    },
    {
      icon: <Heart className="w-5 h-5 text-orange-500" />,
      value: "99%",
      label: "Happy Players",
      description: "Consistent 4.8+ ratings for sportsmanship"
    }
  ];

  return (
    <section id="community" className="py-20 sm:py-24 bg-gradient-to-tr from-slate-900 via-slate-800 to-slate-950 text-white relative overflow-hidden">
      {/* Visual rings/decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full filter blur-[150px]"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full filter blur-[150px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-black uppercase tracking-widest text-orange-500 block">
            Impact Metrics
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight">
            Our Thriving Sports Community
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm font-medium">
            Building connections, encouraging regular active health, and fostering deep sportsmanship across Delhi.
          </p>
        </div>

        {/* Stats Flex Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {stats.map((st) => (
            <div
              key={st.label}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors text-center space-y-3 flex flex-col justify-between"
            >
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mx-auto border border-white/5">
                {st.icon}
              </div>
              
              <div className="space-y-1">
                <span className="block text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">
                  {st.value}
                </span>
                <span className="block text-xs font-bold text-slate-100 uppercase tracking-wide leading-tight">
                  {st.label}
                </span>
              </div>

              <p className="text-[10px] text-slate-400 font-medium leading-relaxed">
                {st.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
