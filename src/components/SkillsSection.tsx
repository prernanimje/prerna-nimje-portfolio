"use client";

import React, { useState } from "react";
import { 
  Database, 
  Code, 
  Server, 
  Wrench, 
  Sparkles, 
  Check, 
  Star,
  Layers
} from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolioData";

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categoryIcons: Record<string, React.ElementType> = {
    "Data Analytics (Core Focus)": Database,
    "Programming Languages": Code,
    "Databases & Storage": Server,
    "Development & Data Tools": Wrench,
    "AI & Analytical Tools": Sparkles,
  };

  const categories = ["All", ...SKILL_CATEGORIES.map((c) => c.title)];

  const displayedCategories =
    selectedCategory === "All"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.title === selectedCategory);

  return (
    <section id="skills" className="py-20 px-4 max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-xs font-mono uppercase tracking-widest text-sky-600 dark:text-sky-400 font-semibold mb-2 block">
          Technical Capabilities
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold font-display text-neutral-900 dark:text-white tracking-tight mb-4">
          Data & Analytical Toolkit
        </h2>
        <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Grounded in relational databases and Python data engineering, with specialized expertise in SQL queries, exploratory data analysis, and Power BI business intelligence.
        </p>
      </div>

      {/* Primary Highlights Banner */}
      <div className="glass-panel p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-sky-500/30 mb-8 sm:mb-10 bg-gradient-to-r from-blue-500/10 via-sky-500/10 to-cyan-500/10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500 fill-amber-500" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-900 dark:text-white">
                Primary Data Analyst Core Stack
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-neutral-600 dark:text-neutral-300">
              Key competencies prioritized for Data Analyst, Business Intelligence, and Analytics roles:
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {["SQL", "Python", "PostgreSQL", "Pandas", "Power BI"].map((skill) => (
              <span
                key={skill}
                className="px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-semibold bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 border border-sky-500/40 shadow-sm flex items-center gap-1 sm:gap-1.5"
              >
                <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-sky-500" />
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-8 sm:mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-[11px] sm:text-xs font-medium transition-all ${
              selectedCategory === cat
                ? "bg-blue-600 text-white dark:bg-sky-500 dark:text-slate-950 shadow-md font-semibold"
                : "bg-white/80 dark:bg-slate-900/80 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white border border-neutral-200 dark:border-neutral-800"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayedCategories.map((category) => {
          const Icon = categoryIcons[category.title] || Layers;
          const isCoreCategory = category.title.includes("Data Analytics");

          return (
            <div
              key={category.title}
              className={`curve-box p-6 flex flex-col justify-between transition-all group ${
                isCoreCategory
                  ? "border-sky-500/40 bg-gradient-to-br from-white to-sky-50/30 dark:from-slate-900 dark:to-slate-900/60 shadow-lg md:col-span-2 lg:col-span-1"
                  : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-10 h-10 rounded-xl bg-sky-500/10 dark:bg-sky-400/15 flex items-center justify-center text-sky-600 dark:text-sky-400 border border-sky-500/20">
                    <Icon className="w-5 h-5" />
                  </div>
                  {isCoreCategory && (
                    <span className="text-[10px] font-mono uppercase tracking-wider bg-sky-500/15 text-sky-600 dark:text-sky-400 px-2 py-0.5 rounded-full font-bold border border-sky-500/30">
                      Core Focus
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold font-display text-neutral-900 dark:text-white mb-2">
                  {category.title}
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed mb-6">
                  {category.description}
                </p>

                {/* Skill Pills */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                        skill.isPrimary
                          ? "bg-sky-500/15 text-sky-700 dark:text-sky-300 border border-sky-500/30 font-semibold"
                          : "bg-neutral-100 dark:bg-slate-800/80 text-neutral-700 dark:text-neutral-300 border border-neutral-200/80 dark:border-neutral-700/80"
                      }`}
                    >
                      {skill.isPrimary && <Star className="w-3 h-3 text-sky-500 fill-sky-500" />}
                      <span>{skill.name}</span>
                      {skill.tag && (
                        <span className="text-[9px] uppercase px-1 rounded bg-sky-500/20 text-sky-600 dark:text-sky-300">
                          {skill.tag}
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800/80 text-[11px] text-neutral-400 flex items-center justify-between">
                <span>{category.skills.length} competencies</span>
                <span className="font-mono text-neutral-500">Industry Validated</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
