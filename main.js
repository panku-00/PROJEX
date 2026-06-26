/**
 * PROJEX: PLAYFUL CLAYMORPHISM (PASTEL POP) FRONTEND LOGIC
 * Implements login navigation, sidebar tab controls, project grid CRUD,
 * real-time search, filters, video walkthrough modals, and clay toasts.
 */

// --- IndexedDB Local Video Store ---
const DB_NAME = "ProjexVideoDB";
const DB_VERSION = 1;
const STORE_NAME = "videos";

function getDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = (e) => resolve(e.target.result);
    request.onerror = (e) => reject(e.target.error);
  });
}

async function saveVideoBlob(id, blob) {
  const db = await getDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    const request = store.put(blob, id);
    request.onsuccess = () => resolve();
    request.onerror = () => reject(request.error);
  });
}

async function getVideoBlob(id) {
  const db = await getDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const request = store.get(id);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

const blobUrlsMap = new Map();

async function resolveVideoUrl(videoUrl, projectId) {
  if (videoUrl && videoUrl.startsWith("local-blob:")) {
    try {
      const blob = await getVideoBlob(projectId);
      if (blob) {
        if (blobUrlsMap.has(projectId)) {
          URL.revokeObjectURL(blobUrlsMap.get(projectId));
        }
        const objectUrl = URL.createObjectURL(blob);
        blobUrlsMap.set(projectId, objectUrl);
        return objectUrl;
      }
    } catch (err) {
      console.error("Failed to load local video from DB:", err);
    }
    return "https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-his-computer-34302-large.mp4"; // fallback
  }
  return videoUrl;
}

// --- Helper to get dynamic claymorphic posters by stack ---
function getPosterByStack(techStack, title = "", description = "") {
  const checkText = `${techStack ? techStack.join(" ") : ""} ${title} ${description}`.toLowerCase();
  
  if (checkText.includes("bus") || checkText.includes("cgc") || checkText.includes("transit") || checkText.includes("transport") || checkText.includes("route") || checkText.includes("track")) {
    return "/images/bus_poster.png"; // Custom 3D claymorphic toy bus
  }
  if (checkText.includes("agriculture") || checkText.includes("farm") || checkText.includes("plant") || checkText.includes("crop") || checkText.includes("soil") || checkText.includes("garden")) {
    return "/images/agri_poster.png"; // Custom 3D claymorphic seedling sprout
  }
  if (checkText.includes("weather") || checkText.includes("atmosphere")) {
    return "/images/weather_poster.png"; // Custom 3D claymorphic weather clouds
  }
  if (checkText.includes("project") || checkText.includes("dashboard") || checkText.includes("manage") || checkText.includes("plan") || checkText.includes("portfolio")) {
    return "/images/project_poster.png"; // Custom 3D claymorphic analytics dashboard
  }
  if (checkText.includes("java") || checkText.includes("spring") || checkText.includes("sql") || checkText.includes("backend")) {
    return "https://images.unsplash.com/photo-1620121692029-d088224ddc74?auto=format&fit=crop&w=600&q=80"; // 3D data cubes
  }
  if (checkText.includes("react") || checkText.includes("vue") || checkText.includes("angular") || checkText.includes("frontend")) {
    return "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=600&q=80"; // Glass shapes
  }
  if (checkText.includes("js") || checkText.includes("javascript") || checkText.includes("html") || checkText.includes("css")) {
    return "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=600&q=80"; // Pastel abstract sphere
  }
  return "/images/project_poster.png";
}

// --- Initial Seed Projects Data ---
const SEED_PROJECTS = [
  {
    id: "proj-weather",
    title: "Modern Weather Dashboard",
    description: "An intuitive web application designed to fetch real-time atmospheric data. Integrates responsive graphs, claymorphic detail metrics, and auto-complete location searches.",
    timeTaken: "Built in 2 days",
    techStack: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/panku-00/ATMOSPHERE",
    videoUrl: "/videos/weather_walkthrough.mp4",
    thumbnailUrl: "/images/weather_poster.png",
    timeline: [
      "Set up the weather metrics API integration and custom layout structure.",
      "Added responsive graphic charts, detail lists, and local location searches."
    ],
    improvements: [
      "Implement 7-day extended forecasts with dynamic temperature change graphs",
      "Add radar map visualizers using modern mapping layers"
    ]
  },
  {
    id: "proj-1",
    title: "PROJEX Dashboard",
    description: "A gorgeous project management dashboard styled with Playful Claymorphism. Features responsive grids, interactive pop buttons, custom forms, and dynamic data storage.",
    timeTaken: "Built in 2 weeks",
    techStack: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/Pankaj/projex-claymorphism",
    videoUrl: "/videos/projex_walkthrough.mp4",
    thumbnailUrl: "/images/project_poster.png",
    timeline: [
      "Designed the Pixar-style layout mockup and playful claymorphism CSS theme rules.",
      "Implemented database utilities, IndexedDB video storage, CRUD features, and modular popups."
    ],
    improvements: [
      "Enable multi-member real-time project collaboration dashboards",
      "Integrate automatic task progression checklists with clay animations"
    ]
  },
  {
    id: "proj-datavis",
    title: "Data Visualization",
    description: "A simple data visualization dashboard built with Streamlit that transforms raw datasets into interactive charts and insights. It supports data exploration, dynamic visualizations, basic machine learning analysis, AI-powered assistance using Google's Gemini API, and PDF report generation. Developed using Python, Streamlit, Pandas, PyGWalker, Scikit-learn, Plotly, FPDF .",
    timeTaken: "Built in 2 days",
    techStack: ["Python", "Streamlit", "Pandas"],
    githubUrl: "https://github.com/Pankaj/data-visualization-streamlit",
    videoUrl: "/videos/datavis_walkthrough.mp4",
    thumbnailUrl: "/images/project_poster.png",
    timeline: [
      "Designed a Streamlit application to upload datasets, clean data, and perform basic exploratory data analysis.",
      "Integrated interactive visualizations with Plotly and PyGWalker, added AI-powered insights using Google Gemini, and enabled PDF report generation."
    ],
    improvements: [
      "User authentication", "cloud database integration", "real-time dashboards",
      "drag-and-drop analytics", "custom chart builder", "dark mode", "dashboard sharing",
      "role-based access control", "predictive analytics", "mobile responsiveness"
    ]
  }
];

// --- State Management ---
let projects = [];

// --- Page & Authentication Handlers ---
document.addEventListener("DOMContentLoaded", () => {
  initApp();
});

function initApp() {
  // Load projects from localStorage, or seed them if empty
  const storedProjects = localStorage.getItem("projex_projects");
  if (storedProjects) {
    projects = JSON.parse(storedProjects);
    // Ensure the new Weather Dashboard is merged if not present
    const hasWeather = projects.some(p => p.id === "proj-weather" || p.title === "Modern Weather Dashboard");
    if (!hasWeather) {
      projects.unshift(SEED_PROJECTS[0]);
    }
    // Ensure the new Data Visualization is merged if not present
    const hasDataVis = projects.some(p => p.id === "proj-datavis" || p.title === "Data Visualization");
    if (!hasDataVis) {
      projects.push(SEED_PROJECTS[2]);
    }

    // Filter out the removed seed projects if they exist in the saved state
    const originalLength = projects.length;
    projects = projects.filter(p => 
      p.id !== "proj-2" && 
      p.id !== "proj-3" && 
      p.id !== "proj-agripulse" &&
      p.title !== "AgriPulse" &&
      p.title !== "Java Portfolio API" && 
      p.title !== "Claymorphic Components Library"
    );

    // Propagate updated seeded details (like the new videoUrl for PROJEX Dashboard) to localStorage
    let updatedStorage = false;
    projects = projects.map(p => {
      const checkText = `${p.techStack ? p.techStack.join(" ") : ""} ${p.title || ""} ${p.description || ""}`.toLowerCase();
      const isBusProject = checkText.includes("bus") || checkText.includes("cgc") || checkText.includes("transit") || checkText.includes("transport") || checkText.includes("route") || checkText.includes("track");
      const isAgriProject = checkText.includes("agriculture") || checkText.includes("farm") || checkText.includes("plant") || checkText.includes("crop") || checkText.includes("soil") || checkText.includes("garden");
      const isWeatherProject = checkText.includes("weather") || checkText.includes("atmosphere");
      const isDashboardProject = checkText.includes("project") || checkText.includes("dashboard") || checkText.includes("manage") || checkText.includes("plan") || checkText.includes("portfolio");
      
      const busPoster = "/images/bus_poster.png";
      const agriPoster = "/images/agri_poster.png";
      const weatherPoster = "/images/weather_poster.png";
      const projectPoster = "/images/project_poster.png";

      let targetThumb = p.thumbnailUrl;
      if (isBusProject) {
        targetThumb = busPoster;
      } else if (isAgriProject) {
        targetThumb = agriPoster;
      } else if (isWeatherProject) {
        targetThumb = weatherPoster;
      } else if (isDashboardProject) {
        targetThumb = projectPoster;
      } else {
        const currentThumb = p.thumbnailUrl || "";
        if (currentThumb.includes("photo-") || currentThumb === "") {
          targetThumb = getPosterByStack(p.techStack, p.title, p.description);
        }
      }

      if (p.thumbnailUrl !== targetThumb) {
        p.thumbnailUrl = targetThumb;
        updatedStorage = true;
      }

      // Auto-inject timeline and improvements into existing user-created agriculture projects if they are empty
      if (isAgriProject) {
        if (!p.timeline || p.timeline.length === 0) {
          p.timeline = [
            "Developed IoT soil moisture sensor aggregators and backend API framework in Python.",
            "Created the predictive ML analytics model for crop health monitoring and farming recommendations."
          ];
          updatedStorage = true;
        }
        if (!p.improvements || p.improvements.length === 0) {
          p.improvements = [
            "Add field geolocation overlays with live satellite crop imagery",
            "Implement smart watering automated notifications via Telegram/SMS alerts"
          ];
          updatedStorage = true;
        }
      }

      // Auto-inject timeline and improvements into existing user-created transit/bus projects if they are empty
      if (isBusProject) {
        if (!p.timeline || p.timeline.length === 0) {
          p.timeline = [
            "Created route database and schedule matching logic.",
            "Integrated real-time bus tracking simulation and leaflet mapping markers."
          ];
          updatedStorage = true;
        }
        if (!p.improvements || p.improvements.length === 0) {
          p.improvements = [
            "Add bus arrival predictions using historical transit speed models",
            "Implement smart user alerts for route delay notifications"
          ];
          updatedStorage = true;
        }
      }

      const seedMatch = SEED_PROJECTS.find(sp => sp.id === p.id);
      if (seedMatch) {
        const isTimelineDiff = JSON.stringify(p.timeline) !== JSON.stringify(seedMatch.timeline);
        const isImprovementsDiff = JSON.stringify(p.improvements) !== JSON.stringify(seedMatch.improvements);
        if (p.videoUrl !== seedMatch.videoUrl || p.thumbnailUrl !== seedMatch.thumbnailUrl || p.description !== seedMatch.description || isTimelineDiff || isImprovementsDiff) {
          p.videoUrl = seedMatch.videoUrl;
          p.thumbnailUrl = seedMatch.thumbnailUrl;
          p.description = seedMatch.description;
          p.timeline = seedMatch.timeline;
          p.improvements = seedMatch.improvements;
          p.techStack = seedMatch.techStack;
          updatedStorage = true;
        }
      }
      return p;
    });

    if (projects.length !== originalLength || !hasWeather || !hasDataVis || updatedStorage) {
      localStorage.setItem("projex_projects", JSON.stringify(projects));
    }
  } else {
    projects = [...SEED_PROJECTS];
    localStorage.setItem("projex_projects", JSON.stringify(projects));
  }

  // Render initial items
  renderProjects(projects);
  updateStats();

  // Check login state
  const isLoggedIn = sessionStorage.getItem("projex_logged_in");
  if (isLoggedIn === "true") {
    showView("dashboard-view");
  } else {
    showView("login-view");
  }

  // Setup Event Listeners
  setupEventListeners();
  
  // Start typewriter introduction effect
  initTypewriter();
}

function showView(viewId) {
  const views = document.querySelectorAll(".view-section");
  views.forEach(view => {
    view.classList.remove("active");
  });

  const activeView = document.getElementById(viewId);
  if (activeView) {
    activeView.classList.add("active");
  }
}

// --- Setup Event Listeners ---
function setupEventListeners() {
  // 1. Login Form Submit
  const loginForm = document.getElementById("login-form");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("login-email").value.trim().toLowerCase();
      const password = document.getElementById("login-password").value;
      
      // Enforce permanent credentials
      if (email === "pankaj@projex.com" && password === "admin") {
        sessionStorage.setItem("projex_logged_in", "true");
        showToast("Welcome back, Pankaj! 👋", "success");
        
        // Transition to dashboard view
        setTimeout(() => {
          showView("dashboard-view");
        }, 500);
      } else {
        showToast("Invalid credentials! Try: pankaj@projex.com / admin", "warning");
      }
    });
  }

  // 2. Sidebar Navigation Tabs
  const navItems = document.querySelectorAll(".nav-item");
  navItems.forEach(item => {
    item.addEventListener("click", () => {
      navItems.forEach(n => n.classList.remove("active"));
      item.classList.add("active");

      const viewId = item.getAttribute("data-view");
      const tabContents = document.querySelectorAll(".tab-content");
      tabContents.forEach(tab => {
        tab.classList.remove("active");
      });

      const activeTab = document.getElementById(viewId);
      if (activeTab) {
        activeTab.classList.add("active");
      }
    });
  });



  // 4. Tech filter buttons
  const filterTags = document.querySelectorAll(".filter-tag");
  filterTags.forEach(tag => {
    tag.addEventListener("click", () => {
      filterTags.forEach(t => t.classList.remove("active"));
      tag.classList.add("active");

      const filterVal = tag.getAttribute("data-filter").toLowerCase();
      applyCategoryFilter(filterVal);
    });
  });

  // Close modals when clicking overlay
  const modals = document.querySelectorAll(".modal-overlay");
  modals.forEach(modal => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.classList.remove("active");
        
        // If it is the video modal, stop playback
        const videoElement = document.getElementById("walkthrough-video");
        if (videoElement) videoElement.src = "";

        // Stop details video
        const detailsVideo = document.getElementById("details-video");
        if (detailsVideo) detailsVideo.src = "";
      }
    });
  });



  // 7. Video Walkthrough Modal Close
  const closeVideoModal = document.getElementById("close-video-modal");
  const videoModal = document.getElementById("video-modal");
  const videoElement = document.getElementById("walkthrough-video");

  if (closeVideoModal && videoModal && videoElement) {
    closeVideoModal.addEventListener("click", () => {
      videoModal.classList.remove("active");
      videoElement.src = ""; // reset source to stop loading
    });
  }

  // 7.b Project Details Modal Close
  const closeDetailsModal = document.getElementById("close-details-modal");
  const detailsModal = document.getElementById("project-details-modal");
  const detailsVideo = document.getElementById("details-video");

  if (closeDetailsModal && detailsModal && detailsVideo) {
    closeDetailsModal.addEventListener("click", () => {
      detailsModal.classList.remove("active");
      detailsVideo.src = ""; // stop video playback
    });
  }

}

