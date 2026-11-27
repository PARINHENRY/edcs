/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Smile, DollarSign, CalendarRange, ShieldCheck, Sparkles, Trophy } from "lucide-react";

export const About: React.FC = () => {
  const highlights = [
    {
      icon: <DollarSign className="w-6 h-6 text-orange-500" />,
      title: "Affordable Participation",
      description: "Pay only a fair, transparent split of the venue booking cost. No expensive subscriptions or hidden fees."
    },
    {
      icon: <Smile className="w-6 h-6 text-emerald-500" />,
      title: "Friendly & Warm Atmosphere",
      description: "Our games prioritize sportsmanship, connection, and clean fun over ruthless competition. Everyone belongs."
    },
    {
      icon: <CalendarRange className="w-6 h-6 text-orange-500" />,
      title: "Organized & Bulletproof Scheduling",
      description: "Skip the endless group chat coordinates. Just reserve your spot, show up, and find the game ready to go."
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-emerald-500" />,
      title: "Safe & Inclusive Community",
      description: "All matches are supervised by verified club hosts, ensuring zero toxicity and absolute safety on-court."
    },
    {
      icon: <Sparkles className="w-6 h-6 text-orange-500" />,
      title: "All Ages & Skill Levels",
      description: "From day-one beginners to advanced court veterans, our skill-based matchmaking guarantees a balanced game."
    }
  ];

  return (
    <section id="about" className="py-20 sm:py-28 bg-slate-50 dark:bg-slate-900/40 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Text */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-orange-500 block">
              About the Club
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Why East Delhi Sports Club Was Built
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
              We started EDSC because finding regular, friendly sports games in East Delhi shouldn't be a struggle. Group chats fall silent, complexes get booked out instantly, and random pickup games often lack structure or sportsmanship.
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Our platform operates like a perfect mashup of <strong>Meetup, Strava, and Airbnb</strong>. We scout top-tier venues (such as Yamuna Sports Complex and CWG Village), pre-book the slots, and organize friendly, balanced games. You simply browse, find games matching your exact ability, contribute your fraction of the cost, and play!
            </p>

            <div className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 shadow-sm flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-500 to-amber-400 text-white flex items-center justify-center shrink-0">
                <Trophy className="w-5.5 h-5.5" />
              </div>
              <div>
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  Built for Sports Lovers & Active Lifestyles
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  EDSC is perfect for people who prefer organized recreational games, want to meet positive fellow players, or need regular matches to stay active and fit.
                </p>
              </div>
            </div>
          </div>

          {/* Right Highlights Grid */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((hl, index) => (
                <div
                  key={index}
                  className={`p-6 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50 shadow-sm hover:shadow-md dark:hover:shadow-black/10 transition-all duration-300 ${
                    index === 4 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center mb-4">
                    {hl.icon}
                  </div>
                  <h3 className="font-extrabold text-slate-900 dark:text-white text-base">
                    {hl.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                    {hl.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
