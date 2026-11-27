"use client";

import React from "react";
import { 
  GraduationCap, 
  Award, 
  Trophy, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Sparkles,
  Users2
} from "lucide-react";
import { EDUCATION, CERTIFICATIONS, LEADERSHIP_ACHIEVEMENTS } from "@/data/portfolioData";

export default function EducationCertifications() {
  return (
    <section id="education" className="py-20 px-4 max-w-6xl mx-auto">
      {/* Grid: Education on left, Leadership on right */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
        {/* Education Box */}
        <div className="curve-box p-4 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center border border-sky-500/20">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-sky-600 dark:text-sky-400 font-semibold block">
                  Academic Foundation
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-display text-neutral-900 dark:text-white">
                  Education
                </h3>
              </div>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-neutral-100/70 dark:bg-slate-950/60 border border-neutral-200 dark:border-neutral-800 mb-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="font-bold text-base sm:text-lg text-neutral-900 dark:text-white">
                  {EDUCATION.degree}
                </span>
                <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                  CGPA: {EDUCATION.cgpa}
                </span>
              </div>

              <div className="text-xs sm:text-sm text-sky-700 dark:text-sky-400 font-medium mb-1">
                {EDUCATION.institution}
              </div>
              <div className="text-xs text-neutral-500 mb-4">
                {EDUCATION.graduationYear}
              </div>

              <div className="space-y-2 pt-3 border-t border-neutral-200 dark:border-neutral-800">
                {EDUCATION.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky-500 flex-shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="text-[11px] font-mono text-neutral-400 flex items-center justify-between pt-4 border-t border-neutral-200 dark:border-neutral-800">
            <span>Verified Degree Credential</span>
            <span>Nagpur University</span>
          </div>
        </div>

        {/* Leadership & Achievements Box */}
        <div className="curve-box p-4 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center border border-amber-500/20">
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-amber-600 dark:text-amber-400 font-semibold block">
                  Impact & Initiative
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-display text-neutral-900 dark:text-white">
                  Leadership & Achievements
                </h3>
              </div>
            </div>

            <div className="space-y-4">
              {LEADERSHIP_ACHIEVEMENTS.map((lead, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-neutral-100/60 dark:bg-slate-950/40 border border-neutral-200 dark:border-neutral-800/80 text-xs sm:text-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1 mb-1">
                    <span className="font-bold text-neutral-900 dark:text-white">
                      {lead.title}
                    </span>
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400">
                      {lead.metric}
                    </span>
                  </div>
                  <div className="text-xs text-neutral-500 mb-2 font-medium">
                    {lead.organization} • {lead.period}
                  </div>
                  <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
                    {lead.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-[11px] font-mono text-neutral-400 pt-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center gap-1.5">
            <Users2 className="w-3.5 h-3.5 text-neutral-400" />
            <span>Demonstrated team collaboration, initiative, and analytical leadership.</span>
          </div>
        </div>
      </div>

      {/* Certifications Section */}
      <div className="curve-box p-4 sm:p-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-sky-600 dark:text-sky-400 font-semibold mb-1 block">
              Professional Verification
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-display text-neutral-900 dark:text-white">
              Certifications & Targeted Credentials
            </h3>
          </div>

          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-500 bg-neutral-100 dark:bg-slate-800 px-3 py-1.5 rounded-full">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Honest Credential Disclosure</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {CERTIFICATIONS.map((cert) => {
            const isCompleted = cert.status === "Completed";
            return (
              <div
                key={cert.id}
                className="glass-panel p-5 rounded-2xl border border-neutral-200 dark:border-neutral-800 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded-full border ${
                        isCompleted
                          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30"
                          : "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30"
                      }`}
                    >
                      {isCompleted ? "Completed" : "Target / In Progress"}
                    </span>
                    <span className="text-xs font-mono text-neutral-400">
                      {cert.year}
                    </span>
                  </div>

                  <h4 className="font-bold text-sm sm:text-base text-neutral-900 dark:text-white mb-1">
                    {cert.title}
                  </h4>
                  <p className="text-xs text-sky-700 dark:text-sky-400 font-medium mb-4">
                    {cert.issuer}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {cert.skillsLearned.map((skill) => (
                      <span
                        key={skill}
                        className="text-[10px] px-2 py-0.5 rounded bg-neutral-100 dark:bg-slate-800 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800 text-[11px] text-neutral-400 flex items-center gap-1.5">
                  {isCompleted ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Verified Completion</span>
                    </>
                  ) : (
                    <>
                      <Clock className="w-3.5 h-3.5 text-amber-500" />
                      <span>Active Skill Track</span>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