// --- Render Project Cards ---
function renderProjects(projectsList) {
  const grid = document.getElementById("project-grid");
  if (!grid) return;

  grid.innerHTML = "";

  if (projectsList.length === 0) {
    grid.innerHTML = `
      <div class="clay-card full-width" style="grid-column: 1 / -1; text-align: center; padding: 40px;">
        <h3>No projects found</h3>
        <p style="color: var(--text-muted); margin-top: 10px;">Try adjusting your search criteria!</p>
      </div>
    `;
    return;
  }

  projectsList.forEach(project => {
    // Generate badges HTML
    const badgesHtml = project.techStack
      .map(tech => {
        let badgeColor = "var(--pastel-blue)";
        const t = tech.toLowerCase();
        if (t === "java" || t === "full stack") badgeColor = "var(--pastel-yellow)";
        else if (t === "html") badgeColor = "var(--pastel-pink)";
        else if (t === "css") badgeColor = "var(--pastel-green)";
        else if (t === "javascript" || t === "js") badgeColor = "var(--pastel-blue)";
        else if (t === "python") badgeColor = "var(--pastel-pink)";
        else if (t === "streamlit") badgeColor = "var(--pastel-yellow)";
        else if (t === "pandas") badgeColor = "var(--pastel-green)";
        
        return `<span class="badge" style="background-color: ${badgeColor}">${tech}</span>`;
      })
      .join("");

    const card = document.createElement("div");
    card.className = "project-card";
    card.innerHTML = `
      <div class="project-card-header">
        <h3>${project.title}</h3>
      </div>
      
      <!-- Walkthrough video mockup container -->
      <div class="project-video-container" data-video-src="${project.videoUrl}" data-video-title="${project.title}" data-video-desc="${project.description}">
        <img src="${project.thumbnailUrl}" alt="${project.title} Preview" class="project-video-thumbnail">
        <div class="video-play-overlay">
          <img src="/images/play_icon.png" alt="Play Video" class="play-btn-img">
        </div>
      </div>

      <p class="project-desc">${project.description}</p>
      
      <div class="project-card-details">
        <div class="tech-badges">
          ${badgesHtml}
        </div>
        <div class="project-meta">
          <img src="/images/clock_icon.png" alt="Clock" class="meta-icon">
          <span>${project.timeTaken}</span>
        </div>
      </div>

      <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="clay-btn btn-github">
        <svg class="github-icon-svg" viewBox="0 0 24 24">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.372.82 1.102.82 2.222 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.3 24 12c0-6.63-5.37-12-12-12z"/>
        </svg>
        View Source / Deploy
      </a>
    `;

    // Hook up play click handler
    card.addEventListener("click", (e) => {
      // Don't trigger details popup if they clicked the view source button
      if (e.target.closest(".btn-github")) {
        return;
      }
      openProjectDetails(project);
    });

    grid.appendChild(card);
  });
}

