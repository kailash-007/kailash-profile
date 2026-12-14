/**
 * Optional external links configuration.
 * Add your Cal.com / Calendly booking URL or GitHub URL below when ready;
 * leaving them empty keeps those buttons cleanly hidden.
 */
const PROFILE_CONFIG = {
  email: "kailash.devcodes@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/kailashsubramaniyan-b55514385",
  calLink: "",
  githubUrl: ""
};

const VIEW_DATA = {
  company: {
    pill: "Companies & Teams",
    hint: "Showing how I collaborate with hardware & product teams, plus my core work and experience.",
    badge: "Currently at SkyX Aerospace • Drone Software Developer",
    title: "What I'm working on right now in drone & embedded software.",
    sub: "At SkyX Aerospace, I'm currently working on an <strong>In-House Enterprise UAV GCS (QGroundControl / Qt)</strong>, and have built <strong>QR &amp; LiDAR landing workflows</strong> and <strong>internet-based MAVLink telemetry</strong> — after two years of working on radar and embedded Linux software at Aerowave Systems.",
    ctaHeadline: "Would you like to set up a call?",
    ctaSub: "I'd be glad to connect with your engineering team to talk about ground control stations, drone telemetry, or embedded Linux."
  },
  mentor: {
    pill: "Career Mentoring",
    hint: "Sharing my learning journey and the specific questions I'd love your advice on.",
    badge: "Looking for Senior Career & Architecture Guidance",
    title: "Growing from hands-on development into systems thinking.",
    sub: "I'm currently working on drone ground control and landing software at SkyX Aerospace, after two years of working on radar and embedded Linux software at Aerowave Systems — and I'd genuinely value your guidance on my next steps.",
    ctaHeadline: "I'd really appreciate 15 minutes of your advice.",
    ctaSub: "If you're open to a short chat, I'd love your perspective on growing as a systems engineer and choosing what to focus on next."
  },
  hiring: {
    pill: "Hiring Team",
    hint: "Candidate fit, core skills, and 1-page resume for HR & hiring managers.",
    badge: "Open to Drone Software & Embedded C++ / Qt Roles",
    title: "3+ years building drone software, Qt apps, and embedded Linux systems.",
    sub: "Experienced in <strong>C, C++, Qt/QML, Python</strong>, <strong>QGroundControl / MAVLink</strong>, and <strong>Xilinx Zynq / PetaLinux</strong> — open to roles in Bengaluru, Chennai, Coimbatore, or Remote.",
    ctaHeadline: "Want to talk about an open role?",
    ctaSub: "You can view or save my 1-page resume right here, or reach me directly by email or LinkedIn."
  }
};

