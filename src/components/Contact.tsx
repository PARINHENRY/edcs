/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  MessageSquare,
  Mail,
  Phone,
  Clock,
  MapPin,
  Send,
  CheckCircle,
  Instagram,
  Facebook
} from "lucide-react";

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    // Simulate contact form submission
    setIsSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-slate-50 dark:bg-slate-900/40 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12 sm:mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-500 block">
            Get in Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Connect With the Club Organizers
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-medium">
            Have questions about sports slots, venue bookings, corporate packages, or partnerships? Reach out, and we will get back within 2 hours.
          </p>
        </div>

        {/* Layout Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Side: Club Contacts Info */}
          <div className="lg:col-span-5 bg-white dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 p-6 sm:p-8 rounded-3xl shadow-sm flex flex-col justify-between space-y-8">
            
            <div className="space-y-6">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Club Information
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500 shrink-0 border border-orange-500/15">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Main Office Arena</span>
                    <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-semibold leading-relaxed">
                      DDA Yamuna Sports Complex Main Road, Surajmal Vihar, Delhi 110092
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500 shrink-0 border border-orange-500/15">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Email Address</span>
                    <a href="mailto:info.edsc@gmail.com" className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-bold hover:text-orange-500 hover:underline">
                      info.edsc@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500 shrink-0 border border-orange-500/15">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Phone Hotlines</span>
                    <a href="tel:+919876543210" className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-bold hover:text-orange-500 hover:underline block">
                      +91 98765 43210
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500 shrink-0 border border-orange-500/15">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Business Hours</span>
                    <span className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-semibold block leading-relaxed">
                      Daily Matches: 6:00 AM - 10:00 PM
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">Including Gazetted Holidays</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social handles & Whatsapp link */}
            <div className="pt-6 border-t border-slate-100 dark:border-slate-700/80 space-y-4">
              <span className="text-xs font-black text-slate-400 uppercase tracking-widest block">
                Connect Directly
              </span>
              
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://wa.me/919876543210?text=Hi%20EDSC%2C%20I%20want%20to%20know%20more%20about%20joining%20the%20sports%20club."
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-3 rounded-xl bg-emerald-500 text-white font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 hover:bg-emerald-600 transition-all shadow-md shadow-emerald-500/10 cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 shrink-0 fill-current" />
                  <span>WhatsApp Chat</span>
                </a>

                <a
                  href="https://instagram.com/eastdelhisportsclub"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-orange-500/50 text-slate-500 dark:text-slate-300 hover:text-orange-500 bg-slate-50 dark:bg-slate-800 transition-all cursor-pointer"
                  aria-label="Instagram Handle"
                >
                  <Instagram className="w-4.5 h-4.5" />
                </a>

                <a
                  href="https://facebook.com/eastdelhisportsclub"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-orange-500/50 text-slate-500 dark:text-slate-300 hover:text-orange-500 bg-slate-50 dark:bg-slate-800 transition-all cursor-pointer"
                  aria-label="Facebook Page"
                >
                  <Facebook className="w-4.5 h-4.5" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Side: Form Submission */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 p-6 sm:p-8 rounded-3xl shadow-sm">
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-emerald-500/15 flex items-center justify-center text-emerald-500 border border-emerald-500/20">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">Message Dispatched!</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm">
                  We have received your request. One of our lead club organizers (Tarun or Siddharth) will review this and contact you back shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mb-2">
                  Send an Inquiry
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Your Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Rohan Sen"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 rounded-xl focus:outline-none focus:border-orange-500 text-xs sm:text-sm dark:text-white"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                      Email Address *
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="e.g. rohan@gmail.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 rounded-xl focus:outline-none focus:border-orange-500 text-xs sm:text-sm dark:text-white"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Subject Heading
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Court sponsorships or corporate booking details"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 rounded-xl focus:outline-none focus:border-orange-500 text-xs sm:text-sm dark:text-white"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                    Your Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Write detailed questions here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 rounded-xl focus:outline-none focus:border-orange-500 text-xs sm:text-sm dark:text-white resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-4 rounded-xl bg-orange-500 text-white font-black text-xs uppercase tracking-widest hover:bg-orange-600 shadow-md shadow-orange-500/10 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>

        </div>
      </div>

      {/* Floating Action WhatsApp button */}
      <a
        href="https://wa.me/919876543210?text=Hello%20EDSC%20Sports%20Coordinator%2C%20I%20am%20interested%20in%20playing%20matches!"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 left-6 z-40 w-14 h-14 bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 hover:bg-emerald-600 transition-all cursor-pointer group border border-emerald-400/20"
        title="Chat on WhatsApp"
      >
        <MessageSquare className="w-6 h-6 fill-current" />
        
        {/* Hover Label tag */}
        <span className="absolute left-16 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-[10px] font-bold uppercase tracking-wider scale-0 group-hover:scale-100 transition-transform origin-left block whitespace-nowrap shadow-xl">
          Quick WhatsApp
        </span>
      </a>
    </section>
  );
};
