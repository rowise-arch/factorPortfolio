/* ------------------------------------------------------------------
   EDIT THIS OBJECT — it is the only place you need to change content.
   (Also update the <title>, meta description and hero text in index.html.)
------------------------------------------------------------------- */
const DATA = {
  email: "you@example.com",

  projects: [
    {
      title: "Project One",
      year: "2025",
      description: "One or two sentences: the problem, what you built, and the result (users, speed, savings).",
      tags: ["React", "Node.js", "PostgreSQL"],
      live: "https://example.com",
      repo: "https://github.com/yourname/project-one",
    },
    {
      title: "Project Two",
      year: "2025",
      description: "Describe what makes this one interesting. Lead with impact, not the tech stack.",
      tags: ["TypeScript", "Next.js", "Tailwind"],
      live: "",
      repo: "https://github.com/yourname/project-two",
    },
    {
      title: "Project Three",
      year: "2024",
      description: "A shorter note is fine. Link to a live demo whenever you can.",
      tags: ["Python", "FastAPI", "Docker"],
      live: "https://example.com",
      repo: "",
    },
  ],

  skills: [
    { group: "Languages", items: "JavaScript, TypeScript, Python, SQL" },
    { group: "Frontend", items: "React, Next.js, HTML & CSS, accessibility" },
    { group: "Backend & data", items: "Node.js, FastAPI, PostgreSQL, Redis" },
    { group: "Tools", items: "Git, Docker, CI/CD, Figma" },
  ],

  experience: [
    {
      when: "2024 — Present",
      role: "Software Developer",
      company: "Company Name",
      summary: "What you own and one measurable outcome.",
    },
    {
      when: "2022 — 2024",
      role: "Junior Developer",
      company: "Another Company",
      summary: "What you shipped and learned.",
    },
    {
      when: "2018 — 2022",
      role: "B.Sc. Computer Science",
      company: "Your University",
      summary: "Relevant focus, honours or thesis.",
    },
  ],

  socials: [
    { icon: "github", label: "GitHub", value: "github.com/yourname", href: "https://github.com/yourname" },
    { icon: "linkedin", label: "LinkedIn", value: "linkedin.com/in/yourname", href: "https://linkedin.com/in/yourname" },
    { icon: "file", label: "Résumé", value: "Download PDF", href: "resume.pdf" },
  ],
};

/* ------------------------------ Rendering ------------------------------ */
const $ = (sel) => document.querySelector(sel);

// Build DOM with textContent so content can never inject markup.
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function link(label, href) {
  const a = el("a", null, label);
  a.href = href;
  if (/^https?:/.test(href)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
  return a;
}

function renderProjects() {
  const list = $("#projects");
  DATA.projects.forEach((p, i) => {
    const li = el("li", "project reveal");
    li.append(el("span", "project__num", String(i + 1).padStart(2, "0")));
    li.append(el("h3", "project__title", p.title));
    li.append(el("span", "project__year", p.year));
    li.append(el("p", "project__body", p.description));

    const meta = el("div", "project__meta");
    const tags = el("ul", "tags");
    p.tags.forEach((t) => tags.append(el("li", null, t)));
    const links = el("div", "project__links");
    if (p.live) links.append(link("Live ↗", p.live));
    if (p.repo) links.append(link("Code ↗", p.repo));
    meta.append(tags, links);
    li.append(meta);
    list.append(li);
  });
  $("#projectCount").textContent = `${DATA.projects.length} projects`;
}

function renderSkills() {
  const wrap = $("#skills");
  DATA.skills.forEach((s) => {
    const d = el("div");
    d.append(el("h3", null, s.group), el("p", null, s.items));
    wrap.append(d);
  });
}

function renderExperience() {
  const list = $("#timeline");
  DATA.experience.forEach((e) => {
    const li = el("li", "reveal");
    li.append(el("span", "timeline__when", e.when));
    const body = el("div");
    const h = el("h3", null, e.role + " ");
    h.append(el("span", null, "· " + e.company));
    body.append(h, el("p", null, e.summary));
    li.append(body);
    list.append(li);
  });
}

// Trusted, static icon markup (Feather-style outlines) — never built from DATA.
const ICONS = {
  mail: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
  github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
};

function icon(name) {
  const span = el("span", "ico");
  span.setAttribute("aria-hidden", "true");
  span.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ICONS.file}</svg>`;
  return span;
}

function renderSocials() {
  const list = $("#socials");
  const all = [{ icon: "mail", label: "Email", value: DATA.email, href: `mailto:${DATA.email}` }, ...DATA.socials];
  all.forEach((s) => {
    const li = el("li");
    const a = link("", s.href);
    const text = el("span");
    text.append(el("span", "lbl", s.label), el("span", "val", s.value));
    a.append(icon(s.icon), text, el("span", "arrow", "↗"));
    li.append(a);
    list.append(li);
  });
}

/* ------------------------------ Behaviour ------------------------------ */
function initTheme() {
  $("#themeToggle").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
  });
}

function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((n) => n.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  items.forEach((n) => io.observe(n));
}

// No backend needed: the form opens the visitor's email client.
// To receive messages directly, point the form at Formspree/Netlify Forms later.
function initForm() {
  const form = $("#contactForm");
  const status = $("#formStatus");
  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    const fields = [...form.querySelectorAll("input, textarea")];
    let ok = true;
    fields.forEach((f) => {
      const valid = f.checkValidity() && f.value.trim() !== "";
      f.setAttribute("aria-invalid", String(!valid));
      if (!valid) ok = false;
    });
    if (!ok) { status.textContent = "Please fill in every field with a valid value."; return; }

    const d = new FormData(form);
    const subject = encodeURIComponent(`Portfolio message from ${d.get("name")}`);
    const body = encodeURIComponent(`${d.get("message")}\n\n— ${d.get("name")} (${d.get("email")})`);
    window.location.href = `mailto:${DATA.email}?subject=${subject}&body=${body}`;
    status.textContent = "Opening your email app…";
  });
}

$("#emailLink").textContent = DATA.email;
$("#emailLink").href = `mailto:${DATA.email}`;
$("#year").textContent = new Date().getFullYear();

renderProjects();
renderSkills();
renderExperience();
renderSocials();
initTheme();
initReveal();
initForm();
