/**
 * ==============================================================================
 * GABRIEL VIERN M. CASIÑO - PORTFOLIO DATA CONFIGURATION
 * ==============================================================================
 *
 * This is the SINGLE CENTRAL FILE to manage all your portfolio content:
 * - Hero showreel video link and poster image
 * - Project videos, thumbnails, aspect ratios, durations, and tools
 * - Before / After comparison slider assets
 * - Workflow stages, tool marquee, services, and client testimonials
 *
 * Simply edit the values below; your site at http://localhost:3000 updates instantly!
 */

export interface PortfolioProject {
  id: string;
  title: string;
  category: "ai" | "traditional";
  categoryLabel: string;
  timecode: string;
  duration: string;
  aspectRatio: "16:9" | "9:16";
  featured?: boolean;
  description: string;
  tools: string[];
  thumbnail: string;
  videoUrl: string;
  videoType: "youtube" | "drive" | "facebook" | "mp4";
}

export interface ShowreelConfig {
  showreelUrl: string; // Leave empty ("") if only using poster fallback
  posterUrl: string;
  playbackBadge: string;
}

export interface BeforeAfterConfig {
  title: string;
  subtitle: string;
  beforeImage: string; // TODO: Replace with raw AI generation still
  beforeLabel: string;
  afterImage: string; // TODO: Replace with color-graded Premiere Pro final still
  afterLabel: string;
}

export interface WorkflowStep {
  step: string;
  sequence: string;
  title: string;
  description: string;
  toolsUsed: string;
}

export interface ServiceItem {
  id: string;
  timecode: string;
  title: string;
  description: string;
  category: string;
  highlights: string[];
}

export interface ContactConfig {
  status: string;
  email: string;
  phone: string;
  location: string;
  resumePdfUrl: string;
  github: string;
  linkedin: string;
  facebook: string;
}

// ------------------------------------------------------------------------------
// HERO SHOWREEL CONFIGURATION
// ------------------------------------------------------------------------------
export const HERO_SHOWREEL: ShowreelConfig = {
  // TODO: Add your direct MP4 or WebM showreel URL below (or keep "" to display the ambient poster)
  showreelUrl: "",
  posterUrl: "/assets/hero-background.webp",
  playbackBadge: "SHOWREEL 2026 // 24 FPS",
};

// ------------------------------------------------------------------------------
// PORTFOLIO PROJECTS
// ------------------------------------------------------------------------------
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "proj-1",
    title: "Cyberpunk Odyssey",
    category: "ai",
    categoryLabel: "AI Video",
    timecode: "00:01:24:12",
    duration: "01:24",
    aspectRatio: "16:9",
    featured: true,
    description:
      "Experimental narrative film exploring AI generative motion, synthesized environments, and Premiere Pro sound design.",
    tools: ["AI Video Gen", "Premiere Pro", "Photoshop"],
    thumbnail: "/assets/project-1.svg", // TODO: Replace with your project thumbnail (e.g., "/assets/my-thumbnail.jpg")
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // TODO: Replace with YouTube, Drive, or MP4 link
    videoType: "youtube",
  },
  {
    id: "proj-2",
    title: "Commercial Brand Reel",
    category: "traditional",
    categoryLabel: "Traditional Edit",
    timecode: "00:00:48:18",
    duration: "00:48",
    aspectRatio: "9:16",
    featured: false,
    description:
      "High-energy commercial cut featuring rhythmic beat-matching, dynamic speed ramps, and multi-track audio mastering.",
    tools: ["Premiere Pro", "Photoshop", "Color Grading"],
    thumbnail: "/assets/project-2.svg", // TODO: Replace with your project thumbnail
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // TODO: Replace with your video link
    videoType: "youtube",
  },
  {
    id: "proj-3",
    title: "Surreal Dreamscapes",
    category: "ai",
    categoryLabel: "AI Video",
    timecode: "00:02:15:00",
    duration: "02:15",
    aspectRatio: "16:9",
    featured: false,
    description:
      "Generative visual exploration blending surrealist AI image synthesis with subtle parallax motion and ambient audio design.",
    tools: ["AI Video Gen", "Premiere Pro", "Midjourney"],
    thumbnail: "/assets/project-3.svg", // TODO: Replace with your project thumbnail
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // TODO: Replace with your video link
    videoType: "youtube",
  },
  {
    id: "proj-4",
    title: "Narrative Short Teaser",
    category: "traditional",
    categoryLabel: "Traditional Edit",
    timecode: "00:01:05:06",
    duration: "01:05",
    aspectRatio: "16:9",
    featured: false,
    description:
      "Cinematic trailer highlighting story pacing, seamless audio dialogue smoothing, and dramatic visual tension.",
    tools: ["Premiere Pro", "Audio Scrubbing", "Photoshop"],
    thumbnail: "/assets/project-4.svg", // TODO: Replace with your project thumbnail
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // TODO: Replace with your video link
    videoType: "youtube",
  },
];

