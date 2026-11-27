"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Eye, Play, Pause } from "lucide-react";

interface ProjectSlideshowProps {
  images: string[];
  title: string;
  captions?: string[];
  className?: string;
  onExpand?: () => void;
  aspectClass?: string;
  interval?: number; // ms
}

export default function ProjectSlideshow({
  images,
  title,
  captions,
  className = "",
  onExpand,
  aspectClass = "h-56 sm:h-64",
  interval = 3200,
}: ProjectSlideshowProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  const total = images.length;
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const progressTimerRef = useRef<NodeJS.Timeout | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const nextSlide = useCallback(
    (e?: React.MouseEvent | React.TouchEvent) => {
      if (e) e.stopPropagation();
      setProgress(0);
      setCurrentIndex((prev) => (prev + 1) % total);
    },
    [total]
  );

  const prevSlide = useCallback(
    (e?: React.MouseEvent | React.TouchEvent) => {
      if (e) e.stopPropagation();
      setProgress(0);
      setCurrentIndex((prev) => (prev - 1 + total) % total);
    },
    [total]
  );

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartXRef.current - touchEndX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        nextSlide(e);
      } else {
        prevSlide(e);
      }
    }
    touchStartXRef.current = null;
  };

  const goToSlide = (idx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setProgress(0);
    setCurrentIndex(idx);
  };

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsPlaying((prev) => !prev);
  };

  // Continuous Auto-slide timer and progress animation
  useEffect(() => {
    if (total <= 1 || !isPlaying) {
      setProgress(0);
      return;
    }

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
  }, [total, isPlaying, interval, nextSlide]);

  if (!images || images.length === 0) return null;

  return (
    <div
      className={`relative w-full rounded-2xl overflow-hidden border border-neutral-200/80 dark:border-neutral-800 bg-neutral-950 group select-none shadow-md ${aspectClass} ${className}`}
    >
      {/* Slide Images with Smooth Crossfade */}
      <div
        className="relative w-full h-full cursor-pointer overflow-hidden touch-pan-y"
        onClick={() => onExpand?.()}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {images.map((img, idx) => (
          <div
            key={img}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              idx === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <Image
              src={img}
              alt={`${title} - Slide ${idx + 1}`}
              fill
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority={idx === 0}
            />
          </div>
        ))}

        {/* Soft bottom gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25 pointer-events-none z-10" />

        {/* Hover Click to Expand Hint */}
        {onExpand && (
          <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium text-white bg-black/60 backdrop-blur-md border border-white/20">
              <Eye className="w-3 h-3 text-sky-400" />
              <span>Click to view details</span>
            </span>
          </div>
        )}
      </div>

      {/* Top Left: Slide Counter & Auto-Play Status Pill */}
      {total > 1 && (
        <div className="absolute top-3 left-3 flex items-center gap-1.5 z-20">
          <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-bold tracking-wider text-white bg-black/60 backdrop-blur-md border border-white/20">
            {currentIndex + 1} / {total}
          </span>

          <button
            onClick={togglePlay}
            className="p-1.5 rounded-full bg-black/60 hover:bg-black/90 text-white backdrop-blur-md border border-white/20 transition-all hover:scale-110"
            title={isPlaying ? "Pause auto-slide" : "Resume auto-slide"}
          >
            {isPlaying ? (
              <Pause className="w-2.5 h-2.5 text-sky-400" />
            ) : (
              <Play className="w-2.5 h-2.5 text-emerald-400 fill-emerald-400" />
            )}
          </button>
        </div>
      )}

      {/* Navigation Arrows */}
      {total > 1 && (
        <>
          <button
            onClick={prevSlide}
            aria-label="Previous Slide"
            className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center backdrop-blur-md border border-white/20 transition-all opacity-80 sm:opacity-0 sm:group-hover:opacity-100 hover:scale-110 shadow-lg z-20"
          >
            <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>

          <button
            onClick={nextSlide}
            aria-label="Next Slide"
            className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center backdrop-blur-md border border-white/20 transition-all opacity-80 sm:opacity-0 sm:group-hover:opacity-100 hover:scale-110 shadow-lg z-20"
          >
            <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </>
      )}

      {/* Current Slide Caption */}
      {captions && captions[currentIndex] && (
        <div className="absolute bottom-6 left-3 right-3 pointer-events-none z-20 flex justify-center">
          <span className="px-2.5 py-1 rounded-full text-[10px] font-medium text-white/95 bg-black/75 backdrop-blur-md border border-white/15 line-clamp-1 shadow-md text-center max-w-[90%]">
            {captions[currentIndex]}
          </span>
        </div>
      )}

      {/* Slide Pagination Dots */}
      {total > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-20 pointer-events-auto">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={(e) => goToSlide(idx, e)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                currentIndex === idx
                  ? "w-6 bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]"
                  : "w-1.5 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      )}

      {/* Auto-Slide Progress Bar at bottom */}
      {total > 1 && isPlaying && (
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-white/20 z-20 overflow-hidden">
          <div
            className="h-full bg-sky-400 transition-all ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
    </div>
  );
}
