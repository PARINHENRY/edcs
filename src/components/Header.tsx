/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { useFirebase } from "../context/FirebaseContext";
import {
  Menu,
  X,
  User,
  LogOut,
  Bell,
  Sun,
  Moon,
  ChevronDown,
  Shield,
  Activity,
  Award
} from "lucide-react";

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenProfile: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onNavigate,
  activeSection,
  isDark,
  onToggleTheme,
  onOpenProfile
}) => {
  const { currentUser, users, loginAs, toggleOrganizerMode } = useFirebase();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const navItems = [
    { label: "Home", id: "home" },
    { label: "Upcoming Games", id: "games" },
    { label: "Sports", id: "sports" },
    { label: "Venues", id: "venues" },
    { label: "Community", id: "community" },
    { label: "Gallery", id: "gallery" },
    { label: "About EDSC", id: "about" },
    { label: "FAQ", id: "faq" },
    { label: "Contact", id: "contact" }
  ];

  const handleNavItemClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border-b border-slate-200/50 dark:border-slate-800/50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <div
            className="flex items-center gap-2.5 cursor-pointer group"
            onClick={() => handleNavItemClick("home")}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-500 to-amber-400 flex items-center justify-center text-white shadow-md shadow-orange-500/20 group-hover:scale-105 transition-transform">
              <Activity className="w-5.5 h-5.5" />
            </div>
            <div>
              <span className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-white block leading-none">
                EDSC
              </span>
              <span className="text-[10px] font-semibold text-orange-500 tracking-wider uppercase block mt-1">
                East Delhi Sports Club
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden xl:flex space-x-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavItemClick(item.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "text-orange-500 bg-orange-50/80 dark:bg-orange-500/10 font-semibold"
                      : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Controls Panel */}
          <div className="flex items-center gap-2.5">
            {/* Theme Toggle */}
            <button
              onClick={onToggleTheme}
              className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
              aria-label="Toggle Theme"
            >
              {isDark ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            {/* Notification Bell */}
            {currentUser && (
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
                >
                  <Bell className="w-4.5 h-4.5" />
                  <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-orange-500 rounded-full animate-pulse"></span>
                </button>

                {showNotifications && (
                  <div className="absolute right-0 mt-3 w-80 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl overflow-hidden z-50">
                    <div className="p-3 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
                      <span className="font-semibold text-xs text-slate-700 dark:text-slate-200">
                        Club Notifications
                      </span>
                      <button
                        className="text-[10px] text-orange-500 font-medium hover:underline"
                        onClick={() => setShowNotifications(false)}
                      >
                        Dismiss All
                      </button>
                    </div>
                    <div className="divide-y divide-slate-100 dark:divide-slate-700 max-h-64 overflow-y-auto">
                      <div className="p-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                        <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                          🔔 Match Confirmed
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                          The Badminton singles match at Yamuna Complex is on for Saturday 7 PM! Non-marking shoes are mandatory.
                        </p>
                      </div>
                      <div className="p-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors">
                        <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                          🏅 New Badge Unlocked
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                          Congratulations! You have been awarded the "Reliable Teammate" badge for maintaining a 98% punctuality record.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* User Session profile dropdown */}
            {currentUser ? (
              <div className="relative">
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 pl-2 pr-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all text-left"
                >
                  <img
                    src={currentUser.avatarUrl}
                    alt={currentUser.name}
                    className="w-7 h-7 rounded-full object-cover ring-2 ring-orange-500/20"
                    referrerPolicy="no-referrer"
                  />
                  <div className="hidden md:block">
                    <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 block max-w-[90px] truncate leading-tight">
                      {currentUser.name}
                    </span>
                    <span className="text-[9px] text-slate-400 dark:text-slate-500 font-medium uppercase tracking-wider block">
                      {currentUser.isOrganizer ? "Organizer" : "Player"}
                    </span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                </button>

                {userMenuOpen && (
                  <div className="absolute right-0 mt-3 w-64 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl z-50 py-1.5 animate-fadeIn">
                    <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700">
                      <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 block">
                        {currentUser.name}
                      </span>
                      <span className="text-xs text-slate-400 dark:text-slate-500 block truncate">
                        {currentUser.email}
                      </span>
                      <div className="mt-2.5 p-2 bg-amber-50 dark:bg-amber-500/10 border border-amber-200/50 dark:border-amber-500/20 rounded-lg">
                        <span className="text-[10px] font-bold text-amber-700 dark:text-amber-400 uppercase tracking-widest block mb-0.5">
                          Reliability Score
                        </span>
                        <div className="flex items-center gap-1.5">
                          <div className="flex-1 bg-amber-200 dark:bg-amber-950 h-1.5 rounded-full overflow-hidden">
                            <div
                              className="bg-amber-500 h-full rounded-full"
                              style={{ width: `${currentUser.reliabilityScore}%` }}
                            ></div>
                          </div>
                          <span className="text-xs font-black text-amber-600 dark:text-amber-400">
                            {currentUser.reliabilityScore}%
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Developer/Testing account switcher */}
                    <div className="p-2 border-b border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/30">
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest px-2 block mb-1">
                        Switch Player Profile
                      </span>
                      <div className="max-h-44 overflow-y-auto space-y-0.5 pr-0.5">
                        {Object.keys(users).map((uid) => (
                          <button
                            key={uid}
                            onClick={() => {
                              loginAs(uid);
                              setUserMenuOpen(false);
                            }}
                            className={`w-full text-left px-2 py-1.5 rounded-md text-xs font-medium flex items-center gap-2 transition-all ${
                              currentUser.uid === uid
                                ? "bg-orange-500/15 text-orange-600 font-semibold dark:text-orange-400"
                                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700"
                            }`}
                          >
                            <img
                              src={users[uid].avatarUrl}
                              alt=""
                              className="w-5 h-5 rounded-full object-cover"
                            />
                            <span className="truncate flex-1">{users[uid].name}</span>
                            {users[uid].isOrganizer && (
                              <Shield className="w-3 h-3 text-orange-500 shrink-0" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        onOpenProfile();
                        setUserMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-2"
                    >
                      <User className="w-4 h-4 text-slate-500" />
                      My Player Profile
                    </button>

                    <button
                      onClick={() => {
                        toggleOrganizerMode();
                        setUserMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2.5 text-xs font-semibold text-orange-500 hover:bg-orange-50 dark:hover:bg-orange-500/10 flex items-center gap-2 border-t border-slate-100 dark:border-slate-700/80"
                    >
                      <Shield className="w-4 h-4" />
                      {currentUser.isOrganizer ? "Switch to Player View" : "Become Club Organizer"}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={() => loginAs("user1")}
                className="px-4 py-2 rounded-lg bg-orange-500 text-white font-bold text-sm hover:bg-orange-600 shadow-md shadow-orange-500/20 active:scale-95 transition-all"
              >
                Sign In
              </button>
            )}

            {/* Mobile menu trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-slate-200/50 dark:border-slate-800/50 bg-white dark:bg-slate-900 px-4 pt-2 pb-6 space-y-1.5 shadow-lg max-h-[85vh] overflow-y-auto">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavItemClick(item.id)}
                className={`w-full text-left px-4 py-3 rounded-xl text-base font-semibold flex items-center justify-between transition-all ${
                  isActive
                    ? "text-orange-500 bg-orange-50 dark:bg-orange-500/10"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                }`}
              >
                <span>{item.label}</span>
                {isActive && <span className="w-2 h-2 rounded-full bg-orange-500"></span>}
              </button>
            );
          })}
          {currentUser && (
            <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3 px-4 py-2">
                <img
                  src={currentUser.avatarUrl}
                  alt={currentUser.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <span className="font-bold text-sm text-slate-800 dark:text-white block">
                    {currentUser.name}
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider block">
                    {currentUser.isOrganizer ? "Organizer Mode" : "Player Mode"}
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-3 px-2">
                <button
                  onClick={() => {
                    onOpenProfile();
                    setMobileMenuOpen(false);
                  }}
                  className="py-2.5 px-4 rounded-xl text-center text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200"
                >
                  My Profile
                </button>
                <button
                  onClick={() => {
                    toggleOrganizerMode();
                    setMobileMenuOpen(false);
                  }}
                  className="py-2.5 px-4 rounded-xl text-center text-xs font-bold bg-orange-50 dark:bg-orange-500/10 text-orange-500 hover:bg-orange-100"
                >
                  Toggle Role
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