// ------------------------------------------------------------------------------
// BEFORE / AFTER COMPARISON SLIDER
// ------------------------------------------------------------------------------
export const BEFORE_AFTER_COMPARISON: BeforeAfterConfig = {
  title: "Raw AI Generation vs. Final Post-Production",
  subtitle:
    "Drag the slider to inspect color grade, temporal smoothing, audio-visual synchrony, and digital artifact cleanup.",
  beforeImage: "/assets/project-3.svg", // TODO: Replace with raw AI generation still image
  beforeLabel: "RAW AI GENERATION",
  afterImage: "/assets/project-1.svg", // TODO: Replace with color-graded Premiere Pro still image
  afterLabel: "FINAL EDIT & COLOR GRADE",
};

// ------------------------------------------------------------------------------
// WORKFLOW PIPELINE STEPS
// ------------------------------------------------------------------------------
export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: "01",
    sequence: "SEQ 01",
    title: "Concept & Prompting",
    description:
      "Deconstructing visual beats, drafting precise prompts, and defining aesthetic lighting, seeds, and aspect ratios.",
    toolsUsed: "Prompt Engineering & Storyboards",
  },
  {
    step: "02",
    sequence: "SEQ 02",
    title: "AI Video Generation",
    description:
      "Iterating generative passes, controlling camera motion vectors, and selecting highest-coherence keyframes.",
    toolsUsed: "Runway / Midjourney / Video Gen",
  },
  {
    step: "03",
    sequence: "SEQ 03",
    title: "Premiere Pro Assembly",
    description:
      "Trimming generative clips into a cohesive timeline with rhythmic cuts, speed ramps, and scene pacing.",
    toolsUsed: "Adobe Premiere Pro Timeline",
  },
  {
    step: "04",
    sequence: "SEQ 04",
    title: "Color & Sound Design",
    description:
      "Applying cinematic LUTs, balancing contrast, building multi-track foley sound effects, and dialogue audio scrubbing.",
    toolsUsed: "Photoshop & Multi-track Audio",
  },
  {
    step: "05",
    sequence: "SEQ 05",
    title: "Mastering & Delivery",
    description:
      "Encoding sharp 4K masters and platform-optimized 9:16 vertical reels ready for YouTube, TikTok, and Instagram.",
    toolsUsed: "H.264 / ProRes Delivery",
  },
];

// ------------------------------------------------------------------------------
// TOOLS & CAPABILITIES INFINITE MARQUEE
// ------------------------------------------------------------------------------
export const MARQUEE_TOOLS: string[] = [
  "Adobe Premiere Pro",
  "AI Video Editing & Prompt Writing",
  "Adobe Photoshop",
  "Color Correction & Audio Syncing",
  "Captioning & Subtitling",
  "Short-Form Content (Reels, TikTok, Shorts)",
  "Layout & Print Design",
  "Microsoft Word, Excel & PowerPoint",
  "Google Drive & Workspace",
  "Hardware Assembly & Maintenance",
  "Remote Troubleshooting & Tech Support",
];

// ------------------------------------------------------------------------------
// SERVICES
// ------------------------------------------------------------------------------
export const SERVICES: ServiceItem[] = [
  {
    id: "srv-1",
    timecode: "SRV // 01",
    title: "AI Video Creation",
    description:
      "Transforming creative briefs into compelling cinematic sequences through advanced prompt engineering, motion control, and generative video tools.",
    category: "Generative Media",
    highlights: [
      "Cinematic AI visuals",
      "Consistent stylistic seed control",
      "Concept trailers & title sequences",
    ],
  },
  {
    id: "srv-2",
    timecode: "SRV // 02",
    title: "Video Editing & Color Grading",
    description:
      "End-to-end timeline post-production in Adobe Premiere Pro with meticulous pacing, dynamic sound design, and atmospheric color grading.",
    category: "Post-Production",
    highlights: [
      "Narrative & commercial cutting",
      "Color grading & LUT matching",
      "Audio cleaning & multi-track mixing",
    ],
  },
  {
    id: "srv-3",
    timecode: "SRV // 03",
    title: "Short-Form & Social Content",
    description:
      "High-retention 9:16 vertical videos crafted specifically for TikTok, Instagram Reels, and YouTube Shorts with snappy hooks and pacing.",
    category: "Vertical Content",
    highlights: [
      "High-retention pacing",
      "Dynamic captions & motion callouts",
      "Platform-optimized exporting",
    ],
  },
];

// ------------------------------------------------------------------------------
// CONTACT & STATUS
// ------------------------------------------------------------------------------
export const CONTACT_INFO: ContactConfig = {
  status: "Available for AI video editing & post-production projects",
  email: "gabrielviern.casino@gmail.com",
  phone: "+63 975 6830260",
  location: "Zone 11, Poblacion, Tagoloan, 9001",
  resumePdfUrl: "/assets/Gabriel_Casino_Resume.pdf",
  github: "https://github.com/gabbyviern",
  linkedin: "https://www.linkedin.com/in/gabriel-viern-casi%C3%B1o-29495a44b/",
  facebook: "https://www.facebook.com/sweggy.vierny",
};
