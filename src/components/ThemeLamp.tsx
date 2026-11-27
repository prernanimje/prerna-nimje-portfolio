"use client";

import React, { useState, useEffect, useRef } from "react";

export default function ThemeLamp() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [isPulling, setIsPulling] = useState(false);
  const [pullDistance, setPullDistance] = useState(0);
  const [sway, setSway] = useState(0);
  const startYRef = useRef<number | null>(null);

  useEffect(() => {
    // Read initial theme
    const currentTheme = document.documentElement.getAttribute("data-theme") as "light" | "dark" || "dark";
    setTheme(currentTheme);
  }, []);

  const playClickSound = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(600, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, audioCtx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.09);
    } catch {
      // AudioContext fallback
    }
  };

  const toggleTheme = () => {
    playClickSound();
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    try {
      localStorage.setItem("portfolio-theme", newTheme);
    } catch {}

    // Add brief spring sway
    setSway(12);
    setTimeout(() => setSway(-8), 120);
    setTimeout(() => setSway(5), 240);
    setTimeout(() => setSway(-2), 360);
    setTimeout(() => setSway(0), 480);
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    startYRef.current = e.clientY;
    setIsPulling(true);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isPulling || startYRef.current === null) return;
    const dy = e.clientY - startYRef.current;
    if (dy > 0 && dy < 45) {
      setPullDistance(dy);
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isPulling) return;
    if (pullDistance > 12) {
      toggleTheme();
    }
    setIsPulling(false);
    setPullDistance(0);
    startYRef.current = null;
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {}
  };

  return (
    <div
      className="fixed z-50 transition-transform duration-300 pointer-events-auto right-4 sm:right-[clamp(24px,12vw,180px)]"
      style={{
        top: 0,
        transform: `rotate(${sway}deg)`,
        transformOrigin: "top center",
      }}
    >
      {/* Ceiling Mount */}
      <div className="w-8 h-2 bg-neutral-400 dark:bg-neutral-600 rounded-b-md mx-auto shadow-sm" />

      {/* Main Hanging Cord */}
      <div
        className="w-[2px] bg-gradient-to-b from-neutral-400 to-neutral-500 dark:from-neutral-600 dark:to-neutral-400 mx-auto transition-all duration-75"
        style={{
          height: `${48 + pullDistance}px`,
        }}
      />

      {/* Modern Pendant Lamp Shade */}
      <div className="relative group cursor-pointer" onClick={toggleTheme}>
        {/* Glow Halo in Dark Mode */}
        {theme === "dark" && (
          <div className="absolute -inset-2 bg-sky-400/25 blur-lg rounded-full pointer-events-none animate-pulse-subtle" />
        )}

        <div className="relative flex flex-col items-center">
          {/* Socket Cap */}
          <div className="w-4 h-3 bg-neutral-700 dark:bg-neutral-500 rounded-t-sm" />

          {/* Lamp Shade Dome */}
          <div
            className={`w-10 h-7 rounded-t-xl rounded-b-lg border shadow-md flex items-center justify-center transition-all duration-300 ${
              theme === "dark"
                ? "bg-slate-900 border-sky-400/40 shadow-sky-500/20"
                : "bg-white border-neutral-300 shadow-amber-500/10"
            }`}
          >
            {/* Bulb Element */}
            <div
              className={`w-4 h-4 rounded-full transition-all duration-300 ${
                theme === "dark"
                  ? "bg-sky-300 shadow-[0_0_12px_#38bdf8]"
                  : "bg-amber-400 shadow-[0_0_10px_#f59e0b]"
              }`}
            />
          </div>

          {/* Pull Cord hanging below lamp */}
          <div
            className="w-[1.5px] bg-neutral-400 dark:bg-neutral-500 mx-auto transition-all duration-75"
            style={{ height: `${28 + pullDistance * 0.7}px` }}
          />

          {/* Pull Tassel / Bead (Draggable & Clickable) */}
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            className={`w-3.5 h-5 rounded-full border shadow-sm cursor-grab active:cursor-grabbing hover:scale-110 transition-transform ${
              theme === "dark"
                ? "bg-sky-400 border-sky-200 shadow-sky-500/50"
                : "bg-neutral-700 border-neutral-600 shadow-black/20"
            }`}
            title="Pull cord to toggle Dark/Light theme"
          />
        </div>

        {/* Hover / Hint Tooltip */}
        <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap bg-neutral-900/90 text-neutral-200 text-[11px] font-medium px-2.5 py-1 rounded-full shadow-lg border border-neutral-700/50">
          Pull lamp ({theme === "dark" ? "Light Mode" : "Dark Mode"})
        </div>
      </div>
    </div>
  );
}
