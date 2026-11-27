/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { FirebaseProvider, useFirebase } from "./context/FirebaseContext";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { AnnouncementsSection } from "./components/AnnouncementsSection";
import { SportsGrid } from "./components/SportsGrid";
import { GamesSection } from "./components/GamesSection";
import { HowItWorks } from "./components/HowItWorks";
import { VenuesSection } from "./components/VenuesSection";
import { CommunityStats } from "./components/CommunityStats";
import { GallerySection } from "./components/GallerySection";
import { About } from "./components/About";
import { FAQ } from "./components/FAQ";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { ProfileModal } from "./components/ProfileModal";
import { OrganizerDashboard } from "./components/OrganizerDashboard";
import { TeammateReviewModal } from "./components/TeammateReviewModal";

function AppContent() {
  const { currentUser } = useFirebase();
  const [activeSection, setActiveSection] = useState("home");
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem("edsc_theme") === "dark" || 
      (!localStorage.getItem("edsc_theme") && window.matchMedia("(prefers-color-scheme: dark)").matches);
  });

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isOrganizerOpen, setIsOrganizerOpen] = useState(false);
  const [reviewState, setReviewState] = useState<{ isOpen: boolean; matchId: string; revieweeId: string }>({
    isOpen: false,
    matchId: "",
    revieweeId: ""
  });

  const [selectedSportFilter, setSelectedSportFilter] = useState("All");

  // Sync dark theme class with element
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("edsc_theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("edsc_theme", "light");
    }
  }, [isDark]);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSelectSport = (sportName: string) => {
    setSelectedSportFilter(sportName);
    handleNavigate("games");
  };

  const handleOpenReview = (matchId: string, teammateId: string) => {
    setReviewState({
      isOpen: true,
      matchId,
      revieweeId: teammateId
    });
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-300 font-sans selection:bg-orange-500 selection:text-white">
      {/* Header */}
      <Header
        onNavigate={handleNavigate}
        activeSection={activeSection}
        isDark={isDark}
        onToggleTheme={() => setIsDark(!isDark)}
        onOpenProfile={() => setIsProfileOpen(true)}
      />

      {/* Floating Action Organizer Dashboard Trigger if user is logged in as an Organizer */}
      {currentUser?.isOrganizer && (
        <button
          onClick={() => setIsOrganizerOpen(true)}
          className="fixed bottom-6 right-6 z-40 bg-orange-500 hover:bg-orange-600 text-white p-3.5 rounded-full shadow-2xl active:scale-95 transition-all flex items-center gap-2 cursor-pointer border border-orange-400/20 group"
          title="Open Organizer Workspace"
        >
          <svg className="w-5.5 h-5.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
          </svg>
          <span className="text-xs font-black uppercase tracking-wider scale-0 group-hover:scale-100 transition-transform origin-right block whitespace-nowrap pr-1.5 pl-0.5">
            Organizer Panel
          </span>
        </button>
      )}

      {/* Main Layout Sections */}
      <main>
        <div id="home">
          <Hero
            onJoinNextMatch={() => handleNavigate("games")}
            onExploreGames={() => handleNavigate("games")}
          />
        </div>

        <AnnouncementsSection />

        <SportsGrid onSelectSport={handleSelectSport} />

        <GamesSection initialSportFilter={selectedSportFilter} />

        <HowItWorks />

        <VenuesSection />

        <CommunityStats />

        <GallerySection />

        <About />

        <FAQ />

        <Contact />
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Slide-over Profile Modal */}
      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        onOpenReview={handleOpenReview}
      />

      {/* Organizer Workspace */}
      <OrganizerDashboard
        isOpen={isOrganizerOpen}
        onClose={() => setIsOrganizerOpen(false)}
      />

      {/* Teammate Review Modal */}
      <TeammateReviewModal
        isOpen={reviewState.isOpen}
        matchId={reviewState.matchId}
        revieweeId={reviewState.revieweeId}
        onClose={() => setReviewState({ isOpen: false, matchId: "", revieweeId: "" })}
      />
    </div>
  );
}

export default function App() {
  return (
    <FirebaseProvider>
      <AppContent />
    </FirebaseProvider>
  );
}
