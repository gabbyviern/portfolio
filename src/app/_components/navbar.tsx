"use client";

import React, { useState } from "react";
import { GitHubIcon, LinkedInIcon, FacebookIcon, MenuIcon, CloseIcon } from "./icons";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header>
      <nav className="fixed top-0 w-full z-40 bg-[#090a0c]/85 backdrop-blur-md border-b border-white/5 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 md:h-20 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            className="text-base sm:text-lg md:text-xl text-white font-serif tracking-wider hover:text-neutral-300 transition-colors cursor-pointer truncate mr-2"
          >
            Gabriel Viern M. Casiño
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8 lg:space-x-10 text-[11px] uppercase tracking-[0.25em] font-medium text-neutral-400">
            <a href="#work" className="hover:text-white transition-colors">
              Work
            </a>
            <a href="#skills" className="hover:text-white transition-colors">
              Skills
            </a>
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#resume" className="hover:text-white transition-colors">
              Resume
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Contact
            </a>
          </div>

          {/* Desktop Social Links */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="https://github.com/gabbyviern"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              title="GitHub"
              className="text-neutral-400 hover:text-white hover:scale-110 transition-all p-2 flex items-center justify-center"
            >
              <GitHubIcon />
            </a>
            <a
              href="https://www.linkedin.com/in/gabriel-viern-casi%C3%B1o-29495a44b/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
              className="text-neutral-400 hover:text-white hover:scale-110 transition-all p-2 flex items-center justify-center"
            >
              <LinkedInIcon />
            </a>
            <a
              href="https://www.facebook.com/sweggy.vierny"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook Profile"
              title="Facebook"
              className="text-neutral-400 hover:text-white hover:scale-110 transition-all p-2 flex items-center justify-center"
            >
              <FacebookIcon />
            </a>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            type="button"
            className="md:hidden text-white hover:text-neutral-300 transition-colors p-2 flex-shrink-0"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#090a0c]/98 border-b border-white/10 px-5 sm:px-6 py-5 sm:py-6 transition-all">
            <div className="flex flex-col space-y-3 sm:space-y-4 text-xs uppercase tracking-[0.25em] font-medium text-neutral-300">
              <a
                href="#work"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-white transition-colors"
              >
                Work
              </a>
              <a
                href="#skills"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-white transition-colors"
              >
                Skills
              </a>
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-white transition-colors"
              >
                About
              </a>
              <a
                href="#resume"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-white transition-colors"
              >
                Resume
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 hover:text-white transition-colors"
              >
                Contact
              </a>
            </div>
            <div className="flex items-center space-x-6 mt-5 pt-5 sm:mt-6 sm:pt-6 border-t border-white/10">
              <a
                href="https://github.com/gabbyviern"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-white p-1"
                aria-label="GitHub Profile"
              >
                <GitHubIcon />
              </a>
              <a
                href="https://www.linkedin.com/in/gabriel-viern-casi%C3%B1o-29495a44b/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-white p-1"
                aria-label="LinkedIn Profile"
              >
                <LinkedInIcon />
              </a>
              <a
                href="https://www.facebook.com/sweggy.vierny"
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-white p-1"
                aria-label="Facebook Profile"
              >
                <FacebookIcon />
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
