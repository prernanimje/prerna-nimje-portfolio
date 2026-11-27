"use client";

import React from "react";
import { 
  Sparkles, 
  Database, 
  ShieldAlert, 
  Layers, 
  ArrowRight, 
  TrendingDown, 
  Activity, 
  FileCheck2,
  Mail
} from "lucide-react";
import { BANKSIGHT_PROJECT } from "@/data/portfolioData";

export default function BankSightHeroProject() {
  return (
    <section id="banksight" className="py-20 px-4 max-w-6xl mx-auto">
      {/* Unified BankSight AI Hero Card */}
      <div className="relative curve-box p-6 sm:p-10 lg:p-12 border-sky-500/40 bg-gradient-to-b from-white via-sky-50/20 to-transparent dark:from-slate-900/95 dark:via-slate-900/80 dark:to-slate-950/40 shadow-2xl overflow-hidden">
        {/* Ambient Glowing background */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 dark:bg-sky-400/15 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10">
          {/* Status Badges */}
          <div className="flex flex-wrap items-center gap-2.5 mb-6">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
              <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
              Currently Building • Personal Data Analytics Project
            </span>

            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-mono font-semibold bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30">
              <Sparkles className="w-3.5 h-3.5" />
              Primary Featured Case Study
            </span>

            <span className="text-xs font-mono text-neutral-500 dark:text-neutral-400">
              PaySim Financial Synthetic Dataset
            </span>
          </div>

          {/* Title & Tagline */}
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold font-display tracking-tight text-neutral-900 dark:text-white mb-2 sm:mb-3">
            {BANKSIGHT_PROJECT.title}
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-sky-700 dark:text-sky-300 font-medium mb-5 sm:mb-6">
            {BANKSIGHT_PROJECT.subtitle}
          </p>

          <p className="text-xs sm:text-sm md:text-base text-neutral-600 dark:text-neutral-300 max-w-3xl leading-relaxed mb-6 sm:mb-8">
            {BANKSIGHT_PROJECT.overview}
          </p>

          {/* Key Metric Highlights Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 p-3.5 sm:p-6 rounded-2xl bg-neutral-100/90 dark:bg-slate-950/70 border border-neutral-200/80 dark:border-neutral-800/80 backdrop-blur-md mb-8">
            <div>
              <div className="text-[10px] sm:text-xs font-mono uppercase text-neutral-500 mb-1 flex items-center gap-1">
                <Database className="w-3 h-3 text-sky-500 flex-shrink-0" />
                <span className="truncate">Total Analyzed</span>
              </div>
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold font-display text-neutral-900 dark:text-white break-words">
                {BANKSIGHT_PROJECT.datasetDetails?.totalRecords}
              </div>
              <div className="text-[10px] sm:text-[11px] text-neutral-500 truncate">Cleaned & Staged</div>
            </div>

            <div>
              <div className="text-[10px] sm:text-xs font-mono uppercase text-neutral-500 mb-1 flex items-center gap-1">
                <ShieldAlert className="w-3 h-3 text-red-500 flex-shrink-0" />
                <span className="truncate">Fraud Labels</span>
              </div>
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold font-display text-red-600 dark:text-red-400 break-words">
                {BANKSIGHT_PROJECT.datasetDetails?.fraudRecords}
              </div>
              <div className="text-[10px] sm:text-[11px] text-neutral-500 truncate">Simulation Labels</div>
            </div>

            <div>
              <div className="text-[10px] sm:text-xs font-mono uppercase text-neutral-500 mb-1 flex items-center gap-1">
                <TrendingDown className="w-3 h-3 text-amber-500 flex-shrink-0" />
                <span className="truncate">Baseline Rate</span>
              </div>
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold font-display text-amber-600 dark:text-amber-400 break-words">
                {BANKSIGHT_PROJECT.datasetDetails?.fraudRate}
              </div>
              <div className="text-[10px] sm:text-[11px] text-neutral-500 truncate">Severe Imbalance</div>
            </div>

            <div>
              <div className="text-[10px] sm:text-xs font-mono uppercase text-neutral-500 mb-1 flex items-center gap-1">
                <Activity className="w-3 h-3 text-emerald-500 flex-shrink-0" />
                <span className="truncate">System-Flagged</span>
              </div>
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold font-display text-neutral-900 dark:text-white break-words">
                16
              </div>
              <div className="text-[10px] sm:text-[11px] text-neutral-500 truncate">Native Rule Flag</div>
            </div>
          </div>

          {/* Tools & Tech Chips */}
          <div className="flex flex-wrap items-center gap-2 mb-10">
            <span className="text-xs font-mono uppercase tracking-wider text-neutral-500 mr-2">
              Stack:
            </span>
            {BANKSIGHT_PROJECT.toolsAndTech.map((tool) => (
              <span
                key={tool}
                className="px-3 py-1 rounded-full text-xs font-medium bg-white dark:bg-slate-800 text-sky-700 dark:text-sky-300 border border-neutral-300 dark:border-neutral-700 shadow-sm"
              >
                {tool}
              </span>
            ))}
          </div>

          {/* End-to-End Analytical Pipeline & Methodology (Inside Card) */}
          <div className="pt-8 border-t border-neutral-200/80 dark:border-neutral-800/80 mb-10">
            <div className="flex items-center gap-2.5 mb-6">
              <div className="w-8 h-8 rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center border border-sky-500/20">
                <Layers className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold font-display text-neutral-900 dark:text-white">
                  End-to-End Analytical Pipeline & Methodology
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  Six-stage data validation, PostgreSQL query modeling, and fraud intelligence triage
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {BANKSIGHT_PROJECT.workflowSteps?.map((ws) => (
                <div
                  key={ws.step}
                  className="p-4 sm:p-5 rounded-2xl bg-white/70 dark:bg-slate-950/60 border border-neutral-200/90 dark:border-neutral-800/90 hover:border-sky-500/40 transition-all flex flex-col justify-between shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2.5">
                      <span className="w-6 h-6 rounded-md bg-sky-500/10 text-sky-600 dark:text-sky-400 font-mono text-[11px] font-bold flex items-center justify-center border border-sky-500/20">
                        {ws.step}
                      </span>
                      <FileCheck2 className="w-4 h-4 text-neutral-400" />
                    </div>
                    <h4 className="font-bold text-sm text-neutral-900 dark:text-white mb-1.5">
                      {ws.title}
                    </h4>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                      {ws.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Card Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 shadow-lg shadow-sky-500/25 transition-all text-center"
            >
              <Layers className="w-4 h-4" />
              <span>Explore More Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-semibold text-neutral-700 dark:text-neutral-300 bg-white/80 dark:bg-slate-900/80 hover:bg-neutral-100 dark:hover:bg-slate-800 border border-neutral-300 dark:border-neutral-700 transition-all text-center"
            >
              <Mail className="w-4 h-4 text-sky-500" />
              <span>Connect About BankSight AI</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
