/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { useFirebase } from "../context/FirebaseContext";
import { Star, X, Award, Smile, ShieldAlert, CheckCircle } from "lucide-react";

interface TeammateReviewModalProps {
  isOpen: boolean;
  matchId: string;
  revieweeId: string;
  onClose: () => void;
}

export const TeammateReviewModal: React.FC<TeammateReviewModalProps> = ({
  isOpen,
  matchId,
  revieweeId,
  onClose
}) => {
  const { currentUser, users, matches, submitTeammateReview } = useFirebase();

  // Rating metrics
  const [sportsmanship, setSportsmanship] = useState(5);
  const [skill, setSkill] = useState(5);
  const [teamwork, setTeamwork] = useState(5);
  const [punctuality, setPunctuality] = useState(5);
  const [submitted, setSubmitted] = useState(false);

  // Reset submitted state when opening modal
  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setSportsmanship(5);
      setSkill(5);
      setTeamwork(5);
      setPunctuality(5);
    }
  }, [isOpen, revieweeId, matchId]);

  if (!isOpen || !currentUser || !revieweeId) return null;

  const targetPlayer = users[revieweeId];
  const targetMatch = matches.find((m) => m.id === matchId);

  if (!targetPlayer || !targetMatch) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    submitTeammateReview({
      matchId,
      reviewerId: currentUser.uid,
      revieweeId,
      sportsmanship,
      skill,
      teamwork,
      punctuality
    });

    setSubmitted(true);
    setTimeout(() => {
      onClose();
    }, 2500);
  };

  const renderStarSelector = (
    label: string,
    value: number,
    onChange: (val: number) => void,
    subtitle: string
  ) => {
    return (
      <div className="space-y-1.5 border-b border-slate-100 dark:border-slate-800/60 pb-3">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-black text-slate-800 dark:text-white uppercase tracking-wider block">
              {label}
            </span>
            <span className="text-[10px] text-slate-400 font-medium block">
              {subtitle}
            </span>
          </div>
          <span className="text-xs font-black text-orange-500 bg-orange-500/10 px-2 py-0.5 rounded">
            {value} / 5
          </span>
        </div>
        <div className="flex gap-1.5 pt-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => onChange(star)}
              className="p-1 cursor-pointer hover:scale-110 transition-transform"
            >
              <Star
                className={`w-6 h-6 ${
                  star <= value
                    ? "text-amber-400 fill-amber-400"
                    : "text-slate-200 dark:text-slate-700"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-[60] bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-4">
      <div 
        id="review-modal-card"
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full overflow-hidden shadow-2xl flex flex-col animate-fadeIn"
      >
        {/* Header */}
        <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <span className="text-xs font-black text-orange-500 uppercase tracking-widest">
            Teammate Fair Play Review
          </span>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-600 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        {submitted ? (
          <div className="p-8 text-center space-y-4 animate-fadeIn flex flex-col items-center justify-center min-h-[300px]">
            <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/20 flex items-center justify-center text-emerald-500">
              <CheckCircle className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
              Feedback Submitted!
            </h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 max-w-xs leading-relaxed mx-auto">
              Thank you for keeping our sports community balanced, honest, and supportive. {targetPlayer.name}'s ratings have been updated instantly!
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {/* Player info card */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800/60 flex items-center gap-3">
              <img
                src={targetPlayer.avatarUrl}
                alt={targetPlayer.name}
                className="w-10 h-10 rounded-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="min-w-0">
                <span className="text-xs text-slate-400 font-bold uppercase tracking-wider block">
                  Reviewing Teammate
                </span>
                <span className="font-extrabold text-sm text-slate-900 dark:text-white block truncate">
                  {targetPlayer.name}
                </span>
                <span className="text-[10px] text-orange-500 font-medium block">
                  {targetMatch.sport} Match on {targetMatch.date}
                </span>
              </div>
            </div>

            {/* Star Metrics */}
            <div className="space-y-4">
              {renderStarSelector(
                "Sportsmanship",
                sportsmanship,
                setSportsmanship,
                "Respects rules, teammates, and opponents. Encouraging."
              )}

              {renderStarSelector(
                "Skill Matching",
                skill,
                setSkill,
                "Showed honesty about their declared skill level in play."
              )}

              {renderStarSelector(
                "Teamwork",
                teamwork,
                setTeamwork,
                "Supported teamwork, avoided monopolizing play, passed well."
              )}

              {renderStarSelector(
                "Punctuality",
                punctuality,
                setPunctuality,
                "Arrived on time for the match without delaying start."
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-md active:scale-95 cursor-pointer text-center"
            >
              Submit Fair Play Review
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
