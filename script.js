// ---- Edit this list to change your academic work (shown on Home and Academic Work) ----
// "year" is optional. Add "links" (for example a GitHub repo) once you have them.
const WORK = [
  {
    type: "Project",
    title: "AI-Powered Dark Pattern Detection in E-Commerce",
    venue: "Machine learning and NLP · Selenium, XPath, VADER",
    description: "An AI system that flags potentially deceptive e-commerce practices. It analyzes Amazon, Flipkart and Yelp data using Random Forest, a Voting Classifier, sentiment analysis and weighted ensembles to assess misleading reviews, pricing and promotions.",
    links: []
  },
  {
    type: "Project",
    title: "Indian Sign Language Recognition and Text Conversion",
    venue: "Computer vision · Python, TensorFlow, Keras",
    description: "A convolutional neural network that recognizes Indian Sign Language hand gestures and converts them into text, refined with image preprocessing and hyperparameter tuning.",
    links: []
  },
  {
    type: "Internship", year: 2024,
    title: "Credit Card Fraud Detection System",
    venue: "Skillfied Mentor, June – July 2024",
    description: "A supervised ML fraud detector for imbalanced transaction data, with feature engineering, scaling and class balancing. Models were evaluated with confusion matrices, precision and recall.",
    links: []
  },
  {
    type: "Certification", year: 2026,
    title: "AI Engineer Core Track: LLM Engineering, RAG, QLoRA & Agents",
    venue: "Udemy, Sep 2026",
    description: "Coursework in building LLM applications, retrieval-augmented generation, fine-tuning with QLoRA and AI agents.",
    links: []
  },
  {
    type: "Certification", year: 2026,
    title: "Fundamentals of Artificial Intelligence (Elite)",
    venue: "NPTEL, IIT Guwahati, Oct 2026",
    description: "Foundational AI course with an Elite grade.",
    links: []
  }
];

const NAV = [
  ["index.html", "Home"], ["about.html", "About"], ["academic.html", "Academic Work"],
  ["resume.html", "Résumé"], ["contact.html", "Contact"]
];

// Scroll-reveal helper (skipped for visitors who prefer reduced motion)
let io;
function reveal(els) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  io = io || new IntersectionObserver(entries => entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    io.unobserve(e.target);
    setTimeout(() => { e.target.style.transitionDelay = ""; e.target.classList.add("done"); }, 900);
  }), { threshold: 0.12 });
  [...els].forEach((el, i) => {
    el.classList.add("reveal");
    el.style.transitionDelay = Math.min(i, 5) * 60 + "ms";
    io.observe(el);
  });
}

// Shared header and footer
(function chrome() {
  const here = location.pathname.split("/").pop() || "index.html";
  const items = NAV.map(([href, label]) =>
    `<a href="${href}"${href === here ? ' aria-current="page"' : ""}>${label}</a>`).join("");
  document.body.insertAdjacentHTML("afterbegin",
    `<a class="skip" href="#main">Skip to content</a>
     <header class="bar"><a class="brand" href="index.html">Pratyus Pradhan</a>
     <nav aria-label="Main">${items}<button id="theme" type="button" aria-label="Switch color theme">Theme</button></nav></header>`);
  document.body.insertAdjacentHTML("beforeend",
    `<footer>© ${new Date().getFullYear()} Pratyus Pradhan</footer>`);
  document.getElementById("theme").addEventListener("click", () => {
    const root = document.documentElement;
    const cur = root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    const next = cur === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) {}
  });
})();

// Academic work list (Home shows the latest few; Academic Work page adds filters)
(function work() {
  const list = document.getElementById("work-list");
  if (!list) return;
  const limit = Number(list.dataset.limit) || Infinity;
  const filters = document.getElementById("filters");
  const empty = document.getElementById("empty");
  let active = "All";
  const sorted = WORK; // shown in the order listed above

  function render() {
    list.replaceChildren();
    const shown = sorted.filter(w => active === "All" || w.type === active).slice(0, limit);
    for (const w of shown) {
      const li = document.createElement("li");
      li.className = "project";
      li.dataset.type = w.type;
      const meta = document.createElement("div");
      meta.className = "tags";
      meta.textContent = w.year ? `${w.type}, ${w.year}` : w.type;
      const h3 = document.createElement("h3");
      h3.textContent = w.title;
      const venue = document.createElement("p");
      venue.className = "venue";
      venue.textContent = w.venue;
      const desc = document.createElement("p");
      desc.textContent = w.description;
      const actions = document.createElement("div");
      actions.className = "actions";
      for (const l of w.links || []) {
        const a = document.createElement("a");
        a.href = l.href; a.rel = "noopener"; a.textContent = l.label;
        a.setAttribute("aria-label", `${l.label}: ${w.title}`);
        actions.append(a);
      }
      li.append(meta, h3, venue, desc, actions);
      list.append(li);
      reveal([li]);
    }
    if (empty) empty.hidden = shown.length > 0;
  }

  if (filters) {
    for (const name of ["All", ...new Set(WORK.map(w => w.type))]) {
      const b = document.createElement("button");
      b.type = "button"; b.textContent = name;
      b.setAttribute("aria-pressed", String(name === active));
      b.addEventListener("click", () => {
        active = name;
        filters.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
        render();
      });
      filters.append(b);
    }
  }
  render();
})();

