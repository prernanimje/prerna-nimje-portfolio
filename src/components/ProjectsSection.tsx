"use client";

import React, { useState } from "react";
import { 
  ArrowUpRight, 
  ExternalLink, 
  Github, 
  CheckCircle2, 
  Sparkles,
  Layers,
  Eye
} from "lucide-react";
import { OTHER_PROJECTS } from "@/data/portfolioData";
import { Project } from "@/types";
import ProjectDetailModal from "./ProjectDetailModal";
import ProjectSlideshow from "./ProjectSlideshow";

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-20 px-4 max-w-6xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-xs font-mono uppercase tracking-widest text-sky-600 dark:text-sky-400 font-semibold mb-2 block">
          Featured Engineering & Analytics Work
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold font-display text-neutral-900 dark:text-white tracking-tight mb-4">
          Things I&apos;ve Built With Data
        </h2>
        <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
          Production applications combining scalable backend data engineering, exploratory analysis, and interactive visual reporting.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {OTHER_PROJECTS.map((project) => (
          <div
            key={project.id}
            className="curve-box p-4 sm:p-7 flex flex-col justify-between transition-all group hover:border-sky-500/40 relative overflow-hidden"
          >
            <div>
              {/* Interactive Photo Slideshow */}
              {project.images && project.images.length > 0 && (
                <div className="mb-4 sm:mb-5">
                  <ProjectSlideshow
                    images={project.images}
                    title={project.title}
                    captions={project.imageCaptions}
                    onExpand={() => setSelectedProject(project)}
                    aspectClass="h-52 sm:h-64"
                  />
                </div>
              )}

              {/* Top Tags */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
                  {project.category}
                </span>
                <span className="text-xs font-mono text-neutral-400">
                  {project.status}
                </span>
              </div>

              {/* Title & Subtitle */}
              <h3 
                onClick={() => setSelectedProject(project)}
                className="text-xl sm:text-2xl font-bold font-display text-neutral-900 dark:text-white mb-1 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors cursor-pointer"
              >
                {project.title}
              </h3>
              <p className="text-xs sm:text-sm text-sky-700 dark:text-sky-300 font-medium mb-4">
                {project.subtitle}
              </p>

              {/* Summary */}
              <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed mb-6">
                {project.overview}
              </p>

              {/* Problem Highlights */}
              <div className="p-3.5 rounded-xl bg-neutral-100/70 dark:bg-slate-950/50 border border-neutral-200/80 dark:border-neutral-800 text-xs mb-6">
                <span className="font-semibold text-neutral-900 dark:text-neutral-200 block mb-0.5">
                  Business Problem Addressed:
                </span>
                <span className="text-neutral-600 dark:text-neutral-400 line-clamp-2">
                  {project.problemStatement}
                </span>
              </div>
            </div>

            {/* Bottom Actions & Tech Pills */}
            <div>
              <div className="flex flex-wrap gap-1.5 mb-5">
                {project.toolsAndTech.map((tool) => (
                  <span
                    key={tool}
                    className="text-[11px] px-2 py-0.5 rounded bg-neutral-100 dark:bg-slate-800 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-700"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 flex flex-wrap items-center justify-between gap-3">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-800 dark:text-neutral-200 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                >
                  <span>Case Study & Screenshots</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-neutral-100 dark:bg-slate-800 text-neutral-600 dark:text-neutral-300 hover:text-sky-500 transition-colors"
                      title="GitHub Repository"
                    >
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400 transition-all shadow-sm shadow-sky-500/20"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Case Study & Screenshots Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
