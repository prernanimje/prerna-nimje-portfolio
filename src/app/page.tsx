"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import ThemeLamp from "@/components/ThemeLamp";
import AmbientBackground from "@/components/AmbientBackground";
import HeroSection from "@/components/HeroSection";
import ApproachSection from "@/components/ApproachSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import BankSightHeroProject from "@/components/BankSightHeroProject";
import ProjectsSection from "@/components/ProjectsSection";
import EducationCertifications from "@/components/EducationCertifications";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import ResumeModal from "@/components/ResumeModal";

export default function Home() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <main className="relative min-h-screen">
      {/* Ambient particle canvas across the entire page */}
      <AmbientBackground />

      {/* Hanging Pull-Cord Theme Lamp (Interactive signature feature) */}
      <ThemeLamp />

      {/* Glassmorphic Navbar Pill */}
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      {/* Hero Section */}
      <HeroSection onOpenResume={() => setResumeOpen(true)} />

      {/* My Approach (Understand -> Clean -> Analyze -> Communicate) & About Me */}
      <ApproachSection />

      {/* Technical Skills & Toolkit */}
      <SkillsSection />

      {/* Professional Experience Timeline */}
      <ExperienceSection />

      {/* Featured Projects: Things I've Built With Data */}
      <ProjectsSection />

      {/* Featured Primary Hero Project: BankSight AI */}
      <BankSightHeroProject />

      {/* Education, Certifications & Leadership */}
      <EducationCertifications />

      {/* Contact Section: Let's Turn Data Into Something Meaningful */}
      <ContactSection onOpenResume={() => setResumeOpen(true)} />

      {/* Footer */}
      <Footer />

      {/* Resume Modal */}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </main>
  );
}
