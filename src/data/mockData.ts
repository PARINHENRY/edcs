/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Venue, GameMatch, SkillLevel, Testimonial, GalleryItem, ClubAnnouncement } from "../types";

export const SPORTS_LIST = [
  {
    name: "Badminton",
    icon: "Activity",
    description: "Fast-paced rallies in professional indoor wooden/synthetic courts.",
    matchesCount: 4,
    image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Cricket",
    icon: "ShieldAlert", // Standard iconic fallback
    description: "T20 & friendly net sessions on lush turf pitches and practice nets.",
    matchesCount: 2,
    image: "https://images.unsplash.com/photo-1531415080290-bc9b89980a3a?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Football",
    icon: "Trophy",
    description: "7v7 and 11v11 matches under the floodlights on premium grass pitches.",
    matchesCount: 3,
    image: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Basketball",
    icon: "Flame",
    description: "Full-court scrimmages and 3v3 half-court tournaments.",
    matchesCount: 1,
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Volleyball",
    icon: "Zap",
    description: "Exciting court volleyball and sand setups for friendly spike sessions.",
    matchesCount: 2,
    image: "https://images.unsplash.com/photo-1592656094267-764a451502c4?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Tennis",
    icon: "Target",
    description: "Singles and doubles matches on premium clay and hard courts.",
    matchesCount: 1,
    image: "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Table Tennis",
    icon: "Circle",
    description: "Indoor matches on tournament-grade tables with supreme lighting.",
    matchesCount: 1,
    image: "https://images.unsplash.com/photo-1534067783941-51c9c23eccfd?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Pickleball",
    icon: "Sparkles",
    description: "The fastest growing racket sport in Delhi! Fun, low impact, highly social.",
    matchesCount: 3,
    image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=800&q=80"
  },
  {
    name: "Futsal",
    icon: "Tv",
    description: "High-intensity 5v5 indoor matches focusing on agility and ball control.",
    matchesCount: 2,
    image: "https://images.unsplash.com/photo-1517747614396-d21a78b850e8?auto=format&fit=crop&w=800&q=80"
  }
];

