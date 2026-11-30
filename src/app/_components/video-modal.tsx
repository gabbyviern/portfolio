"use client";

import React, { useEffect, useRef, useCallback } from "react";
import { type PortfolioProject } from "../portfolio-data";

interface VideoModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function VideoModal({ project, onClose }: VideoModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  // Focus trap — keep tab cycling inside the modal while open
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && modalRef.current) {
        const focusable = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"]), iframe'
          )
        ).filter((el) => !el.hasAttribute("disabled"));
        if (focusable.length === 0) return;
        const first = focusable[0]!;
        const last = focusable[focusable.length - 1]!;
        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (project) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
      // Move focus into modal on open
      requestAnimationFrame(() => closeButtonRef.current?.focus());
    } else {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, handleKeyDown]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-2 sm:p-4 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      ref={modalRef}
    >
      {/* ── Cinema Backdrop ─────────────────────────────────── */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/92 backdrop-blur-lg transition-opacity cursor-pointer"
        aria-hidden="true"
      />

      {/* ── Modal Window ────────────────────────────────────── */}
      <div className="relative z-10 w-full max-w-4xl bg-[#0d0e12] border border-white/15 rounded-xl overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.9)] flex flex-col">

        {/* Modal Header — cinema-style top bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-white/10 bg-[#090a0c]">
          <div className="flex items-center space-x-3 min-w-0">
            {/* Tape reel icon (SVG) */}
            <svg
              className="w-5 h-5 text-neutral-500 flex-shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="10" />
              <circle cx="12" cy="12" r="3" />
              <path d="M12 9a3 3 0 0 0-2.6 1.5" />
              <path d="M12 9a3 3 0 0 1 2.6 1.5" />
              <path d="M12 15a3 3 0 0 0 2.6-1.5" />
              <path d="M12 15a3 3 0 0 1-2.6-1.5" />
            </svg>
            <div className="min-w-0">
              <h3
                id="modal-title"
                className="text-base md:text-lg font-serif text-white font-medium truncate"
              >
                {project.title}
              </h3>
              <p className="text-[11px] text-neutral-500 font-mono uppercase tracking-widest mt-0.5">
                {project.categoryLabel} &nbsp;/&nbsp; {project.duration} &nbsp;/&nbsp; {project.aspectRatio}
              </p>
            </div>
          </div>

          {/* ✕ CLOSE button */}
          <button
            ref={closeButtonRef}
            onClick={onClose}
            type="button"
            className="flex-shrink-0 ml-4 inline-flex items-center space-x-1.5 px-3 py-1.5 rounded bg-white/5 hover:bg-white/15 border border-white/10 hover:border-white/30 text-neutral-400 hover:text-white transition-all duration-200 font-mono text-[11px] uppercase tracking-widest cursor-pointer"
            aria-label="Close video modal"
          >
            <svg
              className="w-3.5 h-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
            <span>Close</span>
          </button>
        </div>

        {/* ── 16:9 Video Viewport ─────────────────────────────── */}
        <div className="w-full aspect-video bg-black relative">
          {project.videoType === "mp4" ? (
            <video
              src={project.videoUrl}
              controls
              autoPlay
              className="w-full h-full object-contain"
              title={project.title}
            />
          ) : (
            <iframe
              src={project.videoUrl}
              title={project.title}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          )}
        </div>

        {/* ── Cinema Footer ────────────────────────────────────── */}
        <div className="px-4 sm:px-6 py-2.5 sm:py-3 bg-[#090a0c] border-t border-white/10 flex items-center justify-between gap-4">
          {/* Keyboard hint */}
          <span className="text-[11px] font-mono text-neutral-500">
            Press{" "}
            <kbd className="px-1.5 py-0.5 bg-white/8 border border-white/15 text-neutral-300 rounded text-[10px]">
              ESC
            </kbd>{" "}
            or click outside to close
          </span>

          {/* Timecode pill */}
          <span className="text-[11px] font-mono text-neutral-500 tracking-widest hidden sm:inline">
            {project.timecode ?? "TC 00:00:00:00"}
          </span>

          {/* Tool tags */}
          <div className="hidden md:flex items-center space-x-1.5">
            {project.tools.slice(0, 3).map((tool) => (
              <span
                key={tool}
                className="px-2 py-0.5 text-[10px] font-mono tracking-wider bg-white/5 border border-white/10 rounded text-neutral-400"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
