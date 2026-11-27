// @ts-nocheck
/**
 * ==============================================================================
 * GABRIEL VIERN M. CASIÑO - AI VIDEO EDITOR PORTFOLIO
 * ==============================================================================
 * 
 * INSTRUCTIONS FOR ADDING / EDITING PROJECTS:
 * To add or edit video projects, simply modify the array below. You do NOT
 * need to touch index.html.
 * 
 * Supported video sources:
 * 1. YouTube: standard URL or embed URL (e.g., "https://www.youtube.com/watch?v=..." or "https://youtu.be/...")
 * 2. Google Drive: file link or preview URL (e.g., "https://drive.google.com/file/d/VIDEO_ID/preview")
 * 3. Facebook Video: direct Facebook video URL or embed URL
 * 4. Local MP4: file path relative to root (e.g., "assets/videos/my-video.mp4")
 */

const PORTFOLIO_PROJECTS = [
  {
    id: "proj-1",
    title: "Cyberpunk Odyssey",
    category: "ai", // "ai" or "traditional"
    categoryLabel: "AI Video",
    description: "Experimental narrative film exploring AI generative motion, synthesized environments, and Premiere Pro sound design.",
    tools: ["AI Video Gen", "Premiere Pro", "Photoshop"],
    thumbnail: "assets/project-1.svg", // TODO: Replace with your thumbnail image (e.g., "assets/my-thumbnail.jpg")
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // TODO: Replace with your YouTube, Drive, or MP4 link
    videoType: "youtube" // Options: "youtube", "drive", "facebook", or "mp4"
  },
  {
    id: "proj-2",
    title: "Commercial Brand Reel",
    category: "traditional",
    categoryLabel: "Traditional Edit",
    description: "High-energy commercial cut featuring rhythmic beat-matching, dynamic speed ramps, and multi-track audio mastering.",
    tools: ["Premiere Pro", "Photoshop", "Color Grading"],
    thumbnail: "assets/project-2.svg", // TODO: Replace with your thumbnail image
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // TODO: Replace with your video link
    videoType: "youtube"
  },
  {
    id: "proj-3",
    title: "Surreal Dreamscapes",
    category: "ai",
    categoryLabel: "AI Video",
    description: "Generative visual exploration blending surrealist AI image synthesis with subtle parallax motion and ambient audio design.",
    tools: ["AI Video Gen", "Premiere Pro", "Midjourney"],
    thumbnail: "assets/project-3.svg", // TODO: Replace with your thumbnail image
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // TODO: Replace with your video link
    videoType: "youtube"
  },
  {
    id: "proj-4",
    title: "Narrative Short Teaser",
    category: "traditional",
    categoryLabel: "Traditional Edit",
    description: "Cinematic trailer highlighting story pacing, seamless audio dialogue smoothing, and dramatic visual tension.",
    tools: ["Premiere Pro", "Audio Scrubbing", "Photoshop"],
    thumbnail: "assets/project-4.svg", // TODO: Replace with your thumbnail image
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // TODO: Replace with your video link
    videoType: "youtube"
  }
];

// ------------------------------------------------------------------------------
// DOM INITIALIZATION & EVENT HANDLERS
// ------------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  initProjectGallery();
  initFilterButtons();
  initVideoModal();
  initMobileMenu();
  initScrollEffects();
});

/**
 * Render Project Cards into the grid
 */