export const VENUES: Venue[] = [
  {
    id: "v1",
    name: "Yamuna Sports Complex",
    address: "Surajmal Vihar, Near Vivek Vihar, East Delhi, Delhi 110092",
    description: "One of Delhi's premiere DDA complexes. Features standard wooden badminton courts, premium clay tennis courts, and high-quality grass pitches.",
    mapUrl: "https://maps.google.com/?q=Yamuna+Sports+Complex+Surajmal+Vihar+Delhi",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.2460298135894!2d77.30908851508307!3d28.65235888241031!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfb6b19ea149f%3A0xe671ea3f60f64c67!2sYamuna%20Sports%20Complex!5e0!3m2!1sen!2sin!4v1657380000000!5m2!1sen!2sin",
    indoor: true,
    facilities: ["Ample Parking", "Locker Rooms", "Shower Rooms", "Cafeteria", "First Aid Kit", "Spectator Stand"],
    sports: ["Badminton", "Tennis", "Basketball", "Table Tennis", "Cricket"],
    parking: true,
    washrooms: true,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "v2",
    name: "Commonwealth Games Village Sports Complex",
    address: "Near Akshardham Temple, NH-24, East Delhi, Delhi 110092",
    description: "Built for the 2010 Commonwealth Games. Represents international standards with professional-grade badminton courts, artificial turf football grounds, and fitness recovery zones.",
    mapUrl: "https://maps.google.com/?q=CWG+Village+Sports+Complex+Akshardham+Delhi",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.4330685954054!2d77.2796122150822!3d28.616747582421356!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfb5a034988bf%3A0xa97be5f9dc7a7ecb!2sCommonwealth%20Games%20Village%20Sports%20Complex!5e0!3m2!1sen!2sin!4v1657381000000!5m2!1sen!2sin",
    indoor: true,
    facilities: ["Secure Parking", "Air Conditioning", "Cafeteria", "Drinking Water Stations", "Change Rooms", "Physiotherapy Corner"],
    sports: ["Badminton", "Football", "Basketball", "Futsal", "Pickleball"],
    parking: true,
    washrooms: true,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1577223625856-75d9109f2737?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "v3",
    name: "Chilla Sports Complex",
    address: "Dallupura, Vasundhara Enclave, East Delhi, Delhi 110096",
    description: "A community hub featuring standard outdoor courts, green turf pitches, and highly cost-effective sports arenas under the DDA administration.",
    mapUrl: "https://maps.google.com/?q=Chilla+Sports+Complex+Vasundhara+Enclave+Delhi",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.203770308006!2d77.31976071508164!3d28.593630282424883!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5107fffffff%3A0x6b40dc08779b5c2a!2sChilla%20Sports%20Complex!5e0!3m2!1sen!2sin!4v1657382000000!5m2!1sen!2sin",
    indoor: false,
    facilities: ["Street Parking", "Restrooms", "Cold Drinking Water", "Seating Benches"],
    sports: ["Volleyball", "Football", "Cricket", "Pickleball", "Tennis"],
    parking: true,
    washrooms: true,
    rating: 4.1,
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "v4",
    name: "Mayur Vihar Turf & Arena",
    address: "Pocket 1, Near Mayur Vihar Phase 1 Metro, Delhi 110091",
    description: "Premium private sports turf specializing in late-night 5v5/7v7 Football, Futsal, and Pickleball matches with stunning LED lighting and high-bounce shock padding.",
    mapUrl: "https://maps.google.com/?q=Mayur+Vihar+Phase+1+Metro+Station+Delhi",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.569485709121!2d77.2912443150821!3d28.612654382419515!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfb489a24bbad%3A0xeec90e1ea49bcbc4!2sMayur%20Vihar%20Phase-I!5e0!3m2!1sen!2sin!4v1657383000000!5m2!1sen!2sin",
    indoor: false,
    facilities: ["Free Bike Parking", "Equipment Rental", "Refreshment Kiosk", "High Power Floodlights"],
    sports: ["Football", "Futsal", "Pickleball", "Volleyball"],
    parking: true,
    washrooms: true,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&w=800&q=80"
  }
];

