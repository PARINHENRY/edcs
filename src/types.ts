/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum SkillLevel {
  BEGINNER = "Beginner",
  INTERMEDIATE = "Intermediate",
  ADVANCED = "Advanced",
  OPEN = "Open"
}

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  avatarUrl: string;
  isOrganizer: boolean;
  favoriteSports: { [sportName: string]: SkillLevel };
  reliabilityScore: number; // 0 - 100
  gamesPlayed: number;
  badges: string[];
  ratings: {
    sportsmanship: number; // Average 1-5
    skill: number; // Average 1-5
    teamwork: number; // Average 1-5
    punctuality: number; // Average 1-5
    count: number;
  };
  savedGames: string[]; // List of Match IDs
}

export interface GameMatch {
  id: string;
  sport: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM (24h or 12h, e.g. "07:00 PM")
  venueId: string;
  skillLevel: SkillLevel;
  fee: number; // Contribution amount in INR
  joinedPlayers: string[]; // Array of User UIDs
  maxCapacity: number;
  spotsRemaining: number;
  organizerId: string;
  status: "upcoming" | "completed" | "cancelled";
  waitlist: string[]; // Array of User UIDs (FIFO waitlist)
  approvedPlayers: string[]; // List of UIDs of approved players (for matches requiring approval)
  requiresApproval: boolean;
  announcements?: string[]; // Log of short organizer messages
}

export interface Venue {
  id: string;
  name: string;
  address: string;
  description: string;
  mapEmbedUrl: string; // Safe iframe URL
  mapUrl: string; // Google Maps clickable link
  indoor: boolean;
  facilities: string[];
  sports: string[];
  parking: boolean;
  washrooms: boolean;
  rating: number;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  sport: string;
  rating: number;
  text: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  category: "badminton" | "cricket" | "football" | "social" | "other";
  caption: string;
}

export interface TeammateReview {
  id: string;
  matchId: string;
  reviewerId: string;
  revieweeId: string;
  sportsmanship: number; // 1-5
  skill: number; // 1-5
  teamwork: number; // 1-5
  punctuality: number; // 1-5
  submittedAt: string;
}

export interface ClubAnnouncement {
  id: string;
  title: string;
  content: string;
  date: string;
  authorName: string;
  sportFilter?: string;
}
