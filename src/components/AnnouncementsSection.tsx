/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useFirebase } from "../context/FirebaseContext";
import { Megaphone, Calendar, User, Tag, Bell } from "lucide-react";

export const AnnouncementsSection: React.FC = () => {
  const { announcements } = useFirebase();
  const [sportFilter, setSportFilter] = useState("All");

  const uniqueSports = ["All", ...Array.from(new Set(announcements.filter(a => a.sportFilter).map(a => a.sportFilter as string)))];

  const filteredAnnouncements = announcements.filter((ann) => {
    if (sportFilter !== "All" && ann.sportFilter !== sportFilter) return false;
    return true;
  });

  if (announcements.length === 0) return null;

  return (
    <section id="announcements" className="py-12 sm:py-16 bg-slate-50 dark:bg-slate-900/20 border-b border-slate-100 dark:border-slate-800/80 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-8">
          <div className="space-y-1.5">
            <span className="text-xs font-bold uppercase tracking-widest text-orange-500 block flex items-center gap-1.5">
              <Bell className="w-4 h-4" />
              <span>Organizer Updates</span>
            </span>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              Club Broadcasts & Bulletins
            </h2>
          </div>

          {/* Mini Tabs */}
          {uniqueSports.length > 2 && (
            <div className="flex flex-wrap gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-xl">
              {uniqueSports.map((sport) => (
                <button
                  key={sport}
                  onClick={() => setSportFilter(sport)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    sportFilter === sport
                      ? "bg-white dark:bg-slate-800 text-orange-500 shadow-sm"
                      : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {sport}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Announcements List Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredAnnouncements.map((ann) => (
            <div
              key={ann.id}
              className="p-6 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative overflow-hidden"
            >
              {/* Top Accent line if sport-filtered */}
              {ann.sportFilter && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-orange-500"></div>
              )}

              <div className="space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-extrabold text-slate-900 dark:text-white text-base leading-snug">
                    {ann.title}
                  </h3>
                  
                  {ann.sportFilter && (
                    <span className="px-2 py-0.5 rounded-md bg-orange-500/10 border border-orange-500/15 text-[9px] font-bold text-orange-600 dark:text-orange-400 uppercase tracking-wider shrink-0 flex items-center gap-1">
                      <Tag className="w-2.5 h-2.5" />
                      <span>{ann.sportFilter}</span>
                    </span>
                  )}
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                  {ann.content}
                </p>
              </div>

              {/* Author & date footer */}
              <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase tracking-wider pt-4 border-t border-slate-100 dark:border-slate-700/60 mt-4">
                <span className="flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-slate-400" />
                  <span>{ann.authorName}</span>
                </span>
                
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>{ann.date}</span>
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
