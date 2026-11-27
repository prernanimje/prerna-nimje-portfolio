"use client";

import React from "react";
import { 
  Briefcase, 
  MapPin, 
  Calendar, 
  Sparkles, 
  TrendingUp, 
  CheckCircle2, 
  Building2,
  Database
} from "lucide-react";
import { EXPERIENCES } from "@/data/portfolioData";

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 px-4 max-w-5xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-xs font-mono uppercase tracking-widest text-sky-600 dark:text-sky-400 font-semibold mb-2 block">
          Career Journey & Engineering Foundations
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold font-display text-neutral-900 dark:text-white tracking-tight mb-4">
          Professional Experience
        </h2>
        <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Hands-on roles spanning database warehousing, SQL queries, data cleaning in Python, Power BI visualization, and scalable full-stack applications.
        </p>
      </div>

      {/* Timeline Wrapper */}
      <div className="relative pl-4 sm:pl-10 space-y-8 sm:space-y-12 before:absolute before:left-2 sm:before:left-5 before:top-3 before:bottom-3 before:w-[2px] before:bg-gradient-to-b before:from-sky-500 before:via-blue-500 before:to-neutral-300 dark:before:to-neutral-800">
        {EXPERIENCES.map((exp) => {
          const isDirectAnalytics = exp.isPrimary;

          return (
            <div key={exp.id} className="relative group">
              {/* Timeline Marker Pin */}
              <div
                className={`absolute -left-[23px] sm:-left-[38px] top-4 w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                  isDirectAnalytics
                    ? "bg-sky-500 border-white dark:border-slate-900 text-white shadow-lg shadow-sky-500/50 scale-110"
                    : "bg-white dark:bg-slate-900 border-neutral-400 dark:border-neutral-600 text-neutral-500 group-hover:border-sky-500"
                }`}
              >
                {isDirectAnalytics ? (
                  <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                ) : (
                  <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-current" />
                )}
              </div>

              {/* Main Card */}
              <div
                className={`curve-box p-4 sm:p-8 transition-all ${
                  isDirectAnalytics
                    ? "border-sky-500/50 bg-gradient-to-br from-white via-sky-50/20 to-blue-50/30 dark:from-slate-900 dark:via-slate-900/90 dark:to-sky-950/20 shadow-xl ring-1 ring-sky-500/20"
                    : "hover:border-neutral-300 dark:hover:border-neutral-700"
                }`}
              >
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-lg sm:text-xl font-bold font-display text-neutral-900 dark:text-white">
                        {exp.role}
                      </span>
                      {exp.badge && (
                        <span
                          className={`text-[11px] font-mono font-semibold uppercase px-2.5 py-0.5 rounded-full border ${
                            isDirectAnalytics
                              ? "bg-sky-500/15 text-sky-600 dark:text-sky-300 border-sky-500/30"
                              : "bg-neutral-100 dark:bg-slate-800 text-neutral-600 dark:text-neutral-400 border-neutral-300 dark:border-neutral-700"
                          }`}
                        >
                          {exp.badge}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 font-medium">
                      <span className="flex items-center gap-1.5 font-semibold text-neutral-900 dark:text-neutral-100">
                        <Building2 className="w-4 h-4 text-sky-500" />
                        {exp.company}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-neutral-500">
                        <MapPin className="w-3.5 h-3.5" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs font-mono text-neutral-500 dark:text-neutral-400 bg-neutral-100 dark:bg-slate-800/80 px-3 py-1.5 rounded-full self-start">
                    <Calendar className="w-3.5 h-3.5 text-sky-500" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed mb-6">
                  {exp.summary}
                </p>

                {/* Responsibilities */}
                <div className="space-y-2.5 mb-6">
                  <span className="text-xs font-mono uppercase tracking-wider text-neutral-500 font-bold block">
                    Key Contributions & Analytical Impact:
                  </span>
                  {exp.responsibilities.map((resp, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
                      <CheckCircle2 className="w-4 h-4 text-sky-500 flex-shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </div>
                  ))}
                </div>

                {/* Impact Highlights */}
                {exp.impactMetrics && exp.impactMetrics.length > 0 && (
                  <div className="glass-panel p-4 rounded-2xl mb-6 bg-sky-50/50 dark:bg-slate-950/40 border border-sky-500/20">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-sky-700 dark:text-sky-300 mb-2">
                      <TrendingUp className="w-3.5 h-3.5" />
                      <span>Measurable Outcomes</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {exp.impactMetrics.map((metric, idx) => (
                        <div key={idx} className="text-xs text-neutral-700 dark:text-neutral-300 font-medium">
                          • {metric}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Technologies used */}
                <div className="flex flex-wrap items-center gap-1.5 pt-4 border-t border-neutral-200 dark:border-neutral-800">
                  <span className="text-xs text-neutral-500 mr-2 flex items-center gap-1">
                    <Database className="w-3.5 h-3.5" /> Tech Stack:
                  </span>
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-medium px-2.5 py-1 rounded-lg bg-neutral-100 dark:bg-slate-800/90 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