// --- Project Details Modal Loader ---
async function openProjectDetails(project) {
  const detailsModal = document.getElementById("project-details-modal");
  const videoElement = document.getElementById("details-video");
  const modalTitle = document.getElementById("details-modal-title");
  const modalDesc = document.getElementById("details-modal-desc");
  const modalTime = document.getElementById("details-modal-time");
  const modalBadges = document.getElementById("details-modal-badges");
  const modalGithubBtn = document.getElementById("details-modal-github-btn");

  if (!detailsModal || !videoElement) return;

  modalTitle.textContent = project.title;
  modalDesc.textContent = project.description;
  modalTime.textContent = project.timeTaken;
  modalGithubBtn.href = project.githubUrl;

  // Render badges
  modalBadges.innerHTML = project.techStack
    .map(tech => {
      let badgeColor = "var(--pastel-blue)";
      const t = tech.toLowerCase();
      if (t === "java" || t === "full stack") badgeColor = "var(--pastel-yellow)";
      else if (t === "html") badgeColor = "var(--pastel-pink)";
      else if (t === "css") badgeColor = "var(--pastel-green)";
      else if (t === "javascript" || t === "js") badgeColor = "var(--pastel-blue)";
      else if (t === "python") badgeColor = "var(--pastel-pink)";
      else if (t === "streamlit") badgeColor = "var(--pastel-yellow)";
      else if (t === "pandas") badgeColor = "var(--pastel-green)";
      return `<span class="badge" style="background-color: ${badgeColor}">${tech}</span>`;
    })
    .join("");

  // Render timeline steps dynamically
  const timelineEl = document.getElementById("details-modal-timeline");
  if (timelineEl) {
    timelineEl.innerHTML = "";
    const timeline = project.timeline || [];
    if (timeline.length > 0) {
      timeline.forEach((step, idx) => {
        const stepTitle = idx === 0 ? "Started like this" : idx === 1 ? "Then this" : `Phase ${idx + 1}`;
        const item = document.createElement("div");
        item.className = "timeline-item";
        item.innerHTML = `
          <div class="timeline-item-title">${stepTitle}</div>
          <div class="timeline-item-desc">${step}</div>
        `;
        timelineEl.appendChild(item);
      });
      timelineEl.style.display = "flex";
      timelineEl.previousElementSibling.style.display = "block";
    } else {
      timelineEl.style.display = "none";
      timelineEl.previousElementSibling.style.display = "none";
    }
  }

  // Render improvements list dynamically
  const improvementsEl = document.getElementById("details-modal-improvements");
  if (improvementsEl) {
    improvementsEl.innerHTML = "";
    const improvements = project.improvements || [];
    if (improvements.length > 0) {
      improvements.forEach(text => {
        const item = document.createElement("li");
        item.className = "improvement-item";
        item.innerHTML = `
          <span class="improvement-icon">🎯</span>
          <span>${text}</span>
        `;
        improvementsEl.appendChild(item);
      });
      improvementsEl.style.display = "flex";
      improvementsEl.previousElementSibling.style.display = "block";
    } else {
      improvementsEl.style.display = "none";
      improvementsEl.previousElementSibling.style.display = "none";
    }
  }

  // Resolve video URL (handle local-blob URL if needed)
  const resolvedUrl = await resolveVideoUrl(project.videoUrl, project.id);
  videoElement.src = resolvedUrl;

  detailsModal.classList.add("active");
}