// Contact form: opens the visitor's email app with the message filled in.
// Change TO_EMAIL to your address. (For a real submit-from-browser form, see README.)
(function contact() {
  const form = document.getElementById("contact-form");
  if (!form) return;
  const TO_EMAIL = "pratyuspradhan1@gmail.com";
  const status = document.getElementById("form-status");
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!form.checkValidity()) {
      status.textContent = "Fill in your name, a valid email and a message, then try again.";
      form.reportValidity();
      return;
    }
    const d = new FormData(form);
    const subject = encodeURIComponent(`Message from ${d.get("name")}`);
    const body = encodeURIComponent(`${d.get("message")}\n\n${d.get("name")}\n${d.get("email")}`);
    status.textContent = "Opening your email app. If nothing opens, write to " + TO_EMAIL + " directly.";
    location.href = `mailto:${TO_EMAIL}?subject=${subject}&body=${body}`;
  });
})();

// Reveal static content as it scrolls into view
reveal(document.querySelectorAll("main h2, main .cv, main .prose, main .stat, main .form, main .links"));

// Reading progress bar
(function progress() {
  const bar = document.createElement("div");
  bar.className = "progress";
  bar.setAttribute("aria-hidden", "true");
  document.body.prepend(bar);
  const update = () => {
    const h = document.documentElement, max = h.scrollHeight - h.clientHeight;
    bar.style.transform = `scaleX(${max > 0 ? h.scrollTop / max : 0})`;
  };
  addEventListener("scroll", update, { passive: true });
  update();
})();

// Typing effect on the landing page
(function roles() {
  const el = document.getElementById("role");
  if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const words = ["machine learning", "NLP", "computer vision", "LLMs and AI agents"];
  let w = 0, c = 0, deleting = false;
  (function tick() {
    const word = words[w];
    el.textContent = word.slice(0, c);
    if (!deleting && c === word.length) { deleting = true; return setTimeout(tick, 1400); }
    if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; }
    c += deleting ? -1 : 1;
    setTimeout(tick, deleting ? 40 : 80);
  })();
})();

// Count-up numbers on the landing page
(function counters() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  document.querySelectorAll("[data-target]").forEach(n => {
    const target = Number(n.dataset.target);
    n.textContent = "0";
    const o = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      o.disconnect();
      let v = 0;
      const id = setInterval(() => { v++; n.textContent = v; if (v >= target) clearInterval(id); }, 250);
    });
    o.observe(n);
  });
})();

// Neural-network background in the landing hero: drifting nodes that shy away from the pointer
(function network() {
  const cv = document.getElementById("net");
  if (!cv || !cv.getContext) return;
  const ctx = cv.getContext("2d"), hero = cv.parentElement;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mouse = { x: -999, y: -999 };
  let w = 0, h = 0, nodes = [], raf = 0, visible = true;
  const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim() || "#2346d4";

  function size() {
    const r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    w = r.width; h = r.height;
    cv.width = w * dpr; cv.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(70, (w * h) / 11000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35
    }));
    if (reduce) draw();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const a = css("--accent"), b = css("--accent2"), d3 = css("--c3"), cols = [a, b, d3];
    if (!reduce) for (const p of nodes) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
      if (d < 110 && d > 0) { p.x += (dx / d) * 1.3; p.y += (dy / d) * 1.3; }
    }
    ctx.lineWidth = 1;
    for (let i = 0; i < nodes.length; i++) {
      const p = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const q = nodes[j], d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 125) {
          ctx.globalAlpha = (1 - d / 125) * 0.45; ctx.strokeStyle = a;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
      ctx.globalAlpha = 0.9; ctx.fillStyle = cols[i % 3];
      ctx.beginPath(); ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (!reduce && visible && !document.hidden) raf = requestAnimationFrame(draw);
  }

  hero.addEventListener("pointermove", e => {
    const r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  });
  hero.addEventListener("pointerleave", () => { mouse.x = mouse.y = -999; });
  if ("ResizeObserver" in window) new ResizeObserver(size).observe(cv); else size();
  if (!reduce) {
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting; cancelAnimationFrame(raf); if (visible) draw();
    }).observe(hero);
    document.addEventListener("visibilitychange", () => { cancelAnimationFrame(raf); if (!document.hidden && visible) draw(); });
  }
  size();
  if (!reduce) draw();
})();

// Endless tools strip: duplicate the chips once so the loop is seamless
(function marquee() {
  const track = document.querySelector(".marquee .track");
  if (!track) return;
  [...track.children].forEach(c => { const k = c.cloneNode(true); k.setAttribute("aria-hidden", "true"); track.append(k); });
})();

// Soft spotlight on the stat cards that follows the pointer
document.addEventListener("pointermove", e => {
  const card = e.target.closest && e.target.closest(".stat");
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty("--mx", e.clientX - r.left + "px");
  card.style.setProperty("--my", e.clientY - r.top + "px");
});

// Turn résumé skill lists into colorful chips
document.querySelectorAll('[aria-labelledby="skills-h"] .cv p').forEach(p => {
  const wrap = document.createElement("div");
  wrap.className = "chips";
  p.textContent.split(",").map(t => t.trim()).filter(Boolean).forEach(t => {
    const chip = document.createElement("span");
    chip.className = "chip"; chip.textContent = t; wrap.append(chip);
  });
  p.replaceWith(wrap);
});
