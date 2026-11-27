/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useFirebase } from "../context/FirebaseContext";
import { SkillLevel, GameMatch, UserProfile } from "../types";
import {
  X,
  User,
  Star,
  CheckCircle,
  Calendar,
  Clock,
  Heart,
  Shield,
  Trash2,
  Plus,
  Activity,
  Award,
  AlertCircle,
  ThumbsUp,
  MapPin
} from "lucide-react";

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenReview: (matchId: string, teammateId: string) => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, onClose, onOpenReview }) => {
  const { currentUser, users, matches, venues, updateProfile, leaveGame, joinGame } = useFirebase();
  const [newSport, setNewSport] = useState("");
  const [newLevel, setNewLevel] = useState<SkillLevel>(SkillLevel.BEGINNER);
  const [errorMsg, setErrorMsg] = useState("");

  if (!isOpen || !currentUser) return null;

  // Find matches this user is registered for
  const joinedMatches = matches.filter(
    (m) => m.joinedPlayers.includes(currentUser.uid) && m.status === "upcoming"
  );

  // Find matches this user has saved/bookmarked
  const bookmarkedMatches = matches.filter(
    (m) => currentUser.savedGames.includes(m.id) && m.status === "upcoming"
  );

  // Find completed matches this user played in to see if they can review teammates
  const completedMatches = matches.filter(
    (m) => m.joinedPlayers.includes(currentUser.uid) && m.status === "completed"
  );

  // Filter out the current user to get potential teammates to review
  const getReviewableTeammates = (match: GameMatch) => {
    return match.joinedPlayers.filter((uid) => uid !== currentUser.uid);
  };

  const handleAddSport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSport) return;

    if (currentUser.favoriteSports[newSport]) {
      setErrorMsg(`${newSport} is already in your favorite sports list!`);
      setTimeout(() => setErrorMsg(""), 3000);
      return;
    }

    const updatedSports = {
      ...currentUser.favoriteSports,
      [newSport]: newLevel
    };

    updateProfile({ favoriteSports: updatedSports });
    setNewSport("");
  };

  const handleRemoveSport = (sportName: string) => {
    const updatedSports = { ...currentUser.favoriteSports };
    delete updatedSports[sportName];
    updateProfile({ favoriteSports: updatedSports });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div 
        id="profile-panel"
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col animate-fadeIn"
      >
        {/* Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-500">
              <User className="w-5.5 h-5.5" />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white">Player Profile</h2>
              <p className="text-xs text-slate-400 dark:text-slate-500 font-medium">Manage sports preferences and teammate status</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 transition-colors cursor-pointer"
            aria-label="Close Profile"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Player Card & Stats (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Bio Card */}
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800/60 text-center space-y-4">
              <img
                src={currentUser.avatarUrl}
                alt={currentUser.name}
                className="w-20 h-20 rounded-full mx-auto object-cover ring-4 ring-orange-500/15"
                referrerPolicy="no-referrer"
              />
              <div>
                <h3 className="font-extrabold text-slate-900 dark:text-white text-lg flex items-center justify-center gap-1.5">
                  <span>{currentUser.name}</span>
                  {currentUser.isOrganizer && (
                    <span title="Verified Club Organizer">
                      <Shield className="w-4 h-4 text-orange-500 fill-orange-500/25" />
                    </span>
                  )}
                </h3>
                <span className="text-xs text-slate-400 font-medium">{currentUser.email}</span>
              </div>

              {/* Badges Container */}
              <div className="flex flex-wrap items-center justify-center gap-1.5 pt-2">
                {currentUser.badges.map((badge) => (
                  <span
                    key={badge}
                    className="px-2.5 py-1 rounded-full bg-orange-500/5 border border-orange-500/10 text-[9px] font-bold text-orange-600 dark:text-orange-400 uppercase tracking-wider"
                  >
                    ★ {badge}
                  </span>
                ))}
                <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-[9px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  🏟 {currentUser.gamesPlayed} Matches
                </span>
              </div>
            </div>

            {/* Reliability Rating */}
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 space-y-3 shadow-inner">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest block">Reliability Index</span>
                <span className="text-sm font-black text-amber-500">{currentUser.reliabilityScore}%</span>
              </div>
              <div className="w-full bg-slate-100 dark:bg-slate-950 h-2.5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-amber-400 rounded-full"
                  style={{ width: `${currentUser.reliabilityScore}%` }}
                ></div>
              </div>
              <p className="text-[10px] text-slate-400 leading-normal">
                Score increases when showing up on-time for matches. Late withdrawals (under 12 hrs) penalize this score.
              </p>
            </div>

            {/* Teammate Review Score Metrics */}
            <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-slate-200/60 dark:border-slate-800/60 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200/40 dark:border-slate-800/60 pb-2">
                <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Teammate Reviews</span>
                <span className="text-[10px] font-bold bg-orange-500/10 text-orange-600 dark:text-orange-400 px-2 py-0.5 rounded-md">
                  {currentUser.ratings.count} reviews received
                </span>
              </div>

              {currentUser.ratings.count > 0 ? (
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "Sportsmanship", val: currentUser.ratings.sportsmanship, desc: "Fair play & respect" },
                    { label: "Skill Match", val: currentUser.ratings.skill, desc: "Honest matching" },
                    { label: "Teamwork", val: currentUser.ratings.teamwork, desc: "Passing & support" },
                    { label: "Punctuality", val: currentUser.ratings.punctuality, desc: "On-time arrival" }
                  ].map((score) => (
                    <div key={score.label} className="space-y-1">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">{score.label}</span>
                      <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                        <span className="text-xs font-black text-slate-900 dark:text-white">{score.val}</span>
                        <span className="text-[9px] text-slate-400">/5</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-slate-400 font-medium text-center py-4">
                  No reviews submitted yet. Teammate ratings will appear here after matches are completed.
                </p>
              )}
            </div>

          </div>

          {/* Right Column: Favorites, Schedules & Reviews (7 cols) */}
          <div className="lg:col-span-7 space-y-8 lg:mt-0 mt-4">
            
            {/* Favorite Sports Management */}
            <div className="space-y-4">
              <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">Favorite Sports</h3>
              
              {/* Add sport inline form */}
              <form onSubmit={handleAddSport} className="flex gap-2.5">
                <select
                  value={newSport}
                  onChange={(e) => setNewSport(e.target.value)}
                  className="flex-1 px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs dark:text-white font-semibold"
                >
                  <option value="">+ Add Favorite Sport</option>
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

                <select
                  value={newLevel}
                  onChange={(e) => setNewLevel(e.target.value as SkillLevel)}
                  className="px-3 py-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs dark:text-white font-semibold"
                >
                  <option value={SkillLevel.BEGINNER}>🟢 Beginner</option>
                  <option value={SkillLevel.INTERMEDIATE}>🔵 Intermediate</option>
                  <option value={SkillLevel.ADVANCED}>🟠 Advanced</option>
                  <option value={SkillLevel.OPEN}>⭐ Open Entry</option>
                </select>

                <button
                  type="submit"
                  disabled={!newSport}
                  className="px-4 bg-orange-500 hover:bg-orange-600 disabled:bg-slate-200 dark:disabled:bg-slate-800 text-white rounded-xl transition-colors flex items-center justify-center cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </form>

              {errorMsg && (
                <p className="text-[11px] text-red-500 font-bold flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{errorMsg}</span>
                </p>
              )}

              {/* List of current sports */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {Object.keys(currentUser.favoriteSports).map((sportName) => {
                  const level = currentUser.favoriteSports[sportName];
                  return (
                    <div
                      key={sportName}
                      className="p-3.5 rounded-xl border border-slate-200/60 dark:border-slate-800/60 bg-slate-50/50 dark:bg-slate-900/30 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Activity className="w-4 h-4 text-orange-500 shrink-0" />
                        <div className="min-w-0">
                          <span className="font-bold text-xs text-slate-800 dark:text-white block truncate">{sportName}</span>
                          <span className="text-[10px] font-bold text-slate-400">{level} level</span>
                        </div>
                      </div>
                      <button
                        onClick={() => handleRemoveSport(sportName)}
                        className="text-slate-400 hover:text-red-500 p-1.5 rounded-lg transition-colors"
                        title="Remove Favorite"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Teammates to Rate/Review (Dynamic interaction loop!) */}
            {completedMatches.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">Rate Teammates</h3>
                  <span className="text-[10px] text-emerald-500 font-extrabold uppercase">Completed Games Played</span>
                </div>
                
                <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                  {completedMatches.map((match) => {
                    const teammates = getReviewableTeammates(match);
                    const matchedVenue = venues.find((v) => v.id === match.venueId);

                    return (
                      <div
                        key={match.id}
                        className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm space-y-3"
                      >
                        <div className="flex items-center justify-between text-[11px] font-bold">
                          <span className="text-orange-500">{match.sport} Match — {match.date}</span>
                          <span className="text-slate-400">{matchedVenue?.name}</span>
                        </div>

                        <div className="flex flex-wrap gap-2 pt-1">
                          {teammates.map((uid) => {
                            const playerObj = users[uid];
                            if (!playerObj) return null;
                            return (
                              <button
                                key={uid}
                                onClick={() => {
                                  onOpenReview(match.id, uid);
                                }}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs font-bold hover:border-orange-500 hover:bg-orange-500/5 text-slate-700 dark:text-slate-300 transition-all cursor-pointer bg-slate-50 dark:bg-slate-900"
                              >
                                <img
                                  src={playerObj.avatarUrl}
                                  alt=""
                                  className="w-4.5 h-4.5 rounded-full"
                                />
                                <span className="truncate max-w-[80px]">{playerObj.name.split(" ")[0]}</span>
                                <ThumbsUp className="w-3.5 h-3.5 text-orange-500" />
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Registered Match Schedules */}
            <div className="space-y-4">
              <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">My Registered Matches</h3>
              {joinedMatches.length > 0 ? (
                <div className="space-y-3">
                  {joinedMatches.map((game) => {
                    const matchedVenue = venues.find((v) => v.id === game.venueId);
                    return (
                      <div
                        key={game.id}
                        className="p-4 rounded-xl border border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-900 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-sm"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded bg-orange-500 text-white text-[9px] font-black uppercase tracking-wider">
                              {game.sport}
                            </span>
                            <span className="text-xs font-bold text-slate-900 dark:text-white">
                              {game.date} • {game.time}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1">
                            <MapPin className="w-3 h-3 shrink-0" />
                            <span>{matchedVenue?.name}</span>
                          </p>
                        </div>
                        <button
                          onClick={() => leaveGame(game.id)}
                          className="px-3.5 py-1.5 rounded-lg border border-red-200 dark:border-red-900/40 text-red-500 hover:bg-red-50 dark:hover:bg-red-500/5 text-xs font-bold transition-all cursor-pointer shrink-0"
                        >
                          Withdraw
                        </button>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs text-slate-400 font-semibold py-4 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl text-center">
                  You are not currently registered for any upcoming games.
                </p>
              )}
            </div>

            {/* Bookmarked Matches */}
            <div className="space-y-4">
              <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider">My Saved Matches</h3>
              {bookmarkedMatches.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {bookmarkedMatches.map((game) => {
                    const matchedVenue = venues.find((v) => v.id === game.venueId);
                    const isJoined = game.joinedPlayers.includes(currentUser.uid);
                    return (
                      <div
                        key={game.id}
                        className="p-4 rounded-xl border border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-900 space-y-3 shadow-sm"
                      >
                        <div className="flex justify-between items-start">
                          <div className="space-y-0.5">
                            <span className="text-[10px] font-black text-orange-500 uppercase block leading-none">{game.sport}</span>
                            <span className="font-bold text-xs text-slate-900 dark:text-white block mt-1">{game.date}</span>
                            <span className="text-[10px] text-slate-400">{game.time}</span>
                          </div>
                          <span className="text-xs font-extrabold text-slate-700 dark:text-slate-300">₹{game.fee}</span>
                        </div>

                        <div className="flex items-center gap-1 text-[10px] text-slate-400 truncate">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="truncate">{matchedVenue?.name}</span>
                        </div>

                        <div className="pt-2 flex gap-2">
                          {isJoined ? (
                            <span className="px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase text-center w-full">
                              Registered
                            </span>
                          ) : (
                            <button
                              onClick={() => joinGame(game.id)}
                              className="w-full py-1.5 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-[10px] font-black uppercase tracking-wider transition-colors cursor-pointer"
                            >
                              Join Match
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs text-slate-400 font-semibold py-4 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl text-center">
                  Click the heart icon on any match card to save matches here.
                </p>
              )}
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
