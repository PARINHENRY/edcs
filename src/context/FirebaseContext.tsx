/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from "react";
import { UserProfile, GameMatch, Venue, ClubAnnouncement, TeammateReview, SkillLevel } from "../types";
import { VENUES, INITIAL_GAMES, TESTIMONIALS, INITIAL_ANNOUNCEMENTS, MOCK_USERS_DATABASE } from "../data/mockData";

interface FirebaseContextType {
  currentUser: UserProfile | null;
  users: { [uid: string]: UserProfile };
  matches: GameMatch[];
  venues: Venue[];
  announcements: ClubAnnouncement[];
  reviews: TeammateReview[];
  loading: boolean;
  loginAs: (uid: string) => void;
  logout: () => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
  joinGame: (matchId: string) => { success: boolean; message: string };
  leaveGame: (matchId: string) => { success: boolean; message: string };
  toggleSavedGame: (matchId: string) => void;
  createGame: (gameData: {
    sport: string;
    date: string;
    time: string;
    venueId: string;
    skillLevel: SkillLevel;
    fee: number;
    maxCapacity: number;
    requiresApproval: boolean;
  }) => { success: boolean; message: string };
  editGame: (gameId: string, updatedFields: Partial<GameMatch>) => void;
  cancelGame: (gameId: string) => void;
  submitTeammateReview: (review: Omit<TeammateReview, "id" | "submittedAt">) => void;
  addClubAnnouncement: (title: string, content: string, sportFilter?: string) => void;
  toggleOrganizerMode: () => void;
}

const FirebaseContext = createContext<FirebaseContextType | undefined>(undefined);

export const useFirebase = () => {
  const context = useContext(FirebaseContext);
  if (!context) {
    throw new Error("useFirebase must be used within a FirebaseProvider");
  }
  return context;
};

