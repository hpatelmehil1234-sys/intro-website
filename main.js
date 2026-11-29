(function () {
  const profile = window.SITE_PROFILE;
  if (!profile) return;

  const SVG_NS = "http://www.w3.org/2000/svg";

  function elSvg(tag, attrs, parent) {
    const node = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs || {}).forEach(([k, v]) => node.setAttribute(k, String(v)));
    if (parent) parent.appendChild(node);
    return node;
  }

  function createSvgIcon(kind) {
    const svg = elSvg("svg", {
      width: 15,
      height: 15,
      viewBox: "0 0 24 24",
      fill: "none",
      "aria-hidden": "true",
    });

    const addPath = (d) =>
      elSvg(
        "path",
        {
          d,
          stroke: "currentColor",
          "stroke-width": 1.75,
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
        },
        svg
      );

    if (kind === "instagram") {
      elSvg(
        "rect",
        { x: 3, y: 3, width: 18, height: 18, rx: 5, stroke: "currentColor", "stroke-width": 1.75 },
        svg
      );
      elSvg(
        "circle",
        { cx: 12, cy: 12, r: 4, stroke: "currentColor", "stroke-width": 1.75 },
        svg
      );
      addPath("M17.5 6.5h.01");
    } else if (kind === "mail") {
      addPath("M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z");
      addPath("M22 8l-10 6L2 8");
    } else if (kind === "codeforces") {
      elSvg("rect", { x: 4, y: 10, width: 4, height: 10, rx: 1, stroke: "currentColor", "stroke-width": 1.75 }, svg);
      elSvg("rect", { x: 10, y: 4, width: 4, height: 16, rx: 1, stroke: "currentColor", "stroke-width": 1.75 }, svg);
      elSvg("rect", { x: 16, y: 7, width: 4, height: 13, rx: 1, stroke: "currentColor", "stroke-width": 1.75 }, svg);
    } else if (kind === "leetcode") {
      addPath("M14.5 4.5L7 12l7.5 7.5");
      addPath("M11 12h8");
      addPath("M17 7.5a7 7 0 0 1 0 9");
    } else if (kind === "github") {
      addPath(
        "M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"
      );
    } else if (kind === "clock") {
      elSvg("circle", { cx: 12, cy: 12, r: 9, stroke: "currentColor", "stroke-width": 1.75 }, svg);
      addPath("M12 7v5l3 2");
    } else if (kind === "puzzle") {
      addPath("M4 7h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4H4V7z");
    } else if (kind === "spark") {
      addPath("M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3z");
    } else if (kind === "code") {
      addPath("M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14");
    } else {
      addPath("M7 17L17 7M17 7H9M17 7V15");
    }

    return svg;
  }

  function createEchoStepArtwork() {
    const svg = elSvg("svg", {
      class: "visual-artwork",
      viewBox: "0 0 420 290",
      fill: "none",
      role: "img",
      "aria-label": "EchoStep sci-fi 2D platformer ghost replay scene",
    });

    const defs = elSvg("defs", {}, svg);
    const bgGrad = elSvg("linearGradient", { id: "echoBg", x1: 0, y1: 0, x2: 420, y2: 290, gradientUnits: "userSpaceOnUse" }, defs);
    elSvg("stop", { offset: "0%", "stop-color": "#0d1024" }, bgGrad);
    elSvg("stop", { offset: "100%", "stop-color": "#070711" }, bgGrad);

    const platGrad = elSvg("linearGradient", { id: "platGrad", x1: 0, y1: 0, x2: 1, y2: 0 }, defs);
    elSvg("stop", { offset: "0%", "stop-color": "#60a5fa" }, platGrad);
    elSvg("stop", { offset: "100%", "stop-color": "#a855f7" }, platGrad);

    elSvg("rect", { x: 8, y: 18, width: 404, height: 254, rx: 18, fill: "url(#echoBg)", stroke: "rgba(167,139,250,0.28)" }, svg);

    // Subtle sci-fi grid
    for (let x = 36; x < 400; x += 36) {
      elSvg("line", { x1: x, y1: 24, x2: x, y2: 266, stroke: "rgba(96,165,250,0.06)" }, svg);
    }
    for (let y = 44; y < 266; y += 36) {
      elSvg("line", { x1: 14, y1: y, x2: 406, y2: y, stroke: "rgba(167,139,250,0.06)" }, svg);
    }

    // Platforms
    elSvg("rect", { x: 34, y: 214, width: 120, height: 14, rx: 6, fill: "#1e1b4b", stroke: "#60a5fa", "stroke-width": 1.5 }, svg);
    elSvg("rect", { x: 168, y: 162, width: 108, height: 14, rx: 6, fill: "#1e1b4b", stroke: "#818cf8", "stroke-width": 1.5 }, svg);
    elSvg("rect", { x: 282, y: 108, width: 104, height: 14, rx: 6, fill: "#1e1b4b", stroke: "#a855f7", "stroke-width": 1.5 }, svg);

    // Laser hazard & pressure switch
    elSvg("rect", { x: 194, y: 156, width: 28, height: 6, rx: 3, fill: "#22d3ee" }, svg);
    elSvg("line", { x1: 266, y1: 42, x2: 266, y2: 158, stroke: "rgba(244,63,94,0.35)", "stroke-width": 3, "stroke-dasharray": "5 5" }, svg);

    // Destination portal
    elSvg("ellipse", { cx: 354, cy: 78, rx: 14, ry: 22, fill: "rgba(168,85,247,0.22)", stroke: "#c084fc", "stroke-width": 2 }, svg);
    elSvg("ellipse", { cx: 354, cy: 78, rx: 6, ry: 12, fill: "#e9d5ff", opacity: 0.85 }, svg);

    // 10s Ghost Replay trail + silhouette on switch
    elSvg(
      "path",
      {
        d: "M76 196 C110 140, 152 135, 206 138",
        stroke: "#22d3ee",
        "stroke-width": 2,
        "stroke-dasharray": "6 5",
        opacity: 0.75,
      },
      svg
    );
    elSvg("rect", { x: 197, y: 126, width: 20, height: 28, rx: 6, fill: "rgba(34,211,238,0.25)", stroke: "#22d3ee", "stroke-width": 1.6, "stroke-dasharray": "3 2" }, svg);
    elSvg("circle", { cx: 207, cy: 118, r: 7, fill: "rgba(34,211,238,0.25)", stroke: "#22d3ee", "stroke-width": 1.5 }, svg);

    // Active Player jumping toward portal
    elSvg("rect", { x: 294, y: 74, width: 22, height: 30, rx: 6, fill: "url(#platGrad)" }, svg);
    elSvg("circle", { cx: 305, cy: 64, r: 8, fill: "#f5f3ff" }, svg);

    // Timer bar HUD
    elSvg("rect", { x: 34, y: 244, width: 190, height: 8, rx: 4, fill: "rgba(255,255,255,0.08)" }, svg);
    elSvg("rect", { x: 34, y: 244, width: 132, height: 8, rx: 4, fill: "#22d3ee" }, svg);
    const label = elSvg("text", { x: 236, y: 252, fill: "#a5f3fc", "font-family": "JetBrains Mono, monospace", "font-size": 10 }, svg);
    label.textContent = "ECHO SYNC :: 10.0s";

    return svg;
  }

  function createCampusEventArtwork() {
    const svg = elSvg("svg", {
      class: "visual-artwork",
      viewBox: "0 0 420 290",
      fill: "none",
      role: "img",
      "aria-label": "CampusEvent Central IIT Roorkee event discovery and digital ticket UI",
    });

    // Main discovery card
    elSvg("rect", { x: 16, y: 26, width: 244, height: 236, rx: 18, fill: "#0d1020", stroke: "rgba(96,165,250,0.28)" }, svg);
    elSvg("rect", { x: 32, y: 44, width: 120, height: 10, rx: 5, fill: "#e4e4f2" }, svg);
    elSvg("rect", { x: 32, y: 62, width: 84, height: 7, rx: 3.5, fill: "#64748b" }, svg);

    // Event poster preview
    elSvg("rect", { x: 32, y: 84, width: 212, height: 88, rx: 12, fill: "#1a1738", stroke: "rgba(167,139,250,0.34)" }, svg);
    elSvg("circle", { cx: 74, cy: 128, r: 22, fill: "rgba(96,165,250,0.25)", stroke: "#60a5fa", "stroke-width": 1.5 }, svg);
    elSvg("rect", { x: 110, y: 108, width: 112, height: 10, rx: 5, fill: "#f8fafc" }, svg);
    elSvg("rect", { x: 110, y: 126, width: 88, height: 7, rx: 3.5, fill: "#a78bfa" }, svg);
    elSvg("rect", { x: 110, y: 142, width: 64, height: 16, rx: 8, fill: "#6366f1" }, svg);

    // Club list pills
    elSvg("rect", { x: 32, y: 188, width: 98, height: 54, rx: 10, fill: "rgba(255,255,255,0.03)", stroke: "rgba(255,255,255,0.09)" }, svg);
    elSvg("rect", { x: 144, y: 188, width: 100, height: 54, rx: 10, fill: "rgba(255,255,255,0.03)", stroke: "rgba(255,255,255,0.09)" }, svg);
    elSvg("rect", { x: 44, y: 204, width: 58, height: 8, rx: 4, fill: "#22d3ee" }, svg);
    elSvg("rect", { x: 44, y: 220, width: 70, height: 6, rx: 3, fill: "#94a3b8" }, svg);
    elSvg("rect", { x: 156, y: 204, width: 62, height: 8, rx: 4, fill: "#c084fc" }, svg);
    elSvg("rect", { x: 156, y: 220, width: 72, height: 6, rx: 3, fill: "#94a3b8" }, svg);

    // Floating Digital Ticket card
    elSvg("rect", { x: 222, y: 74, width: 180, height: 170, rx: 18, fill: "#13172b", stroke: "rgba(34,211,238,0.45)", "stroke-width": 1.5 }, svg);
    const ticketLabel = elSvg("text", { x: 240, y: 102, fill: "#22d3ee", "font-family": "JetBrains Mono, monospace", "font-size": 10 }, svg);
    ticketLabel.textContent = "DIGITAL TICKET";
    elSvg("rect", { x: 240, y: 114, width: 118, height: 9, rx: 4.5, fill: "#f8fafc" }, svg);
    elSvg("rect", { x: 240, y: 130, width: 90, height: 7, rx: 3.5, fill: "#94a3b8" }, svg);
    elSvg("line", { x1: 234, y1: 152, x2: 390, y2: 152, stroke: "rgba(255,255,255,0.14)", "stroke-dasharray": "4 4" }, svg);

    // Mini QR pattern
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if ((r + c) % 2 === 0 || (r === 1 && c === 2)) {
          elSvg("rect", { x: 242 + c * 14, y: 168 + r * 14, width: 10, height: 10, rx: 2, fill: "#e2e8f0" }, svg);
        }
      }
    }
    elSvg("rect", { x: 312, y: 180, width: 70, height: 24, rx: 12, fill: "rgba(52,211,153,0.16)", stroke: "#34d399" }, svg);
    const passText = elSvg("text", { x: 325, y: 196, fill: "#6ee7b7", "font-family": "JetBrains Mono, monospace", "font-size": 10 }, svg);
    passText.textContent = "CONFIRMED";

    return svg;
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el && typeof value === "string") {
      el.textContent = value;
    }
  }

  // Document title & header
  document.title = `${profile.name} — ${profile.role}`;
  setText("brand-code", profile.brandCode || "<PM/>");
  setText("brand-name", profile.name);
  setText("footer-name", profile.name);
  setText("footer-year", String(new Date().getFullYear()));

  if (profile.availability) {
    setText("availability-label", profile.availability.label);
  }

  // Hero & Portrait
  setText("hero-first-name", profile.firstName || "Patel");
  setText("hero-last-name", profile.lastName || "Mehil");

  if (profile.photo) {
    const photoEl = document.getElementById("hero-photo");
    if (photoEl) {
      photoEl.src = profile.photo.src;
      photoEl.alt = profile.photo.alt;
    }
    setText("photo-top-badge", profile.photo.topBadge);
    setText("photo-bottom-badge", profile.photo.bottomBadge);
  }

  if (profile.hero) {
    setText("hero-eyebrow", profile.hero.eyebrow);
    setText("hero-summary", profile.hero.summary);

    const primaryCta = document.getElementById("hero-primary-cta");
    if (primaryCta && profile.hero.primaryCta) {
      primaryCta.setAttribute("href", profile.hero.primaryCta.href);
      const labelSpan = primaryCta.querySelector("span");
      if (labelSpan) labelSpan.textContent = profile.hero.primaryCta.label;
    }

    const secondaryCta = document.getElementById("hero-secondary-cta");
    if (secondaryCta && profile.hero.secondaryCta) {
      secondaryCta.setAttribute("href", profile.hero.secondaryCta.href);
      secondaryCta.textContent = profile.hero.secondaryCta.label;
    }
  }

  // Socials / quick links
  const socialRow = document.getElementById("hero-socials");
  if (socialRow && Array.isArray(profile.socials)) {
    socialRow.replaceChildren();
    profile.socials.forEach((item) => {
      const link = document.createElement("a");
      link.className = "social-link";
      link.href = item.url;
      if (item.url.startsWith("http")) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      link.appendChild(createSvgIcon(item.icon));
      const label = document.createElement("span");
      label.textContent = item.name;
      link.appendChild(label);
      socialRow.appendChild(link);
    });
  }

  // About & Vision
  if (profile.about) {
    setText("about-title", profile.about.title);
    const aboutCopy = document.getElementById("about-copy");
    if (aboutCopy && Array.isArray(profile.about.paragraphs)) {
      aboutCopy.replaceChildren();
      profile.about.paragraphs.forEach((text) => {
        const p = document.createElement("p");
        p.textContent = text;
        aboutCopy.appendChild(p);
      });
    }

    setText("vision-title", profile.about.visionTitle || "Vision for College Life");
    const visionList = document.getElementById("vision-list");
    if (visionList && Array.isArray(profile.about.vision)) {
      visionList.replaceChildren();
      profile.about.vision.forEach((point) => {
        const li = document.createElement("li");
        li.textContent = point;
        visionList.appendChild(li);
      });
    }

    const highlightsGrid = document.getElementById("about-highlights");
    if (highlightsGrid && Array.isArray(profile.about.highlights)) {
      highlightsGrid.replaceChildren();
      profile.about.highlights.forEach((item, idx) => {
        const card = document.createElement("div");
        card.className = "surface-card highlight-card reveal";
        card.style.setProperty("--reveal-delay", `${idx * 80}ms`);

        const label = document.createElement("div");
        label.className = "highlight-label";
        label.textContent = item.label;

        const value = document.createElement("div");
        value.className = "highlight-value";
        value.textContent = item.value;

        const detail = document.createElement("p");
        detail.className = "highlight-detail";
        detail.textContent = item.detail;

        card.append(label, value, detail);
        highlightsGrid.appendChild(card);
      });
    }
  }

  // Split-Pane Projects Showcase
  if (profile.projectsSection?.subtitle) {
    setText("projects-subtitle", profile.projectsSection.subtitle);
  }

  const projectsGrid = document.getElementById("projects-grid");
  const filterBar = document.getElementById("project-filters");
  let activeCategory = "All";

  function renderProjects(animateImmediately = false) {
    if (!projectsGrid || !Array.isArray(profile.projects)) return;
    projectsGrid.replaceChildren();

    const filtered =
      activeCategory === "All"
        ? profile.projects
        : profile.projects.filter((project) => project.category === activeCategory);

    filtered.forEach((project, idx) => {
      const card = document.createElement("article");
      const visualLeftClass = project.layout === "visual-left" ? " showcase-card--visual-left" : "";
      card.className = `surface-card showcase-card${visualLeftClass} reveal${animateImmediately ? " is-visible" : ""}`;
      card.style.setProperty("--reveal-delay", `${idx * 100}ms`);

      const body = document.createElement("div");
      body.className = "showcase-body";

      const mainBlock = document.createElement("div");
      const top = document.createElement("div");
      top.className = "showcase-top";

      const idxLabel = document.createElement("span");
      idxLabel.className = "showcase-index";
      idxLabel.textContent = project.indexLabel;

      const contestBadge = document.createElement("span");
      contestBadge.className = `contest-badge${project.visualType === "campusevent" ? " contest-badge--cyan" : ""}`;
      contestBadge.textContent = project.contestBadge;
      top.append(idxLabel, contestBadge);

      const title = document.createElement("h3");
      title.className = "showcase-title";
      const startSpan = document.createElement("span");
      startSpan.textContent = project.titleStart;
      const accentSpan = document.createElement("span");
      accentSpan.className = "text-gradient";
      accentSpan.textContent = project.titleAccent;
      title.append(startSpan, accentSpan);

      const subtitle = document.createElement("p");
      subtitle.className = "showcase-subtitle";
      subtitle.textContent = project.subtitle;

      const desc = document.createElement("p");
      desc.className = "showcase-desc";
      desc.textContent = project.description;

      mainBlock.append(top, title, subtitle, desc);

      if (Array.isArray(project.featureGrid)) {
        const grid = document.createElement("div");
        grid.className = "mini-feature-grid";
        project.featureGrid.forEach((feat, fIdx) => {
          const item = document.createElement("div");
          item.className = `mini-feature reveal${animateImmediately ? " is-visible" : ""}`;
          item.style.setProperty("--reveal-delay", `${(fIdx + 1) * 70}ms`);

          const head = document.createElement("div");
          head.className = "mini-feature-head";
          head.appendChild(createSvgIcon(feat.icon));
          const featTitle = document.createElement("span");
          featTitle.textContent = feat.title;
          head.appendChild(featTitle);

          const detail = document.createElement("p");
          detail.className = "mini-feature-detail";
          detail.textContent = feat.detail;

          item.append(head, detail);
          grid.appendChild(item);
        });
        mainBlock.appendChild(grid);
      } else if (Array.isArray(project.checklist)) {
        const ul = document.createElement("ul");
        ul.className = "feature-checklist";
        project.checklist.forEach((line, cIdx) => {
          const li = document.createElement("li");
          li.className = `checklist-item reveal${animateImmediately ? " is-visible" : ""}`;
          li.style.setProperty("--reveal-delay", `${(cIdx + 1) * 65}ms`);

          const dot = document.createElement("span");
          dot.className = "checklist-dot";
          dot.textContent = "✓";

          const text = document.createElement("span");
          text.textContent = line;

          li.append(dot, text);
          ul.appendChild(li);
        });
        mainBlock.appendChild(ul);
      }

      const footer = document.createElement("div");
      footer.className = "showcase-footer";

      const tagList = document.createElement("div");
      tagList.className = "tag-list";
      (project.tags || []).forEach((tagText) => {
        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = tagText;
        tagList.appendChild(tag);
      });
      footer.appendChild(tagList);

      if (Array.isArray(project.links) && project.links.length > 0) {
        project.links.forEach((linkObj) => {
          const link = document.createElement("a");
          link.className = "project-link";
          link.href = linkObj.url;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.appendChild(createSvgIcon(linkObj.icon));
          const lbl = document.createElement("span");
          lbl.textContent = linkObj.label;
          link.appendChild(lbl);
          footer.appendChild(link);
        });
      }

      body.append(mainBlock, footer);

      const visual = document.createElement("div");
      visual.className = "showcase-visual";

      const hud = document.createElement("div");
      hud.className = "visual-hud-pill";
      hud.textContent = project.visualTag || "PROJECT";
      const subHud = document.createElement("span");
      subHud.textContent = project.visualSubTag || "";
      hud.appendChild(subHud);

      const artwork =
        project.visualType === "echostep" ? createEchoStepArtwork() : createCampusEventArtwork();

      const caption = document.createElement("div");
      caption.className = "visual-caption-pill";
      caption.textContent =
        project.visualType === "echostep"
          ? "10s Ghost Replay Active"
          : "IITR Club Discovery & Digital Pass";

      visual.append(hud, artwork, caption);
      card.append(body, visual);
      projectsGrid.appendChild(card);
    });

    attachCardSpotlight();
  }

  if (filterBar && Array.isArray(profile.projects)) {
    const categories = ["All", ...new Set(profile.projects.map((p) => p.category))];
    filterBar.replaceChildren();
    categories.forEach((category) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-btn${category === activeCategory ? " is-active" : ""}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(category === activeCategory));
      btn.textContent = category;
      btn.addEventListener("click", () => {
        activeCategory = category;
        filterBar.querySelectorAll(".filter-btn").forEach((el) => {
          const isMatch = el.textContent === category;
          el.classList.toggle("is-active", isMatch);
          el.setAttribute("aria-selected", String(isMatch));
        });
        renderProjects(true);
      });
      filterBar.appendChild(btn);
    });
    renderProjects(false);
  }

  // Achievements
  const achievementsGrid = document.getElementById("achievements-grid");
  if (achievementsGrid && Array.isArray(profile.achievements)) {
    achievementsGrid.replaceChildren();
    profile.achievements.forEach((item, idx) => {
      const card = document.createElement("article");
      card.className = "surface-card achievement-card reveal";
      card.style.setProperty("--reveal-delay", `${idx * 75}ms`);

      const metric = document.createElement("span");
      metric.className = "achievement-metric";
      metric.textContent = item.metric;

      const title = document.createElement("h3");
      title.className = "achievement-title";
      title.textContent = item.title;

      const detail = document.createElement("p");
      detail.className = "achievement-detail";
      detail.textContent = item.detail;

      card.append(metric, title, detail);
      achievementsGrid.appendChild(card);
    });
  }

  // Stack
  const stackGrid = document.getElementById("stack-grid");
  if (stackGrid && Array.isArray(profile.stack)) {
    stackGrid.replaceChildren();
    profile.stack.forEach((group, idx) => {
      const card = document.createElement("div");
      card.className = "surface-card stack-card reveal";
      card.style.setProperty("--reveal-delay", `${idx * 85}ms`);

      const title = document.createElement("h3");
      title.className = "stack-group";
      title.textContent = group.group;

      const items = document.createElement("div");
      items.className = "stack-items";
      (group.items || []).forEach((itemName) => {
        const pill = document.createElement("span");
        pill.className = "stack-pill";
        pill.textContent = itemName;
        items.appendChild(pill);
      });

      card.append(title, items);
      stackGrid.appendChild(card);
    });
  }

  // Competitive Programming & Coding Profile Cards
  const codingProfilesGrid = document.getElementById("coding-profiles-grid");
  if (codingProfilesGrid && Array.isArray(profile.codingProfiles)) {
    codingProfilesGrid.replaceChildren();
    profile.codingProfiles.forEach((cp, idx) => {
      const card = document.createElement("a");
      card.className = "surface-card profile-card reveal";
      card.style.setProperty("--reveal-delay", `${idx * 85}ms`);
      card.href = cp.url;
      card.target = "_blank";
      card.rel = "noopener noreferrer";

      const top = document.createElement("div");
      top.className = "profile-card-top";
      const platform = document.createElement("span");
      platform.className = "profile-platform";
      platform.textContent = cp.platform;

      const handle = document.createElement("span");
      handle.className = "profile-handle";
      handle.textContent = `@${cp.handle} ↗`;
      top.append(platform, handle);

      const note = document.createElement("p");
      note.className = "profile-note";
      note.textContent = cp.note;

      card.append(top, note);
      codingProfilesGrid.appendChild(card);
    });
  }

  // Education Timeline
  const educationList = document.getElementById("education-list");
  if (educationList && Array.isArray(profile.education)) {
    educationList.replaceChildren();
    profile.education.forEach((entry, idx) => {
      const item = document.createElement("article");
      item.className = "surface-card timeline-item reveal";
      item.style.setProperty("--reveal-delay", `${idx * 90}ms`);

      const period = document.createElement("div");
      period.className = "timeline-period";
      period.textContent = entry.period;

      const body = document.createElement("div");
      const degree = document.createElement("h3");
      degree.className = "timeline-role";
      degree.textContent = entry.degree;

      const institution = document.createElement("p");
      institution.className = "timeline-company";
      institution.textContent = entry.institution;

      const summary = document.createElement("p");
      summary.className = "timeline-summary";
      summary.textContent = entry.summary;

      body.append(degree, institution, summary);
      item.append(period, body);
      educationList.appendChild(item);
    });
  }

  // Contact
  const contactEmail = profile.contact?.email || "Hpaatelmehil1234@gmail.com";
  if (profile.contact) {
    setText("contact-heading", profile.contact.heading);
    setText("contact-subtext", profile.contact.subtext);
    const emailLink = document.getElementById("contact-email-link");
    if (emailLink) {
      emailLink.textContent = contactEmail;
      emailLink.href = `mailto:${contactEmail}`;
    }
    const phoneLink = document.getElementById("contact-phone");
    if (phoneLink && profile.contact.phone) {
      phoneLink.textContent = profile.contact.phone;
      phoneLink.href = `tel:${profile.contact.phone.replace(/\s+/g, "")}`;
    }
    setText("contact-address", profile.contact.address);
  }

  // Toast helper
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2800);
  }

  // Copy email button
  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(contactEmail);
        showToast("Email copied to clipboard.");
      } catch {
        showToast(`Email: ${contactEmail}`);
      }
    });
  }

  // Contact form -> opens prefilled mailto
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("sender-name")?.value.trim() || "";
      const subject = document.getElementById("sender-subject")?.value.trim() || "Hello";
      const message = document.getElementById("sender-message")?.value.trim() || "";
      const body = `Hi ${profile.name},\n\n${message}\n\n— ${name}`;
      const mailtoUrl = `mailto:${encodeURIComponent(contactEmail)}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoUrl;
      showToast("Opening your email client...");
    });
  }

  // Mobile drawer
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  if (menuToggle && mobileDrawer) {
    function setDrawerOpen(open) {
      mobileDrawer.hidden = !open;
      menuToggle.setAttribute("aria-expanded", String(open));
    }

    menuToggle.addEventListener("click", () => {
      setDrawerOpen(mobileDrawer.hidden);
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileDrawer.hidden) {
        setDrawerOpen(false);
      }
    });
  }

  // Card hover spotlight
  function attachCardSpotlight() {
    document.querySelectorAll(".surface-card").forEach((card) => {
      if (card.dataset.spotlightBound === "true") return;
      card.dataset.spotlightBound = "true";
      card.addEventListener("mousemove", (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
      });
    });
  }
  attachCardSpotlight();

  // Scroll reveal across all sections and sub-sections
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Slowly Rotating Gargantua-Style Black Hole Background
  initBlackHoleCanvas();

  function initBlackHoleCanvas() {
    const canvas = document.getElementById("blackhole-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let pointerX = 0;
    let pointerY = 0;

    const stars = Array.from({ length: 130 }, (_, i) => ({
      x: Math.abs((Math.sin(i * 12.9898) * 43758.5453) % 1),
      y: Math.abs((Math.sin(i * 78.233) * 24634.6345) % 1),
      size: 0.6 + (i % 4) * 0.4,
      alpha: 0.18 + (i % 5) * 0.1,
      twinkleSpeed: 0.4 + (i % 7) * 0.18,
    }));

    const filaments = Array.from({ length: 78 }, (_, i) => {
      const layer = i % 3;
      return {
        angle: (i / 78) * Math.PI * 2 + (i % 5) * 0.13,
        speed: (layer === 0 ? 0.12 : layer === 1 ? 0.08 : 0.05) * (0.85 + (i % 4) * 0.12),
        radiusFactor: 1.15 + layer * 0.38 + ((i * 7) % 11) * 0.06,
        span: 0.45 + (i % 6) * 0.18,
        thickness: 1 + (i % 3) * 1.1,
        hue:
          i % 3 === 0
            ? "rgba(216, 180, 254,"
            : i % 3 === 1
            ? "rgba(139, 92, 246,"
            : "rgba(96, 165, 250,",
        alpha: 0.16 + (i % 5) * 0.06,
        kind: i % 4 === 0 ? "disk" : "halo",
      };
    });

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    window.addEventListener("resize", resize);
    window.addEventListener(
      "mousemove",
      (e) => {
        pointerX = (e.clientX / Math.max(1, width) - 0.5) * 18;
        pointerY = (e.clientY / Math.max(1, height) - 0.5) * 14;
      },
      { passive: true }
    );
    resize();

    function drawFrame(timeSec) {
      ctx.clearRect(0, 0, width, height);

      stars.forEach((star, idx) => {
        const sx = star.x * width;
        const sy = star.y * height;
        const twinkle = 0.65 + 0.35 * Math.sin(timeSec * star.twinkleSpeed + idx);
        ctx.fillStyle = `rgba(226, 232, 255, ${(star.alpha * twinkle).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, star.size, 0, Math.PI * 2);
        ctx.fill();
      });

      const scrollShift = Math.min(window.scrollY * 0.08, 90);
      const isCompact = width < 768;
      const cx = (isCompact ? width * 0.5 : width * 0.54) + pointerX * 0.5;
      const cy = (isCompact ? height * 0.36 : height * 0.45) - scrollShift + pointerY * 0.5;
      const coreRadius = Math.max(54, Math.min(width, height) * (isCompact ? 0.12 : 0.115));

      ctx.save();
      ctx.translate(cx, cy);

      const outerAura = ctx.createRadialGradient(0, 0, coreRadius * 0.9, 0, 0, coreRadius * 4.4);
      outerAura.addColorStop(0, "rgba(167, 139, 250, 0.38)");
      outerAura.addColorStop(0.28, "rgba(124, 58, 237, 0.24)");
      outerAura.addColorStop(0.55, "rgba(79, 70, 229, 0.1)");
      outerAura.addColorStop(1, "rgba(5, 5, 10, 0)");
      ctx.fillStyle = outerAura;
      ctx.beginPath();
      ctx.arc(0, 0, coreRadius * 4.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.rotate(Math.sin(timeSec * 0.08) * 0.025);
      const diskWidth = coreRadius * 5.6;
      const diskHeight = coreRadius * 0.42;

      const diskGrad = ctx.createRadialGradient(0, 0, coreRadius * 0.85, 0, 0, diskWidth);
      diskGrad.addColorStop(0, "rgba(245, 243, 255, 0.72)");
      diskGrad.addColorStop(0.2, "rgba(196, 181, 253, 0.46)");
      diskGrad.addColorStop(0.45, "rgba(139, 92, 246, 0.22)");
      diskGrad.addColorStop(0.75, "rgba(79, 70, 229, 0.06)");
      diskGrad.addColorStop(1, "rgba(5, 5, 10, 0)");

      ctx.save();
      ctx.scale(1, diskHeight / diskWidth);
      ctx.fillStyle = diskGrad;
      ctx.beginPath();
      ctx.arc(0, 0, diskWidth, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      const streakGrad = ctx.createLinearGradient(-diskWidth * 0.85, 0, diskWidth * 0.85, 0);
      streakGrad.addColorStop(0, "rgba(99, 102, 241, 0)");
      streakGrad.addColorStop(0.25, "rgba(139, 92, 246, 0.28)");
      streakGrad.addColorStop(0.42, "rgba(233, 213, 255, 0.65)");
      streakGrad.addColorStop(0.58, "rgba(233, 213, 255, 0.65)");
      streakGrad.addColorStop(0.75, "rgba(139, 92, 246, 0.28)");
      streakGrad.addColorStop(1, "rgba(99, 102, 241, 0)");
      ctx.fillStyle = streakGrad;
      ctx.fillRect(-diskWidth * 0.85, -coreRadius * 0.045, diskWidth * 1.7, coreRadius * 0.09);
      ctx.restore();

      ctx.save();
      ctx.globalCompositeOperation = "screen";

      filaments.forEach((f) => {
        const theta = f.angle + timeSec * f.speed;
        const r = coreRadius * f.radiusFactor;
        ctx.strokeStyle = `${f.hue} ${f.alpha})`;
        ctx.lineWidth = f.thickness;
        ctx.lineCap = "round";

        if (f.kind === "disk") {
          ctx.save();
          ctx.scale(1.9, 0.22);
          ctx.beginPath();
          ctx.arc(0, 0, r * 1.15, theta, theta + f.span);
          ctx.stroke();
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, r, theta, theta + f.span);
          ctx.stroke();
        }
      });

      for (let ring = 0; ring < 3; ring++) {
        const r = coreRadius * (1.14 + ring * 0.14);
        const rot = timeSec * (0.06 - ring * 0.014);
        ctx.save();
        ctx.rotate(rot);
        const arcGrad = ctx.createLinearGradient(-r, -r, r, r);
        arcGrad.addColorStop(0, "rgba(243, 232, 255, 0.55)");
        arcGrad.addColorStop(0.45, "rgba(167, 139, 250, 0.35)");
        arcGrad.addColorStop(0.75, "rgba(96, 165, 250, 0.22)");
        arcGrad.addColorStop(1, "rgba(243, 232, 255, 0.52)");
        ctx.strokeStyle = arcGrad;
        ctx.lineWidth = (3.4 - ring * 0.9) * (coreRadius / 90);
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();

      ctx.fillStyle = "#020205";
      ctx.beginPath();
      ctx.arc(0, 0, coreRadius * 0.96, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(237, 233, 254, 0.78)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, coreRadius * 0.97, 0, Math.PI * 2);
      ctx.stroke();

      const frontSheen = ctx.createLinearGradient(-coreRadius * 1.8, 0, coreRadius * 1.8, 0);
      frontSheen.addColorStop(0, "rgba(139, 92, 246, 0)");
      frontSheen.addColorStop(0.32, "rgba(216, 180, 254, 0.55)");
      frontSheen.addColorStop(0.5, "rgba(255, 255, 255, 0.85)");
      frontSheen.addColorStop(0.68, "rgba(216, 180, 254, 0.55)");
      frontSheen.addColorStop(1, "rgba(139, 92, 246, 0)");
      ctx.fillStyle = frontSheen;
      ctx.fillRect(-coreRadius * 1.8, -1.2, coreRadius * 3.6, 2.4);

      ctx.restore();
    }

    if (prefersReducedMotion) {
      drawFrame(0);
      return;
    }

    function loop(nowMs) {
      drawFrame(nowMs * 0.001);
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }
})();
