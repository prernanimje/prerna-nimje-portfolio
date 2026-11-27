"use client";

import React, { useState, useEffect } from "react";
import { 
  FileText, 
  Menu, 
  X, 
  FolderKanban, 
  Briefcase, 
  Layers, 
  Mail, 
  Terminal,
  Sun,
  Moon
} from "lucide-react";

interface NavbarProps {
  onOpenResume: () => void;
}

export default function Navbar({ onOpenResume }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    
    // Read theme
    const theme = (document.documentElement.getAttribute("data-theme") as "light" | "dark") || "dark";
    setCurrentTheme(theme);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDrawerTheme = () => {
    const next = currentTheme === "dark" ? "light" : "dark";
    setCurrentTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {}
  };

  const navLinks: { label: string; href: string; icon: React.ElementType; badge?: string }[] = [
    { label: "Approach", href: "#approach", icon: Layers },
    { label: "Skills", href: "#skills", icon: Terminal },
    { label: "Experience", href: "#experience", icon: Briefcase },
    { label: "Projects", href: "#projects", icon: FolderKanban },
    { label: "Contact", href: "#contact", icon: Mail },
  ];

  return (
    <>
      <header
        className={`fixed top-3 sm:top-4 left-0 right-0 z-40 px-2.5 sm:px-4 transition-all duration-300 pointer-events-none flex justify-center`}
      >
        <div
          className={`pointer-events-auto flex items-center justify-between gap-2 sm:gap-4 px-3 sm:px-4 py-2 sm:py-2.5 rounded-full border transition-all duration-300 pr-14 sm:pr-4 ${
            scrolled
              ? "glass-pill shadow-xl border-neutral-200/80 dark:border-neutral-800/80 backdrop-blur-md"
              : "bg-white/80 dark:bg-slate-900/80 border-neutral-200/50 dark:border-neutral-800/50 backdrop-blur-sm"
          }`}
          style={{ maxWidth: "1080px", width: "100%" }}
        >
          {/* Logo / Monogram */}
          <a
            href="#hero"
            className="flex items-center gap-2 sm:gap-2.5 font-display font-bold text-xs sm:text-sm tracking-tight group flex-shrink-0"
          >
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-tr from-blue-600 via-sky-500 to-cyan-400 flex items-center justify-center text-white text-xs shadow-sm shadow-sky-500/30 group-hover:scale-105 transition-transform font-bold">
              PN
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-neutral-900 dark:text-neutral-100 leading-none">
                Prerna Nimje
              </span>
              <span className="text-[9px] sm:text-[10px] text-sky-600 dark:text-sky-400 font-mono tracking-wider uppercase">
                Data Analyst
              </span>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-medium text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white rounded-full hover:bg-neutral-100 dark:hover:bg-slate-800/70 transition-all"
                >
                  <Icon className="w-3.5 h-3.5 text-neutral-400 group-hover:text-sky-500" />
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="text-[9px] font-semibold uppercase tracking-wider bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20 px-1.5 py-0.2 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Action: Resume & Mobile Hamburger */}
          <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
            <button
              onClick={onOpenResume}
              className="flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-1.5 text-xs sm:text-[12.5px] font-semibold text-white bg-gradient-to-r from-blue-600 to-sky-600 hover:from-blue-500 hover:to-sky-500 dark:from-sky-500 dark:to-cyan-500 dark:text-slate-950 rounded-full shadow-md shadow-sky-500/20 hover:shadow-sky-500/35 transition-all"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 sm:p-2 text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white rounded-full hover:bg-neutral-100 dark:hover:bg-slate-800"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden bg-black/60 backdrop-blur-sm flex flex-col justify-end p-3 sm:p-4">
          <div className="glass-panel p-5 sm:p-6 rounded-3xl w-full border border-neutral-200 dark:border-neutral-800 animate-in slide-in-from-bottom-6 duration-200 bg-white/95 dark:bg-slate-900/95 shadow-2xl">
            <div className="flex justify-between items-center mb-5 pb-3 border-b border-neutral-200 dark:border-neutral-800">
              <div>
                <p className="font-bold text-neutral-900 dark:text-neutral-100 text-sm">Prerna Nimje</p>
                <p className="text-xs text-sky-600 dark:text-sky-400">Data Analyst & BI Specialist</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={toggleDrawerTheme}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-medium border border-neutral-300 dark:border-neutral-700 bg-neutral-100 dark:bg-slate-800 text-neutral-700 dark:text-neutral-300"
                  aria-label="Toggle Theme"
                >
                  {currentTheme === "dark" ? (
                    <>
                      <Sun className="w-3.5 h-3.5 text-amber-400" />
                      <span>Light</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-3.5 h-3.5 text-sky-400" />
                      <span>Dark</span>
                    </>
                  )}
                </button>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1.5 rounded-full hover:bg-neutral-100 dark:hover:bg-slate-800 text-neutral-500"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-5">
              {navLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2 p-2.5 text-xs sm:text-sm font-medium text-neutral-700 dark:text-neutral-200 rounded-xl hover:bg-neutral-100 dark:hover:bg-slate-800/80 transition-colors"
                  >
                    <Icon className="w-4 h-4 text-sky-500" />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>

            <div className="flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 text-xs sm:text-sm font-semibold text-white bg-blue-600 dark:bg-sky-500 dark:text-slate-950 rounded-xl shadow-lg"
              >
                <FileText className="w-4 h-4" />
                <span>View & Download Resume</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
