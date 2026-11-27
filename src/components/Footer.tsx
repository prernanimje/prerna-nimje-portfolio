"use client";

import React from "react";
import { ArrowUp, Github, Linkedin, Mail, Heart } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-16 px-4 border-t border-neutral-200 dark:border-neutral-800/80 bg-neutral-100/50 dark:bg-slate-950/40 relative z-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-blue-600 to-sky-400 flex items-center justify-center text-white text-[11px] font-bold">
              PN
            </div>
            <span className="font-bold text-neutral-900 dark:text-white">
              {PERSONAL_INFO.name}
            </span>
          </div>
          <p className="text-xs text-neutral-500 max-w-sm">
            Data Analyst & BI Specialist. Turning complex transactional datasets into clear, actionable business stories.
          </p>
        </div>

        {/* Center Philosophy */}
        <div className="text-center md:text-left text-xs text-neutral-500 font-mono italic">
          &ldquo;Data is everywhere. The real skill is knowing what it means.&rdquo;
        </div>

        {/* Right Links & Back to Top */}
        <div className="flex items-center gap-4">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-500 hover:text-sky-500 transition-colors"
            title="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-500 hover:text-sky-500 transition-colors"
            title="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="text-neutral-500 hover:text-sky-500 transition-colors"
            title="Email"
          >
            <Mail className="w-4 h-4" />
          </a>

          <button
            onClick={scrollToTop}
            className="p-2 rounded-full bg-white dark:bg-slate-900 border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-sky-500 hover:border-sky-500 transition-all shadow-sm ml-2"
            title="Back to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-neutral-200/60 dark:border-neutral-900 text-center text-[11px] text-neutral-400 font-mono">
        © {new Date().getFullYear()} Prerna Nimje. Designed with analytical rigor and modern craftsmanship.
      </div>
    </footer>
  );
}
