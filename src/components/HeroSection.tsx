"use client";

import React, { useRef, useEffect, useState } from "react";
import { 
  ArrowRight, 
  Download, 
  MapPin, 
  Github, 
  Linkedin, 
  ChevronDown,
  Database,
  LineChart,
  Layers, 
  ShieldAlert,
  FolderKanban,
  Mail
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";

interface HeroSectionProps {
  onOpenResume: () => void;
}

export default function HeroSection({ onOpenResume }: HeroSectionProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [hintVisible, setHintVisible] = useState(true);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    // Interactive waves and data nodes
    let step = 0;
    let mouse = { x: width * 0.7, y: height * 0.45, active: false };

    const handlePointerMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
      if (hintVisible) setHintVisible(false);
    };

    window.addEventListener("mousemove", handlePointerMove, { passive: true });

    // Chart curve nodes
    const dataPoints = Array.from({ length: 18 }, (_, i) => ({
      baseY: 0.5 + Math.sin(i * 0.6) * 0.15,
      xNorm: i / 17,
      pulse: Math.random() * Math.PI * 2,
    }));

    const render = () => {
      step += 0.015;
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      ctx.clearRect(0, 0, width, height);

      // Grid coordinate lines
      ctx.strokeStyle = isDark ? "rgba(56, 189, 248, 0.05)" : "rgba(37, 99, 235, 0.04)";
      ctx.lineWidth = 1;
      const gridGap = 50;
      for (let x = 0; x < width; x += gridGap) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridGap) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw flowing data trajectory curve
      ctx.beginPath();
      const points: { x: number; y: number }[] = [];
      for (let i = 0; i < dataPoints.length; i++) {
        const dp = dataPoints[i];
        const px = dp.xNorm * width;
        let py = dp.baseY * height + Math.sin(step + i * 0.4) * 22;

        if (mouse.active) {
          const dx = mouse.x - px;
          const dy = mouse.y - py;
          const dist = Math.hypot(dx, dy);
          if (dist < 180) {
            const pull = (180 - dist) / 180;
            py += (mouse.y - py) * pull * 0.25;
          }
        }
        points.push({ x: px, y: py });
      }

      // Smooth bezier line through points
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 0; i < points.length - 1; i++) {
        const xc = (points[i].x + points[i + 1].x) / 2;
        const yc = (points[i].y + points[i + 1].y) / 2;
        ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
      }
      ctx.quadraticCurveTo(
        points[points.length - 1].x,
        points[points.length - 1].y,
        points[points.length - 1].x,
        points[points.length - 1].y
      );

      ctx.strokeStyle = isDark ? "rgba(56, 189, 248, 0.45)" : "rgba(37, 99, 235, 0.35)";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Area fill beneath the curve
      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      const grad = ctx.createLinearGradient(0, height * 0.3, 0, height);
      grad.addColorStop(0, isDark ? "rgba(56, 189, 248, 0.12)" : "rgba(37, 99, 235, 0.08)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad;
      ctx.fill();

      // Render glowing nodes at points
      points.forEach((pt, idx) => {
        const pulse = Math.sin(step * 2 + idx) * 2;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 4 + pulse * 0.5, 0, Math.PI * 2);
        ctx.fillStyle = isDark ? "#38BDF8" : "#2563EB";
        ctx.shadowColor = isDark ? "#38BDF8" : "#2563EB";
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handlePointerMove);
      cancelAnimationFrame(animId);
    };
  }, [hintVisible]);

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 px-4 overflow-hidden"
    >
      {/* Background Interactive Data Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-auto"
      />

      {/* Radial soft lighting overlays */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-sky-500/10 dark:bg-sky-400/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto w-full text-center flex flex-col items-center">
        {/* Top Role & Location Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide bg-sky-500/10 dark:bg-sky-400/15 text-sky-700 dark:text-sky-300 border border-sky-500/25 dark:border-sky-400/30 shadow-sm backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span className="font-mono uppercase tracking-wider text-[11px]">
              Open for Data Analyst & BI Roles
            </span>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-neutral-600 dark:text-neutral-400 bg-white/70 dark:bg-slate-900/60 border border-neutral-200/80 dark:border-neutral-800 backdrop-blur-md">
            <MapPin className="w-3.5 h-3.5 text-sky-500" />
            <span>{PERSONAL_INFO.location}</span>
          </div>
        </div>

        {/* Main Hero Headline */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-display tracking-tight text-neutral-900 dark:text-white max-w-4xl leading-[1.15] sm:leading-[1.1] mb-5 sm:mb-6">
          Turning Data Into{" "}
          <span className="gradient-text underline decoration-sky-400/30 decoration-wavy underline-offset-8">
            Decisions.
          </span>
        </h1>

        {/* Supporting Narrative Positioning */}
        <p className="text-sm sm:text-base md:text-lg lg:text-xl text-neutral-600 dark:text-neutral-300 max-w-2xl leading-relaxed mb-6 sm:mb-8 px-2">
          I&apos;m <strong className="text-neutral-900 dark:text-white font-semibold">{PERSONAL_INFO.name}</strong>, a technology professional with a background in full-stack development and data engineering. I enjoy exploring datasets, uncovering patterns, building insightful dashboards, and transforming complex information into meaningful business decisions.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-3.5 mb-8 sm:mb-12 w-full max-w-md sm:max-w-none">
          <a
            href="#projects"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold text-sm text-white bg-blue-600 hover:bg-blue-500 dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 hover:-translate-y-0.5 transition-all"
          >
            <FolderKanban className="w-4 h-4" />
            <span>View Projects</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <button
            onClick={onOpenResume}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-semibold text-sm text-neutral-800 dark:text-neutral-200 bg-white/80 dark:bg-slate-900/80 hover:bg-neutral-100 dark:hover:bg-slate-800 border border-neutral-300/80 dark:border-neutral-700/80 shadow-md hover:-translate-y-0.5 transition-all backdrop-blur-sm"
          >
            <Download className="w-4 h-4 text-sky-500" />
            <span>Download Resume</span>
          </button>

          <a
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full font-semibold text-sm text-neutral-700 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-slate-800/60 transition-all border border-transparent hover:border-neutral-200 dark:hover:border-neutral-800"
          >
            <Mail className="w-4 h-4 text-sky-500" />
            <span>Let&apos;s Connect</span>
          </a>
        </div>

        {/* Social Quick Links */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs text-neutral-500 dark:text-neutral-400 mb-10 sm:mb-12 px-2">
          <span className="font-medium">Connect:</span>
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
          >
            <Github className="w-4 h-4" />
            <span>GitHub</span>
          </a>
          <span className="text-neutral-300 dark:text-neutral-700">•</span>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
          >
            <Linkedin className="w-4 h-4" />
            <span>LinkedIn</span>
          </a>
          <span className="text-neutral-300 dark:text-neutral-700">•</span>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="hover:text-sky-600 dark:hover:text-sky-400 transition-colors break-all"
          >
            {PERSONAL_INFO.email}
          </a>
        </div>

        {/* Floating Stat Badges (inspired by Mohammad Zidan's stat-cards) */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 w-full max-w-4xl">
          {PERSONAL_INFO.stats.map((stat, idx) => {
            const icons = [Database, Layers, LineChart, ShieldAlert];
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={stat.label}
                className="curve-box p-3.5 sm:p-4 text-left flex flex-col justify-between group hover:border-sky-500/40"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-neutral-500 dark:text-neutral-400 truncate mr-1">
                    {stat.detail}
                  </span>
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-sky-500/80 group-hover:scale-110 transition-transform flex-shrink-0" />
                </div>
                <div>
                  <div className="text-xl sm:text-2xl md:text-3xl font-bold font-display text-neutral-900 dark:text-white tracking-tight break-words">
                    {stat.value}
                  </div>
                  <div className="text-[11px] sm:text-xs text-neutral-600 dark:text-neutral-400 font-medium line-clamp-1">
                    {stat.label}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Scroll cue down indicator */}
        <div className="mt-12 flex flex-col items-center text-xs text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 transition-colors">
          <span className="text-[11px] font-mono tracking-wider uppercase mb-1">Scroll to explore</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </div>
      </div>
    </section>
  );
}
