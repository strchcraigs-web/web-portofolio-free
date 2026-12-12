(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const ACCENT_HEX = {
    coral: "#FF4D2E",
    cobalt: "#2E4BFF",
    lime: "#C8F550",
    orchid: "#B86BFF",
    marigold: "#FFB800"
  };

  let activeFilter = "All";
  let currentCaseIndex = 0;
  let toastTimer = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    const toastMsg = document.getElementById("toast-message");
    if (!toast || !toastMsg) return;

    toastMsg.textContent = message;
    toast.hidden = false;

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  function copyEmailToClipboard() {
    const email = data.profile.email;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(email)
        .then(() => showToast(`Copied ${email}`))
        .catch(() => fallbackCopy(email));
    } else {
      fallbackCopy(email);
    }
  }

  function fallbackCopy(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "absolute";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      showToast(`Copied ${text}`);
    } catch {
      showToast(`Email: ${text}`);
    }
    document.body.removeChild(textarea);
  }

  /* ========================================================================
     Profile & Marquee Hydration
     ======================================================================== */
  function renderProfile() {
    const { profile } = data;
    document.title = `${profile.name} — ${profile.role}`;
    document.getElementById("brand-mark").textContent = profile.brandMark;
    document.getElementById("nav-name").textContent = profile.name;
    document.getElementById("availability-text").textContent = profile.availability;
    document.getElementById("hero-eyebrow").textContent = profile.heroEyebrow;
    document.getElementById("hero-bio").textContent = profile.heroBio;
    document.getElementById("contact-email-text").textContent = profile.email;
    document.getElementById("footer-copy").textContent =
      `© ${new Date().getFullYear()} ${profile.name}. Crafted with bold colors, clean code & zero templates.`;

    const headlineEl = document.getElementById("hero-headline");
    headlineEl.innerHTML = profile.heroHeadline
      .map((part) => {
        const text = escapeHtml(part.text);
        if (!part.highlight) return text;
        return `<span class="word-pill word-${escapeHtml(part.highlight)}">${text}</span>`;
      })
      .join(" ");

    const statsEl = document.getElementById("hero-stats");
    statsEl.innerHTML = profile.stats
      .map(
        (stat) => `
        <div class="stat-item">
          <strong>${escapeHtml(stat.value)}</strong>
          <span>${escapeHtml(stat.label)}</span>
        </div>`
      )
      .join("");

    const socialsEl = document.getElementById("social-links");
    socialsEl.innerHTML = profile.socials
      .map(
        (soc) => `
        <a class="social-pill" href="${escapeHtml(soc.url)}" target="_blank" rel="noopener noreferrer">
          ${escapeHtml(soc.label)} ↗
        </a>`
      )
      .join("");
  }

  function renderMarquee() {
    const track = document.getElementById("marquee-track");
    const itemsHtml = data.marqueeItems
      .map(
        (item) => `
        <span class="marquee-item">
          <span>${escapeHtml(item)}</span>
          <span class="marquee-star">✦</span>
        </span>`
      )
      .join("");
    track.innerHTML = itemsHtml + itemsHtml;
  }

  /* ========================================================================
     Bespoke Project Visual Mockups
     ======================================================================== */
  function buildProjectMockup(type) {
    if (type === "fintech") {
      return `
        <div class="mockup-shell">
          <div class="mockup-row">
            <span class="mockup-pill">Split Vault</span>
            <span style="font-family:var(--font-mono);font-size:0.74rem;">4 Friends</span>
          </div>
          <div class="mockup-fintech-balance">$148.50 <span style="font-size:0.75rem;font-weight:600;color:var(--ink-muted)">settled</span></div>
          <div class="mockup-row">
            <div class="mockup-avatars">
              <span style="background:#FF4D2E">ET</span>
              <span style="background:#C8F550">MK</span>
              <span style="background:#B86BFF">JL</span>
              <span style="background:#FFB800">+1</span>
            </div>
            <span style="font-family:var(--font-mono);font-size:0.72rem;font-weight:700;">Instant ✓</span>
          </div>
        </div>`;
    }

    if (type === "system") {
      return `
        <div class="mockup-shell">
          <div class="mockup-row">
            <span class="mockup-pill" style="background:#2E4BFF;color:#fff;">Prism Tokens v3</span>
            <span style="font-family:var(--font-mono);font-size:0.72rem;">75 Components</span>
          </div>
          <div class="mockup-sys-grid">
            <div class="mockup-token-box" style="background:#2E4BFF"></div>
            <div class="mockup-token-box" style="background:#C8F550"></div>
            <div class="mockup-token-box" style="background:#FF4D2E"></div>
            <div class="mockup-token-box" style="background:#B86BFF"></div>
            <div class="mockup-token-box" style="background:#FFB800"></div>
            <div class="mockup-token-box" style="background:var(--surface-alt)"></div>
          </div>
        </div>`;
    }

    if (type === "audio") {
      return `
        <div class="mockup-shell">
          <div class="mockup-row">
            <span class="mockup-pill">Spatial Stage</span>
            <span style="font-family:var(--font-mono);font-size:0.72rem;">02:14 · Stereo 3D</span>
          </div>
          <div class="mockup-waves">
            <span style="height:28%"></span>
            <span style="height:64%;background:#FF4D2E"></span>
            <span style="height:90%;background:#2E4BFF"></span>
            <span style="height:48%"></span>
            <span style="height:82%;background:#C8F550"></span>
            <span style="height:100%;background:#B86BFF"></span>
            <span style="height:56%"></span>
            <span style="height:74%;background:#FFB800"></span>
            <span style="height:36%"></span>
          </div>
          <div class="mockup-row" style="font-family:var(--font-mono);font-size:0.72rem;">
            <span>● Vocal Orb</span>
            <span>+12dB Warmth</span>
          </div>
        </div>`;
    }

    return `
      <div class="mockup-shell">
        <div class="mockup-row">
          <span class="mockup-pill" style="background:#B86BFF">Mood: Forest Canopy</span>
          <span style="font-family:var(--font-mono);font-size:0.72rem;">4.9★</span>
        </div>
        <div class="mockup-travel-card">
          <div class="mockup-travel-thumb"></div>
          <div style="display:flex;flex-direction:column;justify-content:center;gap:0.25rem;">
            <strong style="font-family:var(--font-display);font-size:0.95rem;">Kyoto Cedar Loft</strong>
            <span style="font-size:0.76rem;color:var(--ink-muted);">Zero-carbon stay</span>
            <span style="font-family:var(--font-mono);font-size:0.74rem;font-weight:700;">$210 / night</span>
          </div>
        </div>
      </div>`;
  }

  /* ========================================================================
     Projects Grid & Filtering
     ======================================================================== */
  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    const filtered =
      activeFilter === "All"
        ? data.projects
        : data.projects.filter((p) => p.categories.includes(activeFilter));

    grid.innerHTML = filtered
      .map((project) => {
        const idx = data.projects.findIndex((p) => p.id === project.id);
        return `
        <article class="project-card reveal is-visible">
          <div class="project-visual accent-${escapeHtml(project.accent)}">
            <span class="project-year-tag">${escapeHtml(project.year)}</span>
            ${buildProjectMockup(project.mockupType)}
          </div>
          <div class="project-body">
            <div class="project-meta">
              <span>${escapeHtml(project.category)}</span>
              <span>${escapeHtml(project.client)}</span>
            </div>
            <h3 class="project-title">${escapeHtml(project.title)}</h3>
            <p class="project-summary">${escapeHtml(project.summary)}</p>

            <div class="project-metrics-row">
              ${project.metrics
                .map(
                  (m) => `
                  <div class="project-metric-item">
                    <strong>${escapeHtml(m.value)}</strong>
                    <span>${escapeHtml(m.label)}</span>
                  </div>`
                )
                .join("")}
            </div>

            <div class="project-footer">
              <div class="tag-list">
                ${project.tags.map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`).join("")}
              </div>
              <button type="button" class="btn btn-primary btn-sm open-case-btn" data-project-index="${idx}">
                Case Study ↗
              </button>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  function setupProjectFilters() {
    const filterContainer = document.getElementById("project-filters");
    filterContainer.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      activeFilter = btn.dataset.filter;
      filterContainer.querySelectorAll(".filter-btn").forEach((el) => {
        const isCurrent = el === btn;
        el.classList.toggle("is-active", isCurrent);
        el.setAttribute("aria-selected", String(isCurrent));
      });
      renderProjects();
    });
  }

  /* ========================================================================
     Capabilities, Experience & Testimonials
     ======================================================================== */
  function renderCapabilitiesAndExperience() {
    const capGrid = document.getElementById("capabilities-grid");
    capGrid.innerHTML = data.capabilities
      .map(
        (cap) => `
        <article class="cap-card reveal">
          <span class="cap-num cap-${escapeHtml(cap.accent)}">${escapeHtml(cap.number)}</span>
          <h3>${escapeHtml(cap.title)}</h3>
          <p>${escapeHtml(cap.description)}</p>
          <div class="cap-tools">
            ${cap.tools.map((t) => `<span class="tag-chip">${escapeHtml(t)}</span>`).join("")}
          </div>
        </article>`
      )
      .join("");

    const expList = document.getElementById("experience-list");
    expList.innerHTML = data.experience
      .map(
        (exp) => `
        <div class="exp-item">
          <div class="exp-head">
            <span class="exp-role">${escapeHtml(exp.role)}</span>
            <span class="exp-period">${escapeHtml(exp.period)}</span>
          </div>
          <div class="exp-company">${escapeHtml(exp.company)}</div>
          <p class="exp-highlight">${escapeHtml(exp.highlight)}</p>
        </div>`
      )
      .join("");
  }

  function renderTestimonials() {
    const grid = document.getElementById("testimonials-grid");
    grid.innerHTML = data.testimonials
      .map(
        (item) => `
        <article class="testimonial-card reveal">
          <div>
            <div class="quote-mark" aria-hidden="true">“</div>
            <p class="testimonial-quote">${escapeHtml(item.quote)}</p>
          </div>
          <div class="testimonial-author">
            <strong>${escapeHtml(item.author)}</strong>
            <span>${escapeHtml(item.title)}</span>
          </div>
        </article>`
      )
      .join("");
  }

  /* ========================================================================
     Hero Interactive Artboard
     ======================================================================== */
  function setupHeroArtboard() {
    const artboard = document.getElementById("hero-artboard");
    const moodEl = document.getElementById("specimen-mood");
    const shuffleBtn = document.getElementById("shuffle-stickers-btn");
    const swatches = artboard.querySelectorAll(".swatch-btn");
    const bars = artboard.querySelectorAll(".specimen-chart .bar");

    const moods = {
      coral: "Playful Mode",
      cobalt: "Precision Mode",
      lime: "Electric Mode",
      orchid: "Editorial Mode"
    };

    function applyArtAccent(key) {
      artboard.style.setProperty("--art-accent", ACCENT_HEX[key] || ACCENT_HEX.coral);
      moodEl.textContent = moods[key] || "Playful Mode";
      swatches.forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.artAccent === key);
      });
    }

    swatches.forEach((btn) => {
      btn.addEventListener("click", () => applyArtAccent(btn.dataset.artAccent));
    });

    const accentKeys = ["coral", "cobalt", "lime", "orchid"];
    let vibeIndex = 0;

    shuffleBtn.addEventListener("click", () => {
      vibeIndex = (vibeIndex + 1) % accentKeys.length;
      applyArtAccent(accentKeys[vibeIndex]);
      bars.forEach((bar) => {
        const randomHeight = Math.floor(Math.random() * 60) + 36;
        bar.style.setProperty("--h", `${randomHeight}%`);
      });
    });
  }

  /* ========================================================================
     Interactive Craft Lab
     ======================================================================== */
  function setupCraftLab() {
    const stage = document.getElementById("craft-stage");
    const codeEl = document.getElementById("lab-token-code");
    const paletteWrap = document.getElementById("lab-palette-controls");
    const radiusWrap = document.getElementById("lab-radius-controls");
    const shadowWrap = document.getElementById("lab-shadow-controls");

    let labState = {
      palette: "coral",
      radius: "20px",
      elevation: "neo"
    };

    function updateLab() {
      stage.dataset.palette = labState.palette;
      stage.dataset.elevation = labState.elevation;
      stage.style.setProperty("--lab-radius", labState.radius);

      const elevLabel =
        labState.elevation === "neo"
          ? "tactile"
          : labState.elevation === "soft"
          ? "ambient"
          : "wireframe";

      codeEl.textContent = `--accent: ${ACCENT_HEX[labState.palette]}; --radius: ${labState.radius}; --elevation: ${elevLabel};`;
    }

    paletteWrap.addEventListener("click", (e) => {
      const btn = e.target.closest(".palette-pill");
      if (!btn) return;
      labState.palette = btn.dataset.palette;
      paletteWrap.querySelectorAll(".palette-pill").forEach((el) => {
        el.classList.toggle("is-active", el === btn);
      });
      updateLab();
    });

    radiusWrap.addEventListener("click", (e) => {
      const btn = e.target.closest(".seg-btn");
      if (!btn) return;
      labState.radius = btn.dataset.radius;
      radiusWrap.querySelectorAll(".seg-btn").forEach((el) => {
        el.classList.toggle("is-active", el === btn);
      });
      updateLab();
    });

    shadowWrap.addEventListener("click", (e) => {
      const btn = e.target.closest(".seg-btn");
      if (!btn) return;
      labState.elevation = btn.dataset.elevation;
      shadowWrap.querySelectorAll(".seg-btn").forEach((el) => {
        el.classList.toggle("is-active", el === btn);
      });
      updateLab();
    });

    // Interactive Preview Widget Controls
    const bookmarkBtn = document.getElementById("widget-bookmark-btn");
    const boostBtn = document.getElementById("widget-boost-btn");
    const resetBtn = document.getElementById("widget-reset-btn");
    const pctEl = document.getElementById("widget-progress-pct");
    const fillEl = document.getElementById("widget-progress-fill");

    let progress = 84;

    bookmarkBtn.addEventListener("click", () => {
      const pressed = bookmarkBtn.getAttribute("aria-pressed") === "true";
      bookmarkBtn.setAttribute("aria-pressed", String(!pressed));
      showToast(!pressed ? "Prototype saved to favorites ★" : "Removed from favorites");
    });

    boostBtn.addEventListener("click", () => {
      if (progress >= 100) {
        showToast("Milestone already at 100% shipped!");
        return;
      }
      progress = Math.min(100, progress + 8);
      pctEl.textContent = `${progress}%`;
      fillEl.style.width = `${progress}%`;
      if (progress === 100) {
        showToast("100% Ready for Production!");
      }
    });

    resetBtn.addEventListener("click", () => {
      progress = 84;
      pctEl.textContent = "84%";
      fillEl.style.width = "84%";
    });
  }

  /* ========================================================================
     Case Study & Resume Modals
     ======================================================================== */
  function setupModals() {
    const caseModal = document.getElementById("case-modal");
    const closeCaseBtn = document.getElementById("close-case-modal");
    const prevBtn = document.getElementById("prev-case-btn");
    const nextBtn = document.getElementById("next-case-btn");

    const resumeModal = document.getElementById("resume-modal");
    const closeResumeBtn = document.getElementById("close-resume-modal");
    const printResumeBtn = document.getElementById("print-resume-btn");

    function populateCaseStudy(index) {
      const total = data.projects.length;
      currentCaseIndex = ((index % total) + total) % total;
      const p = data.projects[currentCaseIndex];

      document.getElementById("modal-category").textContent = p.category;
      document.getElementById("modal-year").textContent = p.year;
      document.getElementById("modal-title").textContent = p.title;
      document.getElementById("modal-summary").textContent = p.summary;

      document.getElementById("modal-info-strip").innerHTML = `
        <div><span>CLIENT</span><strong>${escapeHtml(p.client)}</strong></div>
        <div><span>ROLE</span><strong>${escapeHtml(p.role)}</strong></div>
        <div><span>TIMELINE</span><strong>${escapeHtml(p.duration)}</strong></div>
      `;

      const stage = document.getElementById("modal-mockup-stage");
      stage.className = `modal-mockup-stage accent-${escapeHtml(p.accent)}`;
      stage.innerHTML = buildProjectMockup(p.mockupType);

      document.getElementById("modal-metrics").innerHTML = p.metrics
        .map(
          (m) => `
          <div class="modal-metric-card">
            <strong>${escapeHtml(m.value)}</strong>
            <span>${escapeHtml(m.label)}</span>
          </div>`
        )
        .join("");

      document.getElementById("modal-problem").textContent = p.caseStudy.problem;
      document.getElementById("modal-process").textContent = p.caseStudy.process;
      document.getElementById("modal-solution").textContent = p.caseStudy.solution;
      document.getElementById("modal-deliverables-list").innerHTML = p.caseStudy.deliverables
        .map((d) => `<li>${escapeHtml(d)}</li>`)
        .join("");
    }

    function openCaseModal(index) {
      populateCaseStudy(index);
      caseModal.hidden = false;
      document.body.style.overflow = "hidden";
      closeCaseBtn.focus();
    }

    function closeAllModals() {
      caseModal.hidden = true;
      resumeModal.hidden = true;
      document.body.style.overflow = "";
    }

    document.getElementById("projects-grid").addEventListener("click", (e) => {
      const btn = e.target.closest(".open-case-btn");
      if (!btn) return;
      openCaseModal(Number(btn.dataset.projectIndex));
    });

    prevBtn.addEventListener("click", () => populateCaseStudy(currentCaseIndex - 1));
    nextBtn.addEventListener("click", () => populateCaseStudy(currentCaseIndex + 1));
    closeCaseBtn.addEventListener("click", closeAllModals);

    caseModal.addEventListener("click", (e) => {
      if (e.target === caseModal) closeAllModals();
    });

    function openResumeModal() {
      const { profile, experience, capabilities } = data;
      document.getElementById("resume-body").innerHTML = `
        <div class="resume-header">
          <h2 id="resume-modal-title">${escapeHtml(profile.name)}</h2>
          <p style="margin:0;color:var(--ink-muted)">${escapeHtml(profile.role)} · ${escapeHtml(profile.location)} · ${escapeHtml(profile.email)}</p>
        </div>
        <div class="resume-section">
          <h3>Summary</h3>
          <p style="margin:0">${escapeHtml(profile.heroBio)}</p>
        </div>
        <div class="resume-section">
          <h3>Experience</h3>
          ${experience
            .map(
              (exp) => `
              <div class="resume-row">
                <strong>${escapeHtml(exp.role)} — ${escapeHtml(exp.company)}</strong>
                <span>${escapeHtml(exp.period)}</span>
                <p style="margin:0.2rem 0 0;font-size:0.9rem">${escapeHtml(exp.highlight)}</p>
              </div>`
            )
            .join("")}
        </div>
        <div class="resume-section">
          <h3>Core Capabilities</h3>
          <div class="tag-list">
            ${capabilities.map((c) => `<span class="tag-chip">${escapeHtml(c.title)}</span>`).join("")}
          </div>
        </div>
      `;
      resumeModal.hidden = false;
      document.body.style.overflow = "hidden";
      closeResumeBtn.focus();
    }

    ["open-resume-btn", "mobile-resume-btn", "about-resume-btn"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("click", openResumeModal);
    });

    closeResumeBtn.addEventListener("click", closeAllModals);
    resumeModal.addEventListener("click", (e) => {
      if (e.target === resumeModal) closeAllModals();
    });

    printResumeBtn.addEventListener("click", () => window.print());

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAllModals();
    });
  }

  /* ========================================================================
     Theme, Mobile Menu, Contact Form & Scroll Reveal
     ======================================================================== */
  function setupThemeAndNavigation() {
    const themeToggle = document.getElementById("theme-toggle");
    const root = document.documentElement;

    try {
      const saved = localStorage.getItem("portfolio-theme");
      if (saved === "dark" || saved === "light") {
        root.setAttribute("data-theme", saved);
      }
    } catch {
      // Ignore storage restrictions
    }

    themeToggle.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("portfolio-theme", next);
      } catch {
        // Ignore storage restrictions
      }
      showToast(next === "dark" ? "Switched to Dark Studio" : "Switched to Light Editorial");
    });

    const menuBtn = document.getElementById("mobile-menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    menuBtn.addEventListener("click", () => {
      const isHidden = drawer.hidden;
      drawer.hidden = !isHidden;
      menuBtn.setAttribute("aria-expanded", String(isHidden));
    });

    drawer.querySelectorAll("a, button").forEach((item) => {
      item.addEventListener("click", () => {
        drawer.hidden = true;
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });

    document.getElementById("copy-email-hero").addEventListener("click", copyEmailToClipboard);
    document.getElementById("copy-email-contact").addEventListener("click", copyEmailToClipboard);
  }

  function setupContactForm() {
    const topicContainer = document.getElementById("topic-pills");
    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("form-feedback");
    let selectedTopic = "Product Design";

    topicContainer.addEventListener("click", (e) => {
      const btn = e.target.closest(".topic-pill");
      if (!btn) return;
      selectedTopic = btn.dataset.topic;
      topicContainer.querySelectorAll(".topic-pill").forEach((el) => {
        el.classList.toggle("is-active", el === btn);
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("sender-name").value.trim();
      const email = document.getElementById("sender-email").value.trim();
      const message = document.getElementById("sender-message").value.trim();

      if (!name || !email || !email.includes("@") || !message) {
        feedback.textContent = "Please fill in your name, a valid email address, and a brief note.";
        feedback.classList.add("is-error");
        return;
      }

      feedback.classList.remove("is-error");
      feedback.textContent = `Thanks, ${name}! Your ${selectedTopic} inquiry is ready — email ${data.profile.email} directly or connect a backend endpoint like Formspree.`;
      showToast("Message prepared! ✦");
      form.reset();
    });
  }

  function setupScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* ========================================================================
     Init
     ======================================================================== */
  renderProfile();
  renderMarquee();
  renderProjects();
  renderCapabilitiesAndExperience();
  renderTestimonials();
  setupProjectFilters();
  setupHeroArtboard();
  setupCraftLab();
  setupModals();
  setupThemeAndNavigation();
  setupContactForm();
  setupScrollReveal();
})();