export const FirebaseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<{ [uid: string]: UserProfile }>({});
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  const [matches, setMatches] = useState<GameMatch[]>([]);
  const [venues] = useState<Venue[]>(VENUES);
  const [announcements, setAnnouncements] = useState<ClubAnnouncement[]>([]);
  const [reviews, setReviews] = useState<TeammateReview[]>([]);
  const [loading, setLoading] = useState(true);

  // Initialize data from LocalStorage or mock data
  useEffect(() => {
    const storedUsers = localStorage.getItem("edsc_users");
    const storedMatches = localStorage.getItem("edsc_matches");
    const storedAnnouncements = localStorage.getItem("edsc_announcements");
    const storedReviews = localStorage.getItem("edsc_reviews");
    const activeUid = localStorage.getItem("edsc_active_uid") || "user1"; // Default to Parin Chopra

    const removedUids = new Set(["user3", "user4", "user5", "user6"]);

    let initialUsers: { [uid: string]: UserProfile } = { ...MOCK_USERS_DATABASE };
    if (storedUsers) {
      const parsedUsers = JSON.parse(storedUsers) as { [uid: string]: UserProfile };
      for (const uid of removedUids) {
        delete parsedUsers[uid];
      }
      initialUsers = { ...MOCK_USERS_DATABASE, ...parsedUsers };
    }
    localStorage.setItem("edsc_users", JSON.stringify(initialUsers));
    setUsers(initialUsers);

    let initialMatches = INITIAL_GAMES;
    if (storedMatches) {
      const parsedMatches = JSON.parse(storedMatches) as GameMatch[];
      initialMatches = parsedMatches.map((m) => {
        const joinedPlayers = m.joinedPlayers.filter((uid) => !removedUids.has(uid));
        return {
          ...m,
          joinedPlayers,
          approvedPlayers: (m.approvedPlayers || []).filter((uid) => !removedUids.has(uid)),
          waitlist: (m.waitlist || []).filter((uid) => !removedUids.has(uid)),
          spotsRemaining: Math.max(0, m.maxCapacity - joinedPlayers.length)
        };
      });
    }
    localStorage.setItem("edsc_matches", JSON.stringify(initialMatches));
    setMatches(initialMatches);

    let initialAnnouncements = INITIAL_ANNOUNCEMENTS;
    if (storedAnnouncements) {
      initialAnnouncements = JSON.parse(storedAnnouncements);
    } else {
      localStorage.setItem("edsc_announcements", JSON.stringify(INITIAL_ANNOUNCEMENTS));
    }
    setAnnouncements(initialAnnouncements);

    let initialReviews: TeammateReview[] = [];
    if (storedReviews) {
      initialReviews = JSON.parse(storedReviews);
    } else {
      localStorage.setItem("edsc_reviews", JSON.stringify([]));
    }
    setReviews(initialReviews);

    // Set active user
    const loggedInUser = initialUsers[activeUid] || initialUsers["user1"];
    setCurrentUser(loggedInUser);
    localStorage.setItem("edsc_active_uid", loggedInUser.uid);

    setLoading(false);
  }, []);

  // Helper to save current lists to localStorage
  const saveToLocalStorage = (key: string, data: any) => {
    localStorage.setItem(key, JSON.stringify(data));
  };

  // Switch session account
  const loginAs = (uid: string) => {
    if (users[uid]) {
      setCurrentUser(users[uid]);
      localStorage.setItem("edsc_active_uid", uid);
    }
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem("edsc_active_uid");
  };

  // Update profile details
  const updateProfile = (profileUpdates: Partial<UserProfile>) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, ...profileUpdates };
    const updatedUsers = { ...users, [currentUser.uid]: updatedUser };

    setCurrentUser(updatedUser);
    setUsers(updatedUsers);
    saveToLocalStorage("edsc_users", updatedUsers);
  };

  // Join a match
  const joinGame = (matchId: string): { success: boolean; message: string } => {
    if (!currentUser) {
      return { success: false, message: "You must be logged in to join a game." };
    }

    const updatedMatches = matches.map((game) => {
      if (game.id !== matchId) return game;

      // Already joined?
      if (game.joinedPlayers.includes(currentUser.uid)) {
        return game;
      }

      // Check capacity
      if (game.joinedPlayers.length >= game.maxCapacity) {
        // Add to waitlist if not already in there
        if (game.waitlist.includes(currentUser.uid)) {
          return game;
        }
        const updatedWaitlist = [...game.waitlist, currentUser.uid];
        return {
          ...game,
          waitlist: updatedWaitlist
        };
      }

      // Join game
      const updatedJoined = [...game.joinedPlayers, currentUser.uid];
      const approved = game.requiresApproval
        ? [...(game.approvedPlayers || []), currentUser.uid] // Auto approve for simplicity, or let organizer approve
        : [...(game.approvedPlayers || []), currentUser.uid];

      return {
        ...game,
        joinedPlayers: updatedJoined,
        approvedPlayers: approved,
        spotsRemaining: Math.max(0, game.maxCapacity - updatedJoined.length)
      };
    });

    // Check if waitlisted or joined
    const targetGame = matches.find((g) => g.id === matchId);
    if (!targetGame) return { success: false, message: "Game not found." };

    const wasFull = targetGame.joinedPlayers.length >= targetGame.maxCapacity;
    const isAlreadyJoined = targetGame.joinedPlayers.includes(currentUser.uid);
    const isAlreadyWaitlisted = targetGame.waitlist.includes(currentUser.uid);

    if (isAlreadyJoined) {
      return { success: true, message: "You are already registered for this game!" };
    }
    if (isAlreadyWaitlisted) {
      return { success: true, message: "You are already on the waitlist for this game." };
    }

    setMatches(updatedMatches);
    saveToLocalStorage("edsc_matches", updatedMatches);

    // Increment gamesPlayed on join if it is active or simple increment on completion
    if (wasFull) {
      return { success: true, message: "Match is full! You have been added to the WAITLIST." };
    } else {
      // Award joining
      const updatedUser = { ...currentUser, gamesPlayed: currentUser.gamesPlayed + 1 };
      const updatedUsers = { ...users, [currentUser.uid]: updatedUser };
      setCurrentUser(updatedUser);
      setUsers(updatedUsers);
      saveToLocalStorage("edsc_users", updatedUsers);

      return { success: true, message: "Successfully registered for the match! See you on court." };
    }
  };

  // Withdraw from a match
  const leaveGame = (matchId: string): { success: boolean; message: string } => {
    if (!currentUser) {
      return { success: false, message: "You must be logged in to modify registration." };
    }

    const targetGame = matches.find((g) => g.id === matchId);
    if (!targetGame) return { success: false, message: "Game not found." };

    let statusMsg = "Withdrawn successfully.";
    const updatedMatches = matches.map((game) => {
      if (game.id !== matchId) return game;

      const isJoined = game.joinedPlayers.includes(currentUser.uid);
      const isWaitlisted = game.waitlist.includes(currentUser.uid);

      if (!isJoined && !isWaitlisted) return game;

      if (isWaitlisted) {
        statusMsg = "Removed from waitlist successfully.";
        return {
          ...game,
          waitlist: game.waitlist.filter((uid) => uid !== currentUser.uid)
        };
      }

      // If they were joined, remove them and auto-promote first person on waitlist!
      let updatedJoined = game.joinedPlayers.filter((uid) => uid !== currentUser.uid);
      let updatedWaitlist = [...game.waitlist];
      let promotedMsg = "";

      if (updatedWaitlist.length > 0) {
        const nextInLine = updatedWaitlist.shift(); // Remove first player
        if (nextInLine) {
          updatedJoined.push(nextInLine);
          const promotedUser = users[nextInLine];
          promotedMsg = ` Player '${promotedUser?.name || "Next on Waitlist"}' has been automatically promoted from waitlist to active player!`;
        }
      }

      statusMsg = `Successfully withdrawn from the match.${promotedMsg}`;
      return {
        ...game,
        joinedPlayers: updatedJoined,
        waitlist: updatedWaitlist,
        spotsRemaining: Math.max(0, game.maxCapacity - updatedJoined.length)
      };
    });

    setMatches(updatedMatches);
    saveToLocalStorage("edsc_matches", updatedMatches);

    // Subtract game played if they actually were joined
    if (targetGame.joinedPlayers.includes(currentUser.uid)) {
      const updatedUser = { ...currentUser, gamesPlayed: Math.max(0, currentUser.gamesPlayed - 1) };
      const updatedUsers = { ...users, [currentUser.uid]: updatedUser };
      setCurrentUser(updatedUser);
      setUsers(updatedUsers);
      saveToLocalStorage("edsc_users", updatedUsers);
    }

    return { success: true, message: statusMsg };
  };

  // Toggle favorite game bookmark
  const toggleSavedGame = (matchId: string) => {
    if (!currentUser) return;

    const isSaved = currentUser.savedGames.includes(matchId);
    const updatedSaved = isSaved
      ? currentUser.savedGames.filter((id) => id !== matchId)
      : [...currentUser.savedGames, matchId];

    updateProfile({ savedGames: updatedSaved });
  };

  // Create an upcoming game (Organizer action)
  const createGame = (gameData: {
    sport: string;
    date: string;
    time: string;
    venueId: string;
    skillLevel: SkillLevel;
    fee: number;
    maxCapacity: number;
    requiresApproval: boolean;
  }): { success: boolean; message: string } => {
    if (!currentUser || !currentUser.isOrganizer) {
      return { success: false, message: "Only registered club organizers can create games." };
    }

    const newGame: GameMatch = {
      id: "g_" + Date.now(),
      sport: gameData.sport,
      date: gameData.date,
      time: gameData.time,
      venueId: gameData.venueId,
      skillLevel: gameData.skillLevel,
      fee: gameData.fee,
      joinedPlayers: [currentUser.uid], // Organizer automatically joins for coordination
      maxCapacity: gameData.maxCapacity,
      spotsRemaining: gameData.maxCapacity - 1,
      organizerId: currentUser.uid,
      status: "upcoming",
      waitlist: [],
      approvedPlayers: [currentUser.uid],
      requiresApproval: gameData.requiresApproval,
      announcements: []
    };

    const newMatches = [newGame, ...matches];
    setMatches(newMatches);
    saveToLocalStorage("edsc_matches", newMatches);

    return { success: true, message: `New ${gameData.sport} match has been created and listed successfully!` };
  };

  // Edit existing match (Organizer action)
  const editGame = (gameId: string, updatedFields: Partial<GameMatch>) => {
    const updatedMatches = matches.map((g) => {
      if (g.id !== gameId) return g;
      return { ...g, ...updatedFields };
    });
    setMatches(updatedMatches);
    saveToLocalStorage("edsc_matches", updatedMatches);
  };

  // Cancel match (Organizer action)
  const cancelGame = (gameId: string) => {
    const updatedMatches = matches.map((g) => {
      if (g.id !== gameId) return g;
      return { ...g, status: "cancelled" as const };
    });
    setMatches(updatedMatches);
    saveToLocalStorage("edsc_matches", updatedMatches);
  };

  // Add Announcement (Organizer action)
  const addClubAnnouncement = (title: string, content: string, sportFilter?: string) => {
    if (!currentUser) return;
    const newAnn: ClubAnnouncement = {
      id: "ann_" + Date.now(),
      title,
      content,
      date: new Date().toISOString().split("T")[0],
      authorName: currentUser.name,
      sportFilter
    };
    const updatedAnn = [newAnn, ...announcements];
    setAnnouncements(updatedAnn);
    saveToLocalStorage("edsc_announcements", updatedAnn);
  };

  // Submit review for another teammate
  const submitTeammateReview = (reviewData: Omit<TeammateReview, "id" | "submittedAt">) => {
    const newReview: TeammateReview = {
      ...reviewData,
      id: "rev_" + Date.now(),
      submittedAt: new Date().toISOString()
    };

    const updatedReviews = [newReview, ...reviews];
    setReviews(updatedReviews);
    saveToLocalStorage("edsc_reviews", updatedReviews);

    // Recalculate average score for the reviewee user
    const targetUid = reviewData.revieweeId;
    const userToUpdate = users[targetUid];

    if (userToUpdate) {
      // Find all reviews for this user
      const userReviews = updatedReviews.filter((r) => r.revieweeId === targetUid);
      const count = userReviews.length;

      const sumSportsmanship = userReviews.reduce((sum, r) => sum + r.sportsmanship, 0);
      const sumSkill = userReviews.reduce((sum, r) => sum + r.skill, 0);
      const sumTeamwork = userReviews.reduce((sum, r) => sum + r.teamwork, 0);
      const sumPunctuality = userReviews.reduce((sum, r) => sum + r.punctuality, 0);

      const updatedRatings = {
        sportsmanship: Number((sumSportsmanship / count).toFixed(1)),
        skill: Number((sumSkill / count).toFixed(1)),
        teamwork: Number((sumTeamwork / count).toFixed(1)),
        punctuality: Number((sumPunctuality / count).toFixed(1)),
        count
      };

      const reliabilityShift = reviewData.punctuality >= 4 ? 1 : -1;
      const currentReliability = userToUpdate.reliabilityScore || 95;
      const updatedReliability = Math.min(100, Math.max(70, currentReliability + reliabilityShift));

      const updatedUser = {
        ...userToUpdate,
        ratings: updatedRatings,
        reliabilityScore: updatedReliability
      };

      const updatedUsers = { ...users, [targetUid]: updatedUser };
      setUsers(updatedUsers);
      saveToLocalStorage("edsc_users", updatedUsers);

      // If reviewee is current user, sync state
      if (currentUser && currentUser.uid === targetUid) {
        setCurrentUser(updatedUser);
      }
    }
  };

  // Toggle user's role between Organizer and Regular Player (extremely handy for testing dashboards!)
  const toggleOrganizerMode = () => {
    if (!currentUser) return;
    const isNowOrg = !currentUser.isOrganizer;
    updateProfile({ isOrganizer: isNowOrg });
  };

  return (
    <FirebaseContext.Provider
      value={{
        currentUser,
        users,
        matches,
        venues,
        announcements,
        reviews,
        loading,
        loginAs,
        logout,
        updateProfile,
        joinGame,
        leaveGame,
        toggleSavedGame,
        createGame,
        editGame,
        cancelGame,
        submitTeammateReview,
        addClubAnnouncement,
        toggleOrganizerMode
      }}
    >
      {children}
    </FirebaseContext.Provider>
  );
};