export const INITIAL_GAMES: GameMatch[] = [
  {
    id: "g1",
    sport: "Badminton",
    date: "2026-07-11", // Saturday
    time: "07:00 PM",
    venueId: "v1",
    skillLevel: SkillLevel.INTERMEDIATE,
    fee: 250,
    joinedPlayers: ["user2", "user7", "user8", "user9"],
    maxCapacity: 12,
    spotsRemaining: 8,
    organizerId: "organizer1",
    status: "upcoming",
    waitlist: [],
    approvedPlayers: ["user2", "user7", "user8", "user9"],
    requiresApproval: false
  },
  {
    id: "g2",
    sport: "Football",
    date: "2026-07-12", // Sunday
    time: "06:00 PM",
    venueId: "v2",
    skillLevel: SkillLevel.ADVANCED,
    fee: 350,
    joinedPlayers: ["user1", "user7", "user8", "user9", "user10", "user11", "user12", "user13", "user14", "user15"],
    maxCapacity: 14,
    spotsRemaining: 4,
    organizerId: "organizer1",
    status: "upcoming",
    waitlist: ["user16", "user17"],
    approvedPlayers: ["user1", "user7", "user8", "user9", "user10", "user11", "user12", "user13", "user14", "user15"],
    requiresApproval: true
  },
  {
    id: "g3",
    sport: "Pickleball",
    date: "2026-07-11",
    time: "08:00 AM",
    venueId: "v4",
    skillLevel: SkillLevel.BEGINNER,
    fee: 300,
    joinedPlayers: ["user7"],
    maxCapacity: 8,
    spotsRemaining: 7,
    organizerId: "organizer2",
    status: "upcoming",
    waitlist: [],
    approvedPlayers: ["user7"],
    requiresApproval: false
  },
  {
    id: "g4",
    sport: "Cricket",
    date: "2026-07-12",
    time: "07:30 AM",
    venueId: "v3",
    skillLevel: SkillLevel.OPEN,
    fee: 200,
    joinedPlayers: ["user2", "user8", "user10", "user12"],
    maxCapacity: 22,
    spotsRemaining: 18,
    organizerId: "organizer1",
    status: "upcoming",
    waitlist: [],
    approvedPlayers: ["user2", "user8", "user10", "user12"],
    requiresApproval: false
  },
  {
    id: "g5",
    sport: "Volleyball",
    date: "2026-07-13",
    time: "06:30 PM",
    venueId: "v3",
    skillLevel: SkillLevel.INTERMEDIATE,
    fee: 150,
    joinedPlayers: ["user2", "user7", "user8", "user11", "user13", "user14", "user15", "user16", "user17", "user18"],
    maxCapacity: 12,
    spotsRemaining: 2,
    organizerId: "organizer2",
    status: "upcoming",
    waitlist: [],
    approvedPlayers: ["user2", "user7", "user8", "user11", "user13", "user14", "user15", "user16", "user17", "user18"],
    requiresApproval: false
  },
  {
    id: "g6",
    sport: "Futsal",
    date: "2026-07-10",
    time: "09:00 PM",
    venueId: "v4",
    skillLevel: SkillLevel.ADVANCED,
    fee: 400,
    joinedPlayers: ["user1", "user7", "user9", "user11", "user13", "user15", "user16", "user17"],
    maxCapacity: 10,
    spotsRemaining: 2,
    organizerId: "organizer1",
    status: "completed",
    waitlist: [],
    approvedPlayers: ["user1", "user7", "user9", "user11", "user13", "user15", "user16", "user17"],
    requiresApproval: false
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Rohan Sharma",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    sport: "Badminton",
    rating: 5,
    text: "EDSC solved my biggest problem of finding consistent, balanced badminton games. The players are supportive, the organizers are punctual, and playing at Yamuna Sports Complex is an incredible experience!"
  },
  {
    id: "t2",
    name: "Priya Malik",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    sport: "Football",
    rating: 5,
    text: "I was hesitant to join random games as a beginner, but EDSC's clear skill-level matchmaking made it so easy. I've improved so much playing in beginner/intermediate games and made fabulous friends."
  },
  {
    id: "t3",
    name: "Aman Verma",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    sport: "Pickleball",
    rating: 5,
    text: "Pickleball at the Mayur Vihar Turf is the highlight of my weekends. Extremely professional setup, smooth booking process, and great sportsmanship from everyone. Kudos to EDSC organizers!"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal1",
    url: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=800&q=80",
    category: "badminton",
    caption: "Intense doubles match at Yamuna Sports Complex"
  },
  {
    id: "gal2",
    url: "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80",
    category: "football",
    caption: "EDSC 7v7 Sunday floodlight tournament"
  },
  {
    id: "gal3",
    url: "https://images.unsplash.com/photo-1540747737956-37872404a8de?auto=format&fit=crop&w=800&q=80",
    category: "social",
    caption: "Post-match cooling down and networking session"
  },
  {
    id: "gal4",
    url: "https://images.unsplash.com/photo-1531415080290-bc9b89980a3a?auto=format&fit=crop&w=800&q=80",
    category: "cricket",
    caption: "Practice net sessions at Chilla Sports Complex"
  },
  {
    id: "gal5",
    url: "https://images.unsplash.com/photo-1517747614396-d21a78b850e8?auto=format&fit=crop&w=800&q=80",
    category: "football",
    caption: "High energy Futsal match under lights"
  },
  {
    id: "gal6",
    url: "https://images.unsplash.com/photo-1544698310-74ea9d1c8258?auto=format&fit=crop&w=800&q=80",
    category: "social",
    caption: "Celebrating a stellar badminton victory together!"
  }
];

