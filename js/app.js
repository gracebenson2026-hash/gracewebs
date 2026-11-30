/**
 * Grace Web — Interactive Application Logic
 * Brand: Grace Web | Email: graceadex68@gmail.com | WhatsApp: +447533979613
 */

(function () {
  "use strict";

  const BRAND_EMAIL = "graceadex68@gmail.com";
  const WHATSAPP_NUMBER = "447533979613";
  const STORAGE_KEY = "grace_web_quote_state_v1";

  const SERVICES = [
    {
      id: "starter-site",
      name: "1-Page Starter Website",
      price: 100,
      desc: "Custom responsive 1-page website, modern UI, WhatsApp/Email form & launch setup."
    },
    {
      id: "extra-pages",
      name: "3-Page Website Expansion",
      price: 120,
      desc: "Expand into a full 3-page site (Home, Services, Work) with custom navigation."
    },
    {
      id: "email-marketing",
      name: "Email Marketing & Automation",
      price: 75,
      desc: "Welcome & nurture sequences, branded email templates & list segmentation."
    },
    {
      id: "booking-setup",
      name: "Online Booking System Setup",
      price: 80,
      desc: "Calendar sync, paid appointment checkout (£5+ slots) & automated reminders."
    },
    {
      id: "brand-logo",
      name: "Custom Brand Logo & Kit",
      price: 45,
      desc: "Bespoke vector SVG logo, favicon, colour system & social media icon kit."
    },
    {
      id: "seo-speed",
      name: "SEO, Speed & Analytics Pack",
      price: 40,
      desc: "On-page SEO setup, Google Analytics integration & mobile speed tuning."
    }
  ];

  const CONSULTATION_FEE = 5;

  const SAMPLES = {
    aurelia: {
      title: "Aurelia Aesthetics Clinic",
      category: "Website + Booking Setup",
      metric: "+68% Online Bookings in 30 Days",
      summary:
        "Redesigned a clinic presence into a sleek dark-and-white conversion site integrated with a deposit-backed booking calendar and automated SMS/WhatsApp reminders.",
      deliverables: [
        "3-page responsive clinic website with service menu",
        "Automated appointment calendar with £20 booking deposit",
        "Instant WhatsApp confirmation & 24-hour reminder flow"
      ],
      services: ["starter-site", "extra-pages", "booking-setup"]
    },
    velvet: {
      title: "Velvet Roast Coffee UK",
      category: "Email Marketing & Automation",
      metric: "52.4% Avg Open Rate · +£4,200/mo",
      summary:
        "Built a 5-part welcome series, abandoned-cart recovery emails, and monthly subscriber drop campaigns with clean mobile-first HTML templates.",
      deliverables: [
        "5-email automated welcome & first-order discount sequence",
        "Abandoned checkout recovery & win-back triggers",
        "Branded reusable newsletter layout & list segmentation"
      ],
      services: ["email-marketing", "brand-logo"]
    },
    klara: {
      title: "Klara Studio Coaching",
      category: "Paid Consultation Funnel",
      metric: "3.1x Paid Discovery Calls",
      summary:
        "Created a focused 1-page website paired with a £5–£45 paid consultation funnel so prospects pick their service tier, pay upfront, and land straight on Klara's calendar.",
      deliverables: [
        "Conversion-focused 1-page website (starting £100 base)",
        "Paid consultation booking form with email & phone validation",
        "Automated calendar invite + email intake summary"
      ],
      services: ["starter-site", "booking-setup", "email-marketing"]
    },
    northline: {
      title: "Northline Logistics UK",
      category: "3-Page Business Website",
      metric: "1.1s Page Load · 3.4x Quote Leads",
      summary:
        "Engineered a sharp black, white, and royal-blue B2B website featuring an instant quote calculator and direct email/WhatsApp dispatch.",
      deliverables: [
        "Custom 3-page responsive website architecture",
        "Interactive route & service estimator",
        "Technical SEO & Google Analytics conversion tracking"
      ],
      services: ["starter-site", "extra-pages", "seo-speed"]
    },
    apex: {
      title: "Apex Property Advisory",
      category: "1-Page Lead Website",
      metric: "44 Qualified Leads in Week 1",
      summary:
        "Launched a clean 1-page landlord & buyer showcase with custom vector branding, instant viewing booking, and automated lead alerts.",
      deliverables: [
        "1-page starter website with crisp editorial hierarchy",
        "Custom vector monogram logo & brand palette",
        "WhatsApp + email lead routing"
      ],
      services: ["starter-site", "brand-logo"]
    },
    bloom: {
      title: "Bloom Skincare Drops",
      category: "Email Launch + Landing Page",
      metric: "41.8% Click-to-Open Rate",
      summary:
        "Combined a high-speed product drop landing page with VIP waitlist email automation and post-purchase replenishment reminders.",
      deliverables: [
        "Product launch landing page & waitlist capture",
        "3-stage VIP launch & restock email automation",
        "Speed & conversion optimization"
      ],
      services: ["starter-site", "email-marketing", "seo-speed"]
    }
  };

  /* --------------------------------------------------------------------------
     State Persistence
     -------------------------------------------------------------------------- */
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.selectedServices)) {
          return {
            selectedServices: parsed.selectedServices,
            includeConsultation: Boolean(parsed.includeConsultation)
          };
        }
      }
    } catch (_) {
      // Ignore storage errors in private mode
    }
    return {
      selectedServices: ["starter-site"],
      includeConsultation: true
    };
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore storage errors
    }
  }

  let quoteState = loadState();

  /* --------------------------------------------------------------------------
     Mobile Navigation
     -------------------------------------------------------------------------- */
  function initNavigation() {
    const toggleBtn = document.getElementById("mobile-menu-toggle");
    const navLinks = document.getElementById("primary-nav");
    if (toggleBtn && navLinks) {
      toggleBtn.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("mobile-open");
        toggleBtn.setAttribute("aria-expanded", String(isOpen));
      });
    }
  }

  /* --------------------------------------------------------------------------
     Scroll Reveal Animations
     -------------------------------------------------------------------------- */
  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    items.forEach((el) => observer.observe(el));
  }

  /* --------------------------------------------------------------------------
     Hero Browser-Icon Live Video Engine (Canvas + HTML5 Video Stream)
     -------------------------------------------------------------------------- */
  function initHeroBrowserVideo() {
    const canvas = document.getElementById("hero-video-canvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const videoEl = document.getElementById("hero-video-el");
    const playBtn = document.getElementById("hero-video-play");
    const progressFill = document.getElementById("hero-video-progress");
    const sceneLabel = document.getElementById("hero-video-scene-label");
    const urlLabel = document.getElementById("browser-url-text");
    const tabBtns = document.querySelectorAll("[data-video-scene]");

    const scenes = [
      {
        name: "01 · Website Design (From £100)",
        url: "https://graceweb.co.uk/web-build"
      },
      {
        name: "02 · Email Marketing Flows",
        url: "https://graceweb.co.uk/email-automation"
      },
      {
        name: "03 · Booking & £5 Consult Setup",
        url: "https://graceweb.co.uk/booking-system"
      }
    ];

    let currentScene = 0;
    let isPlaying = true;
    let elapsed = 0;
    const SCENE_DURATION = 5500;
    let lastTs = performance.now();

    function resizeCanvas() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(560, Math.round(rect.width * dpr));
      const h = Math.max(350, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    }

    function roundRect(x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    }

    function updateSceneUI() {
      tabBtns.forEach((btn, idx) => {
        btn.classList.toggle("active", idx === currentScene);
      });
      if (sceneLabel) sceneLabel.textContent = scenes[currentScene].name;
      if (urlLabel) urlLabel.textContent = scenes[currentScene].url;
    }

    function drawBackground(w, h, t) {
      ctx.fillStyle = "#080b12";
      ctx.fillRect(0, 0, w, h);

      // Subtle animated grid
      ctx.strokeStyle = "rgba(255,255,255,0.04)";
      ctx.lineWidth = 1;
      const step = Math.round(w / 14);
      for (let x = 0; x < w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Soft blue ambient glow
      const gx = w * (0.72 + Math.sin(t * 0.8) * 0.08);
      const gy = h * (0.28 + Math.cos(t * 0.6) * 0.08);
      const grad = ctx.createRadialGradient(gx, gy, 10, gx, gy, w * 0.48);
      grad.addColorStop(0, "rgba(37, 99, 235, 0.28)");
      grad.addColorStop(1, "rgba(37, 99, 235, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
    }

    function drawCursor(x, y, clicking) {
      ctx.save();
      ctx.translate(x, y);
      if (clicking) {
        ctx.beginPath();
        ctx.arc(0, 0, 14, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(96, 165, 250, 0.7)";
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 18);
      ctx.lineTo(5, 14);
      ctx.lineTo(10, 22);
      ctx.lineTo(13, 20);
      ctx.lineTo(8, 12);
      ctx.lineTo(14, 11);
      ctx.closePath();
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.strokeStyle = "#2563eb";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    }

    function drawSceneWeb(w, h, p, t) {
      const pad = w * 0.06;
      const cardW = w - pad * 2;
      const cardH = h - pad * 2;

      // Mini webpage preview inside browser
      roundRect(pad, pad, cardW, cardH, 14);
      ctx.fillStyle = "#0f1522";
      ctx.fill();
      ctx.strokeStyle = "rgba(59, 130, 246, 0.35)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Top mini navbar
      ctx.fillStyle = "#ffffff";
      ctx.font = `700 ${Math.round(w * 0.024)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText("Grace Web Studio", pad + 24, pad + 34);

      roundRect(w - pad - 132, pad + 16, 110, 26, 7);
      ctx.fillStyle = "#2563eb";
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = `600 ${Math.round(w * 0.017)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText("Start From £100", w - pad - 120, pad + 33);

      // Animated left copy block
      const slideIn = Math.min(1, p * 2.2);
      ctx.globalAlpha = slideIn;
      ctx.fillStyle = "#ffffff";
      ctx.font = `700 ${Math.round(w * 0.036)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText("Modern Sites Built", pad + 24, pad + h * 0.27);
      ctx.fillStyle = "#60a5fa";
      ctx.fillText("To Convert Visitors.", pad + 24, pad + h * 0.35);

      ctx.fillStyle = "#94a3b8";
      ctx.font = `500 ${Math.round(w * 0.02)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText("Websites · Email Marketing · Bookings", pad + 24, pad + h * 0.43);

      // White contrast feature strip at bottom
      const boxY = pad + h * 0.52;
      const boxW = (cardW - 64) / 3;
      const labels = [
        { k: "1-Page Site", v: "£100" },
        { k: "Email Flows", v: "+52% Open" },
        { k: "Consultations", v: "£5 Booked" }
      ];
      labels.forEach((item, i) => {
        const bx = pad + 24 + i * (boxW + 10);
        const lift = Math.sin(t * 2.2 + i) * 3;
        roundRect(bx, boxY + lift, boxW, h * 0.24, 10);
        ctx.fillStyle = i === 1 ? "#2563eb" : "#ffffff";
        ctx.fill();

        ctx.fillStyle = i === 1 ? "#dbeafe" : "#475569";
        ctx.font = `600 ${Math.round(w * 0.017)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText(item.k, bx + 14, boxY + lift + 28);

        ctx.fillStyle = i === 1 ? "#ffffff" : "#0b0f19";
        ctx.font = `800 ${Math.round(w * 0.028)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText(item.v, bx + 14, boxY + lift + 58);
      });
      ctx.globalAlpha = 1;

      const cx = w * (0.28 + Math.sin(p * Math.PI * 1.4) * 0.38);
      const cy = h * (0.35 + Math.cos(p * Math.PI) * 0.25);
      drawCursor(cx, cy, Math.sin(p * 12) > 0.7);
    }

    function drawSceneEmail(w, h, p, t) {
      const pad = w * 0.07;
      ctx.fillStyle = "#ffffff";
      ctx.font = `700 ${Math.round(w * 0.028)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText("Automated Email Revenue Pipeline", pad, pad + 18);

      const nodes = [
        { x: w * 0.14, y: h * 0.38, title: "Lead Joins", sub: "Form + WhatsApp" },
        { x: w * 0.42, y: h * 0.38, title: "Welcome Flow", sub: "Sent in 30s" },
        { x: w * 0.71, y: h * 0.38, title: "Booked Client", sub: "54.8% Open Rate" }
      ];

      // Connecting animated pulses
      ctx.strokeStyle = "rgba(59, 130, 246, 0.5)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(nodes[0].x + 120, nodes[0].y + 38);
      ctx.lineTo(nodes[2].x, nodes[2].y + 38);
      ctx.stroke();

      const dotX = nodes[0].x + 120 + ((nodes[2].x - (nodes[0].x + 120)) * ((p * 1.6) % 1));
      ctx.beginPath();
      ctx.arc(dotX, nodes[0].y + 38, 6, 0, Math.PI * 2);
      ctx.fillStyle = "#60a5fa";
      ctx.fill();

      nodes.forEach((n, idx) => {
        const bw = w * 0.22;
        const bh = h * 0.24;
        const bob = Math.sin(t * 2 + idx) * 3;
        roundRect(n.x, n.y + bob, bw, bh, 12);
        ctx.fillStyle = idx === 2 ? "#2563eb" : "#111827";
        ctx.fill();
        ctx.strokeStyle = idx === 2 ? "#93c5fd" : "rgba(255,255,255,0.16)";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.fillStyle = "#ffffff";
        ctx.font = `700 ${Math.round(w * 0.02)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText(n.title, n.x + 16, n.y + bob + 36);

        ctx.fillStyle = idx === 2 ? "#dbeafe" : "#94a3b8";
        ctx.font = `500 ${Math.round(w * 0.016)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText(n.sub, n.x + 16, n.y + bob + 60);
      });

      // Live KPI bar at bottom
      roundRect(pad, h * 0.72, w - pad * 2, h * 0.16, 12);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.fillStyle = "#0b0f19";
      ctx.font = `700 ${Math.round(w * 0.021)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText("Campaign Performance: +41% Clicks · Auto-Sync Active", pad + 20, h * 0.815);
    }

    function drawSceneBooking(w, h, p) {
      const pad = w * 0.07;

      // White calendar card
      roundRect(pad, pad, w * 0.5, h - pad * 2, 14);
      ctx.fillStyle = "#ffffff";
      ctx.fill();

      ctx.fillStyle = "#0b0f19";
      ctx.font = `700 ${Math.round(w * 0.024)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText("Select Consultation Slot", pad + 20, pad + 36);

      ctx.fillStyle = "#2563eb";
      ctx.font = `700 ${Math.round(w * 0.018)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText("1-on-1 Strategy Call · £5.00", pad + 20, pad + 60);

      const slots = ["10:00 AM", "11:30 AM", "02:00 PM", "04:15 PM"];
      const activeIdx = Math.floor(p * 4) % 4;
      slots.forEach((slot, i) => {
        const sy = pad + 84 + i * (h * 0.125);
        roundRect(pad + 20, sy, w * 0.5 - 40, h * 0.098, 8);
        ctx.fillStyle = i === activeIdx ? "#2563eb" : "#f1f5f9";
        ctx.fill();
        ctx.fillStyle = i === activeIdx ? "#ffffff" : "#0b0f19";
        ctx.font = `600 ${Math.round(w * 0.018)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillText(slot + (i === activeIdx ? "  ✓ Selected" : ""), pad + 34, sy + h * 0.062);
      });

      // Right dark live quote card
      const rx = pad + w * 0.54;
      const rw = w - rx - pad;
      roundRect(rx, pad, rw, h - pad * 2, 14);
      ctx.fillStyle = "#111827";
      ctx.fill();
      ctx.strokeStyle = "rgba(59,130,246,0.5)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = "#94a3b8";
      ctx.font = `600 ${Math.round(w * 0.017)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText("LIVE ORDER SUMMARY", rx + 18, pad + 34);

      ctx.fillStyle = "#ffffff";
      ctx.font = `600 ${Math.round(w * 0.018)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText("1-Page Website   £100", rx + 18, pad + 72);
      ctx.fillText("Paid Consult       £5", rx + 18, pad + 100);

      ctx.fillStyle = "#60a5fa";
      ctx.font = `800 ${Math.round(w * 0.035)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText("Total: £105", rx + 18, pad + 150);

      roundRect(rx + 18, h - pad - 56, rw - 36, 38, 9);
      ctx.fillStyle = "#2563eb";
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = `700 ${Math.round(w * 0.018)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillText("Sent to WhatsApp & Email", rx + 28, h - pad - 32);

      drawCursor(pad + w * 0.25, pad + 100 + activeIdx * (h * 0.125), true);
    }

    function renderFrame(now) {
      resizeCanvas();
      const dt = now - lastTs;
      lastTs = now;

      if (isPlaying) {
        elapsed += dt;
        if (elapsed >= SCENE_DURATION) {
          elapsed = 0;
          currentScene = (currentScene + 1) % scenes.length;
          updateSceneUI();
        }
      }

      const progress = Math.min(1, elapsed / SCENE_DURATION);
      if (progressFill) {
        progressFill.style.width = `${Math.round(progress * 100)}%`;
      }

      const w = canvas.width;
      const h = canvas.height;
      const t = now * 0.001;

      drawBackground(w, h, t);
      if (currentScene === 0) drawSceneWeb(w, h, progress, t);
      else if (currentScene === 1) drawSceneEmail(w, h, progress, t);
      else drawSceneBooking(w, h, progress);

      requestAnimationFrame(renderFrame);
    }

    // Attach live canvas stream to <video> if browser supports captureStream
    if (videoEl && typeof canvas.captureStream === "function") {
      try {
        const stream = canvas.captureStream(30);
        videoEl.srcObject = stream;
        videoEl.play().catch(() => {});
      } catch (_) {
        // Canvas remains visible directly
      }
    }

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", function () {
        const idx = Number(btn.getAttribute("data-video-scene"));
        if (!Number.isNaN(idx) && scenes[idx]) {
          currentScene = idx;
          elapsed = 0;
          updateSceneUI();
        }
      });
    });

    if (playBtn) {
      playBtn.addEventListener("click", function () {
        isPlaying = !isPlaying;
        playBtn.textContent = isPlaying ? "Pause Video" : "Play Video";
      });
    }

    updateSceneUI();
    requestAnimationFrame(renderFrame);
  }

  /* --------------------------------------------------------------------------
     Interactive Service Picker, Live Total & Booking Form
     -------------------------------------------------------------------------- */
  function calculateTotal() {
    let total = 0;
    const picked = SERVICES.filter((s) => quoteState.selectedServices.includes(s.id));
    picked.forEach((s) => {
      total += s.price;
    });
    if (quoteState.includeConsultation) {
      total += CONSULTATION_FEE;
    }
    return { picked, total };
  }

  function syncBuilderUI() {
    const { picked, total } = calculateTotal();

    // Service cards
    document.querySelectorAll("[data-service-id]").forEach((card) => {
      const id = card.getAttribute("data-service-id");
      const active = quoteState.selectedServices.includes(id);
      card.classList.toggle("selected", active);
      card.setAttribute("aria-pressed", String(active));
      const checkLabel = card.querySelector(".service-status-label");
      const checkPill = card.querySelector(".check-pill");
      if (checkLabel) checkLabel.textContent = active ? "Selected" : "Click to add";
      if (checkPill) checkPill.textContent = active ? "✓" : "+";
    });

    // Consultation card
    const consultCard = document.getElementById("consultation-toggle-card");
    if (consultCard) {
      consultCard.classList.toggle("selected", quoteState.includeConsultation);
      consultCard.setAttribute("aria-pressed", String(quoteState.includeConsultation));
      const statusText = document.getElementById("consultation-status-text");
      if (statusText) {
        statusText.textContent = quoteState.includeConsultation
          ? "Included (+£5)"
          : "Click to add (£5)";
      }
    }

    // Inline total inside the service picker section
    const inlineTotal = document.getElementById("inline-total-amount");
    if (inlineTotal) {
      inlineTotal.textContent = `£${total}`;
    }

    const inlineCount = document.getElementById("inline-selected-count");
    if (inlineCount) {
      const parts = [];
      if (picked.length) parts.push(`${picked.length} service${picked.length > 1 ? "s" : ""}`);
      if (quoteState.includeConsultation) parts.push("£5 Consultation");
      inlineCount.textContent = parts.length ? parts.join(" + ") : "No items selected yet";
    }

    // Booking form summary box
    const summaryList = document.getElementById("summary-items-list");
    if (summaryList) {
      summaryList.innerHTML = "";
      if (!picked.length && !quoteState.includeConsultation) {
        const li = document.createElement("li");
        li.innerHTML = `<span>No service picked yet</span><span>£0</span>`;
        summaryList.appendChild(li);
      } else {
        picked.forEach((s) => {
          const li = document.createElement("li");
          li.innerHTML = `<span>${s.name}</span><strong>£${s.price}</strong>`;
          summaryList.appendChild(li);
        });
        if (quoteState.includeConsultation) {
          const li = document.createElement("li");
          li.innerHTML = `<span>Paid 1-on-1 Consultation</span><strong>£${CONSULTATION_FEE}</strong>`;
          summaryList.appendChild(li);
        }
      }
    }

    const summaryTotal = document.getElementById("summary-total-amount");
    if (summaryTotal) {
      summaryTotal.textContent = `£${total}`;
    }

    // Sync visible form field showing picked services
    const servicesField = document.getElementById("booking-services-input");
    if (servicesField) {
      const labels = picked.map((s) => `${s.name} (£${s.price})`);
      if (quoteState.includeConsultation) {
        labels.push(`Paid Consultation (£${CONSULTATION_FEE})`);
      }
      servicesField.value = labels.length ? labels.join(", ") : "";
    }

    // Update preset buttons highlight
    document.querySelectorAll("[data-preset]").forEach((btn) => {
      const preset = btn.getAttribute("data-preset");
      let matches = false;
      if (preset === "starter") {
        matches =
          quoteState.selectedServices.length === 1 &&
          quoteState.selectedServices[0] === "starter-site" &&
          !quoteState.includeConsultation;
      } else if (preset === "growth") {
        matches =
          quoteState.selectedServices.includes("starter-site") &&
          quoteState.selectedServices.includes("email-marketing") &&
          quoteState.selectedServices.includes("booking-setup") &&
          quoteState.includeConsultation;
      } else if (preset === "consult-only") {
        matches = quoteState.selectedServices.length === 0 && quoteState.includeConsultation;
      }
      btn.classList.toggle("active", matches);
    });
  }

  function initServiceBuilder() {
    const serviceCards = document.querySelectorAll("[data-service-id]");
    const consultCard = document.getElementById("consultation-toggle-card");
    const presetBtns = document.querySelectorAll("[data-preset]");

    if (!serviceCards.length && !consultCard) return;

    function handleKeyActivate(el, handler) {
      el.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handler();
        }
      });
    }

    serviceCards.forEach((card) => {
      const toggleService = function () {
        const id = card.getAttribute("data-service-id");
        const exists = quoteState.selectedServices.includes(id);
        if (exists) {
          quoteState.selectedServices = quoteState.selectedServices.filter((item) => item !== id);
        } else {
          quoteState.selectedServices = [...quoteState.selectedServices, id];
        }
        saveState(quoteState);
        syncBuilderUI();
      };
      card.addEventListener("click", toggleService);
      handleKeyActivate(card, toggleService);
    });

    if (consultCard) {
      const toggleConsult = function () {
        quoteState.includeConsultation = !quoteState.includeConsultation;
        saveState(quoteState);
        syncBuilderUI();
      };
      consultCard.addEventListener("click", toggleConsult);
      handleKeyActivate(consultCard, toggleConsult);
    }

    presetBtns.forEach((btn) => {
      btn.addEventListener("click", function () {
        const preset = btn.getAttribute("data-preset");
        if (preset === "starter") {
          quoteState.selectedServices = ["starter-site"];
          quoteState.includeConsultation = false;
        } else if (preset === "growth") {
          quoteState.selectedServices = ["starter-site", "email-marketing", "booking-setup"];
          quoteState.includeConsultation = true;
        } else if (preset === "consult-only") {
          quoteState.selectedServices = [];
          quoteState.includeConsultation = true;
        }
        saveState(quoteState);
        syncBuilderUI();
      });
    });

    // Quick "Book £5 Consultation" jump triggers
    document.querySelectorAll("[data-book-consult]").forEach((btn) => {
      btn.addEventListener("click", function () {
        quoteState.includeConsultation = true;
        saveState(quoteState);
        syncBuilderUI();
      });
    });

    syncBuilderUI();
  }

  /* --------------------------------------------------------------------------
     Automatic WhatsApp & Email Submission Handler
     -------------------------------------------------------------------------- */
  function buildSubmissionPayload(form) {
    const name = (form.querySelector("#booking-name")?.value || "").trim();
    const email = (form.querySelector("#booking-email")?.value || "").trim();
    const phone = (form.querySelector("#booking-phone")?.value || "").trim();
    const servicesText = (form.querySelector("#booking-services-input")?.value || "").trim();
    const notes = (form.querySelector("#booking-notes")?.value || "").trim();
    const consultTime = (form.querySelector("#booking-time")?.value || "").trim();

    const { total } = calculateTotal();

    const lines = [
      "Hello Grace Web! I would like to submit a project / consultation request:",
      "",
      `Name: ${name || "Not provided"}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Selected Services: ${servicesText}`,
      `Paid Consultation (£5): ${quoteState.includeConsultation ? "Yes (£5 included)" : "No"}`,
      `Estimated Total: £${total}`,
      consultTime ? `Preferred Consultation Time: ${consultTime}` : null,
      notes ? `Project Details: ${notes}` : null
    ].filter(Boolean);

    return {
      name,
      email,
      phone,
      servicesText,
      total,
      notes,
      consultTime,
      message: lines.join("\n")
    };
  }

  function showFormFeedback(type, html) {
    const box = document.getElementById("booking-feedback");
    if (!box) return;
    box.className = `form-feedback show ${type}`;
    box.innerHTML = html;
  }

  function validateForm(form) {
    const emailInput = form.querySelector("#booking-email");
    const phoneInput = form.querySelector("#booking-phone");
    const servicesInput = form.querySelector("#booking-services-input");

    const email = (emailInput?.value || "").trim();
    const phone = (phoneInput?.value || "").trim();
    const services = (servicesInput?.value || "").trim();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showFormFeedback("error", "Please enter a valid email address so Grace Web can reply.");
      emailInput?.focus();
      return false;
    }

    if (!phone || phone.replace(/\D/g, "").length < 7) {
      showFormFeedback("error", "Please enter a valid phone / WhatsApp number.");
      phoneInput?.focus();
      return false;
    }

    if (!services) {
      showFormFeedback(
        "error",
        "Please select at least one service or tick the £5 Paid Consultation option."
      );
      return false;
    }

    return true;
  }

  function getWhatsAppUrl(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  function getMailtoUrl(payload) {
    const subject = `Grace Web Request — £${payload.total} (${payload.name || payload.email})`;
    return `mailto:${BRAND_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      payload.message
    )}`;
  }

  async function sendAutoEmail(payload) {
    const endpoint = `https://formsubmit.co/ajax/${BRAND_EMAIL}`;
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify({
        name: payload.name || "Website Visitor",
        email: payload.email,
        phone: payload.phone,
        selected_services: payload.servicesText,
        paid_consultation: quoteState.includeConsultation ? "Yes (£5)" : "No",
        total_amount_gbp: `£${payload.total}`,
        preferred_time: payload.consultTime || "Flexible",
        message: payload.notes || "No extra notes provided.",
        _subject: `New Grace Web Enquiry (£${payload.total}) from ${payload.name || payload.email}`,
        _template: "table"
      })
    });

    if (!response.ok) {
      throw new Error("Email endpoint returned an error");
    }
    return response.json();
  }

  function initBookingForm() {
    const form = document.getElementById("grace-booking-form");
    if (!form) return;

    const btnBoth = document.getElementById("submit-both-btn");
    const btnWhatsapp = document.getElementById("submit-whatsapp-btn");
    const btnEmail = document.getElementById("submit-email-btn");

    async function handleSubmission(mode) {
      if (!validateForm(form)) return;
      const payload = buildSubmissionPayload(form);
      const waUrl = getWhatsAppUrl(payload.message);
      const mailtoUrl = getMailtoUrl(payload);

      if (mode === "whatsapp") {
        window.open(waUrl, "_blank", "noopener");
        showFormFeedback(
          "success",
          `<strong>WhatsApp opened!</strong> Your selected services (<strong>£${payload.total}</strong>) are pre-filled for <strong>+447533979613</strong>. <a href="${mailtoUrl}" style="text-decoration:underline;color:#93c5fd;">Also send via Email</a>`
        );
        return;
      }

      if (btnBoth) btnBoth.disabled = true;
      if (btnEmail) btnEmail.disabled = true;

      showFormFeedback(
        "success",
        `Sending your request (<strong>£${payload.total}</strong>) to <strong>${BRAND_EMAIL}</strong>...`
      );

      let emailSent = false;
      try {
        await sendAutoEmail(payload);
        emailSent = true;
      } catch (_) {
        emailSent = false;
      } finally {
        if (btnBoth) btnBoth.disabled = false;
        if (btnEmail) btnEmail.disabled = false;
      }

      if (mode === "both") {
        window.open(waUrl, "_blank", "noopener");
      }

      if (emailSent) {
        showFormFeedback(
          "success",
          `<strong>Request sent to ${BRAND_EMAIL}!</strong> Total quoted: <strong>£${payload.total}</strong>.<br>
          Need instant chat? <a href="${waUrl}" target="_blank" rel="noopener" style="text-decoration:underline;color:#93c5fd;">Open pre-filled WhatsApp (+447533979613)</a>.`
        );
      } else {
        showFormFeedback(
          "success",
          `<strong>Order summary prepared (£${payload.total})!</strong> Click below to complete delivery directly:<br>
          <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-top:0.6rem;">
            <a class="btn btn-blue btn-sm" href="${waUrl}" target="_blank" rel="noopener">Send on WhatsApp</a>
            <a class="btn btn-outline-dark btn-sm" href="${mailtoUrl}">Open Email App (${BRAND_EMAIL})</a>
          </div>`
        );
      }
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      handleSubmission("both");
    });

    if (btnWhatsapp) {
      btnWhatsapp.addEventListener("click", function () {
        handleSubmission("whatsapp");
      });
    }

    if (btnEmail) {
      btnEmail.addEventListener("click", function () {
        handleSubmission("email");
      });
    }
  }

  /* --------------------------------------------------------------------------
     Portfolio Filtering & Sample Modal
     -------------------------------------------------------------------------- */
  function initPortfolio() {
    const filterBtns = document.querySelectorAll("[data-filter]");
    const sampleCards = document.querySelectorAll("[data-category]");

    filterBtns.forEach((btn) => {
      btn.addEventListener("click", function () {
        const filter = btn.getAttribute("data-filter");
        filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
        sampleCards.forEach((card) => {
          const cat = card.getAttribute("data-category");
          const show = filter === "all" || cat === filter;
          card.style.display = show ? "flex" : "none";
        });
      });
    });

    const modal = document.getElementById("sample-modal");
    const closeBtn = document.getElementById("modal-close-btn");
    const modalTitle = document.getElementById("modal-sample-title");
    const modalCategory = document.getElementById("modal-sample-category");
    const modalMetric = document.getElementById("modal-sample-metric");
    const modalSummary = document.getElementById("modal-sample-summary");
    const modalList = document.getElementById("modal-sample-deliverables");
    const modalOrderBtn = document.getElementById("modal-order-similar");

    let activeSampleKey = null;

    document.querySelectorAll("[data-sample-open]").forEach((btn) => {
      btn.addEventListener("click", function () {
        const key = btn.getAttribute("data-sample-open");
        const sample = SAMPLES[key];
        if (!sample || !modal) return;
        activeSampleKey = key;

        if (modalTitle) modalTitle.textContent = sample.title;
        if (modalCategory) modalCategory.textContent = sample.category;
        if (modalMetric) modalMetric.textContent = sample.metric;
        if (modalSummary) modalSummary.textContent = sample.summary;
        if (modalList) {
          modalList.innerHTML = sample.deliverables
            .map((item) => `<li>✓ ${item}</li>`)
            .join("");
        }

        modal.classList.add("open");
      });
    });

    function closeModal() {
      if (modal) modal.classList.remove("open");
    }

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (modal) {
      modal.addEventListener("click", function (e) {
        if (e.target === modal) closeModal();
      });
    }

    if (modalOrderBtn) {
      modalOrderBtn.addEventListener("click", function () {
        const sample = SAMPLES[activeSampleKey];
        if (sample) {
          quoteState.selectedServices = [...sample.services];
          quoteState.includeConsultation = true;
          saveState(quoteState);
        }
        closeModal();
        const builder = document.getElementById("service-builder");
        if (builder) {
          syncBuilderUI();
          builder.scrollIntoView({ behavior: "smooth" });
        } else {
          window.location.href = "services.html#service-builder";
        }
      });
    }
  }

  /* --------------------------------------------------------------------------
     Init
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    initNavigation();
    initScrollReveal();
    initHeroBrowserVideo();
    initServiceBuilder();
    initBookingForm();
    initPortfolio();
  });
})();
