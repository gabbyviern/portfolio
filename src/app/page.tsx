"use client";

import React, { useState } from "react";
import { type PortfolioProject } from "~/app/portfolio-data";
import { Playhead } from "~/app/_components/playhead";
import { Navbar } from "~/app/_components/navbar";
import { Hero } from "~/app/_components/hero";
import { ToolsMarquee } from "~/app/_components/tools-marquee";
import { Works } from "~/app/_components/works";
import { BeforeAfter } from "~/app/_components/before-after";
import { Workflow } from "~/app/_components/workflow";
import { Services } from "~/app/_components/services";
import { Skills } from "~/app/_components/skills";
import { About } from "~/app/_components/about";
import { Stats } from "~/app/_components/stats";
import { Resume } from "~/app/_components/resume";
import { Contact } from "~/app/_components/contact";
import { Footer } from "~/app/_components/footer";
import { VideoModal } from "~/app/_components/video-modal";

export default function Home() {
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  return (
    <main className="min-h-screen bg-[#090a0c] text-neutral-300 font-sans antialiased selection:bg-white selection:text-black">
      {/* Scroll-progress playhead line at the very top */}
      <Playhead />

      {/* Fixed navigation */}
      <Navbar />

      {/* ── SECTIONS ─────────────────────────────────────────── */}

      {/* 1. Hero — cinematic full-screen intro */}
      <Hero />

      {/* 2. Tools marquee — infinite scrolling tool strip */}
      <ToolsMarquee />

      {/* 3. Selected Works — project grid with modal trigger */}
      <Works onWatchVideo={(project) => setSelectedProject(project)} />

      {/* 4. Before / After — drag-compare slider */}
      <BeforeAfter />

      {/* 5. Workflow — 5-step editorial pipeline */}
      <Workflow />

      {/* 6. Services — 3 offering cards */}
      <Services />

      {/* 7. Skills — skill bars + tool cards */}
      <Skills />

      {/* 8. About — bio paragraph + portrait */}
      <About />

      {/* 9. Stats — headline numbers */}
      <Stats />

      {/* 10. Resume — CV & credentials with PDF download */}
      <Resume />

      {/* 11. Contact — CTA + social links */}
      <Contact />

      {/* 12. Footer */}
      <Footer />

      {/* ── VIDEO MODAL (portal-like overlay) ─────────────────── */}
      <VideoModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </main>
  );
}