export const INITIAL_ANNOUNCEMENTS: ClubAnnouncement[] = [
  {
    id: "ann1",
    title: "Monsoon Indoor Court Updates",
    content: "Due to predicted heavy rainfall this week, we have pre-booked additional indoor synthetic badminton courts at CWG Village. Ensure you carry non-marking shoes to avoid entry restrictions.",
    date: "2026-07-08",
    authorName: "Coach Tarun (Head Organizer)",
    sportFilter: "Badminton"
  },
  {
    id: "ann2",
    title: "New Pickleball Slates added",
    content: "Following the massive response, we have added daily early-morning Pickleball slots from 7:00 AM - 9:00 AM at Vasundhara Enclave. Nets and high-performance paddles will be supplied by the club.",
    date: "2026-07-05",
    authorName: "Siddharth (Pickleball Organizer)"
  }
];

export const MOCK_USERS_DATABASE: { [uid: string]: any } = {
  "user1": {
    uid: "user1",
    name: "Parin Chopra",
    email: "parinchopra17@gmail.com",
    avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80",
    isOrganizer: true,
    favoriteSports: {
      "Badminton": SkillLevel.INTERMEDIATE,
      "Football": SkillLevel.ADVANCED,
      "Pickleball": SkillLevel.BEGINNER
    },
    reliabilityScore: 99,
    gamesPlayed: 42,
    badges: ["Active Member", "Reliable Teammate", "Early Bird", "Match MVP"],
    ratings: {
      sportsmanship: 4.9,
      skill: 4.7,
      teamwork: 4.8,
      punctuality: 4.9,
      count: 24
    },
    savedGames: ["g1", "g3"]
  },
  "organizer1": {
    uid: "organizer1",
    name: "Coach Tarun",
    email: "tarun.edsc@gmail.com",
    avatarUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
    isOrganizer: true,
    favoriteSports: {
      "Badminton": SkillLevel.ADVANCED,
      "Football": SkillLevel.ADVANCED,
      "Cricket": SkillLevel.ADVANCED
    },
    reliabilityScore: 100,
    gamesPlayed: 148,
    badges: ["Club Leader", "Expert Strategist", "Fair Play Advocate"],
    ratings: {
      sportsmanship: 5.0,
      skill: 4.9,
      teamwork: 5.0,
      punctuality: 5.0,
      count: 98
    },
    savedGames: []
  },
  "organizer2": {
    uid: "organizer2",
    name: "Siddharth Mehta",
    email: "sid.pickle@gmail.com",
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
    isOrganizer: true,
    favoriteSports: {
      "Pickleball": SkillLevel.ADVANCED,
      "Volleyball": SkillLevel.INTERMEDIATE
    },
    reliabilityScore: 98,
    gamesPlayed: 54,
    badges: ["Local Champion", "Organizing Prodigy"],
    ratings: {
      sportsmanship: 4.8,
      skill: 4.8,
      teamwork: 4.9,
      punctuality: 4.7,
      count: 31
    },
    savedGames: []
  },
  "user2": { uid: "user2", name: "Rahul Khanna", email: "rahul@gmail.com", avatarUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80", isOrganizer: false, favoriteSports: { "Badminton": SkillLevel.INTERMEDIATE }, reliabilityScore: 95, gamesPlayed: 12, badges: ["Regular Player"], ratings: { sportsmanship: 4.5, skill: 4.2, teamwork: 4.4, punctuality: 4.5, count: 5 }, savedGames: [] },
  "user7": {
    uid: "user7",
    name: "Anam Khan",
    email: "anam.khan@gmail.com",
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    isOrganizer: false,
    favoriteSports: {
      "Badminton": SkillLevel.INTERMEDIATE,
      "Pickleball": SkillLevel.INTERMEDIATE,
      "Football": SkillLevel.BEGINNER
    },
    reliabilityScore: 97,
    gamesPlayed: 19,
    badges: ["Reliable Teammate", "All-Rounder", "Fair Play"],
    ratings: {
      sportsmanship: 4.8,
      skill: 4.5,
      teamwork: 4.7,
      punctuality: 4.8,
      count: 11
    },
    savedGames: ["g1", "g4"]
  }
};
