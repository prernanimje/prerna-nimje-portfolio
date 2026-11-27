"use client";

import React, { useRef } from "react";
import { 
  X, 
  Download, 
  Printer, 
  Mail, 
  MapPin, 
  GraduationCap, 
  Briefcase, 
  Award, 
  Terminal,
  ExternalLink
} from "lucide-react";
import { PERSONAL_INFO, EXPERIENCES, EDUCATION, CERTIFICATIONS } from "@/data/portfolioData";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const printRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    // Generate downloadable text / print trigger
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-6 overflow-y-auto">
      <div className="glass-panel w-full max-w-4xl rounded-2xl sm:rounded-3xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-slate-900 shadow-2xl max-h-[94vh] sm:max-h-[92vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200">
        {/* Top Control Bar */}
        <div className="flex items-center justify-between px-3 sm:px-6 py-2.5 sm:py-4 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-slate-950 flex-shrink-0 gap-2">
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <span className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-emerald-500 flex-shrink-0" />
            <span className="text-[11px] sm:text-xs font-mono font-bold uppercase text-neutral-600 dark:text-neutral-300 truncate">
              Prerna Nimje — Official CV
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
            <button
              onClick={handlePrint}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-neutral-700 dark:text-neutral-300 bg-white dark:bg-slate-800 hover:bg-neutral-100 dark:hover:bg-slate-700 border border-neutral-200 dark:border-neutral-700 transition-colors"
            >
              <Printer className="w-3.5 h-3.5 text-sky-500" />
              <span>Print / Save as PDF</span>
            </button>

            <a
              href="/resume-prerna-nimje.pdf"
              download="Prerna_Nimje_Resume.pdf"
              className="flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-blue-600 dark:bg-sky-500 dark:text-slate-950 hover:bg-blue-500 dark:hover:bg-sky-400 transition-all shadow-sm"
            >
              <Download className="w-3.5 h-3.5" />
              <span>PDF</span>
            </a>

            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-neutral-200 dark:hover:bg-slate-800 text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Sheet Content (Printable) */}
        <div
          ref={printRef}
          className="p-4 sm:p-10 overflow-y-auto bg-white dark:bg-slate-900 text-neutral-900 dark:text-neutral-100 font-sans text-xs sm:text-sm leading-relaxed"
        >
          {/* Header */}
          <div className="border-b-2 border-sky-600 dark:border-sky-500 pb-6 mb-6">
            <h1 className="text-2xl sm:text-3xl font-bold font-display text-neutral-900 dark:text-white mb-1">
              {PERSONAL_INFO.name}
            </h1>
            <p className="text-xs sm:text-sm text-sky-700 dark:text-sky-400 font-semibold mb-3">
              {PERSONAL_INFO.headline}
            </p>

            <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-neutral-600 dark:text-neutral-400 font-mono">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-sky-500" />
                {PERSONAL_INFO.location}
              </span>
              <span>•</span>
              <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-center gap-1 hover:underline">
                <Mail className="w-3.5 h-3.5 text-sky-500" />
                {PERSONAL_INFO.email}
              </a>
            </div>
          </div>

          {/* Professional Profile */}
          <div className="mb-6">
            <h2 className="text-xs font-mono uppercase tracking-wider font-bold text-sky-600 dark:text-sky-400 border-b border-neutral-200 dark:border-neutral-800 pb-1 mb-2">
              Professional Summary
            </h2>
            <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
              Technology professional with a Bachelor of Technology in Computer Science & Engineering (CGPA 8.01/10) and practical experience in full-stack software development and data engineering. Transitioning into Data Analytics and Business Intelligence with hands-on analytical projects across large-scale financial data (6.36M records). Combines strong relational database schema modeling, advanced SQL querying, Python/Pandas data wrangling, and executive Power BI visualization to transform raw datasets into actionable business decisions.
            </p>
          </div>

          {/* Technical Skills Grid */}
          <div className="mb-6">
            <h2 className="text-xs font-mono uppercase tracking-wider font-bold text-sky-600 dark:text-sky-400 border-b border-neutral-200 dark:border-neutral-800 pb-1 mb-2">
              Technical Competencies
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div>
                <strong className="text-neutral-900 dark:text-white">Core Data Analytics:</strong> SQL, PostgreSQL, Python, Pandas, Data Cleaning, Exploratory Data Analysis (EDA), Data Validation, Power BI, Dashboard Development.
              </div>
              <div>
                <strong className="text-neutral-900 dark:text-white">Databases & Storage:</strong> PostgreSQL, MySQL, SQLite, Relational Modeling, Indexing, View Optimization.
              </div>
              <div>
                <strong className="text-neutral-900 dark:text-white">Programming:</strong> SQL, Python, TypeScript, JavaScript, Java.
              </div>
              <div>
                <strong className="text-neutral-900 dark:text-white">Tools & Frameworks:</strong> Power BI, FastAPI, Django REST Framework, React.js, Next.js, Git, GitHub, Docker, VS Code, Google Gemini API, OpenAI API.
              </div>
            </div>
          </div>

          {/* Professional Experience */}
          <div className="mb-6">
            <h2 className="text-xs font-mono uppercase tracking-wider font-bold text-sky-600 dark:text-sky-400 border-b border-neutral-200 dark:border-neutral-800 pb-1 mb-3">
              Professional Experience
            </h2>

            <div className="space-y-4">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-1 mb-0.5">
                    <span className="font-bold text-neutral-900 dark:text-white text-xs sm:text-sm">
                      {exp.role} — <span className="text-sky-600 dark:text-sky-400">{exp.company}</span>
                    </span>
                    <span className="font-mono text-neutral-500 text-[11px]">{exp.period} | {exp.location}</span>
                  </div>

                  <ul className="list-disc pl-4 space-y-1 text-neutral-700 dark:text-neutral-300 mt-1">
                    {exp.responsibilities.map((r, i) => (
                      <li key={i}>{r}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Featured Data Analytics Project: BankSight AI */}
          <div className="mb-6">
            <h2 className="text-xs font-mono uppercase tracking-wider font-bold text-sky-600 dark:text-sky-400 border-b border-neutral-200 dark:border-neutral-800 pb-1 mb-2">
              Featured Data Analytics Project
            </h2>
            <div className="text-xs">
              <div className="flex items-center justify-between font-bold text-neutral-900 dark:text-white mb-1">
                <span>BankSight AI – Banking Transaction Analytics & Fraud Intelligence Platform</span>
                <span className="font-mono text-[11px] text-amber-600 dark:text-amber-400">Currently Building</span>
              </div>
              <p className="text-neutral-700 dark:text-neutral-300 mb-1">
                Analyzed 6,362,620 transactions from the PaySim synthetic financial transaction dataset using Python, Pandas, PostgreSQL, and Power BI. Discovered that 100% of 8,213 fraud-labelled cases occurred exclusively in TRANSFER and CASH_OUT types. Built a multi-tier exploratory rule-based risk classification model capturing 86.4% of fraud in the top 14% queue volume, accompanied by a 5-page Power BI executive reporting suite.
              </p>
            </div>
          </div>

          {/* Education */}
          <div className="mb-6">
            <h2 className="text-xs font-mono uppercase tracking-wider font-bold text-sky-600 dark:text-sky-400 border-b border-neutral-200 dark:border-neutral-800 pb-1 mb-2">
              Education
            </h2>
            <div className="flex justify-between items-start text-xs">
              <div>
                <span className="font-bold text-neutral-900 dark:text-white">{EDUCATION.degree}</span>
                <div className="text-neutral-600 dark:text-neutral-400">{EDUCATION.institution}</div>
              </div>
              <div className="text-right font-mono text-[11px]">
                <div className="font-bold text-emerald-600 dark:text-emerald-400">CGPA: {EDUCATION.cgpa}</div>
                <div className="text-neutral-500">{EDUCATION.graduationYear}</div>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h2 className="text-xs font-mono uppercase tracking-wider font-bold text-sky-600 dark:text-sky-400 border-b border-neutral-200 dark:border-neutral-800 pb-1 mb-2">
              Certifications & Leadership
            </h2>
            <div className="text-xs text-neutral-700 dark:text-neutral-300 space-y-1">
              <div>
                • <strong>Full Stack Web Development</strong> — LinkedIn Learning (2024)
              </div>
              <div>
                • <strong>Java Full Stack Developer</strong> — Bootcoding Pvt. Ltd. (2024)
              </div>
              <div>
                • <strong>Data Structures and Algorithms</strong> — Bootcoding Pvt. Ltd. (2024)
              </div>
              <div>
                • <strong>Joint Secretary</strong>, Department of Computer Science and Engineering, KDK College of Engineering.
              </div>
              <div>
                • <strong>Vice-Captain</strong>, School Cricket Team (contributed to a 60% win rate increase).
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