function renderProjects(filteredProjects) {
  const container = document.getElementById("projects-grid");
  if (!container) return;

  if (filteredProjects.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-16 text-center text-neutral-400">
        <p class="text-base font-light">No projects found in this category.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filteredProjects
    .map((project) => {
      const toolTags = project.tools
        .map(
          (t) =>
            `<span class="px-2.5 py-1 text-[11px] font-mono tracking-wider bg-white/5 border border-white/10 rounded-full text-neutral-300">${t}</span>`
        )
        .join("");

      return `
      <article class="group relative flex flex-col bg-[#111317] border border-white/10 hover:border-white/30 rounded-lg overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/60" data-id="${project.id}">
        <!-- 16:9 Thumbnail Container -->
        <div class="relative w-full aspect-video overflow-hidden bg-neutral-900 cursor-pointer project-thumbnail-trigger">
          <img 
            src="${project.thumbnail}" 
            alt="${project.title} Thumbnail" 
            loading="lazy" 
            decoding="async" 
            class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <!-- Gradient Vignette -->
          <div class="absolute inset-0 bg-gradient-to-t from-[#111317] via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-300"></div>
          
          <!-- Category Pill -->
          <div class="absolute top-3 left-3 z-10">
            <span class="px-3 py-1 text-[10px] uppercase font-semibold tracking-widest bg-black/70 backdrop-blur-md border border-white/15 text-white rounded-full">
              ${project.categoryLabel}
            </span>
          </div>

          <!-- Hover Play Overlay Button -->
          <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/40 backdrop-blur-[2px]">
            <div class="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-300">
              <svg class="w-6 h-6 ml-0.5" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5 3 19 12 5 21 5 3"></polygon>
              </svg>
            </div>
          </div>
        </div>

        <!-- Content Details -->
        <div class="p-6 flex flex-col flex-grow justify-between">
          <div>
            <h3 class="text-xl font-serif font-medium text-white group-hover:text-neutral-100 transition-colors mb-2">
              ${project.title}
            </h3>
            <p class="text-neutral-400 text-sm font-light leading-relaxed mb-4">
              ${project.description}
            </p>
          </div>

          <div>
            <!-- Tools Badges -->
            <div class="flex flex-wrap gap-2 mb-6">
              ${toolTags}
            </div>

            <!-- Watch Button -->
            <button 
              type="button" 
              class="watch-video-btn w-full py-2.5 px-4 bg-white/5 hover:bg-white text-neutral-200 hover:text-black border border-white/15 hover:border-white rounded text-xs uppercase font-medium tracking-widest transition-all duration-300 flex items-center justify-center space-x-2"
              data-id="${project.id}"
              aria-label="Watch ${project.title} video"
            >
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5 3 19 12 5 21 5 3"></polygon>
              </svg>
              <span>Watch Video</span>
            </button>
          </div>
        </div>
      </article>
    `;
    })
    .join("");

  // Attach click listeners for thumbnail & watch buttons
  container.querySelectorAll(".project-thumbnail-trigger, .watch-video-btn").forEach((elem) => {
    elem.addEventListener("click", (e) => {
      const card = elem.closest("article");
      const id = card.getAttribute("data-id");
      const project = PORTFOLIO_PROJECTS.find((p) => p.id === id);
      if (project) {
        openVideoModal(project);
      }
    });
  });
}

/**
 * Filter functionality: All / AI Videos / Traditional Edits
 */
function initFilterButtons() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("bg-white", "text-black", "border-white");
        b.classList.add("bg-transparent", "text-neutral-400", "border-white/10");
      });
      btn.classList.remove("bg-transparent", "text-neutral-400", "border-white/10");
      btn.classList.add("bg-white", "text-black", "border-white");

      const category = btn.getAttribute("data-filter");
      if (category === "all") {
        renderProjects(PORTFOLIO_PROJECTS);
      } else {
        const filtered = PORTFOLIO_PROJECTS.filter((p) => p.category === category);
        renderProjects(filtered);
      }
    });
  });
}

function initProjectGallery() {
  renderProjects(PORTFOLIO_PROJECTS);
}

/**
 * Modal Player: Supports YouTube, Google Drive, Facebook, or direct MP4
 */
function initVideoModal() {
  const modal = document.getElementById("video-modal");
  const closeBtn = document.getElementById("modal-close-btn");
  const backdrop = document.getElementById("modal-backdrop");

  if (!modal) return;

  function closeModal() {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    const playerContainer = document.getElementById("modal-player-container");
    if (playerContainer) {
      playerContainer.innerHTML = ""; // Stop video playback
    }
    document.body.style.overflow = ""; // Re-enable background scrolling
  }

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (backdrop) backdrop.addEventListener("click", closeModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      closeModal();
    }
  });
}