// --- Filtering Logic ---
function filterProjects(query) {
  if (!query) {
    renderProjects(projects);
    return;
  }

  const filtered = projects.filter(project => {
    const titleMatch = project.title.toLowerCase().includes(query);
    const descMatch = project.description.toLowerCase().includes(query);
    const techMatch = project.techStack.some(tech => tech.toLowerCase().includes(query));
    return titleMatch || descMatch || techMatch;
  });

  renderProjects(filtered);
}

function applyCategoryFilter(category) {
  if (category === "all") {
    renderProjects(projects);
    return;
  }

  const filtered = projects.filter(project => {
    return project.techStack.some(tech => {
      const t = tech.toLowerCase();
      if (category === "javascript") {
        return t === "javascript" || t === "js";
      }
      if (category === "full stack") {
        return t === "full stack" || t === "java" || t === "sql" || t === "spring boot" || t === "spring" || t === "backend";
      }
      return t === category;
    });
  });

  renderProjects(filtered);
}

// --- Stats Counter ---
function updateStats() {
  const totalVal = document.getElementById("total-projects-val");
  if (totalVal) {
    totalVal.textContent = projects.length;
  }
}

// --- Clay Toast Notification Utility ---
function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  
  let icon = "🚀";
  if (type === "info") icon = "🔔";
  if (type === "warning") icon = "⚠️";
  
  toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
  container.appendChild(toast);

  // Auto remove after 3s
  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}

// --- Typewriter Effect ---
function initTypewriter() {
  const roles = [
    "Building Smart Solutions",
    "Managing Projects",
    "Creating Beautiful UIs",
    "Delivering Results"
  ];
  
  const textEl = document.getElementById("typed-role");
  if (!textEl) return;
  
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  
  function type() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      textEl.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      textEl.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }
    
    // Calculate typing speeds to fit 1.5 to 2.0 seconds cycle time per role
    let typeSpeed = isDeleting ? 20 : 40;
    
    if (!isDeleting && charIndex === currentRole.length) {
      typeSpeed = 800; // Pause when role is fully typed
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typeSpeed = 200; // Pause before typing the next role
    }
    
    setTimeout(type, typeSpeed);
  }
  
  type();
}
