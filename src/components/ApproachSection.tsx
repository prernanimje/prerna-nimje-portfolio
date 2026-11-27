"use client";

import React, { useState } from "react";
import { 
  Search, 
  Filter, 
  LineChart, 
  Presentation, 
  GraduationCap, 
  Code2, 
  Database, 
  ArrowUpRight,
  CheckCircle2
} from "lucide-react";
import { APPROACH_STEPS, PERSONAL_INFO, EDUCATION } from "@/data/portfolioData";

export default function ApproachSection() {
  const [activeStep, setActiveStep] = useState(0);

  const icons = [Search, Filter, LineChart, Presentation];

  return (
    <section id="approach" className="py-20 px-4 max-w-6xl mx-auto">
      {/* Eyebrow & Title */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-xs font-mono uppercase tracking-widest text-sky-600 dark:text-sky-400 font-semibold mb-2 block">
          Analytical Methodology
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold font-display text-neutral-900 dark:text-white tracking-tight mb-4">
          How I Turn Complex Data into Actionable Decisions
        </h2>
        <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
          My software engineering background provides a first-principles understanding of data pipelines and relational schemas, driving a structured 4-phase methodology.
        </p>
      </div>

      {/* 4 Interactive Steps Selector */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 mb-6 sm:mb-8">
        {APPROACH_STEPS.map((step, idx) => {
          const Icon = icons[idx];
          const isSelected = activeStep === idx;
          return (
            <button
              key={step.phase}
              onClick={() => setActiveStep(idx)}
              className={`curve-box p-3.5 sm:p-5 text-left transition-all relative overflow-hidden group ${
                isSelected
                  ? "border-sky-500/70 bg-white dark:bg-slate-900 ring-2 ring-sky-500/20 shadow-lg shadow-sky-500/10"
                  : "hover:border-neutral-300 dark:hover:border-neutral-700 opacity-80 hover:opacity-100"
              }`}
            >
              <div className="flex items-center justify-between mb-2 sm:mb-3">
                <span className="text-[11px] sm:text-xs font-mono font-bold text-sky-600 dark:text-sky-400">
                  {step.number}
                </span>
                <Icon
                  className={`w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:scale-110 ${
                    isSelected ? "text-sky-500" : "text-neutral-400"
                  }`}
                />
              </div>
              <h3 className="font-bold text-xs sm:text-base text-neutral-900 dark:text-white mb-0.5 sm:mb-1 truncate">
                {step.phase}
              </h3>
              <p className="text-[10px] sm:text-xs text-neutral-500 dark:text-neutral-400 line-clamp-1">
                {step.title}
              </p>

              {isSelected && (
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-sky-400" />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Step Deep-Dive Card */}
      <div className="curve-box p-4 sm:p-10 mb-16 sm:mb-20 bg-gradient-to-br from-white/90 to-sky-50/40 dark:from-slate-900/90 dark:to-slate-900/40 border-sky-500/20 shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-sky-500/10 text-sky-600 dark:text-sky-400 mb-4 border border-sky-500/20">
              Phase {APPROACH_STEPS[activeStep].number} — {APPROACH_STEPS[activeStep].phase}
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold font-display text-neutral-900 dark:text-white mb-4">
              {APPROACH_STEPS[activeStep].title}
            </h3>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed mb-6">
              {APPROACH_STEPS[activeStep].description}
            </p>

            <blockquote className="border-l-4 border-sky-500 pl-4 py-1 italic text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 bg-sky-50/50 dark:bg-slate-800/40 rounded-r-lg mb-6">
              &ldquo;{APPROACH_STEPS[activeStep].quote}&rdquo;
            </blockquote>

            <div className="space-y-2">
              <span className="text-xs font-mono uppercase tracking-wider text-neutral-500 font-semibold block">
                Critical Deliverables in this Stage:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {APPROACH_STEPS[activeStep].focus.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-xs sm:text-sm text-neutral-700 dark:text-neutral-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Context Summary Box */}
          <div className="glass-panel p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white/50 dark:bg-slate-950/50">
            <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 font-bold mb-3">
              Applied in Real Case Studies
            </h4>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
              Demonstrated across 6.36M+ records in <strong>BankSight AI</strong>: handling data schemas, null validation, PostgreSQL CTE aggregations, and decision-focused reporting.
            </p>
            <a
              href="#banksight"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline"
            >
              <span>See BankSight AI workflow</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* About Me & Transition Advantage Section */}
      <div id="about" className="curve-box p-8 sm:p-12 relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8">
            <span className="text-xs font-mono uppercase tracking-widest text-sky-600 dark:text-sky-400 font-semibold mb-2 block">
              Background & Career Transition
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-display text-neutral-900 dark:text-white mb-4">
              Why a Software Development Background Makes Me a Stronger Data Analyst
            </h3>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed mb-4">
              {PERSONAL_INFO.bioIntro}
            </p>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed mb-6">
              Unlike analysts who only inspect finished exports, I understand how database indices work, how foreign keys and relational integrity constraints prevent anomalies, and how backend services query structured datasets. This allows me to communicate effortlessly with data engineers and product teams while delivering rigor in business intelligence.
            </p>

            {/* Quick Education Pill */}
            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 pt-4 border-t border-neutral-200 dark:border-neutral-800">
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-sky-500" />
                <span>
                  <strong>{EDUCATION.degree}</strong> ({EDUCATION.cgpa} CGPA, Class of 2024)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4 text-indigo-500" />
                <span>KDK College of Engineering, Nagpur</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-3">
            <div className="glass-panel p-5 rounded-2xl border border-sky-500/20 bg-sky-500/5">
              <div className="flex items-center gap-2 text-sky-600 dark:text-sky-400 font-semibold text-sm mb-1">
                <Code2 className="w-4 h-4" />
                <span>Data Generation & Storage</span>
              </div>
              <p className="text-xs text-neutral-600 dark:text-neutral-400">
                Understanding backend APIs, PostgreSQL tables, normalization, and relational integrity.
              </p>
            </div>

            <div className="glass-panel p-5 rounded-2xl border border-indigo-500/20 bg-indigo-500/5">
              <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-semibold text-sm mb-1">
                <Database className="w-4 h-4" />
                <span>Transformation & Wrangling</span>
              </div>
              <p className="text-xs text-neutral-600 dark:text-neutral-400">
                Pandas, SQL CTEs, window functions, and deduplication of millions of rows.
              </p>
            </div>

            <div className="glass-panel p-5 rounded-2xl border border-cyan-500/20 bg-cyan-500/5">
              <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400 font-semibold text-sm mb-1">
                <Presentation className="w-4 h-4" />
                <span>Executive Storytelling</span>
              </div>
              <p className="text-xs text-neutral-600 dark:text-neutral-400">
                Power BI dashboard suites answering specific leadership business questions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
