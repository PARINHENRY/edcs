/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Search, CalendarDays, Rocket } from "lucide-react";

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      no: "01",
      icon: <Search className="w-6 h-6 text-orange-500" />,
      title: "1. Find a Game",
      description: "Browse curated matches sorted by sport, premium arena, scheduling dates, and verified skill matchmaking levels."
    },
    {
      no: "02",
      icon: <CalendarDays className="w-6 h-6 text-emerald-500" />,
      title: "2. Reserve Your Spot",
      description: "Contribute a transparent share of the venue booking cost via UPI or safe card gates to book your spot instantly."
    },
    {
      no: "03",
      icon: <Rocket className="w-6 h-6 text-orange-500" />,
      title: "3. Show Up & Play",
      description: "Arrive at the arena, meet your club host and fellow positive players, play balanced sports, and expand your circles!"
    }
  ];

  return (
    <section className="py-20 sm:py-28 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-500 block">
            Three Steps Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            How It Works
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium">
            No complex signups or club memberships required. We make picking up sports as simple as ordering food.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="relative">
          {/* Connecting line for desktop */}
          <div className="hidden lg:block absolute top-1/2 left-16 right-16 h-0.5 bg-slate-100 dark:bg-slate-800 -translate-y-12 -z-0"></div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-14 relative z-10">
            {steps.map((st) => (
              <div key={st.no} className="text-center space-y-4 group">
                <div className="relative">
                  {/* Step No Counter */}
                  <span className="absolute -top-4 left-1/2 -translate-x-14 text-5xl font-black text-slate-100 dark:text-slate-900 group-hover:text-orange-500/10 transition-colors pointer-events-none font-mono">
                    {st.no}
                  </span>
                  
                  {/* Icon Circle */}
                  <div className="w-16 h-16 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 flex items-center justify-center mx-auto shadow-inner relative z-10 group-hover:scale-105 transition-transform duration-300">
                    {st.icon}
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-extrabold text-slate-900 dark:text-white text-lg">
                    {st.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm mx-auto">
                    {st.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
