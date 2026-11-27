/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { GALLERY_ITEMS } from "../data/mockData";
import { GalleryItem } from "../types";
import { X, ChevronLeft, ChevronRight, Maximize2, Camera } from "lucide-react";

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    { label: "All Photos", id: "all" },
    { label: "Badminton", id: "badminton" },
    { label: "Cricket", id: "cricket" },
    { label: "Football & Futsal", id: "football" },
    { label: "Club Socials", id: "social" }
  ];

  // Filter items
  const filteredItems = activeCategory === "all"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const handleOpenLightbox = (index: number) => {
    // Find the original index of the filtered item in the filteredItems list
    setLightboxIndex(index);
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev === 0 ? filteredItems.length - 1 : (prev ?? 0) - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev === filteredItems.length - 1 ? 0 : (prev ?? 0) + 1));
  };

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-slate-50 dark:bg-slate-900/40 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-500 block">
            Community Moments
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Club Gallery & Match Highlights
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium">
            A glimpse into our friendly games, sports matches, post-game socials, and championship moments in East Delhi.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                setLightboxIndex(null);
              }}
              className={`px-4.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeCategory === cat.id
                  ? "bg-orange-500 text-white shadow-md shadow-orange-500/15"
                  : "bg-white dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/80"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => handleOpenLightbox(index)}
              className="group relative rounded-2xl overflow-hidden aspect-4/3 shadow-sm border border-slate-200/40 dark:border-slate-800 bg-slate-200 dark:bg-slate-800 cursor-zoom-in"
            >
              <img
                src={item.url}
                alt={item.caption}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              
              {/* Dark Hover overlay */}
              <div className="absolute inset-0 bg-slate-950/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                <div className="text-white space-y-1 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-white mb-2">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-orange-400">
                    {item.category}
                  </span>
                  <p className="text-xs font-semibold leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal Overlay */}
        {lightboxIndex !== null && (
          <div
            className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8 animate-fadeIn"
            onClick={handleCloseLightbox}
          >
            {/* Close button */}
            <button
              onClick={handleCloseLightbox}
              className="absolute top-6 right-6 p-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/10 transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Content Container */}
            <div
              className="relative max-w-4xl w-full flex flex-col items-center gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Left Selector Arrow */}
              <button
                onClick={handlePrev}
                className="absolute -left-4 sm:-left-16 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-all z-10 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Main Image Frame */}
              <div className="rounded-3xl border border-white/15 overflow-hidden max-h-[70vh] bg-slate-900 shadow-2xl">
                <img
                  src={filteredItems[lightboxIndex].url}
                  alt={filteredItems[lightboxIndex].caption}
                  className="max-w-full max-h-[70vh] object-contain mx-auto"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Caption */}
              <div className="text-center text-white space-y-1">
                <span className="text-[10px] font-black uppercase tracking-widest text-orange-400">
                  {filteredItems[lightboxIndex].category}
                </span>
                <p className="text-sm font-bold sm:text-base max-w-2xl">
                  {filteredItems[lightboxIndex].caption}
                </p>
              </div>

              {/* Right Selector Arrow */}
              <button
                onClick={handleNext}
                className="absolute -right-4 sm:-right-16 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-all z-10 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
