/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useFirebase } from "../context/FirebaseContext";
import { SkillLevel, Venue } from "../types";
import {
  X,
  PlusCircle,
  Calendar,
  Clock,
  Users,
  Check,
  Trash,
  Plus,
  AlertCircle,
  Megaphone,
  UserCheck,
  Activity,
  ShieldCheck,
  MapPin,
  Trophy,
  ToggleLeft
} from "lucide-react";

interface OrganizerDashboardProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OrganizerDashboard: React.FC<OrganizerDashboardProps> = ({ isOpen, onClose }) => {
  const {
    currentUser,
    users,
    matches,
    venues,
    createGame,
    editGame,
    cancelGame,
    addClubAnnouncement
  } = useFirebase();

  // Create Match State
  const [sport, setSport] = useState("Badminton");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("07:00 PM");
  const [venueId, setVenueId] = useState(venues[0]?.id || "");
  const [skillLevel, setSkillLevel] = useState<SkillLevel>(SkillLevel.INTERMEDIATE);
  const [fee, setFee] = useState(250);
  const [maxCapacity, setMaxCapacity] = useState(12);
  const [requiresApproval, setRequiresApproval] = useState(false);

  // Announcement State
  const [annTitle, setAnnTitle] = useState("");
  const [annContent, setAnnContent] = useState("");
  const [annSportFilter, setAnnSportFilter] = useState("");

  // Feedback notifications
  const [toast, setToast] = useState<{ type: "success" | "error"; text: string } | null>(null);

  if (!isOpen || !currentUser || !currentUser.isOrganizer) return null;

