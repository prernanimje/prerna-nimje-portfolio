"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { 
  X, 
  ExternalLink, 
  Github, 
  CheckCircle2, 
  Layers, 
  Terminal, 
  AlertCircle,
  ImageIcon,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause
} from "lucide-react";
import { Project } from "@/types";

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  const images = project?.images || (project?.image ? [project.image] : []);
  const total = images.length;
  const progressTimerRef = useRef<NodeJS.Timeout | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  // Reset active image index when project changes
  useEffect(() => {
    setActiveImageIndex(0);
    setProgress(0);
    setIsPlaying(true);
  }, [project]);

  const nextSlide = useCallback(() => {
    if (total <= 1) return;
    setProgress(0);
    setActiveImageIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prevSlide = useCallback(() => {
    if (total <= 1) return;
    setProgress(0);
    setActiveImageIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartXRef.current - touchEndX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
    touchStartXRef.current = null;
  };

  // Keyboard navigation
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [project, nextSlide, prevSlide, onClose]);

  // Auto-slide effect in modal
  useEffect(() => {
    if (total <= 1 || !isPlaying) {
      setProgress(0);
      return;
    }

    const interval = 3500;
    const stepMs = 50;
    const increment = (stepMs / interval) * 100;

    progressTimerRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          nextSlide();
          return 0;
        }
        return prev + increment;
      });
    }, stepMs);

    return () => {
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
    };
  }, [total, isPlaying, nextSlide]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-2 sm:p-6 overflow-y-auto">
      <div className="glass-panel w-full max-w-4xl rounded-2xl sm:rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white/95 dark:bg-slate-900/95 max-h-[94vh] sm:max-h-[92vh] overflow-y-auto p-4 sm:p-8 animate-in zoom-in-95 duration-200 shadow-2xl">
        {/* Header */}
        <div className="flex justify-between items-start gap-3 pb-4 border-b border-neutral-200 dark:border-neutral-800 mb-5 sm:mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[11px] sm:text-xs font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
                {project.category}
              </span>
              <span className="text-[11px] sm:text-xs font-mono text-neutral-500">
                {project.timeframe}
              </span>
            </div>
            <h3 className="text-xl sm:text-3xl font-bold font-display text-neutral-900 dark:text-white">
              {project.title}
            </h3>
            <p className="text-xs sm:text-sm text-sky-600 dark:text-sky-400 font-medium">
              {project.subtitle}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 sm:p-2 rounded-full hover:bg-neutral-100 dark:hover:bg-slate-800 text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Interactive Screenshot Showcase Gallery / Auto Slideshow */}
        {images.length > 0 && (
          <div className="mb-6 sm:mb-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-neutral-500">
                <ImageIcon className="w-4 h-4 text-sky-500" />
                <span>Photo {activeImageIndex + 1} of {images.length}</span>
                <button
                  onClick={() => setIsPlaying((p) => !p)}
                  className="inline-flex items-center gap-1 ml-2 px-2 py-0.5 rounded-md bg-neutral-100 dark:bg-slate-800 text-[11px] text-neutral-700 dark:text-neutral-300 hover:text-sky-500"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3 h-3 text-sky-500" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3 h-3 text-emerald-500 fill-emerald-500" />
                      <span>Play</span>
                    </>
                  )}
                </button>
              </div>
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline flex items-center gap-1"
                >
                  <span>Open Live Application</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>

            {/* Main Featured Screenshot with Slide Navigation Controls */}
            <div 
              className="relative w-full h-52 sm:h-80 md:h-96 rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-950 shadow-inner mb-3 group/slide select-none touch-pan-y"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              <Image
                src={images[activeImageIndex]}
                alt={`${project.title} Screenshot ${activeImageIndex + 1}`}
                fill
                className="object-contain transition-all duration-500"
                sizes="(max-width: 1024px) 100vw, 850px"
                priority
              />

              {/* Prev / Next Slide Overlay Arrows */}
              {total > 1 && (
                <>
                  <button
                    onClick={prevSlide}
                    aria-label="Previous Slide"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center backdrop-blur-md border border-white/20 transition-all opacity-80 hover:opacity-100 hover:scale-110 shadow-lg"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <button
                    onClick={nextSlide}
                    aria-label="Next Slide"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center backdrop-blur-md border border-white/20 transition-all opacity-80 hover:opacity-100 hover:scale-110 shadow-lg"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              {/* Top Slide Badge */}
              <div className="absolute top-3 left-3 pointer-events-none">
                <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider text-white bg-black/60 backdrop-blur-md border border-white/20">
                  Slide {activeImageIndex + 1} / {total}
                </span>
              </div>

              {/* Auto-Slide Progress Bar */}
              {total > 1 && isPlaying && (
                <div className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-white/20 z-10 overflow-hidden">
                  <div
                    className="h-full bg-sky-400 transition-all ease-linear"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              )}

              {/* Caption Overlay */}
              {project.imageCaptions && project.imageCaptions[activeImageIndex] && (
                <div className="absolute bottom-3 left-3 right-3 pointer-events-none z-10 flex justify-center">
                  <span className="px-3 py-1.5 rounded-xl text-xs font-medium text-white bg-black/80 backdrop-blur-md border border-white/20 shadow-lg text-center max-w-[90%]">
                    {project.imageCaptions[activeImageIndex]}
                  </span>
                </div>
              )}
            </div>

            {/* Thumbnail Row */}
            {images.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-thin">
                {images.map((img, idx) => (
                  <button
                    key={img}
                    onClick={() => {
                      setActiveImageIndex(idx);
                      setProgress(0);
                    }}
                    className={`relative w-20 h-14 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all ${
                      activeImageIndex === idx
                        ? "border-sky-500 ring-2 ring-sky-500/30 scale-105"
                        : "border-neutral-200 dark:border-neutral-800 opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Overview & Problem */}
        <div className="space-y-6 text-sm text-neutral-600 dark:text-neutral-300 mb-8">
          <div>
            <h4 className="font-bold text-neutral-900 dark:text-white text-base mb-2 flex items-center gap-2">
              <Layers className="w-4 h-4 text-sky-500" />
              Project Overview
            </h4>
            <p className="leading-relaxed">{project.overview}</p>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50/50 dark:bg-amber-950/20 border border-amber-500/20 text-xs sm:text-sm">
            <h4 className="font-bold text-amber-900 dark:text-amber-300 mb-1 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-500" />
              The Business Problem
            </h4>
            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
              {project.problemStatement}
            </p>
          </div>

          {/* Contributions */}
          <div>
            <h4 className="font-bold text-neutral-900 dark:text-white text-base mb-3 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-sky-500" />
              Key Contributions & Analytical Impact
            </h4>
            <div className="space-y-2">
              {project.myContribution.map((item, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm">
                  <CheckCircle2 className="w-4 h-4 text-sky-500 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tools & Tech */}
          <div>
            <h4 className="font-bold text-neutral-900 dark:text-white text-xs font-mono uppercase tracking-wider mb-2">
              Technologies & Tools
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.toolsAndTech.map((tool) => (
                <span
                  key={tool}
                  className="px-3 py-1 rounded-lg text-xs font-medium bg-neutral-100 dark:bg-slate-800 text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions with Live Project Links */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
          <div className="flex flex-wrap items-center gap-3">
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 transition-all shadow-md shadow-sky-500/25"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open Live Project</span>
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-semibold text-neutral-800 dark:text-neutral-200 bg-neutral-100 dark:bg-slate-800 hover:bg-neutral-200 dark:hover:bg-slate-700 border border-neutral-300 dark:border-neutral-700 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Profile</span>
              </a>
            )}
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-medium text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200"
          >
            Close Case Study
          </button>
        </div>
      </div>
    </div>
  );
}
