"use client";

import React, { useState } from "react";
import { 
  Mail, 
  MapPin, 
  Copy, 
  Check, 
  Send, 
  Download, 
  Github, 
  Linkedin, 
  Sparkles,
  ArrowUpRight
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

interface ContactSectionProps {
  onOpenResume: () => void;
}

export default function ContactSection({ onOpenResume }: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    honeypot: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [submitError, setSubmitError] = useState<string | null>(null);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formState.honeypot) return; // bot detected

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("https://formsubmit.co/ajax/prernanimje.work@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
        },
        body: JSON.stringify({
          Name: formState.name,
          Email: formState.email,
          Subject: formState.subject || "Portfolio Contact Form Inquiry",
          Message: formState.message,
          _subject: `Portfolio Message from ${formState.name}: ${formState.subject || "General Inquiry"}`,
          _replyto: formState.email,
          _template: "table",
          _captcha: "false",
        }),
      });

      const data = await response.json();

      if (response.ok && data.success !== "false") {
        setIsSubmitted(true);
      } else {
        // Fallback: direct mailto trigger
        const mailtoLink = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
          formState.subject || "Portfolio Inquiry"
        )}&body=${encodeURIComponent(
          `From: ${formState.name} (${formState.email})\n\n${formState.message}`
        )}`;
        window.location.href = mailtoLink;
        setIsSubmitted(true);
      }
    } catch {
      // Offline / network fallback to mailto
      const mailtoLink = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
        formState.subject || "Portfolio Inquiry"
      )}&body=${encodeURIComponent(
        `From: ${formState.name} (${formState.email})\n\n${formState.message}`
      )}`;
      window.location.href = mailtoLink;
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 px-3 sm:px-4 max-w-6xl mx-auto">
      <div className="curve-box p-4 sm:p-8 lg:p-12 border-sky-500/30 bg-gradient-to-br from-white via-sky-50/20 to-blue-50/30 dark:from-slate-900/90 dark:via-slate-900/80 dark:to-slate-950/40 shadow-2xl relative overflow-hidden">
        {/* Glow backdrop */}
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-sky-500/15 rounded-full blur-[90px] pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 relative z-10">
          {/* Left Column: Narrative & Direct Channels */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-sky-600 dark:text-sky-400 font-semibold mb-2 block">
                Let&apos;s Connect
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold font-display text-neutral-900 dark:text-white tracking-tight mb-4">
                Let&apos;s Turn Data Into Something Meaningful.
              </h2>
              <p className="text-xs sm:text-sm md:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed mb-6 sm:mb-8">
                I&apos;m actively exploring opportunities in Data Analytics and Business Intelligence. If you&apos;re looking for someone who combines software engineering knowledge with analytical thinking, I&apos;d love to connect.
              </p>

              {/* Direct Info Tiles */}
              <div className="space-y-3 mb-8">
                {/* Email Tile */}
                <div className="glass-panel p-3 sm:p-3.5 rounded-2xl border border-neutral-200 dark:border-neutral-800 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                    <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] sm:text-[11px] font-mono uppercase text-neutral-500">Email Address</div>
                      <a
                        href={`mailto:${PERSONAL_INFO.email}`}
                        className="text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white hover:text-sky-500 transition-colors truncate block"
                      >
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => copyToClipboard(PERSONAL_INFO.email)}
                    className="p-1.5 sm:p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-slate-800 text-neutral-500 hover:text-sky-500 transition-colors flex-shrink-0"
                    title="Copy Email Address"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Location Tile */}
                <div className="glass-panel p-3 sm:p-3.5 rounded-2xl border border-neutral-200 dark:border-neutral-800 flex items-center gap-2.5 sm:gap-3">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] sm:text-[11px] font-mono uppercase text-neutral-500">Location</div>
                    <div className="text-xs sm:text-sm font-semibold text-neutral-900 dark:text-white">
                      {PERSONAL_INFO.location}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Resume Button & Social Links */}
            <div className="pt-6 border-t border-neutral-200 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-4">
              <button
                onClick={onOpenResume}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-blue-600 dark:bg-sky-500 dark:text-slate-950 hover:bg-blue-500 dark:hover:bg-sky-400 shadow-md shadow-sky-500/20 transition-all"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </button>

              <div className="flex items-center gap-3 text-xs text-neutral-500">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-slate-800 text-neutral-600 dark:text-neutral-400 hover:text-sky-500 transition-colors"
                  title="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-slate-800 text-neutral-600 dark:text-neutral-400 hover:text-sky-500 transition-colors"
                  title="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white/70 dark:bg-slate-950/70 shadow-lg">
              {isSubmitted ? (
                <div className="py-12 text-center animate-in zoom-in-95 duration-300">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/10 text-emerald-500 mx-auto flex items-center justify-center mb-4 border border-emerald-500/20">
                    <Check className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold font-display text-neutral-900 dark:text-white mb-2">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 max-w-sm mx-auto mb-6">
                    Thank you for reaching out, {formState.name}. I will review your note and respond promptly.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormState({ name: "", email: "", subject: "", message: "", honeypot: "" });
                    }}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-mono uppercase text-neutral-500 font-semibold block mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="e.g. Alex Morgan"
                        className="w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm bg-neutral-50 dark:bg-slate-900 border border-neutral-200 dark:border-neutral-800 focus:outline-none focus:ring-2 focus:ring-sky-500/50 text-neutral-900 dark:text-white placeholder:text-neutral-400"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-mono uppercase text-neutral-500 font-semibold block mb-1.5">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="alex@company.com"
                        className="w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm bg-neutral-50 dark:bg-slate-900 border border-neutral-200 dark:border-neutral-800 focus:outline-none focus:ring-2 focus:ring-sky-500/50 text-neutral-900 dark:text-white placeholder:text-neutral-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-mono uppercase text-neutral-500 font-semibold block mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                      placeholder="Data Analyst Opportunity / Discussion"
                      className="w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm bg-neutral-50 dark:bg-slate-900 border border-neutral-200 dark:border-neutral-800 focus:outline-none focus:ring-2 focus:ring-sky-500/50 text-neutral-900 dark:text-white placeholder:text-neutral-400"
                    />
                  </div>

                  {/* Honeypot hidden input */}
                  <input
                    type="text"
                    value={formState.honeypot}
                    onChange={(e) => setFormState({ ...formState, honeypot: e.target.value })}
                    className="hidden"
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <div>
                    <label className="text-xs font-mono uppercase text-neutral-500 font-semibold block mb-1.5">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Hi Prerna, we reviewed your BankSight AI analytics case study and would like to discuss..."
                      className="w-full px-4 py-2.5 rounded-xl text-xs sm:text-sm bg-neutral-50 dark:bg-slate-900 border border-neutral-200 dark:border-neutral-800 focus:outline-none focus:ring-2 focus:ring-sky-500/50 text-neutral-900 dark:text-white placeholder:text-neutral-400 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 rounded-xl text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 transition-all flex items-center justify-center gap-2 shadow-lg shadow-sky-500/25 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Sending message to Prerna...</span>
                      </span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                  <p className="text-[11px] text-center text-neutral-500 pt-1">
                    Delivers directly to <strong className="text-neutral-700 dark:text-neutral-300 font-medium">prernanimje.work@gmail.com</strong>. Or send via your{" "}
                    <a
                      href={`mailto:${PERSONAL_INFO.email}?subject=Portfolio%20Inquiry`}
                      className="text-sky-600 dark:text-sky-400 hover:underline font-semibold"
                    >
                      Email App &rarr;
                    </a>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
