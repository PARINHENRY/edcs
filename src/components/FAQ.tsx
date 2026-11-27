/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs: FAQItem[] = [
    {
      question: "How do I join a game?",
      answer: "Browse our 'Upcoming Games' tab, choose a sport and skill level that matches your ability, and click 'Join Match'. If you are signed in, you can book your spot by contributing your share of the court fee. If a game is full, you can join the FIFO waitlist, and you will be promoted automatically if a registered player withdraws."
    },
    {
      question: "What does the contribution fee cover?",
      answer: "The fee is a transparent, equal split of the actual booking costs of premium arenas (like Yamuna Sports Complex or CWG Village). It also covers club-provided high-grade sporting gear (shuttlecocks, cricket net tennis balls, bibs, etc.) and on-field coordination hosts. EDSC is community-driven, so we do not charge expensive monthly memberships!"
    },
    {
      question: "Can absolute beginners participate?",
      answer: "Yes, absolutely! We strictly categorize games by ability. Look for games tagged with the 'Beginner 🟢' badge. These matches focus purely on learning the rules, building confidence, practicing shots, and enjoying low-intensity friendly rallies. Advanced players are forbidden from joining beginner matches to keep games balanced."
    },
    {
      question: "Can I cancel my booking?",
      answer: "Yes. You can withdraw from a registered game at any time by clicking 'Withdraw Reservation' on the event card or from your personal dashboard. If you withdraw at least 12 hours before the scheduled match time, we will instantly process a full refund of your split contribution back to your UPI/card."
    },
    {
      question: "What happens if a game is full?",
      answer: "If a game is full, you can click 'Join Waitlist'. This adds you to a secure, fair FIFO (First-In, First-Out) waitlist. If any active player leaves the match, our backend immediately promotes the first person on the waitlist to an active registered slot and shoots them a notification. You only pay if you are promoted to an active slot!"
    },
    {
      question: "How are skill levels decided?",
      answer: "We trust our community's honesty first. Users select their favorite sports and skill levels (Beginner, Intermediate, Advanced, Open) in their profile. To prevent 'sandbagging' (advanced players dominating friendly beginner games) or mismatching, other players can submit objective teammate reviews after each match. This maintains balanced and high-quality play."
    }
  ];

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 sm:py-28 bg-white dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-500 block">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium text-xs sm:text-sm">
            Everything you need to know about East Delhi Sports Club bookings, skill groups, and policies.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="rounded-2xl border border-slate-200/60 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 overflow-hidden transition-all duration-300"
              >
                {/* Trigger */}
                <button
                  onClick={() => handleToggle(index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-orange-500 shrink-0" />
                    <span className="font-extrabold text-slate-900 dark:text-white text-sm sm:text-base">
                      {faq.question}
                    </span>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-slate-500 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
                  )}
                </button>

                {/* Content Panel */}
                <div
                  className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? "pb-6 max-h-[300px] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
                  }`}
                >
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-2 border-t border-slate-200/40 dark:border-slate-800">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
