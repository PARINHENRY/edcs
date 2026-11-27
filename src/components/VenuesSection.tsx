/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { VENUES } from "../data/mockData";
import { Venue } from "../types";
import {
  MapPin,
  CheckCircle,
  Activity,
  Award,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Navigation
} from "lucide-react";

export const VenuesSection: React.FC = () => {
  const [selectedVenue, setSelectedVenue] = useState<Venue>(VENUES[0]);

  return (
    <section id="venues" className="py-20 sm:py-28 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12 sm:mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-500 block">
            Partnered Sports Complexes
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Premium Sporting Arenas
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium">
            We partner with first-class DDA sports complexes and premium private turfs across East Delhi to bring you safe, high-quality playing conditions.
          </p>
        </div>

        {/* Interactive Workspace Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Side: Venue Selector List */}
          <div className="lg:col-span-5 space-y-4">
            {VENUES.map((venue) => {
              const isSelected = selectedVenue.id === venue.id;
              return (
                <div
                  key={venue.id}
                  onClick={() => setSelectedVenue(venue)}
                  className={`p-5 rounded-2xl border text-left cursor-pointer transition-all duration-300 relative overflow-hidden flex gap-4 ${
                    isSelected
                      ? "bg-orange-500/5 border-orange-500 shadow-md shadow-orange-500/5"
                      : "bg-slate-50 dark:bg-slate-900/40 border-slate-200/60 dark:border-slate-800/60 hover:bg-slate-100/50"
                  }`}
                >
                  {/* Selected Highlight Marker */}
                  {isSelected && (
                    <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-orange-500"></div>
                  )}

                  {/* Tiny Thumbnail */}
                  <div className="w-20 h-20 rounded-xl overflow-hidden shrink-0">
                    <img
                      src={venue.image}
                      alt={venue.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Info */}
                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-orange-500 uppercase tracking-widest">
                        {venue.indoor ? "Indoor Complex" : "Outdoor Turf"}
                      </span>
                      <span className="text-xs font-bold text-amber-500">
                        ★ {venue.rating}
                      </span>
                    </div>

                    <h3 className="font-extrabold text-slate-900 dark:text-white text-base truncate">
                      {venue.name}
                    </h3>
                    
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate flex items-center gap-1">
                      <MapPin className="w-3 h-3 shrink-0 text-slate-400" />
                      <span>{venue.address}</span>
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Side: Active Detailed Venue Viewer */}
          <div className="lg:col-span-7 bg-slate-50 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800/50 rounded-3xl overflow-hidden shadow-sm flex flex-col">
            
            {/* Featured Image Banner */}
            <div className="h-64 sm:h-72 relative">
              <img
                src={selectedVenue.image}
                alt={selectedVenue.name}
                className="w-full h-full object-cover filter brightness-95"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"></div>
              
              {/* Badge Overlay */}
              <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between text-white">
                <div>
                  <span className="px-3 py-1 bg-orange-500 text-white rounded-full text-[9px] font-black uppercase tracking-wider">
                    {selectedVenue.indoor ? "Synthetic / Wood Indoor" : "Turf Floodlight Arena"}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-black mt-1.5 drop-shadow-md">
                    {selectedVenue.name}
                  </h3>
                </div>
                <div className="shrink-0 bg-black/40 backdrop-blur-md border border-white/25 px-2.5 py-1.5 rounded-xl text-center">
                  <span className="block text-xs font-black text-amber-400">★ {selectedVenue.rating}</span>
                  <span className="text-[8px] text-slate-300 font-bold uppercase tracking-wider">Complex Rating</span>
                </div>
              </div>
            </div>

            {/* Expanded Details Body */}
            <div className="p-6 sm:p-8 space-y-6 flex-1">
              {/* Description */}
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                {selectedVenue.description}
              </p>

              {/* Supported sports */}
              <div className="space-y-2">
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest block">
                  Sports Hosted Here
                </span>
                <div className="flex flex-wrap gap-2">
                  {selectedVenue.sports.map((sport) => (
                    <span
                      key={sport}
                      className="px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5"
                    >
                      <Activity className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                      <span>{sport}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Checkbox Facilities */}
              <div className="space-y-2">
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest block">
                  Amenities & Facilities
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {selectedVenue.facilities.map((fac) => (
                    <div
                      key={fac}
                      className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 font-semibold"
                    >
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{fac}</span>
                    </div>
                  ))}
                  <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 font-semibold">
                    <CheckCircle className={`w-4 h-4 shrink-0 ${selectedVenue.parking ? "text-emerald-500" : "text-slate-300"}`} />
                    <span>Free Parking {selectedVenue.parking ? "Available" : "Restricted"}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 font-semibold">
                    <CheckCircle className={`w-4 h-4 shrink-0 ${selectedVenue.washrooms ? "text-emerald-500" : "text-slate-300"}`} />
                    <span>Clean Washrooms</span>
                  </div>
                </div>
              </div>

              {/* Embedded Maps IFrame */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-slate-400 uppercase tracking-widest">
                    Interactive Map Embed
                  </span>
                  <a
                    href={selectedVenue.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-orange-500 font-bold hover:underline"
                  >
                    <span>Direct Nav Directions</span>
                    <Navigation className="w-3.5 h-3.5 text-orange-500" />
                  </a>
                </div>
                
                {/* Embedded Frame Map */}
                <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white overflow-hidden shadow-inner h-56 relative">
                  <iframe
                    title={`${selectedVenue.name} map location`}
                    src={selectedVenue.mapEmbedUrl}
                    className="w-full h-full border-none"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