  const showToast = (type: "success" | "error", text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 4000);
  };

  const handleCreateGame = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !time || !venueId) {
      showToast("error", "Please provide a valid date, time, and venue.");
      return;
    }

    const res = createGame({
      sport,
      date,
      time,
      venueId,
      skillLevel,
      fee: Number(fee),
      maxCapacity: Number(maxCapacity),
      requiresApproval
    });

    if (res.success) {
      showToast("success", res.message);
      // Reset form
      setDate("");
      setRequiresApproval(false);
    } else {
      showToast("error", res.message);
    }
  };

  const handlePostAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle || !annContent) {
      showToast("error", "Announcement requires a title and descriptive content.");
      return;
    }

    addClubAnnouncement(annTitle, annContent, annSportFilter || undefined);
    showToast("success", "Announcement published to the home dashboard successfully!");
    setAnnTitle("");
    setAnnContent("");
    setAnnSportFilter("");
  };

  const handleApprovePlayer = (gameId: string, playerUid: string) => {
    const targetGame = matches.find((g) => g.id === gameId);
    if (!targetGame) return;

    const approvedList = [...(targetGame.approvedPlayers || [])];
    if (!approvedList.includes(playerUid)) {
      approvedList.push(playerUid);
    }

    editGame(gameId, { approvedPlayers: approvedList });
    showToast("success", `Player registration approved successfully!`);
  };

  const handleMarkCompleted = (gameId: string) => {
    editGame(gameId, { status: "completed" });
    showToast("success", "Match marked as completed. Teammate ratings are now active for this match!");
  };

  // Filter out matches that require approval and have non-approved users
  const pendingApprovals = matches.filter((game) => {
    if (game.status !== "upcoming" || !game.requiresApproval) return false;
    // Check if there are joined players not in approved list
    const unapproved = game.joinedPlayers.filter(
      (uid) => !(game.approvedPlayers || []).includes(uid)
    );
    return unapproved.length > 0;
  });

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div 
        id="organizer-panel"
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col animate-fadeIn"
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-500">
              <ShieldCheck className="w-5.5 h-5.5" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">Club Organizer Workspace</h2>
              <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">Create match schedules, manage approvals, and post announcements</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-colors cursor-pointer"
            aria-label="Close Organizer Dashboard"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Workspace */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Forms (Create match, post updates) — 6 cols */}
          <div className="lg:col-span-6 space-y-8">
            
            {/* Create Match Form */}
            <form onSubmit={handleCreateGame} className="space-y-4 p-6 bg-slate-50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5 mb-2">
                <PlusCircle className="w-4 h-4 text-orange-500" />
                <span>Publish New Match Slate</span>
              </h3>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Sport Type</label>
                  <select
                    value={sport}
                    onChange={(e) => setSport(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs rounded-xl dark:text-white font-semibold"
                  >
                    <option value="Badminton">Badminton</option>
                    <option value="Cricket">Cricket</option>
                    <option value="Football">Football</option>
                    <option value="Basketball">Basketball</option>
                    <option value="Volleyball">Volleyball</option>
                    <option value="Tennis">Tennis</option>
                    <option value="Table Tennis">Table Tennis</option>
                    <option value="Pickleball">Pickleball</option>
                    <option value="Futsal">Futsal</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Skill Category</label>
                  <select
                    value={skillLevel}
                    onChange={(e) => setSkillLevel(e.target.value as SkillLevel)}
                    className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs rounded-xl dark:text-white font-semibold"
                  >
                    <option value={SkillLevel.BEGINNER}>🟢 Beginner</option>
                    <option value={SkillLevel.INTERMEDIATE}>🔵 Intermediate</option>
                    <option value={SkillLevel.ADVANCED}>🟠 Advanced</option>
                    <option value={SkillLevel.OPEN}>⭐ Open Entry</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Match Date</label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs rounded-xl dark:text-white font-semibold"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Scheduled Time</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 07:00 PM"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs rounded-xl dark:text-white font-semibold"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Venue Complex</label>
                <select
                  value={venueId}
                  onChange={(e) => setVenueId(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs rounded-xl dark:text-white font-semibold"
                >
                  {venues.map((v) => (
                    <option key={v.id} value={v.id}>{v.name} ({v.indoor ? "Indoor" : "Outdoor"})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Split Fee (INR)</label>
                  <input
                    type="number"
                    required
                    min="50"
                    max="1000"
                    value={fee}
                    onChange={(e) => setFee(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs rounded-xl dark:text-white font-semibold"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Player Cap Capacity</label>
                  <input
                    type="number"
                    required
                    min="2"
                    max="50"
                    value={maxCapacity}
                    onChange={(e) => setMaxCapacity(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs rounded-xl dark:text-white font-semibold"
                  />
                </div>
              </div>

              {/* Requires Approval Toggle */}
              <div className="pt-2 flex items-center justify-between bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/60 p-3 rounded-xl">
                <div className="space-y-0.5">
                  <span className="text-xs font-bold text-slate-900 dark:text-white block">Requires Organizer Approval</span>
                  <span className="text-[10px] text-slate-400 font-medium block">Players are waitlisted until you manually approve them.</span>
                </div>
                <input
                  type="checkbox"
                  checked={requiresApproval}
                  onChange={(e) => setRequiresApproval(e.target.checked)}
                  className="w-4.5 h-4.5 accent-orange-500 rounded cursor-pointer"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white text-xs font-black uppercase tracking-widest rounded-xl transition-all shadow-md shadow-orange-500/10 active:scale-95 cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Create and List Game</span>
              </button>
            </form>

            {/* Post Announcement Form */}
            <form onSubmit={handlePostAnnouncement} className="space-y-4 p-6 bg-slate-50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-1.5 mb-2">
                <Megaphone className="w-4 h-4 text-orange-500" />
                <span>Broadcast Club Announcement</span>
              </h3>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Announcement Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Winter Badminton Tournament details"
                  value={annTitle}
                  onChange={(e) => setAnnTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs rounded-xl dark:text-white font-semibold"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Announcement Content</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Provide precise details, dates, gear regulations..."
                  value={annContent}
                  onChange={(e) => setAnnContent(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs rounded-xl dark:text-white font-semibold resize-none"
                ></textarea>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Target Sport Filter (Optional)</label>
                <select
                  value={annSportFilter}
                  onChange={(e) => setAnnSportFilter(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs rounded-xl dark:text-white font-semibold"
                >
                  <option value="">Post to All Sports</option>
                  <option value="Badminton">Badminton</option>
                  <option value="Cricket">Cricket</option>
                  <option value="Football">Football</option>
                  <option value="Pickleball">Pickleball</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-950 dark:bg-slate-800 dark:hover:bg-slate-750 text-white text-xs font-black uppercase tracking-widest rounded-xl transition-all shadow-md active:scale-95 cursor-pointer"
              >
                Publish Broadcast
              </button>
            </form>

          </div>

          {/* Right Column: Listings Management & Approvals — 6 cols */}
          <div className="lg:col-span-6 space-y-8">
            
            {/* Player Approvals Queue */}
            <div className="space-y-4">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">
                Player Approvals Queue ({pendingApprovals.length})
              </h3>

              {pendingApprovals.length > 0 ? (
                <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                  {pendingApprovals.map((game) => {
                    // Find players joined but not approved
                    const unapprovedUids = game.joinedPlayers.filter(
                      (uid) => !(game.approvedPlayers || []).includes(uid)
                    );
                    
                    return (
                      <div
                        key={game.id}
                        className="p-4 rounded-xl border border-orange-500/20 bg-orange-500/5 space-y-3"
                      >
                        <div className="flex items-center justify-between text-xs font-black text-orange-600 dark:text-orange-400 uppercase tracking-wider">
                          <span>{game.sport} ({game.date})</span>
                          <span>Need Approval</span>
                        </div>

                        <div className="space-y-2">
                          {unapprovedUids.map((uid) => {
                            const pUser = users[uid];
                            if (!pUser) return null;
                            return (
                              <div
                                key={uid}
                                className="bg-white dark:bg-slate-800 p-2.5 rounded-lg border border-slate-200/40 dark:border-slate-700/60 flex items-center justify-between gap-3 text-xs"
                              >
                                <div className="flex items-center gap-2 min-w-0">
                                  <img
                                    src={pUser.avatarUrl}
                                    alt=""
                                    className="w-6.5 h-6.5 rounded-full"
                                  />
                                  <div className="min-w-0">
                                    <span className="font-extrabold text-slate-800 dark:text-white block truncate">{pUser.name}</span>
                                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wide">Reliability: {pUser.reliabilityScore}%</span>
                                  </div>
                                </div>
                                
                                <button
                                  onClick={() => handleApprovePlayer(game.id, uid)}
                                  className="px-2.5 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-md text-[10px] font-black uppercase flex items-center gap-1 cursor-pointer transition-colors"
                                >
                                  <Check className="w-3 h-3" />
                                  <span>Approve</span>
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs text-slate-400 font-semibold py-4 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl text-center">
                  No players are currently waiting for organizer approvals.
                </p>
              )}
            </div>

            {/* Active Match Status Coordinator */}
            <div className="space-y-4">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">
                Match Coordinator Panel
              </h3>

              <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                {matches
                  .filter((g) => g.status === "upcoming")
                  .map((game) => {
                    const venue = venues.find((v) => v.id === game.venueId);
                    return (
                      <div
                        key={game.id}
                        className="p-4 rounded-xl border border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-900 shadow-sm flex flex-col justify-between gap-3"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs font-black text-slate-900 dark:text-white">{game.sport}</span>
                              <span className="px-2 py-0.5 rounded bg-orange-500/10 text-orange-600 dark:text-orange-400 text-[9px] font-bold">
                                {game.skillLevel}
                              </span>
                            </div>
                            <span className="text-[10px] text-slate-400 font-semibold block mt-1">
                              {game.date} • {game.time}
                            </span>
                          </div>

                          <span className="text-xs font-extrabold text-slate-700 dark:text-slate-300">
                            {game.joinedPlayers.length}/{game.maxCapacity} joined
                          </span>
                        </div>

                        <div className="flex items-center gap-1 text-[10px] text-slate-400 truncate">
                          <MapPin className="w-3.5 h-3.5" />
                          <span className="truncate">{venue?.name}</span>
                        </div>

                        <div className="pt-2 border-t border-slate-50 dark:border-slate-800/80 flex gap-2">
                          <button
                            onClick={() => handleMarkCompleted(game.id)}
                            className="flex-1 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg text-[10px] font-black uppercase tracking-wider transition-colors cursor-pointer text-center flex items-center justify-center gap-1"
                          >
                            <Trophy className="w-3.5 h-3.5" />
                            <span>Mark Completed</span>
                          </button>
                          
                          <button
                            onClick={() => cancelGame(game.id)}
                            className="py-2 px-3.5 border border-red-200 dark:border-red-900/40 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/5 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer"
                          >
                            Cancel Match
                          </button>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Floating Action Toast Notifications inside Modal */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 animate-slideUp">
          <div className={`p-4 rounded-xl border flex items-center gap-3 shadow-xl ${
            toast.type === "success"
              ? "bg-emerald-50 dark:bg-emerald-950 border-emerald-500/30 text-emerald-800 dark:text-emerald-200"
              : "bg-orange-50 dark:bg-orange-950 border-orange-500/30 text-orange-800 dark:text-orange-200"
          }`}>
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span className="text-xs font-bold leading-snug">{toast.text}</span>
          </div>
        </div>
      )}
    </div>
  );
};
