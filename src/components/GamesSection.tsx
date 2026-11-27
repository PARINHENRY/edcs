/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { useFirebase } from "../context/FirebaseContext";
import { SkillLevel, GameMatch } from "../types";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Search,
  Filter,
  Heart,
  ExternalLink,
  ChevronRight,
  AlertCircle,
  HelpCircle
} from "lucide-react";

interface GamesSectionProps {
  initialSportFilter: string;
}

export const GamesSection: React.FC<GamesSectionProps> = ({ initialSportFilter }) => {
  const {
    currentUser,
    matches,
    venues,
    joinGame,
    leaveGame,
    toggleSavedGame
  } = useFirebase();

  // Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [sportFilter, setSportFilter] = useState(initialSportFilter);
  const [skillFilter, setSkillFilter] = useState<string>("All");
  const [venueFilter, setVenueFilter] = useState<string>("All");
  const [spotsFilter, setSpotsFilter] = useState<string>("All"); // All, Available, Full
  const [maxFeeFilter, setMaxFeeFilter] = useState<number>(500);

  // Status/Toast messages
  const [feedbackMsg, setFeedbackMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Synchronize sport filter if clicked from the Sports section
  useEffect(() => {
    setSportFilter(initialSportFilter);
  }, [initialSportFilter]);

  // Handle Toast feedback auto-dismiss
  useEffect(() => {
    if (feedbackMsg) {
      const timer = setTimeout(() => setFeedbackMsg(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [feedbackMsg]);

  // FIND NEXT ACTIVE GAME FOR COUNTDOWN TIMER
  const [nextGame, setNextGame] = useState<GameMatch | null>(null);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const upcoming = matches
      .filter((g) => g.status === "upcoming")
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    
    if (upcoming.length > 0) {
      setNextGame(upcoming[0]);
    } else {
      setNextGame(null);
    }
  }, [matches]);

  useEffect(() => {
    if (!nextGame) return;

    const interval = setInterval(() => {
      // Parse game date and time
      // E.g. Date: 2026-07-11, Time: 07:00 PM
      const gameDateTimeStr = `${nextGame.date} ${nextGame.time}`;
      const targetTime = new Date(gameDateTimeStr).getTime();
      const now = new Date().getTime();
      const difference = targetTime - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        clearInterval(interval);
      } else {
        const d = Math.floor(difference / (1000 * 60 * 60 * 24));
        const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((difference % (1000 * 60)) / 1000);
        setTimeLeft({ days: d, hours: h, minutes: m, seconds: s });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [nextGame]);

  // Action Triggers
  const handleJoin = (matchId: string) => {
    if (!currentUser) {
      setFeedbackMsg({ type: "error", text: "Please sign in to join matches!" });
      return;
    }
    const res = joinGame(matchId);
    setFeedbackMsg({ type: res.success ? "success" : "error", text: res.message });
  };

  const handleLeave = (matchId: string) => {
    const res = leaveGame(matchId);
    setFeedbackMsg({ type: "success", text: res.message });
  };

  // Filter application
  const filteredMatches = matches.filter((game) => {
    // 1. Status Filter
    if (game.status !== "upcoming") return false;

    // 2. Search Query Filter (sport name, venue name)
    const venueObj = venues.find((v) => v.id === game.venueId);
    const venueName = venueObj ? venueObj.name.toLowerCase() : "";
    const matchesSearch =
      game.sport.toLowerCase().includes(searchQuery.toLowerCase()) ||
      venueName.includes(searchQuery.toLowerCase());
    if (!matchesSearch) return false;

    // 3. Sport Filter
    if (sportFilter !== "All" && game.sport !== sportFilter) return false;

    // 4. Skill Level Filter
    if (skillFilter !== "All" && game.skillLevel !== skillFilter) return false;

    // 5. Venue Filter
    if (venueFilter !== "All" && game.venueId !== venueFilter) return false;

    // 6. Available Spots Filter
    if (spotsFilter === "Available" && game.joinedPlayers.length >= game.maxCapacity) return false;
    if (spotsFilter === "Full" && game.joinedPlayers.length < game.maxCapacity) return false;

    // 7. Max Contribution Fee Filter
    if (game.fee > maxFeeFilter) return false;

    return true;
  });

  // Unique lists for selectors
  const uniqueSports = ["All", ...Array.from(new Set(matches.map((g) => g.sport)))];
  
  // Color code map for Skill Levels
  const getSkillBadge = (level: SkillLevel) => {
    switch (level) {
      case SkillLevel.BEGINNER:
        return { color: "text-emerald-700 bg-emerald-50 dark:bg-emerald-500/10 border-emerald-500/20", icon: "🟢" };
      case SkillLevel.INTERMEDIATE:
        return { color: "text-blue-700 bg-blue-50 dark:bg-blue-500/10 border-blue-500/20", icon: "🔵" };
      case SkillLevel.ADVANCED:
        return { color: "text-orange-700 bg-orange-50 dark:bg-orange-500/10 border-orange-500/20", icon: "🟠" };
      default:
        return { color: "text-amber-700 bg-amber-50 dark:bg-amber-500/10 border-amber-500/20", icon: "⭐" };
    }
  };

  return (
    <section id="games" className="py-20 sm:py-28 bg-slate-50 dark:bg-slate-900/40 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Toast Feedback */}
        {feedbackMsg && (
          <div className="fixed bottom-6 right-6 z-50 animate-slideUp">
            <div className={`p-4 rounded-xl border flex items-center gap-3 shadow-xl ${
              feedbackMsg.type === "success"
                ? "bg-emerald-50 dark:bg-emerald-950 border-emerald-500/30 text-emerald-800 dark:text-emerald-200"
                : "bg-orange-50 dark:bg-orange-950 border-orange-500/30 text-orange-800 dark:text-orange-200"
            }`}>
              <AlertCircle className="w-5 h-5 shrink-0" />
              <span className="text-xs font-bold leading-snug">{feedbackMsg.text}</span>
            </div>
          </div>
        )}

        {/* Countdown Banner */}
        {nextGame && (
          <div className="mb-14 p-6 sm:p-8 rounded-3xl bg-gradient-to-tr from-slate-900 via-slate-800 to-slate-950 text-white border border-slate-700/60 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-36 h-36 bg-orange-500 rounded-full filter blur-3xl opacity-15"></div>
            
            <div className="space-y-2 text-center lg:text-left">
              <span className="px-3 py-1 bg-orange-500 text-white rounded-full text-[10px] font-black uppercase tracking-wider">
                Next Match Countdown
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight mt-1">
                {nextGame.sport} Matchday is approaching!
              </h3>
              <p className="text-xs text-slate-400 font-medium">
                Venue: {venues.find((v) => v.id === nextGame.venueId)?.name || "Sports Arena"} • {nextGame.time}
              </p>
            </div>

            {/* Countdown Clock */}
            <div className="flex gap-3 sm:gap-4 shrink-0">
              {[
                { label: "Days", val: timeLeft.days },
                { label: "Hours", val: timeLeft.hours },
                { label: "Mins", val: timeLeft.minutes },
                { label: "Secs", val: timeLeft.seconds }
              ].map((c) => (
                <div key={c.label} className="text-center">
                  <div className="w-14 sm:w-16 h-14 sm:h-16 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center font-black text-lg sm:text-2xl text-orange-500 shadow-inner">
                    {String(c.val).padStart(2, "0")}
                  </div>
                  <span className="text-[10px] text-slate-400 font-bold uppercase mt-1 block tracking-widest">
                    {c.label}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={() => handleJoin(nextGame.id)}
              className="px-6 py-3.5 bg-orange-500 hover:bg-orange-600 rounded-xl text-xs font-black text-white uppercase tracking-wider shrink-0 shadow-lg shadow-orange-500/20 active:scale-95 transition-all cursor-pointer"
            >
              Secure Spot Now
            </button>
          </div>
        )}

        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-orange-500 block">
              Match Schedules
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-1">
              Upcoming Matches
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
              Find, book, and play. View all matches arranged by skill limits.
            </p>
          </div>

          {/* Quick Active Counts */}
          <div className="px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 text-xs font-semibold text-slate-600 dark:text-slate-300">
            Found <span className="text-orange-500 font-black">{filteredMatches.length}</span> Active Games
          </div>
        </div>

        {/* Advanced Filter Panel */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 p-5 sm:p-6 mb-8 space-y-5 shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search by venue or sport..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 text-sm rounded-xl focus:outline-none focus:border-orange-500 dark:text-white"
              />
            </div>

            {/* Sport Selector */}
            <div>
              <select
                value={sportFilter}
                onChange={(e) => setSportFilter(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 text-sm rounded-xl focus:outline-none focus:border-orange-500 dark:text-white font-medium"
              >
                <option value="All">All Sports</option>
                {uniqueSports.filter((s) => s !== "All").map((sport) => (
                  <option key={sport} value={sport}>{sport}</option>
                ))}
              </select>
            </div>

            {/* Skill Level Selector */}
            <div>
              <select
                value={skillFilter}
                onChange={(e) => setSkillFilter(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 text-sm rounded-xl focus:outline-none focus:border-orange-500 dark:text-white font-medium"
              >
                <option value="All">All Levels</option>
                <option value={SkillLevel.BEGINNER}>🟢 Beginner Only</option>
                <option value={SkillLevel.INTERMEDIATE}>🔵 Intermediate Only</option>
                <option value={SkillLevel.ADVANCED}>🟠 Advanced Only</option>
                <option value={SkillLevel.OPEN}>⭐ Open Entry</option>
              </select>
            </div>

            {/* Venue Selector */}
            <div>
              <select
                value={venueFilter}
                onChange={(e) => setVenueFilter(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 text-sm rounded-xl focus:outline-none focus:border-orange-500 dark:text-white font-medium"
              >
                <option value="All">All Arenas</option>
                {venues.map((v) => (
                  <option key={v.id} value={v.id}>{v.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Subfilters: Cost and spots */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-700/80 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            {/* Spots availability */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase shrink-0">Availability:</span>
              <div className="flex gap-1.5 flex-1">
                {["All", "Available", "Full"].map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setSpotsFilter(mode)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                      spotsFilter === mode
                        ? "bg-slate-900 text-white dark:bg-orange-500"
                        : "bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:bg-slate-200/80"
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Slider */}
            <div className="flex items-center gap-3 flex-1 md:col-span-2">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase shrink-0">Max Fee (INR):</span>
              <input
                type="range"
                min="100"
                max="500"
                step="50"
                value={maxFeeFilter}
                onChange={(e) => setMaxFeeFilter(Number(e.target.value))}
                className="flex-1 accent-orange-500 h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer"
              />
              <span className="text-xs font-extrabold text-orange-500 shrink-0 bg-orange-500/10 px-2 py-1 rounded-lg">
                ₹{maxFeeFilter}
              </span>
            </div>
          </div>
        </div>

        {/* Matches Grid */}
        {filteredMatches.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredMatches.map((game) => {
              const matchedVenue = venues.find((v) => v.id === game.venueId);
              const badgeMeta = getSkillBadge(game.skillLevel);
              const spotsPercentage = Math.min(100, (game.joinedPlayers.length / game.maxCapacity) * 100);
              
              const isUserRegistered = currentUser && game.joinedPlayers.includes(currentUser.uid);
              const isUserWaitlisted = currentUser && game.waitlist.includes(currentUser.uid);
              const isFull = game.joinedPlayers.length >= game.maxCapacity;

              return (
                <div
                  key={game.id}
                  className="rounded-2xl border border-slate-200/70 dark:border-slate-800/70 bg-white dark:bg-slate-800 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 relative flex flex-col justify-between overflow-hidden"
                >
                  {/* Card Header Tag */}
                  <div className="p-5 pb-0 flex items-center justify-between">
                    <span className="text-xs font-black text-orange-500 uppercase tracking-widest">
                      {game.sport}
                    </span>
                    
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-1 rounded-lg border text-[10px] font-bold uppercase tracking-wide flex items-center gap-1 ${badgeMeta.color}`}>
                        <span>{badgeMeta.icon}</span>
                        <span>{game.skillLevel}</span>
                      </span>
                      
                      {currentUser && (
                        <button
                          onClick={() => toggleSavedGame(game.id)}
                          className={`p-1.5 rounded-lg border transition-all ${
                            currentUser.savedGames.includes(game.id)
                              ? "border-red-200 text-red-500 bg-red-50 dark:bg-red-500/10"
                              : "border-slate-200 dark:border-slate-700 text-slate-400 hover:text-red-400"
                          }`}
                        >
                          <Heart className="w-4 h-4 fill-current" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Core Content */}
                  <div className="p-5 space-y-4 flex-1">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 font-bold">
                        <Calendar className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                        <span>{game.date} (Sat/Sun slot)</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 font-bold">
                        <Clock className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                        <span>{game.time}</span>
                      </div>
                    </div>

                    {/* Venue */}
                    <div className="space-y-1">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4.5 h-4.5 text-orange-500 shrink-0 mt-0.5" />
                        <div>
                          <h4 className="text-xs font-bold text-slate-900 dark:text-white leading-tight">
                            {matchedVenue?.name || "Premium Sports Complex"}
                          </h4>
                          <p className="text-[10px] text-slate-400 leading-normal mt-0.5 max-w-[200px] truncate">
                            {matchedVenue?.address}
                          </p>
                        </div>
                      </div>
                      {matchedVenue && (
                        <a
                          href={matchedVenue.mapUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[10px] text-orange-500 hover:underline font-bold mt-1 pl-6"
                        >
                          <span>Open Google Maps</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      )}
                    </div>

                    {/* Capacity Visual Progress */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[11px] font-bold">
                        <span className="text-slate-500 dark:text-slate-400">Capacity Tracker</span>
                        <span className="text-slate-800 dark:text-slate-200">
                          {game.joinedPlayers.length} / {game.maxCapacity} Joined
                        </span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-900 h-2 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            isFull ? "bg-orange-500" : "bg-gradient-to-r from-orange-500 to-amber-400"
                          }`}
                          style={{ width: `${spotsPercentage}%` }}
                        ></div>
                      </div>
                      
                      {/* Spots left indicator */}
                      <div className="flex items-center justify-between text-[10px] font-bold">
                        {isFull ? (
                          <span className="text-red-500 font-extrabold uppercase tracking-wider">
                            🚫 Match Full ({game.waitlist.length} on waitlist)
                          </span>
                        ) : (
                          <span className="text-emerald-500 font-extrabold uppercase tracking-wider">
                            🔥 {game.maxCapacity - game.joinedPlayers.length} Spots Left
                          </span>
                        )}
                        <span className="text-slate-500 dark:text-slate-400 uppercase">
                          Fee: <strong className="text-slate-900 dark:text-white font-black">₹{game.fee}</strong>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Actions Footer */}
                  <div className="p-5 pt-0 border-t border-slate-100 dark:border-slate-800/80 mt-2">
                    {isUserRegistered ? (
                      <div className="space-y-2 pt-4">
                        <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-center text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center justify-center gap-2">
                          <span>✓ You're Booked!</span>
                        </div>
                        <button
                          onClick={() => handleLeave(game.id)}
                          className="w-full py-2.5 px-4 rounded-xl border border-red-200 dark:border-red-900/40 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/5 font-bold text-xs transition-all flex items-center justify-center cursor-pointer"
                        >
                          Withdraw Reservation
                        </button>
                      </div>
                    ) : isUserWaitlisted ? (
                      <div className="space-y-2 pt-4">
                        <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-center text-xs font-bold text-amber-600 dark:text-amber-400">
                          <span>⏳ Waitlist Position #{game.waitlist.indexOf(currentUser.uid) + 1}</span>
                        </div>
                        <button
                          onClick={() => handleLeave(game.id)}
                          className="w-full py-2.5 px-4 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-700 font-bold text-xs transition-all flex items-center justify-center cursor-pointer"
                        >
                          Leave Waitlist
                        </button>
                      </div>
                    ) : (
                      <div className="pt-4">
                        <button
                          onClick={() => handleJoin(game.id)}
                          className={`w-full py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider shadow-sm transition-all cursor-pointer flex items-center justify-center gap-2 ${
                            isFull
                              ? "bg-slate-800 hover:bg-slate-900 text-white"
                              : "bg-orange-500 hover:bg-orange-600 text-white shadow-orange-500/10"
                          }`}
                        >
                          <span>{isFull ? "Join Waitlist" : "Join Match Now"}</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 px-4 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200/60 dark:border-slate-700/60 max-w-lg mx-auto">
            <HelpCircle className="w-12 h-12 text-slate-300 dark:text-slate-600 mx-auto mb-4" />
            <h3 className="text-base font-extrabold text-slate-800 dark:text-white">No matches matches your filters</h3>
            <p className="text-xs text-slate-400 mt-2">
              Try adjusting your search criteria, widening the price budget, or resetting the sports filter.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSportFilter("All");
                setSkillFilter("All");
                setVenueFilter("All");
                setSpotsFilter("All");
                setMaxFeeFilter(500);
              }}
              className="mt-6 px-5 py-2.5 rounded-xl bg-orange-500 text-white font-bold text-xs uppercase tracking-wider hover:bg-orange-600 transition-all cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