function openVideoModal(project) {
  const modal = document.getElementById("video-modal");
  const titleElem = document.getElementById("modal-title");
  const descElem = document.getElementById("modal-desc");
  const playerContainer = document.getElementById("modal-player-container");

  if (!modal || !playerContainer) return;

  if (titleElem) titleElem.textContent = project.title;
  if (descElem) descElem.textContent = project.description;

  // Format video URL
  let embedHtml = "";
  const url = project.videoUrl.trim();
  const type = (project.videoType || "").toLowerCase();

  if (type === "mp4" || url.endsWith(".mp4")) {
    embedHtml = `
      <video class="w-full h-full rounded bg-black" controls autoplay playsinline>
        <source src="${url}" type="video/mp4">
        Your browser does not support the video tag.
      </video>
    `;
  } else if (type === "youtube" || url.includes("youtube.com") || url.includes("youtu.be")) {
    let embedUrl = url;
    if (url.includes("watch?v=")) {
      embedUrl = url.replace("watch?v=", "embed/");
    } else if (url.includes("youtu.be/")) {
      embedUrl = url.replace("youtu.be/", "www.youtube.com/embed/");
    }
    // Add autoplay and enablejsapi
    const separator = embedUrl.includes("?") ? "&" : "?";
    embedUrl += `${separator}autoplay=1&rel=0&modestbranding=1`;

    embedHtml = `
      <iframe 
        class="w-full h-full rounded bg-black"
        src="${embedUrl}" 
        title="${project.title}" 
        frameborder="0" 
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
        allowfullscreen>
      </iframe>
    `;
  } else if (type === "drive" || url.includes("drive.google.com")) {
    let embedUrl = url;
    if (embedUrl.includes("/view")) {
      embedUrl = embedUrl.replace("/view", "/preview");
    }
    embedHtml = `
      <iframe 
        class="w-full h-full rounded bg-black"
        src="${embedUrl}" 
        title="${project.title}" 
        frameborder="0" 
        allow="autoplay; encrypted-media" 
        allowfullscreen>
      </iframe>
    `;
  } else if (type === "facebook" || url.includes("facebook.com")) {
    const encodedUrl = encodeURIComponent(url);
    embedHtml = `
      <iframe 
        class="w-full h-full rounded bg-black"
        src="https://www.facebook.com/plugins/video.php?height=720&href=${encodedUrl}&show_text=false&autoplay=true" 
        title="${project.title}" 
        frameborder="0" 
        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" 
        allowfullscreen>
      </iframe>
    `;
  } else {
    // Generic fallback iframe
    embedHtml = `
      <iframe 
        class="w-full h-full rounded bg-black"
        src="${url}" 
        title="${project.title}" 
        frameborder="0" 
        allowfullscreen>
      </iframe>
    `;
  }

  playerContainer.innerHTML = embedHtml;
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.style.overflow = "hidden"; // Prevent background scroll
}

/**
 * Mobile Navigation Menu
 */
function initMobileMenu() {
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const menuIcon = document.getElementById("menu-icon");
  const closeIcon = document.getElementById("close-icon");

  if (!toggleBtn || !mobileMenu) return;

  function toggleMenu() {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    toggleBtn.setAttribute("aria-expanded", !isExpanded);
    mobileMenu.classList.toggle("hidden");

    if (menuIcon && closeIcon) {
      menuIcon.classList.toggle("hidden");
      closeIcon.classList.toggle("hidden");
    }
  }

  toggleBtn.addEventListener("click", toggleMenu);

  // Close when clicking any nav link in mobile menu
  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      toggleBtn.setAttribute("aria-expanded", "false");
      mobileMenu.classList.add("hidden");
      if (menuIcon && closeIcon) {
        menuIcon.classList.remove("hidden");
        closeIcon.classList.add("hidden");
      }
    });
  });
}

/**
 * Navbar scroll behavior & Smooth scrolling
 */
function initScrollEffects() {
  const navbar = document.querySelector("nav");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      navbar.classList.add("bg-[#090a0c]/95", "shadow-lg", "shadow-black/50");
      navbar.classList.remove("bg-[#090a0c]/80");
    } else {
      navbar.classList.remove("bg-[#090a0c]/95", "shadow-lg", "shadow-black/50");
      navbar.classList.add("bg-[#090a0c]/80");
    }
  });
}
