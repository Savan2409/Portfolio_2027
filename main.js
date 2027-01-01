(() => {
  const content = window.portfolioContent;
  if (!content) return;

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]));

  function setText(selector, value) {
    const element = $(selector);
    if (element && value != null) element.textContent = value;
  }

  function fillPersonal() {
    const { personal } = content;
    document.title = `${personal.name} — ${personal.designation}`;
    setText("#nav-name", personal.name);
    setText("#footer-name", personal.name);
    setText("#copyright-name", personal.name);
    setText("#availability", personal.availability);
    const title = $("#hero-title");
    const headline = (personal.introduction || "Designing digital experiences that make sense.").trim().replace(/[.!?]+$/, "");
    const words = headline.split(/\s+/);
    const finalWords = words.splice(-3).join(" ");
    title.innerHTML = `${escapeHTML(words.join(" "))} <span>${escapeHTML(finalWords)}<span class="lime-period">.</span></span>`;
    setText("#hero-intro", personal.bio);
    setText("#designation", personal.designation);
    setText("#location", personal.location);
    setText("#experience-meta", personal.experience);
    const portrait = $("#portrait-image");
    const fallback = $("#portrait-fallback");
    portrait.alt = personal.profileAlt || `Placeholder portrait for ${personal.name}`;
    portrait.src = personal.profileImage || "";
    const showFallback = () => {
      portrait.hidden = true;
      fallback.classList.add("is-visible");
    };
    portrait.addEventListener("error", showFallback, { once: true });
    if (!personal.profileImage) showFallback();
  }

  function renderAbout() {
    const about = content.about;
    setText("#about-title", about.heading);
    setText("#about-paragraph-1", about.paragraphs[0] || "");
    setText("#about-paragraph-2", about.paragraphs[1] || "");
    $("#stats-grid").innerHTML = about.statistics.map((stat, index) => `
      <div class="stat-item"><span class="stat-index">0${index + 1}</span><strong>${escapeHTML(stat.value)}</strong><span>${escapeHTML(stat.label)}</span></div>
    `).join("");
  }

  function renderMarquees() {
    const groups = content.capabilities;
    $$(".marquee-track").forEach((track, index) => {
      const markup = (groups[index] || []).map((label) => `<span>${escapeHTML(label).toUpperCase()} <i aria-hidden="true">✳</i></span>`).join("");
      $$(".marquee-group", track).forEach((group) => { group.innerHTML = markup; });
    });
  }

  function projectArt(project) {
    const shared = `<div class="mock-top"><span class="mock-brand">${escapeHTML(project.name)}</span><span class="mock-avatar">S</span></div>`;
    if (project.art === "pexo") {
      return `<div class="mockup mock-phone"><div class="phone-speaker"></div>${shared}<div class="phone-greeting">Good morning, Savan</div><div class="balance-card"><span>MY BALANCE</span><strong>₹ 48,250</strong><small>↗ 8.2% this month</small><div class="balance-chart"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div><div class="mock-row-title"><b>Recent activity</b><span>See all</span></div><div class="transaction"><i>↙</i><span>Groceries<small>Today, 10:42 AM</small></span><b>− ₹840</b></div><div class="transaction"><i>↗</i><span>Salary<small>Yesterday</small></span><b>+ ₹52,000</b></div><div class="phone-nav"><i>⌂</i><i>◷</i><i>▤</i><i>◎</i></div></div>`;
    }
    if (project.art === "logistics") {
      return `<div class="mockup mock-dashboard logistics-art"><aside class="mock-sidebar"><b>e.</b><i>▦</i><i>⌖</i><i>◷</i><i>▤</i><i>⚙</i></aside><div class="mock-main">${shared}<div class="mock-heading"><span>Operations overview</span><small>MON, 18 NOV 2026</small></div><div class="metric-row"><div><small>Active deliveries</small><b>128</b><i>+12.4%</i></div><div><small>Fleet on route</small><b>42</b><i>+4.8%</i></div><div><small>On-time rate</small><b>96.8%</b><i>+2.1%</i></div></div><div class="route-card"><div class="route-heading"><b>Live fleet activity</b><span>↗ View map</span></div><div class="route-map"><div class="map-road road-one"></div><div class="map-road road-two"></div><div class="map-road road-three"></div><i class="map-pin pin-one">●</i><i class="map-pin pin-two">●</i><i class="map-pin pin-three">●</i><span>AHMEDABAD</span><span>SURAT</span></div></div><div class="mock-table"><span>ORDER</span><span>DRIVER</span><span>STATUS</span><b>#EC-1042</b><b>Arjun Patel</b><em>In transit</em><b>#EC-1043</b><b>Maya Shah</b><em>Loading</em></div></div></div>`;
    }
    if (project.art === "builder") {
      return `<div class="mockup mock-dashboard builder-art"><aside class="mock-sidebar"><b>mb.</b><i>▦</i><i>▥</i><i>✓</i><i>▧</i><i>⚙</i></aside><div class="mock-main">${shared}<div class="mock-heading"><span>Project overview</span><small>ALL PROJECTS⌄</small></div><div class="builder-welcome"><small>GOOD MORNING, SAVAN</small><b>Here's your week at a glance.</b></div><div class="metric-row"><div><small>Active projects</small><b>08</b><i>Across 3 locations</i></div><div><small>Tasks this week</small><b>24</b><i>18 completed</i></div></div><div class="timeline-widget"><div class="route-heading"><b>Project timeline</b><span>View schedule</span></div><div class="gantt-row"><span>Oak Street</span><i class="gantt-bar bar-a"></i><small>72%</small></div><div class="gantt-row"><span>Westfield</span><i class="gantt-bar bar-b"></i><small>45%</small></div><div class="gantt-row"><span>Riverside</span><i class="gantt-bar bar-c"></i><small>28%</small></div></div><div class="project-foot"><span>Upcoming inspections</span><b>● 2 this week</b></div></div></div>`;
    }
    return `<div class="mockup mock-dashboard upvoit-art"><aside class="mock-sidebar"><b>u.</b><i>▦</i><i>▣</i><i>◷</i><i>▧</i><i>⚙</i></aside><div class="mock-main">${shared}<div class="mock-heading"><span>Good morning, Savan</span><small>MON, NOV 18</small></div><div class="schedule-banner"><div><small>YOUR DAY, AT A GLANCE</small><b>3 jobs scheduled</b><span>One quote needs your approval</span></div><i>↗</i></div><div class="route-heading"><b>Today's schedule</b><span>Full calendar</span></div><div class="schedule-item"><i>09:30</i><span><b>Kitchen tap repair</b><small>Priya M. · Residential</small></span><em>Confirmed</em></div><div class="schedule-item"><i>11:45</i><span><b>Annual boiler service</b><small>Northside Offices · Commercial</small></span><em class="pending">En route</em></div><div class="schedule-item"><i>14:00</i><span><b>Site inspection</b><small>Westfield · Follow-up</small></span><em>Upcoming</em></div><div class="schedule-footer"><span>Weekly revenue</span><b>$4,860 <i>+6.4%</i></b></div></div></div>`;
  }

  function renderProjects() {
    const categories = ["All", "Mobile", "Web", "Case Studies"];
    const filters = $("#project-filters");
    const grid = $("#project-grid");
    let selected = "All";
    filters.innerHTML = categories.map((category, index) => `<button type="button" class="filter-button${index === 0 ? " is-active" : ""}" data-filter="${escapeHTML(category)}" aria-pressed="${index === 0}">${escapeHTML(category)}<span>${String(category === "All" ? content.projects.length : content.projects.filter((project) => project.category === category).length).padStart(2, "0")}</span></button>`).join("");

    function update() {
      const visible = selected === "All" ? content.projects : content.projects.filter((project) => project.category === selected);
      grid.innerHTML = visible.map((project, index) => `
        <article class="project-card reveal" style="--card-delay:${index * 70}ms">
          <button class="project-open" type="button" data-project-id="${escapeHTML(project.id)}" aria-label="View sample case study: ${escapeHTML(project.name)}">
            <div class="project-art art-${escapeHTML(project.art)}" aria-hidden="true">${projectArt(project)}<span class="art-corner">SAMPLE&nbsp; / &nbsp;0${index + 1}</span></div>
            <div class="project-card-copy"><div class="project-type"><span>${escapeHTML(project.type)}</span><span>0${index + 1}</span></div><div class="project-title-row"><h3>${escapeHTML(project.name)}</h3><span class="project-arrow" aria-hidden="true">↗</span></div><p>${escapeHTML(project.description)}</p><div class="tag-row">${project.tags.map((tag) => `<span>${escapeHTML(tag)}</span>`).join("")}</div></div>
          </button>
        </article>`).join("");
      filters.setAttribute("aria-label", `Filter projects by category. Showing ${visible.length} projects.`);
      attachReveals();
      $$("[data-project-id]", grid).forEach((button) => button.addEventListener("click", () => openProject(button.dataset.projectId)));
    }
    filters.addEventListener("click", (event) => {
      const button = event.target.closest("[data-filter]");
      if (!button) return;
      selected = button.dataset.filter;
      $$("[data-filter]", filters).forEach((filter) => {
        const active = filter === button;
        filter.classList.toggle("is-active", active);
        filter.setAttribute("aria-pressed", String(active));
      });
      update();
    });
    update();
  }

  function openProject(id) {
    const project = content.projects.find((item) => item.id === id);
    if (!project) return;
    setText("#dialog-type", `${project.type} · ${project.category}`);
    setText("#dialog-title", project.name);
    setText("#dialog-overview", project.overview);
    setText("#dialog-challenge", project.challenge);
    setText("#dialog-approach", project.approach);
    setText("#dialog-outcome", project.outcome);
    $("#dialog-tags").innerHTML = project.tags.map((tag) => `<span>${escapeHTML(tag)}</span>`).join("");
    $("#project-dialog").showModal();
  }

  function renderExperience() {
    $("#experience-list").innerHTML = content.experiences.map((item, index) => `
      <details class="timeline-item reveal" ${index === 0 ? "open" : ""}>
        <summary><span class="timeline-marker" aria-hidden="true"></span><span class="timeline-index">0${index + 1}</span><span class="timeline-company"><b>${escapeHTML(item.company)}</b><span>${escapeHTML(item.role)}</span></span><span class="timeline-duration">${escapeHTML(item.duration)}</span><span class="timeline-chevron" aria-hidden="true">+</span></summary>
        <div class="timeline-description"><p>${escapeHTML(item.description)}</p><span>PLACEHOLDER EXPERIENCE ENTRY</span></div>
      </details>`).join("");
  }

  function renderArticles() {
    $("#article-grid").innerHTML = content.articles.map((article, index) => {
      const linkStart = article.href ? `<a class="article-card article-link reveal" href="${escapeHTML(article.href)}" target="_blank" rel="noopener noreferrer" aria-label="Read ${escapeHTML(article.title)}">` : `<article class="article-card reveal" aria-label="Sample article: ${escapeHTML(article.title)}">`;
      const linkEnd = article.href ? "</a>" : "</article>";
      return `${linkStart}<div class="article-art article-art-${escapeHTML(article.art)}" aria-hidden="true"><span class="article-art-index">0${index + 1}</span><div class="article-art-shape"><i></i><i></i><i></i></div><span class="article-art-word">${article.art === "scroll" ? "FLOW" : article.art === "ai" ? "HUMAN<br>+<br>AI" : "MAKE<br>SPACE"}</span><span class="article-art-category">${escapeHTML(article.category)}</span></div><div class="article-card-copy"><div class="article-meta"><span>${escapeHTML(article.category)}</span><span>${escapeHTML(article.time)}</span></div><h3>${escapeHTML(article.title)}</h3><p>${escapeHTML(article.description)}</p><span class="article-read">${article.href ? "Read article" : "Sample topic · link to be added"} <span aria-hidden="true">${article.href ? "↗" : "—"}</span></span></div>${linkEnd}`;
    }).join("");
    const medium = content.contact.socials.find((social) => social.label === "Medium");
    const mediumLink = $("#medium-link");
    if (medium?.href) {
      mediumLink.href = medium.href;
      mediumLink.target = "_blank";
      mediumLink.rel = "noopener noreferrer";
      mediumLink.removeAttribute("aria-disabled");
      $("small", mediumLink).hidden = true;
    } else {
      mediumLink.addEventListener("click", (event) => event.preventDefault());
      mediumLink.setAttribute("aria-disabled", "true");
    }
  }

  function setContact() {
    const email = content.contact.email.trim();
    const phone = content.contact.phone.trim();
    const emailCta = $("#email-cta");
    const phoneCta = $("#phone-cta");
    const contactNote = $("#contact-note");
    if (email) {
      emailCta.href = `mailto:${email}`;
      emailCta.classList.remove("is-unavailable");
    } else {
      emailCta.removeAttribute("href");
      emailCta.classList.add("is-unavailable");
      emailCta.setAttribute("aria-label", "Drop me an email — add your email address in content.js first");
    }
    if (phone) {
      phoneCta.href = `tel:${phone.replace(/[^+\d]/g, "")}`;
      phoneCta.classList.remove("is-unavailable");
    } else {
      phoneCta.removeAttribute("href");
      phoneCta.classList.add("is-unavailable");
      phoneCta.setAttribute("aria-label", "Let's have a call — add your phone number in content.js first");
    }
    contactNote.hidden = Boolean(email && phone);
    const socials = $("#social-links");
    socials.innerHTML = content.contact.socials.map((social) => social.href
      ? `<a href="${escapeHTML(social.href)}" target="_blank" rel="noopener noreferrer">${escapeHTML(social.label)} <span aria-hidden="true">↗</span></a>`
      : `<span class="social-placeholder" aria-label="${escapeHTML(social.label)} profile link not added">${escapeHTML(social.label)} <small>ADD LINK</small></span>`).join("");
  }

  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const toggle = $("#theme-toggle");
    const dark = theme === "dark";
    toggle.setAttribute("aria-pressed", String(dark));
    toggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    $("meta[name='theme-color']").content = dark ? "#101713" : "#ffffff";
    try { localStorage.setItem("savan-portfolio-theme", theme); } catch { /* Keep theme usable when storage is disabled. */ }
  }

  function initTheme() {
    let stored = "light";
    try { stored = localStorage.getItem("savan-portfolio-theme") || "light"; } catch { /* First visit stays light. */ }
    setTheme(stored === "dark" ? "dark" : "light");
    $("#theme-toggle").addEventListener("click", () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));
  }

  function initNavigation() {
    const shell = $("#nav-shell");
    const menuButton = $("#menu-toggle");
    const mobileNav = $("#mobile-nav");
    const updateScroll = () => shell.classList.toggle("is-scrolled", window.scrollY > 26);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    menuButton.addEventListener("click", () => {
      const expanded = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!expanded));
      menuButton.setAttribute("aria-label", expanded ? "Open navigation menu" : "Close navigation menu");
      mobileNav.hidden = expanded;
      shell.classList.toggle("menu-open", !expanded);
    });
    $$("a", mobileNav).forEach((link) => link.addEventListener("click", () => {
      mobileNav.hidden = true;
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation menu");
      shell.classList.remove("menu-open");
    }));

    const sections = ["work", "about", "experience", "articles", "contact"].map((id) => document.getElementById(id));
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          $$(".desktop-nav a").forEach((link) => {
            if (link.hash === `#${id}`) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
          });
        });
      }, { rootMargin: "-38% 0px -52% 0px" });
      sections.forEach((section) => section && observer.observe(section));
    }
  }

  function attachReveals() {
    const items = $$(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries, instance) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          instance.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    items.forEach((item) => observer.observe(item));
  }

  function initInteractions() {
    const dialog = $("#project-dialog");
    $("[data-dialog-close]").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
    const heroArt = $("#hero-art");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!reducedMotion.matches) {
      heroArt.addEventListener("pointermove", (event) => {
        if (event.pointerType === "touch") return;
        const rect = heroArt.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        heroArt.style.setProperty("--pointer-x", `${x * 9}px`);
        heroArt.style.setProperty("--pointer-y", `${y * 9}px`);
      });
      heroArt.addEventListener("pointerleave", () => {
        heroArt.style.setProperty("--pointer-x", "0px");
        heroArt.style.setProperty("--pointer-y", "0px");
      });
    }
    const year = new Date().getFullYear();
    setText("#current-year", String(year));
    attachReveals();
  }

  fillPersonal();
  renderAbout();
  renderMarquees();
  renderProjects();
  renderExperience();
  renderArticles();
  setContact();
  initTheme();
  initNavigation();
  initInteractions();
})();