(function initProfileApp() {
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyViewLinkBtn = document.getElementById("copyViewLinkBtn");
  const toast = document.getElementById("toast");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  const yearNow = document.getElementById("yearNow");

  let activeView = "company";

  if (yearNow) {
    yearNow.textContent = String(new Date().getFullYear());
  }

  // Optional external links
  if (PROFILE_CONFIG.calLink) {
    [document.getElementById("bookMeetingBtn"), document.getElementById("bookFooterBtn")].forEach((el) => {
      if (el) {
        el.href = PROFILE_CONFIG.calLink;
        el.target = "_blank";
        el.rel = "noopener noreferrer";
        el.style.display = "inline-flex";
      }
    });
  }

  if (PROFILE_CONFIG.githubUrl) {
    const ghBtn = document.getElementById("githubHeroBtn");
    if (ghBtn) {
      ghBtn.href = PROFILE_CONFIG.githubUrl;
      ghBtn.style.display = "inline-flex";
    }
  }

  // Pure White & Black Theme Toggle (defaults to clean White & Black)
  function setTheme(theme) {
    if (theme === "dark") {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }
    localStorage.setItem("ks-bw-theme", theme);
    if (!themeIcon) return;
    themeIcon.innerHTML =
      theme === "dark"
        ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>'
        : '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>';
  }

  const savedTheme = localStorage.getItem("ks-bw-theme");
  setTheme(savedTheme === "dark" ? "dark" : "light");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isDark = root.getAttribute("data-theme") === "dark";
      setTheme(isDark ? "light" : "dark");
    });
  }

  // Apply persona view
  function applyView(viewKey, updateUrl = true) {
    const key = VIEW_DATA[viewKey] ? viewKey : "company";
    activeView = key;
    const data = VIEW_DATA[key];

    const badge = document.getElementById("heroStatusBadge");
    const title = document.getElementById("heroTitle");
    const sub = document.getElementById("heroSub");
    const ctaHeadline = document.getElementById("ctaHeadline");
    const ctaSub = document.getElementById("ctaSub");

    if (badge) badge.textContent = data.badge;
    if (title) title.textContent = data.title;
    if (sub) sub.innerHTML = data.sub;
    if (ctaHeadline) ctaHeadline.textContent = data.ctaHeadline;
    if (ctaSub) ctaSub.textContent = data.ctaSub;

    const secHiring = document.getElementById("personaHiring");
    const secCompany = document.getElementById("personaCompany");
    const secMentor = document.getElementById("personaMentor");
    if (secHiring) secHiring.classList.toggle("app-hidden", key !== "hiring");
    if (secCompany) secCompany.classList.toggle("app-hidden", key !== "company");
    if (secMentor) secMentor.classList.toggle("app-hidden", key !== "mentor");

    const resPrimary = document.getElementById("heroResumePrimary");
    const resSecondary = document.getElementById("heroResumeSecondary");
    if (resPrimary) resPrimary.classList.toggle("app-hidden", key !== "hiring");
    if (resSecondary) resSecondary.classList.toggle("app-hidden", key === "hiring");

    document.querySelectorAll(".audience-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-audience") === key);
    });

    if (updateUrl) {
      try {
        const url = new URL(window.location.href);
        url.searchParams.set("view", key);
        window.history.replaceState({}, "", url.toString());
      } catch {
        // Ignore on restricted file:// origins
      }
    }
  }

  // Initialize view from ?view=company|mentor|hiring (defaults to company)
  let requestedView = "company";
  try {
    const params = new URLSearchParams(window.location.search);
    const paramView = params.get("view");
    if (paramView && VIEW_DATA[paramView]) {
      requestedView = paramView;
    }
  } catch {
    // Ignore
  }
  applyView(requestedView, false);

  // Inline view mode switcher
  document.querySelectorAll(".audience-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-audience") || "company";
      applyView(mode, true);
      showToast("Switched to " + VIEW_DATA[mode].pill);
    });
  });

  // Copy direct share link
  if (copyViewLinkBtn) {
    copyViewLinkBtn.addEventListener("click", async () => {
      try {
        const shareUrl = new URL(window.location.href);
        shareUrl.searchParams.set("view", activeView);
        await navigator.clipboard.writeText(shareUrl.toString());
        showToast("Copied link for " + VIEW_DATA[activeView].pill);
      } catch {
        showToast("Link parameter: ?view=" + activeView);
      }
    });
  }

  // Project Explorer
  const archButtons = document.querySelectorAll(".explorer-item");
  const archPanes = document.querySelectorAll(".detail-pane");
  function selectArch(archId) {
    archButtons.forEach((b) => b.classList.toggle("active", b.getAttribute("data-arch") === archId));
    archPanes.forEach((p) => p.classList.toggle("active", p.getAttribute("data-arch-pane") === archId));
  }
  archButtons.forEach((btn) => {
    btn.addEventListener("click", () => selectArch(btn.getAttribute("data-arch")));
  });

  // Diagram modal
  const diagramModal = document.getElementById("diagramModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalCanvas = document.getElementById("modalCanvas");
  const closeModalBtn = document.getElementById("closeModalBtn");

  document.querySelectorAll(".diagram-zoom-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const wrap = btn.closest(".diagram-wrap");
      const diagram = wrap ? wrap.querySelector(".flow-diagram") : null;
      if (!diagram || !diagramModal || !modalCanvas || !modalTitle) return;
      modalTitle.textContent = btn.getAttribute("data-zoom-title") || "How It Fits Together";
      modalCanvas.innerHTML = "";
      modalCanvas.appendChild(diagram.cloneNode(true));
      diagramModal.classList.add("open");
    });
  });

  function closeDiagramModal() {
    if (diagramModal) diagramModal.classList.remove("open");
  }
  if (closeModalBtn) closeModalBtn.addEventListener("click", closeDiagramModal);
  if (diagramModal) {
    diagramModal.addEventListener("click", (e) => {
      if (e.target === diagramModal) closeDiagramModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDiagramModal();
  });

  // Toast & Copy Email
  let toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(PROFILE_CONFIG.email);
        showToast("Copied email: " + PROFILE_CONFIG.email);
      } catch {
        window.location.href = "mailto:" + PROFILE_CONFIG.email;
      }
    });
  }

  // Scrollspy active nav links
  const sectionIds = ["work", "skills", "experience"];
  const navMap = new Map();
  sectionIds.forEach((id) => {
    const el = document.querySelector(`.nav-links a[href="#${id}"]`);
    if (el) navMap.set(id, el);
  });

  if ("IntersectionObserver" in window && navMap.size > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navMap.forEach((a) => a.classList.remove("active"));
            const link = navMap.get(entry.target.id);
            if (link) link.classList.add("active");
          }
        });
      },
      { rootMargin: "-28% 0px -55% 0px" }
    );
    sectionIds.forEach((id) => {
      const sec = document.getElementById(id);
      if (sec) observer.observe(sec);
    });
  }

  // Mobile menu
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }
})();
