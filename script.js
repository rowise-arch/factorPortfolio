/* ------------------------------------------------------------------
   EDIT THIS OBJECT — it is the only place you need to change content.
   Also update <title> and the description in index.html.
------------------------------------------------------------------- */
const DATA = {
  name: "Jeffrey Rouisse Factor",
  role: "Cybersecurity-focused IT student",
  city: "Romblon, Philippines",
  email: "jeffreyrouisse@gmail.com",
  intro: "I find how systems break in Capture the Flag competitions, and I build them end to end, from Arduino hardware to the web dashboard.",
  roles: ["HackForGov MIMAROPA CTF champion", "Cybersecurity-focused IT student", "Web & Arduino developer"],
  now: [
    { k: "Competing", v: "HackForGov National Finals, December 2026" },
    { k: "Building", v: "Freelance websites for businesses and Arduino projects for engineering students" },
    { k: "Open to", v: "OJT / internship placements starting January 2027" },
  ],
  about: [
    "I'm a B.S. Information Technology student at Romblon State University. For my capstone I led a 5-member team and built EntrySense on my own: an RFID gate system with an Arduino reader, a Java service, a MySQL database and a PHP dashboard.",
    "On the side I build websites for businesses and Arduino projects for engineering students. I also compete in cybersecurity CTFs: I captained my university team to 4th place at HackForGov 2025 MIMAROPA, and in 2026 our team NullBytez won the region.",
  ],
  skills: {
    security: ["cryptography", "reverse engineering", "network forensics", "OSINT"],
    languages: ["Python", "Java", "PHP", "JavaScript", "SQL"],
    web: ["HTML & CSS", "React", "Next.js", "MySQL"],
    hardware: ["Arduino", "RFID", "serial communication", "CCTV installation"],
    tools: ["Git", "Vercel", "Google Workspace", "Canva"],
  },
  experience: [
    { when: "2024 – present", role: "Freelance Developer", org: "Self-employed", note: "Booking and business websites (Mayha Square Pickleball Court, AQP Beauty Studio) and Arduino projects for engineering students." },
    { when: "2025 – 2026", role: "Regional Champion (2026) · Team Captain (2025)", org: "HackForGov CTF, MIMAROPA", note: "Won the 2026 region with NullBytez; 4th place as captain of NetRunners in 2025. National Finals, December 2026. 28 public write-ups (picoCTF, BreachLab, MetaCTF, HTB) on Notion." },
    { when: "Sep – Nov 2026", role: "CCTV Installation Assistant", org: "1st Option Computer Center", note: "Assisted a 3-person team in installing and maintaining CCTV systems in schools." },
    { when: "2025 – 2026", role: "Student Assistant", org: "RSU Curriculum and Instructional Materials Development Office", note: "Managed the office's Google Drive and tracked modules submitted by faculty." },
    { when: "2023 – present", role: "B.S. Information Technology", org: "Romblon State University", note: "Coursework in information assurance and security, and analytics modelling." },
  ],
  projects: [
    { title: "EntrySense", year: 2025, description: "RFID campus gate system: an Arduino reads ID cards, a Java service checks them against MySQL and opens the gate, and a PHP dashboard shows live scans, guests and access logs.", stack: ["Java", "PHP", "MySQL", "Arduino"], image: "", live: "", repo: "https://github.com/rowise-arch/entrysense", caseStudy: "entrysense-case" },
    { title: "Mayha Square Pickleball Court", year: 2026, description: "Booking site for a four-court pickleball venue: pick a court and time, see day/night and weekday/weekend rates, pay with GCash or Maya, upload the receipt, and track bookings in an account, with an admin dashboard for staff.", stack: ["JavaScript", "Firebase", "Vercel"], image: "assets/project-mayha.webp", size: [1280, 800], live: "https://mayha-pickleball-court.vercel.app/", repo: "" },
    { title: "AQP Beauty Studio", year: 2026, description: "Website for a beauty salon in Odiongan, Romblon: full 54-item price list in pesos, online booking with a running total, and a home-service option.", stack: ["Next.js", "React", "Vercel"], image: "assets/project-1.webp", size: [1353, 680], live: "https://aqp-three.vercel.app/", repo: "https://github.com/rowise-arch/aqp" },
  ],
  links: [
    { label: "github", href: "https://github.com/rowise-arch" },
    { label: "writeups", href: "https://numerous-wholesaler-38b.notion.site/CTF-Writeups-1fcc87819ff28306a88001619446a6b4" },
    { label: "resume", href: "Jeffrey-Rouisse-Factor-Resume.pdf" },
  ],
  availability: ["OJT / internship from January 2027", "520 hours required", "Can report on-site in Manila"],
  achievements: [
    { when: "2024-08", tag: "ELIG", text: "Passed the Career Service Exam (Professional), Civil Service Commission: 88.41%" },
    { when: "2024-11", tag: "CERT", text: "Python Essentials 1, DICT (40 hrs)" },
    { when: "2025-04", tag: "INFO", text: "Cyber Security Bootcamp, Romblon State University" },
    { when: "2025-10", tag: "CTF ", text: "HackForGov 2025 MIMAROPA: 4th place as Team Captain (NetRunners)" },
    { when: "2025-12", tag: "SHIP", text: "EntrySense RFID gate system delivered as capstone" },
    { when: "2026-09", tag: "WIN ", text: "HackForGov 5 MIMAROPA: REGIONAL CHAMPION with NullBytez", win: true },
    { when: "2026-11", tag: "CERT", text: "AI-NLP Workshop, DOST-NICER and National University (3 days)" },
    { when: "2026-11", tag: "CERT", text: "Advanced Digital Cryptography and PKI, DICT (20 hrs)" },
    { when: "2026-12", tag: "CTF ", text: "HackForGov National Finals: representing MIMAROPA" },
  ],
  writeupsIndex: "https://numerous-wholesaler-38b.notion.site/CTF-Writeups-1fcc87819ff28306a88001619446a6b4",
  writeups: [
    { file: "breachlab-ghost.md", title: "BreachLab Ghost Track (12 levels)", source: "BreachLab", category: "Linux / privilege escalation",
      summary: "A 12-part series through a Linux wargame, ending in a capstone that chains the track's techniques: pulling data out of a binary blob with strings, decoding transport encodings, and abusing a SUID helper.",
      techniques: ["SUID binaries", "cron jobs", "secrets in git history", "SSH key auth", "TLS-only services"], url: "https://numerous-wholesaler-38b.notion.site/3f2c87819ff2801fa5e8ff26b2712f04" },
    { file: "babybof1.md", title: "babybof1", source: "MetaCTF", category: "Binary exploitation",
      summary: "A ret2win buffer overflow: no stack canary and no PIE, and gets() reads with no bounds check. Found the unused win() function in Ghidra and overwrote the saved return address with it.",
      techniques: ["Ghidra", "checksec", "stack layout", "little-endian payloads"], url: "https://numerous-wholesaler-38b.notion.site/3e5c87819ff2806c81d4dbf199be33e8" },
    { file: "stegorsa.md", title: "StegoRSA", source: "picoCTF", category: "Cryptography / steganography",
      summary: "A hex-encoded RSA private key was hidden in the image's metadata. Decoded it back to PEM and decrypted the 2048-bit ciphertext, in PowerShell and again with OpenSSL.",
      techniques: ["EXIF metadata", "PEM keys", "RSA-2048", "OpenSSL"], url: "https://numerous-wholesaler-38b.notion.site/3c0c87819ff280dea435ead0903cb522" },
    { file: "repeated-locks.md", title: "Repeated Locks", source: "MetaCTF", category: "Cryptography / forensics",
      summary: "Recovered a ransomware-encrypted PowerPoint (~54 MB) by brute-forcing a 4-lowercase-letter XOR key, then pulled the flag from inside the decrypted file.",
      techniques: ["XOR", "key-space brute force", "file signatures"], url: "https://numerous-wholesaler-38b.notion.site/3e4c87819ff2808186f6f8cd635cdee3" },
    { file: "brutus.md", title: "Brutus", source: "Hack The Box (Sherlock)", category: "Digital forensics",
      summary: "Investigated an SSH brute-force attack on a Confluence server from its auth.log and wtmp records: the attacker's IP, the moment of compromise, privilege escalation and persistence.",
      techniques: ["auth.log", "wtmp", "incident timeline"], url: "https://numerous-wholesaler-38b.notion.site/3d8c87819ff2808b81caec54c350bba6" },
    { file: "trail-of-breadcrumbs.md", title: "Trail of Breadcrumbs", source: "CTF", category: "OSINT / web",
      summary: "A pentest of a GitHub Pages site. The live page was clean, but the public repository's commit history still held text the developer had deleted.",
      techniques: ["page source", "GitHub Pages", "git history"], url: "https://numerous-wholesaler-38b.notion.site/3e5c87819ff280b3b353e13b8a773fd7" },
  ],
};

/* --------------------------- Token helpers ----------------------------
   A file is an array of lines; a line is an array of tokens.
   Token: { c: cssClass, v: text, href?: url, open?: fileId }          */
const tk = (c, v, extra) => ({ c, v, ...extra });
const head = (v) => [tk("t-head", v)];
const blank = () => [];
const text = (v) => [tk("", v)];
const com = (v) => [tk("t-com", v)];

const slug = (i) => `project-${i + 1}`;

/* ------------------------------- Files --------------------------------- */
function buildFiles() {
  const files = [];

  files.push({
    id: "home", name: "index.tsx", dir: "", lang: "tsx", view: "home",
    lines: [
      [tk("t-key", "export default function"), tk("", " Home() {")],
      [tk("t-punc", "  return "), tk("t-punc", "<"), tk("t-head", "Hero"), tk("t-key", " name"), tk("t-punc", "="), tk("t-str", `"${DATA.name}"`), tk("t-punc", " />;")],
      [tk("", "}")],
    ],
  });

  files.push({
    id: "readme", name: "README.md", dir: "", lang: "md",
    lines: [
      head(`# ${DATA.name}`),
      [tk("t-punc", "> "), tk("", `${DATA.role} · ${DATA.city}`)],
      blank(),
      text(DATA.intro),
      blank(),
      head("## Explore"),
      [tk("t-punc", "- "), tk("t-link", "about.md", { open: "about" }), tk("t-com", "         who I am")],
      [tk("t-punc", "- "), tk("t-link", "projects/", { open: "project-1" }), tk("t-com", "        things I have built")],
      [tk("t-punc", "- "), tk("t-link", "writeups/", { open: "writeups-index" }), tk("t-com", "        CTF write-ups")],
      [tk("t-punc", "- "), tk("t-link", "achievements.log", { open: "achievements" }), tk("t-com", "  wins and certificates")],
      [tk("t-punc", "- "), tk("t-link", "skills.yaml", { open: "skills" }), tk("t-com", "     tools I use")],
      [tk("t-punc", "- "), tk("t-link", "experience.py", { open: "experience" }), tk("t-com", "   where I have worked")],
      [tk("t-punc", "- "), tk("t-link", "contact.sh", { open: "contact" }), tk("t-com", "      say hello")],
      blank(),
      com("<!-- Tip: press Ctrl+P to jump to any file. -->"),
    ],
  });

  files.push({
    id: "about", name: "about.md", dir: "", lang: "md",
    lines: [head("# About"), blank(), ...DATA.about.flatMap((p) => [text(p), blank()])].slice(0, -1),
  });

  const yamlList = (key, arr) => [
    [tk("t-key", `${key}:`)],
    ...arr.map((x) => [tk("t-punc", "  - "), tk("t-str", x)]),
  ];
  files.push({
    id: "skills", name: "skills.yaml", dir: "", lang: "yaml",
    lines: [
      com("# Things I reach for"),
      ...Object.entries(DATA.skills).flatMap(([k, v]) => [...yamlList(k, v), blank()]),
    ].slice(0, -1),
  });

  files.push({
    id: "experience", name: "experience.py", dir: "", lang: "py",
    lines: [
      [tk("t-com", "# Where I have worked")],
      [tk("t-key", "experience"), tk("t-punc", " = [")],
      ...DATA.experience.flatMap((e) => {
        const kv = (k, v, last) => [tk("t-punc", "        "), tk("t-key", `"${k}"`), tk("t-punc", ": "), tk("t-str", `"${v}"`), tk("t-punc", last ? "" : ",")];
        return [
          [tk("t-punc", "    {")],
          kv("role", e.role), kv("org", e.org), kv("when", e.when), kv("note", e.note, true),
          [tk("t-punc", "    },")],
        ];
      }),
      [tk("t-punc", "]")],
    ],
  });

  DATA.projects.forEach((p, i) => {
    const str = (v) => tk("t-str", `"${v}"`);
    const key = (k) => tk("t-key", `"${k}"`);
    const url = (v) => (v ? tk("t-link", `"${v}"`, { href: v }) : tk("t-num", "null"));
    const stack = [];
    p.stack.forEach((s, n) => stack.push(str(s), tk("t-punc", n < p.stack.length - 1 ? ", " : "")));
    files.push({
      id: slug(i), name: `${slug(i)}.json`, dir: "projects", lang: "json",
      project: p,
      lines: [
        [tk("t-punc", "{")],
        [tk("t-punc", "  "), key("title"), tk("t-punc", ": "), str(p.title), tk("t-punc", ",")],
        [tk("t-punc", "  "), key("year"), tk("t-punc", ": "), tk("t-num", String(p.year)), tk("t-punc", ",")],
        [tk("t-punc", "  "), key("summary"), tk("t-punc", ": "), str(p.description), tk("t-punc", ",")],
        [tk("t-punc", "  "), key("stack"), tk("t-punc", ": ["), ...stack, tk("t-punc", "],")],
        [tk("t-punc", "  "), key("image"), tk("t-punc", ": "), p.image ? str(p.image) : tk("t-num", "null"), tk("t-punc", ",")],
        [tk("t-punc", "  "), key("live"), tk("t-punc", ": "), url(p.live), tk("t-punc", ",")],
        [tk("t-punc", "  "), key("repo"), tk("t-punc", ": "), url(p.repo)],
        [tk("t-punc", "}")],
      ],
    });
  });

  files.push({
    id: "entrysense-case", name: "entrysense.md", dir: "projects", lang: "md",
    lines: [
      head("# EntrySense: how it works"),
      com("<!-- RFID campus gate system. Capstone, 2025. Built end to end by me. -->"),
      blank(),
      head("## Flow"),
      [tk("t-str", "  [RFID card]")],
      [tk("t-punc", "      │  tap")],
      [tk("t-str", "  [Arduino + reader]"), tk("t-com", "     sends {\"rfid\": \"<uid>\"} over USB serial, 9600 baud")],
      [tk("t-punc", "      │")],
      [tk("t-str", "  [Java listener]"), tk("t-com", "        looks the card up in MySQL, decides grant / deny")],
      [tk("t-punc", "      ├──▶ "), tk("t-str", "[Arduino gate]"), tk("t-com", "   \"Access Granted\" opens, auto-closes after 5 s")],
      [tk("t-punc", "      ├──▶ "), tk("t-str", "[MySQL logs]"), tk("t-com", "     every scan: uid, role, status, time")],
      [tk("t-punc", "      └──▶ "), tk("t-str", "[PHP dashboard]"), tk("t-com", "  live scans, charts, guests, reports")],
      blank(),
      head("## Engineering decisions"),
      [tk("t-punc", "- "), tk("t-key", "Noise-proof serial reads: "), tk("", "bytes are buffered until a newline, and only complete JSON lines are processed, so boot messages and partial reads never reach the database.")],
      [tk("t-punc", "- "), tk("t-key", "Self-healing: "), tk("", "if the serial cable drops or the database connection fails, the listener cleans up and restarts itself after 5 seconds instead of dying at the gate.")],
      [tk("t-punc", "- "), tk("t-key", "Safe queries: "), tk("", "every lookup and log insert uses prepared statements, so a crafted card UID can't inject SQL.")],
      [tk("t-punc", "- "), tk("t-key", "Manual override: "), tk("", "staff can open or close the gate from the dashboard. Those commands go to a control channel bound to 127.0.0.1:9090, so nothing outside the machine can reach it.")],
      [tk("t-punc", "- "), tk("t-key", "Secrets out of git: "), tk("", "database credentials live in a properties file that is excluded from the repository.")],
      blank(),
      head("## Data model"),
      [tk("t-punc", "  "), tk("t-key", "rfid_info"), tk("t-com", "   card uid → role (student / employee / guest)")],
      [tk("t-punc", "  "), tk("t-key", "student, employee, guest"), tk("t-com", "   people, with photos; guests carry time-in / time-out")],
      [tk("t-punc", "  "), tk("t-key", "logs"), tk("t-com", "   one row per scan, used by the dashboard charts and reports")],
      blank(),
      [tk("t-com", "Source: "), tk("t-link", "github.com/rowise-arch/entrysense", { href: "https://github.com/rowise-arch/entrysense" })],
    ],
  });

  files.push({
    id: "writeups-index", name: "README.md", dir: "writeups", lang: "md",
    lines: [
      head("# CTF write-ups"),
      [tk("t-punc", "> "), tk("", `${DATA.writeups.length} picked here. The full collection has 28, across picoCTF, BreachLab, MetaCTF and Hack The Box.`)],
      com("<!-- Flags and level passwords are redacted. -->"),
      blank(),
      ...DATA.writeups.map((w) => [tk("t-punc", "- "), tk("t-link", w.file, { open: "wu-" + w.file.replace(/\.md$/, "") }), tk("t-com", `  ${w.category} · ${w.source}`)]),
      blank(),
      [tk("t-com", "All write-ups: "), tk("t-link", "Notion index", { href: DATA.writeupsIndex })],
    ],
  });
  DATA.writeups.forEach((w) => files.push({
    id: "wu-" + w.file.replace(/\.md$/, ""), name: w.file, dir: "writeups", lang: "md",
    lines: [
      head(`# ${w.title}`),
      [tk("t-punc", "> "), tk("t-key", w.source), tk("t-punc", " · "), tk("", w.category)],
      blank(),
      text(w.summary),
      blank(),
      head("## Techniques"),
      ...w.techniques.map((t) => [tk("t-punc", "- "), tk("t-str", t)]),
      blank(),
      [tk("t-com", "Full write-up (flags redacted): "), tk("t-link", "read on Notion", { href: w.url })],
    ],
  }));

  files.push({
    id: "achievements", name: "achievements.log", dir: "", lang: "log",
    lines: DATA.achievements.map((a) => [
      tk("t-com", `[${a.when}] `),
      tk(a.win ? "t-head" : a.tag.trim() === "CTF" ? "t-num" : "t-key", a.tag),
      tk("t-punc", "  "),
      tk(a.win ? "t-head" : "", a.text),
    ]),
  });

  files.push({
    id: "contact", name: "contact.sh", dir: "", lang: "sh", form: true,
    lines: [
      [tk("t-com", "#!/usr/bin/env bash")],
      [tk("t-com", "# Open to roles, collaborations and good conversations.")],
      blank(),
      [tk("t-key", "EMAIL"), tk("t-punc", '="'), tk("t-link", DATA.email, { href: `mailto:${DATA.email}` }), tk("t-punc", '"')],
      ...DATA.links.map((l) => [tk("t-key", l.label.toUpperCase()), tk("t-punc", '="'), tk("t-link", l.href, { href: l.href }), tk("t-punc", '"')]),
      blank(),
      [tk("t-com", "# or send a message:")],
    ],
  });

  files.push({
    id: "resume", name: "resume.pdf", dir: "", lang: "pdf", download: true,
    lines: [[tk("t-com", "# binary file: run  open resume.pdf  to download it")]],
  });
  files.push({
    id: "shortcuts", name: "shortcuts.md", dir: "", lang: "md", hidden: true,
    lines: [
      head("# Keyboard shortcuts"),
      blank(),
      [tk("t-key", "Ctrl + P"), tk("t-punc", "  "), tk("", "go to any file or command")],
      [tk("t-key", "Ctrl + B"), tk("t-punc", "  "), tk("", "show / hide the explorer")],
      [tk("t-key", "Esc     "), tk("t-punc", "  "), tk("", "close the palette or a menu")],
    ],
  });
  return files;
}

const FILES = buildFiles();
const byId = (id) => FILES.find((f) => f.id === id);

/* ------------------------------- State --------------------------------- */
const state = { open: [], active: null, foldersOpen: { projects: true, writeups: true } };
const $ = (s) => document.querySelector(s);
const app = document.querySelector(".app");
const isMobile = () => matchMedia("(max-width: 760px)").matches;

function el(tag, cls, txt) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (txt != null) n.textContent = txt;
  return n;
}

function openFile(id) {
  const target = byId(id);
  if (!target) return;
  if (target.download) { downloadResume(); return; }
  if (!state.open.includes(id)) state.open.push(id);
  state.active = id;
  history.replaceState(null, "", "#" + id);
  if (isMobile()) app.classList.add("no-side");
  render();
}

function closeFile(id) {
  const i = state.open.indexOf(id);
  if (i < 0) return;
  state.open.splice(i, 1);
  if (state.active === id) state.active = state.open[i - 1] || state.open[i] || null;
  history.replaceState(null, "", state.active ? "#" + state.active : location.pathname);
  render();
}

/* ------------------------------- File icons ---------------------------- */
// Static, trusted SVG markup (hand-drawn outlines, 24x24). Never built from DATA.
const FILE_ICONS = {
  tsx: '<circle cx="12" cy="12" r="2" fill="currentColor" stroke="none"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>',
  md: '<rect x="1.8" y="5" width="20.4" height="14" rx="2.6"/><path d="M5.6 15V9l2.5 3 2.5-3v6M16.2 9v6m0 0-2.3-2.5M16.2 15l2.3-2.5"/>',
  json: '<path d="M9 3C7 3 6 4 6 6v3c0 1.5-1 2.5-2.5 3C5 12.5 6 13.5 6 15v3c0 2 1 3 3 3M15 3c2 0 3 1 3 3v3c0 1.5 1 2.5 2.5 3-1.5.5-2.5 1.5-2.5 3v3c0 2-1 3-3 3"/>',
  yaml: '<path d="M4 7h2.5M9.5 7H20M4 12h2.5M9.5 12H20M4 17h2.5M9.5 17H16"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2.2h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  py: '<path d="M7 9V7a4 4 0 0 1 4-4h2a3 3 0 0 1 3 3v3.5a2 2 0 0 1-2 2H9.5A2.5 2.5 0 0 0 7 14"/><path d="M17 15v2a4 4 0 0 1-4 4h-2a3 3 0 0 1-3-3v-3.5a2 2 0 0 1 2-2h4.5A2.5 2.5 0 0 0 17 10"/><circle cx="10.5" cy="6" r=".8" fill="currentColor" stroke="none"/><circle cx="13.5" cy="18" r=".8" fill="currentColor" stroke="none"/>',
  sh: '<rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="M6.5 9.5l3 2.5-3 2.5M12 15h5"/>',
  pdf: '<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5"/><text x="12" y="17.5" font-size="5.5" font-weight="700" font-family="monospace" text-anchor="middle" fill="currentColor" stroke="none">PDF</text>',
  file: '<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5"/>',
};
function fileIcon(lang) {
  const span = el("span", "fico");
  span.dataset.lang = FILE_ICONS[lang] ? lang : "file";
  span.setAttribute("aria-hidden", "true");
  span.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + FILE_ICONS[span.dataset.lang] + "</svg>";
  return span;
}

/* ----------------------------- Project preview ------------------------- */
function buildPreview(p) {
  const wrap = el("figure", "preview");
  const frame = el("div", "preview__frame");
  const bar = el("div", "preview__bar");
  for (let i = 0; i < 3; i++) bar.append(el("i"));
  const shown = p.live || p.repo;
  if (shown) bar.append(el("span", "preview__url", shown.replace(/^https?:\/\//, "").replace(/\/$/, "")));
  frame.append(bar);
  const body = el("div", "preview__body");
  if (p.image) {
    const img = el("img");
    img.src = p.image;
    img.alt = `Screenshot of ${p.title}`;
    img.loading = "lazy";
    img.decoding = "async";
    if (p.size) { img.width = p.size[0]; img.height = p.size[1]; }
    body.append(img);
  } else {
    body.classList.add("preview__body--ph");
    // No screenshot yet: show what the project is, never an authoring hint.
    const stack = el("ul", "preview__stack");
    stack.setAttribute("aria-label", "Built with");
    (p.stack || []).forEach((t) => stack.append(el("li", null, t)));
    body.append(el("strong", null, p.title), el("p", null, p.repo ? "No public demo yet. The source code is on GitHub." : "No public demo yet."), stack);
  }
  frame.append(body);
  wrap.append(frame);
  const links = el("div", "preview__links");
  [["Live demo", p.live], ["Source", p.repo]].forEach(([label, href]) => {
    if (!href) return;
    const a = el("a", "home__btn", label + " \u2197");
    a.href = href; a.target = "_blank"; a.rel = "noopener noreferrer";
    links.append(a);
  });
  if (p.caseStudy) {
    const cs = el("button", "home__btn", "How it works →");
    cs.type = "button";
    cs.addEventListener("click", () => openFile(p.caseStudy));
    links.append(cs);
  }
  const share = el("button", "home__btn", "Copy link");
  share.type = "button";
  share.addEventListener("click", () => {
    const id = FILES.find((f) => f.project === p)?.id;
    writeClipboard(location.href.split("#")[0] + "#" + id, `Link to ${p.title} copied.`, true);
  });
  links.append(share);
  wrap.append(links);
  return wrap;
}

/* ------------------------------ Rendering ------------------------------ */
function tabKeys(e, id) {
  const i = state.open.indexOf(id), n = state.open.length;
  const go = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
  if (go !== undefined) { e.preventDefault(); openFile(state.open[go]); $("#tab-" + state.open[go])?.focus(); }
  else if (e.key === "Delete") {
    e.preventDefault(); closeFile(id);
    (state.active ? $("#tab-" + state.active) : $("#pane"))?.focus();
  }
}

function renderTabs() {
  const bar = $("#tabs");
  bar.replaceChildren();
  state.open.forEach((id) => {
    const f = byId(id);
    const on = id === state.active;
    const tab = el("div", "tab" + (on ? " is-active" : ""));
    tab.setAttribute("role", "presentation");
    const name = el("button", "tab__name");
    name.type = "button";
    name.id = "tab-" + id;
    name.setAttribute("role", "tab");
    name.setAttribute("aria-selected", String(on));
    name.setAttribute("aria-controls", "pane");
    name.setAttribute("aria-keyshortcuts", "Delete");
    name.tabIndex = on ? 0 : -1;
    name.append(fileIcon(f.lang), document.createTextNode(f.name));
    name.addEventListener("click", () => openFile(id));
    name.addEventListener("keydown", (e) => tabKeys(e, id));
    // Mouse affordance only; keyboard and screen-reader users close with Delete on the tab.
    const x = el("span", "tab__x", "×");
    x.setAttribute("aria-hidden", "true");
    x.title = `Close ${f.name}`;
    x.addEventListener("click", (e) => { e.stopPropagation(); closeFile(id); });
    tab.append(name, x);
    bar.append(tab);
  });
  const pane = $("#pane");
  if (state.active) pane.setAttribute("aria-labelledby", "tab-" + state.active); else pane.removeAttribute("aria-labelledby");
}

function treeRow(f, nested) {
  const b = el("button", "tree-row" + (nested ? " is-nested" : "") + (f.id === state.active ? " is-active" : ""));
  if (f.id === state.active) b.setAttribute("aria-current", "true");
  b.append(fileIcon(f.lang), el("span", null, f.name));
  b.addEventListener("click", () => openFile(f.id));
  return b;
}

function renderTree() {
  const tree = $("#tree");
  tree.replaceChildren();
  const order = ["home", "readme", "about", "skills", "experience"];
  order.forEach((id) => tree.append(treeRow(byId(id), false)));

  ["projects", "writeups"].forEach((dir) => {
    const open = state.foldersOpen[dir];
    const folder = el("button", "tree-row");
    folder.setAttribute("aria-expanded", String(open));
    folder.append(el("span", "tree-ico", open ? "▾" : "▸"), fileIcon("folder"), el("span", null, dir));
    folder.addEventListener("click", () => { state.foldersOpen[dir] = !state.foldersOpen[dir]; renderTree(); });
    tree.append(folder);
    if (open) FILES.filter((f) => f.dir === dir).forEach((f) => tree.append(treeRow(f, true)));
  });

  tree.append(treeRow(byId("achievements"), false));
  tree.append(treeRow(byId("contact"), false));
  tree.append(treeRow(byId("resume"), false));
}

function tokenNode(t) {
  if (t.href) {
    const a = el("a", "t-link", t.v);
    a.href = t.href;
    if (/^https?:/.test(t.href)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    return a;
  }
  if (t.open) {
    const b = el("button", "t-link", t.v);
    b.type = "button";
    b.addEventListener("click", () => openFile(t.open));
    return b;
  }
  return el("span", t.c, t.v);
}

function renderPane() {
  const pane = $("#pane");
  pane.replaceChildren();
  const f = state.active && byId(state.active);
  if (!f) {
    pane.append(el("p", "empty", "No file open. Press Ctrl+P or pick one from the explorer."));
    $("#crumbs").textContent = "";
    $("#stLines").textContent = "";
    $("#stLang").textContent = "";
    return;
  }
  stopTyping();
  if (f.view === "home") {
    pane.append(buildHome());
  } else f.lines.forEach((line, i) => {
    const row = el("div", "row");
    row.dataset.line = String(i);
    const ln = el("span", "ln", String(i + 1));
    ln.setAttribute("aria-hidden", "true");
    row.append(ln);
    const src = el("span", "src");
    line.forEach((t) => src.append(tokenNode(t)));
    if (!line.length) src.append(document.createTextNode("​"));
    row.append(src);
    pane.append(row);
  });
  if (f.project) pane.append(buildPreview(f.project));
  if (f.form) pane.append(buildForm());

  const crumbs = $("#crumbs");
  crumbs.replaceChildren(document.createTextNode("portfolio › "));
  if (f.dir) crumbs.append(document.createTextNode(f.dir + " › "));
  crumbs.append(el("b", null, f.name));
  $("#stLines").textContent = `Ln ${f.lines.length}`;
  $("#stLang").textContent = { md: "Markdown", json: "JSON", yaml: "YAML", tsx: "TypeScript React", py: "Python", sh: "Shell Script", pdf: "PDF", log: "Log" }[f.lang];
  document.title = `${f.name} — ${DATA.name}`;
}

function render() {
  renderTabs();
  renderTree();
  renderPane();
  syncActivity();
  saveTabs();
}

/* ------------------------------- Home view ----------------------------- */
let typingTimer = 0;
function stopTyping() { clearTimeout(typingTimer); }

function typeRoles(node, roles) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || roles.length < 2) { node.textContent = roles[0] || ""; return; }
  let r = 0, i = 0, deleting = false;
  const tick = () => {
    if (!node.isConnected) return;
    const word = roles[r];
    if (!deleting) {
      i++;
      node.textContent = word.slice(0, i);
      if (i === word.length) { deleting = true; typingTimer = setTimeout(tick, 1600); return; }
    } else {
      i--;
      node.textContent = word.slice(0, i);
      if (i === 0) { deleting = false; r = (r + 1) % roles.length; }
    }
    typingTimer = setTimeout(tick, deleting ? 30 : 70);
  };
  tick();
}

function buildHome() {
  const home = el("div", "home");
  const [first, ...rest] = DATA.name.split(" ");

  home.append(el("p", "home__cap", "// hi, I'm"));
  const h1 = el("h1", "home__name");
  h1.append(el("span", null, first));
  if (rest.length) { h1.append(document.createElement("br"), el("span", "home__outline", rest.join(" "))); }
  home.append(h1);

  const role = el("p", "home__role");
  const typed = el("span", "home__typed");
  role.append(el("span", "home__prompt", "> "), typed, el("span", "home__caret", "_"));
  home.append(role);
  typeRoles(typed, DATA.roles || [DATA.role]);

  home.append(el("p", "home__bio", `${DATA.intro} Based in ${DATA.city}.`));

  const cta = el("div", "home__cta");
  const primary = el("button", "home__btn home__btn--primary", "See projects \u2192");
  primary.type = "button";
  primary.addEventListener("click", () => openFile("project-1"));
  const ghost = el("button", "home__btn", "Say hello");
  ghost.type = "button";
  ghost.addEventListener("click", () => openFile("contact"));
  cta.append(primary, ghost);
  home.append(cta);

  if (DATA.now && DATA.now.length) {
    const now = el("section", "home__now");
    now.append(el("h2", null, "// right now"));
    const grid = el("div", "home__nowgrid");
    DATA.now.forEach((n) => {
      const card = el("div", "home__card");
      card.append(el("span", "home__k", n.k), el("span", null, n.v));
      grid.append(card);
    });
    now.append(grid);
    home.append(now);
  }

  const links = el("ul", "home__links");
  [{ label: "email", href: `mailto:${DATA.email}` }, ...DATA.links].forEach((l) => {
    const li = el("li");
    const a = el("a", null, l.label);
    a.href = l.href;
    if (/^https?:/.test(l.href)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    li.append(a);
    links.append(li);
  });
  home.append(links);
  return home;
}

/* ---------------------------- Contact form ----------------------------- */
// No backend: opens the visitor's email app. Swap for Formspree/Netlify later if wanted.
function buildForm() {
  const form = el("form", "form");
  form.noValidate = true;
  const field = (label, name, type, area) => {
    const l = el("label", null, `// ${label}`);
    const i = document.createElement(area ? "textarea" : "input");
    i.name = name; i.required = true;
    if (area) i.rows = 4; else i.type = type;
    l.append(i);
    return l;
  };
  const status = el("p", "form__status");
  status.setAttribute("role", "status");
  const btn = el("button", null, "→ send_message()");
  btn.type = "submit";
  // mailto: does nothing when no mail app is set up, so always offer the address itself.
  const copy = el("button", "form__alt", "copy_email()");
  copy.type = "button";
  copy.addEventListener("click", () => writeClipboard(DATA.email, `Copied ${DATA.email}`, true));
  const actions = el("div", "form__actions");
  actions.append(btn, copy);
  form.append(field("your_name", "name", "text"), field("your_email", "email", "email"), field("message", "message", "text", true), actions, status);
  form.addEventListener("submit", (ev) => {
    ev.preventDefault();
    let ok = true;
    form.querySelectorAll("input, textarea").forEach((f) => {
      const valid = f.checkValidity() && f.value.trim() !== "";
      f.setAttribute("aria-invalid", String(!valid));
      if (!valid) ok = false;
    });
    if (!ok) { status.textContent = "Please fill in every field with a valid value."; return; }
    const d = new FormData(form);
    const subject = encodeURIComponent(`Portfolio message from ${d.get("name")}`);
    const body = encodeURIComponent(`${d.get("message")}\n\n— ${d.get("name")} (${d.get("email")})`);
    location.href = `mailto:${DATA.email}?subject=${subject}&body=${body}`;
    status.textContent = `Opening your email app… If nothing opens, use copy_email() and write to ${DATA.email}.`;
  });
  return form;
}

/* --------------------------- Command palette --------------------------- */
const palette = $("#palette"), pInput = $("#paletteInput"), pList = $("#paletteList");
let pItems = [], pIndex = 0;

const COMMANDS = [
  { label: "Toggle theme", hint: "command", run: () => toggleTheme() },
  { label: "Toggle explorer", hint: "Ctrl+B", run: () => toggleSide() },
  { label: "Search in files", hint: "Ctrl+Shift+F", run: () => showView("search") },
  { label: "Show source control", hint: "command", run: () => showView("git") },
  { label: "Show extensions", hint: "command", run: () => showView("ext") },
  { label: "Toggle terminal", hint: "Ctrl+`", run: () => toggleTerm() },
  { label: "Ask the assistant", hint: "command", run: () => toggleAsst(true) },
];

function paletteItems(q) {
  q = q.trim().toLowerCase();
  const files = FILES.filter((f) => !f.hidden).map((f) => ({ label: f.name, lang: f.lang, hint: f.dir || "portfolio", run: () => openFile(f.id) }));
  return [...files, ...COMMANDS].filter((x) => x.label.toLowerCase().includes(q));
}

function drawPalette() {
  pItems = paletteItems(pInput.value);
  pIndex = Math.min(pIndex, Math.max(pItems.length - 1, 0));
  pList.replaceChildren();
  pList.setAttribute("role", "listbox");
  pItems.forEach((it, i) => {
    const li = el("li");
    li.setAttribute("role", "option");
    li.id = "pal-opt-" + i;
    li.setAttribute("aria-selected", String(i === pIndex));
    const lab = el("span", "pal-label");
    if (it.lang) lab.append(fileIcon(it.lang));
    lab.append(document.createTextNode(it.label));
    li.append(lab, el("small", null, it.hint));
    li.addEventListener("click", () => runPalette(i));
    pList.append(li);
  });
  if (!pItems.length) pList.append(el("li", null, "No matches"));
  if (pItems.length) pInput.setAttribute("aria-activedescendant", "pal-opt-" + pIndex); else pInput.removeAttribute("aria-activedescendant");
  pList.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
}

function runPalette(i) {
  const it = pItems[i];
  closePalette();
  if (it) it.run();
}
let paletteReturn = null;
function openPalette() { paletteReturn = document.activeElement; palette.hidden = false; pInput.setAttribute("aria-expanded", "true"); pInput.value = ""; pIndex = 0; drawPalette(); pInput.focus(); }
function closePalette() {
  palette.hidden = true; pInput.setAttribute("aria-expanded", "false");
  if (paletteReturn && document.contains(paletteReturn)) paletteReturn.focus();
}

pInput.addEventListener("input", () => { pIndex = 0; drawPalette(); });
pInput.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown") { e.preventDefault(); pIndex = Math.min(pIndex + 1, pItems.length - 1); drawPalette(); }
  else if (e.key === "ArrowUp") { e.preventDefault(); pIndex = Math.max(pIndex - 1, 0); drawPalette(); }
  else if (e.key === "Enter") { e.preventDefault(); runPalette(pIndex); }
});
palette.addEventListener("mousedown", (e) => { if (e.target === palette) closePalette(); });

/* ------------------------------- Terminal ------------------------------ */
const termEl = $("#term"), termOut = $("#termOut"), termIn = $("#termIn");
const termHistory = [];
let termPos = -1, termStarted = false;

function say(text, cls) {
  const d = el("div", cls || "", text);
  termOut.append(d);
  termOut.scrollTop = termOut.scrollHeight;
}
const sayAll = (arr, cls) => arr.forEach((t) => say(t, cls));

const visible = () => FILES.filter((f) => !f.hidden);
const pathOf = (f) => (f.dir ? `${f.dir}/${f.name}` : f.name);
function findFile(arg) {
  if (!arg) return null;
  const a = arg.replace(/^\.\//, "").toLowerCase();
  return visible().find((f) => pathOf(f).toLowerCase() === a || f.name.toLowerCase() === a || f.id === a);
}
const plain = (f) => f.lines.map((l) => l.map((t) => t.v).join(""));

const SHELL = {
  help() {
    sayAll([
      "Commands:",
      "  ls [-la] [dir]  list files (try: ls -la, ls projects)",
      "  cat <file>      print a file here (try: cat about.md)",
      "  open <file>     open a file in the editor",
      "  whoami          a quick introduction",
      "  projects        list my projects",
      "  skills          list my tools",
      "  contact         how to reach me",
      "  ctf             my CTF write-ups",
      "  hire            availability for OJT / internship",
      "  cat resume      my résumé as plain text",
      "  theme <name>    switch colour theme (try: theme nord)",
      "  echo <text>     repeat text",
      "  date            current date and time",
      "  git log         my work history as commits",
      "  neofetch        system info, portfolio style",
      "  clear           clear the screen",
      "Tip: Tab completes commands and file names, Up/Down browse history.",
      "There are a few hidden commands. Try sudo, coffee or matrix.",
    ], "dim");
  },
  ls(arg) {
    // Accepts flags like -l, -a, -la, -al and an optional directory.
    const parts = arg.split(/\s+/).filter(Boolean);
    const flags = parts.filter((p) => p.startsWith("-")).join("").replace(/-/g, "");
    const target = (parts.find((p) => !p.startsWith("-")) || "").replace(/\/$/, "");
    const long = flags.includes("l"), all = flags.includes("a");

    let entries;
    if (!target || target === ".") {
      entries = visible().filter((f) => !f.dir).map((f) => ({ name: f.name, isDir: false, file: f }));
      const at = entries.findIndex((e) => e.name === "contact.sh");
      entries.splice(at < 0 ? entries.length : at, 0, { name: "projects", isDir: true }, { name: "writeups", isDir: true });
    } else if (target === "projects" || target === "writeups") {
      entries = visible().filter((f) => f.dir === target).map((f) => ({ name: f.name, isDir: false, file: f }));
    } else {
      return say(`ls: cannot access '${target}': No such file or directory`, "err");
    }
    if (all) entries = [{ name: ".", isDir: true }, { name: "..", isDir: true }, ...entries];

    if (!long) return say(entries.map((e) => e.name + (e.isDir && e.name.length > 2 ? "/" : "")).join("   "), "ok");

    const d = new Date();
    const stamp = `${d.toLocaleString("en-US", { month: "short" })} ${String(d.getDate()).padStart(2)}`;
    const size = (e) => (e.isDir ? 4096 : plain(e.file).join("\n").length);
    say(`total ${entries.length}`, "dim");
    entries.forEach((e) => {
      const mode = e.isDir ? "drwxr-xr-x" : "-rw-r--r--";
      say(`${mode}  1 guest guest ${String(size(e)).padStart(5)} ${stamp} ${e.name}${e.isDir && e.name.length > 2 ? "/" : ""}`, "ok");
    });
  },
  cat(arg) {
    if (!arg) return say("cat: missing file name", "err");
    if (/^resume(\.pdf|\.txt)?$/i.test(arg)) return SHELL.resume();
    const f = findFile(arg);
    if (!f) return say(`cat: ${arg}: No such file`, "err");
    sayAll(plain(f));
  },
  open(arg) {
    if (!arg) return say("open: missing file name", "err");
    const f = findFile(arg);
    if (!f) return say(`open: ${arg}: No such file`, "err");
    say(`Opening ${pathOf(f)} in the editor...`, "ok");
    openFile(f.id);
  },
  resume() {
    sayAll([DATA.name.toUpperCase(), `${DATA.city} · ${DATA.email}`, ""], "ok");
    say("EXPERIENCE", "dim");
    DATA.experience.forEach((e) => say(`  ${e.when.padEnd(16)} ${e.role}, ${e.org}`, "ok"));
    say("PROJECTS", "dim");
    DATA.projects.forEach((p) => say(`  ${String(p.year).padEnd(16)} ${p.title} (${p.stack.join(", ")})`, "ok"));
    say("SKILLS", "dim");
    Object.entries(DATA.skills).forEach(([k, v]) => say(`  ${k.padEnd(16)} ${v.join(", ")}`, "ok"));
    say("Full PDF: open resume.pdf", "dim");
  },
  ctf() {
    DATA.writeups.forEach((w) => say(`${w.file.padEnd(26)} ${w.category} · ${w.source}`, "ok"));
    say(`All 28 write-ups: ${DATA.writeupsIndex}`, "dim");
    say("Use: open writeups/stegorsa.md", "dim");
  },
  hire() {
    DATA.availability.forEach((a) => say("✓ " + a, "ok"));
    say(`email  ${DATA.email}`, "ok");
    say("Opening the contact form...", "dim");
    openFile("contact");
  },
  whoami() { sayAll([DATA.name, `${DATA.role} - ${DATA.city}`, DATA.intro], "ok"); },
  projects() {
    DATA.projects.forEach((p, i) => say(`${i + 1}. ${p.title} (${p.year}) - ${p.stack.join(", ")}`, "ok"));
    say("Use: open project-1.json", "dim");
  },
  skills() { Object.entries(DATA.skills).forEach(([k, v]) => say(`${k.padEnd(10)} ${v.join(", ")}`, "ok")); },
  contact() {
    say(`email  ${DATA.email}`, "ok");
    DATA.links.forEach((l) => say(`${l.label.padEnd(8)} ${l.href}`, "ok"));
  },
  theme(arg) {
    const id = arg.trim().toLowerCase();
    if (!id) { say("Themes: " + THEMES.map((t) => t.id).join(", "), "dim"); return say("usage: theme <name>", "dim"); }
    if (!themeById(id)) return say(`theme: unknown theme '${id}'. Try: ${THEMES.map((t) => t.id).join(", ")}`, "err");
    setTheme(id);
    say(`Theme set to ${themeById(id).name}.`, "ok");
  },
  git(arg) {
    const sub = arg.trim().split(/\s+/)[0] || "";
    if (sub === "log") {
      DATA.experience.forEach((e) => say(`${commitHash(e)}  ${e.role} @ ${e.org} (${e.when})`, "ok"));
      return say("(end of history - see experience.py)", "dim");
    }
    if (sub === "status") return sayAll(["On branch main", "Your branch is up to date with 'origin/main'.", "nothing to commit, working tree clean"], "ok");
    say("usage: git log | git status", "dim");
  },
  sudo(arg) {
    if (/^hire\s+me\b/i.test(arg)) {
      sayAll(["[sudo] password for guest: ********", "Permission granted. Excellent decision.", "Opening the contact form..."], "ok");
      return openFile("contact");
    }
    say("guest is not in the sudoers file. This incident will be reported.", "err");
    say("hint: some commands only work for people with taste.", "dim");
  },
  neofetch() {
    const art = ["  ____  ", " |  _ \\ ", " | |_) |", " |  __/ ", " |_|    "];
    const info = [
      `guest@portfolio`, "-----------------",
      `Role:     ${DATA.role}`, `Location: ${DATA.city}`,
      `Shell:    portfolio-sh 1.0`, `Theme:    ${themeById(document.documentElement.dataset.theme || "dark").name}`,
      `Files:    ${visible().length}`, `Stack:    ${Object.values(DATA.skills).flat().slice(0, 4).join(", ")}`,
    ];
    for (let i = 0; i < Math.max(art.length, info.length); i++) say(`${(art[i] || "").padEnd(10)}${info[i] || ""}`, i < art.length ? "ok" : "");
  },
  matrix() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return say("Wake up, Neo... (animation skipped: reduced motion is on)", "ok");
    const chars = "01abcdef<>/{}=+*#";
    let n = 0;
    const timer = setInterval(() => {
      say(Array.from({ length: 48 }, () => (Math.random() < 0.55 ? " " : chars[Math.floor(Math.random() * chars.length)])).join(""), "ok");
      if (++n >= 14) { clearInterval(timer); say("Wake up, Neo...", "dim"); }
    }, 90);
  },
  coffee() {
    sayAll(["    ( (", "     ) )", "  ........", "  |      |]", "  \\      /", "   `----'", "Brewing... build passes on the first try. Never happens."], "ok");
  },
  cowsay(arg) {
    const msg = arg || "hire me";
    sayAll([" " + "_".repeat(msg.length + 2), `< ${msg} >`, " " + "-".repeat(msg.length + 2), "        \\   ^__^", "         \\  (oo)\\_______", "            (__)\\       )\\/\\", "                ||----w |", "                ||     ||"], "ok");
  },
  rm(arg) {
    if (/-\w*r\w*f|-\w*f\w*r/.test(arg) && /\s\/(\s|\*|$)|^\//.test(" " + arg)) return say("Nice try. This portfolio has backups and a sense of humour.", "err");
    say("rm: permission denied (this is a read-only portfolio)", "err");
  },
  vim() { sayAll(["You are now inside vim.", "There is no escape. Just kidding: type :q! ... or just close the terminal."], "ok"); },
  nano() { SHELL.vim(); },
  exit() { say("logout", "dim"); toggleTerm(false); toast("You can't leave a portfolio. Pick a project instead."); },
  hack() { sayAll(["Accessing mainframe...", "Bypassing firewall...", "Downloading resume.pdf...", "Just kidding. Try: open resume.pdf"], "ok"); },
  echo(arg) { say(arg || ""); },
  date() { say(new Date().toString(), "ok"); },
  clear() { termOut.replaceChildren(); },
};

function runCommand(line) {
  const raw = line.trim();
  const echoed = el("div", "cmd");
  echoed.append(el("span", "dim", "guest@portfolio:~$ "), document.createTextNode(raw));
  termOut.append(echoed);
  if (!raw) return;
  termHistory.push(raw);
  termPos = termHistory.length;
  const sp = raw.indexOf(" ");
  const name = (sp < 0 ? raw : raw.slice(0, sp)).toLowerCase();
  const arg = sp < 0 ? "" : raw.slice(sp + 1).trim();
  if (Object.prototype.hasOwnProperty.call(SHELL, name)) SHELL[name](arg);
  else say(`${name}: command not found. Type 'help' to see what I can do.`, "err");
  termOut.scrollTop = termOut.scrollHeight;
}

function tabComplete() {
  const v = termIn.value, i = v.lastIndexOf(" ");
  if (i < 0) {
    if (!v) return;
    const cmds = Object.keys(SHELL).filter((c) => c.startsWith(v.toLowerCase()));
    if (cmds.length === 1) termIn.value = cmds[0] + " ";
    else if (cmds.length > 1) say(cmds.join("   "), "dim");
    return;
  }
  const stub = v.slice(i + 1).toLowerCase();
  const hits = visible().map(pathOf).filter((p) => p.toLowerCase().startsWith(stub));
  if (hits.length === 1) termIn.value = v.slice(0, i + 1) + hits[0];
  else if (hits.length > 1) say(hits.join("   "), "dim");
}

termIn.addEventListener("keydown", (e) => {
  if (e.key === "Enter") { runCommand(termIn.value); termIn.value = ""; }
  else if (e.key === "ArrowUp") { e.preventDefault(); if (termPos > 0) termIn.value = termHistory[--termPos]; }
  else if (e.key === "ArrowDown") { e.preventDefault(); termPos = Math.min(termPos + 1, termHistory.length); termIn.value = termHistory[termPos] || ""; }
  else if (e.key === "Tab") { e.preventDefault(); tabComplete(); }
  else if (e.key === "l" && e.ctrlKey) { e.preventDefault(); SHELL.clear(); }
});
termEl.addEventListener("click", (e) => { if (!getSelection().toString() && e.target !== termIn) termIn.focus(); });

function toggleTerm(force) {
  const show = typeof force === "boolean" ? force : termEl.hidden;
  termEl.hidden = !show;
  if (show) {
    if (!termStarted) { termStarted = true; say("Welcome! Type 'help' to see what you can do here.", "ok"); }
    termIn.focus();
  }
}
$("#termClose").addEventListener("click", () => toggleTerm(false));
$("#stTerm").addEventListener("click", () => toggleTerm());

/* ------------------------------ Edit actions --------------------------- */
function selectEditor() {
  const pane = $("#pane");
  const range = document.createRange();
  range.selectNodeContents(pane);
  const sel = getSelection();
  sel.removeAllRanges();
  sel.addRange(range);
}
async function writeClipboard(text, okMsg, showOnFail) {
  try { await navigator.clipboard.writeText(text); toast(okMsg); }
  // Blocked clipboard: show the text itself so it can still be copied by hand.
  catch { toast(showOnFail ? text : "Couldn't access the clipboard in this browser."); }
}
function copySelection() {
  const s = getSelection().toString();
  if (s) writeClipboard(s, "Copied selection.");
}
function copyFile() {
  const f = state.active && byId(state.active);
  if (f) writeClipboard(plain(f).join("\n"), `Copied ${f.name}.`);
}

/* ------------------------------- Menus --------------------------------- */
const resumeLink = DATA.links.find((l) => l.label === "resume");
const MENUS = [
  { label: "File", items: () => [
    { label: "Open file…", hint: "Ctrl+P", run: openPalette },
    "-",
    { label: "Close tab", disabled: !state.active, run: () => closeFile(state.active) },
    { label: "Close all tabs", disabled: !state.open.length, run: () => { state.open = []; state.active = null; history.replaceState(null, "", location.pathname); render(); } },
    "-",
    { label: "Download résumé", disabled: !resumeLink, run: downloadResume },
  ] },
  { label: "Edit", items: () => [
    { label: "Find file…", hint: "Ctrl+P", run: openPalette },
    "-",
    { label: "Select all", hint: "Ctrl+A", run: selectEditor },
    { label: "Copy", hint: "Ctrl+C", disabled: !getSelection().toString(), run: copySelection },
    { label: "Copy file contents", disabled: !state.active, run: copyFile },
  ] },
  { label: "View", items: () => [
    { label: "Command palette", hint: "Ctrl+P", run: openPalette },
    { label: "Search", hint: "Ctrl+Shift+F", run: () => showView("search") },
    { label: "Source control", run: () => showView("git") },
    { label: "Extensions", run: () => showView("ext") },
    "-",
    { label: "Toggle explorer", hint: "Ctrl+B", run: toggleSide },
    { label: "Toggle terminal", hint: "Ctrl+`", run: toggleTerm },
    { label: "Toggle assistant", run: () => toggleAsst() },
    { label: "Toggle light / dark", run: toggleTheme },
  ] },
  { label: "Go", items: () => FILES.filter((f) => !f.hidden).map((f) => ({ label: f.name, hint: f.dir, run: () => openFile(f.id) })) },
  { label: "Terminal", items: () => [
    { label: "Toggle terminal", hint: "Ctrl+`", run: () => toggleTerm() },
    { label: "New terminal session", run: () => { SHELL.clear(); toggleTerm(true); runCommand("help"); } },
    "-",
    { label: "Clear terminal", hint: "Ctrl+L", run: () => SHELL.clear() },
    { label: "Run: whoami", run: () => { toggleTerm(true); runCommand("whoami"); } },
    { label: "Run: projects", run: () => { toggleTerm(true); runCommand("projects"); } },
  ] },
  { label: "Help", items: () => [
    { label: "Keyboard shortcuts", run: () => openFile("shortcuts") },
    { label: "Contact", run: () => openFile("contact") },
  ] },
];

function initMenus() {
  const bar = $("#menubar");
  const wraps = [];
  const closeAll = () => wraps.forEach(({ btn, list }) => { list.hidden = true; btn.setAttribute("aria-expanded", "false"); });
  const open = (m, btn, list) => {
    closeAll();
    list.replaceChildren();
    m.items().forEach((it) => {
      const li = el("li");
      if (it === "-") { li.className = "menu__sep"; li.setAttribute("role", "separator"); }
      else {
        const b = el("button", "menu__item");
        b.type = "button"; b.setAttribute("role", "menuitem"); b.disabled = !!it.disabled;
        b.addEventListener("mousedown", (e) => e.preventDefault());
        b.append(el("span", null, it.label), el("small", null, it.hint || ""));
        b.addEventListener("click", () => { closeAll(); it.run(); });
        li.append(b);
      }
      list.append(li);
    });
    list.hidden = false;
    btn.setAttribute("aria-expanded", "true");
  };
  MENUS.forEach((m) => {
    const wrap = el("div", "menu");
    const btn = el("button", "menu__btn", m.label);
    btn.type = "button"; btn.setAttribute("aria-haspopup", "menu"); btn.setAttribute("aria-expanded", "false");
    const list = el("ul", "menu__list"); list.setAttribute("role", "menu"); list.hidden = true;
    btn.addEventListener("click", () => (list.hidden ? open(m, btn, list) : closeAll()));
    btn.addEventListener("mouseenter", () => { if (wraps.some((w) => !w.list.hidden) && list.hidden) open(m, btn, list); });
    wrap.append(btn, list); bar.append(wrap); wraps.push({ btn, list });
  });
  document.addEventListener("mousedown", (e) => { if (!bar.contains(e.target)) closeAll(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeAll(); });
}

/* ------------------------------- Chrome -------------------------------- */
function toggleSide() { app.classList.toggle("no-side"); syncActivity(); }
const THEMES = [
  { id: "dark", name: "Amber Dark", color: "#f2b138" },
  { id: "light", name: "Paper Light", color: "#a85d00" },
  { id: "tokyo", name: "Tokyo Night", color: "#7aa2f7" },
  { id: "mocha", name: "Catppuccin Mocha", color: "#cba6f7" },
  { id: "rose", name: "Ros\u00e9 Pine", color: "#eb6f92" },
  { id: "nord", name: "Nord", color: "#88c0d0" },
  { id: "gruvbox", name: "Gruvbox", color: "#fabd2f" },
];
const themeById = (id) => THEMES.find((t) => t.id === id);
const currentTheme = () => themeById(document.documentElement.dataset.theme) || THEMES[0];

function setThemeLabel() { $("#stTheme").textContent = currentTheme().name; }
function setTheme(id) {
  if (!themeById(id)) return;
  document.documentElement.dataset.theme = id;
  localStorage.setItem("theme", id);
  setThemeLabel();
  // Redrawing replaces the focused row; put focus back on the chosen theme.
  if (!$("#settings").hidden) { drawSettings(); $("#settings .set-row.is-on")?.focus(); }
}
function toggleTheme() { setTheme(currentTheme().id === "light" ? "dark" : "light"); }

function downloadResume() {
  if (!resumeLink) return toast("No r\u00e9sum\u00e9 linked yet.");
  const a = el("a"); a.href = resumeLink.href; a.download = ""; a.click();
}
function toggleFullscreen() {
  (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen())
    .catch(() => toast("Full screen isn't available in this browser."));
}

/* ------------------------------ Settings ------------------------------- */
const settingsEl = $("#settings");
let settingsReturn = null;
function toggleSettings(force) {
  const show = typeof force === "boolean" ? force : settingsEl.hidden;
  if (show) drawSettings();
  if (show) settingsReturn = document.activeElement;
  settingsEl.hidden = !show;
  $("#actSettings").setAttribute("aria-expanded", String(show));
  if (show) (settingsEl.querySelector(".set-row.is-on") || settingsEl.querySelector(".set-row"))?.focus();
  else if (settingsReturn && document.contains(settingsReturn)) settingsReturn.focus();
}

function drawSettings() {
  settingsEl.replaceChildren();
  const h2 = (t, first) => el("h2", first ? "is-first" : "", t);
  settingsEl.append(h2("Settings", true), h2("Color theme"));

  THEMES.forEach((t) => {
    const on = t.id === currentTheme().id;
    const row = el("button", "set-row" + (on ? " is-on" : ""));
    row.type = "button";
    row.setAttribute("aria-pressed", String(on));
    const dot = el("span", "set-dot"); dot.style.background = t.color;
    row.append(dot, el("span", "grow", t.name), el("span", "set-check", on ? "\u2713" : ""));
    row.addEventListener("click", () => setTheme(t.id));
    settingsEl.append(row);
  });

  settingsEl.append(el("hr"), h2("Quick actions"));
  [
    { label: "Command palette", hint: "Ctrl+P", run: openPalette },
    { label: "Toggle terminal", hint: "Ctrl+`", run: () => toggleTerm() },
    { label: "Toggle explorer", hint: "Ctrl+B", run: toggleSide },
    { label: "Ask the assistant", hint: "", run: () => toggleAsst(true) },
    { label: "Download r\u00e9sum\u00e9", hint: "", run: downloadResume },
    { label: "Toggle full screen", hint: "", run: toggleFullscreen },
  ].forEach((a) => {
    const row = el("button", "set-row");
    row.type = "button";
    row.append(el("span", "grow", a.label), el("small", null, a.hint));
    row.addEventListener("click", () => { toggleSettings(false); a.run(); });
    settingsEl.append(row);
  });

  settingsEl.append(el("hr"), h2("Keyboard shortcuts"));
  const keys = el("div", "set-keys");
  [["Ctrl P", "go to file"], ["Ctrl `", "toggle terminal"], ["Ctrl B", "toggle explorer"], ["Esc", "close panels"], ["\u2191 / \u2193", "terminal history"]]
    .forEach(([k, d]) => keys.append(el("kbd", null, k), el("span", null, d)));
  settingsEl.append(keys, el("hr"));
  settingsEl.append(el("p", "set-foot", `Built with plain HTML, CSS and JavaScript by ${DATA.name}.`));
}

$("#actSettings").addEventListener("click", () => toggleSettings());
$("#stTheme").addEventListener("click", () => toggleSettings());
document.addEventListener("mousedown", (e) => {
  if (!settingsEl.hidden && !settingsEl.contains(e.target) && !e.target.closest("#actSettings, #stTheme")) toggleSettings(false);
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !settingsEl.hidden) toggleSettings(false); });

$("#menuBtn").addEventListener("click", toggleSide);
$("#actExplorer").addEventListener("click", () => showView("explorer"));
$("#actSearch").addEventListener("click", () => showView("search"));
$("#actGit").addEventListener("click", () => showView("git"));
$("#actExt").addEventListener("click", () => showView("ext"));
$("#paletteBtn").addEventListener("click", openPalette);

document.addEventListener("keydown", (e) => {
  const mod = e.ctrlKey || e.metaKey;
  if (mod && e.key.toLowerCase() === "p") { e.preventDefault(); palette.hidden ? openPalette() : closePalette(); }
  else if (mod && e.shiftKey && e.key.toLowerCase() === "f") { e.preventDefault(); showView("search"); }
  else if (mod && e.key.toLowerCase() === "b") { e.preventDefault(); toggleSide(); }
  else if (mod && e.key.toLowerCase() === "a" && !/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) { e.preventDefault(); selectEditor(); }
  else if (e.ctrlKey && e.key === "`") { e.preventDefault(); toggleTerm(); }
  else if (e.key === "Escape" && !palette.hidden) closePalette();
});

/* ---------------------------- Window buttons --------------------------- */
const toastEl = $("#toast");
let toastTimer;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("is-on"), 2600);
}
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

$("#dotClose").addEventListener("click", () => toast(pick([
  "Can't close a portfolio. It's open for business.",
  "Nice try. This tab is staying right here.",
  "Close? I was just getting started.",
  "Ctrl+W won't save you either.",
])));

$("#dotMin").addEventListener("click", () => {
  toast(pick([
    "Minimising is for portfolios with less to show.",
    "Nowhere to minimise to. Have a wobble instead.",
  ]));
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    app.classList.remove("is-wobbling");
    void app.offsetWidth; // restart the animation
    app.classList.add("is-wobbling");
  }
});

$("#dotFull").addEventListener("click", async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    toast("Full screen isn't available in this browser.");
  }
});

/* ------------------------------- Assistant ----------------------------- */
// A small scripted assistant: it matches keywords and answers from DATA.
// No network calls, no API key. (A real LLM would need a server to keep its key private.)
const asst = $("#asst"), asstLog = $("#asstLog"), asstInput = $("#asstInput");
const FIRST = DATA.name.split(" ")[0];
let asstStarted = false;

const SUGGESTIONS = ["What have you built?", "What's your tech stack?", "Where have you worked?", "How can I contact you?"];

function projectActions(list) {
  return list.slice(0, 3).map((p) => ({ label: `${p.title} \u2197`, open: slug(DATA.projects.indexOf(p)) }));
}

function skillAliases() {
  const out = [];
  Object.entries(DATA.skills).forEach(([group, items]) => items.forEach((s) => {
    const names = new Set([s.toLowerCase()]);
    s.toLowerCase().split(/[^a-z0-9+#.]+/).filter((w) => w.length >= 3).forEach((w) => names.add(w));
    out.push({ skill: s, group, names: [...names] });
  }));
  return out;
}

function answer(raw) {
  const q = raw.toLowerCase().trim();
  const has = (re) => re.test(q);

  if (!q) return null;
  if (has(/^(hi|hello|hey|yo|hiya|good (morning|afternoon|evening))\b/) && q.split(/\s+/).length <= 4)
    return { text: `Hi! I'm a little scripted assistant for ${DATA.name}'s portfolio. Ask me about projects, skills, experience or how to get in touch.` };

  // a specific project by name
  const byName = DATA.projects.find((p) => q.includes(p.title.toLowerCase()));
  if (byName)
    return { text: `${byName.title} (${byName.year}): ${byName.description} Built with ${byName.stack.join(", ")}.`, actions: projectActions([byName]) };

  if (has(/(\bctf\b|capture the flag|write-?ups?|hack ?for ?gov|champion|award|achievement|competition)/))
    return {
      text: `My team NullBytez won the HackForGov 5 MIMAROPA regional (September 2026) and is in the National Finals this December. I write up what I solve: ${DATA.writeups.length} picks are here, out of 28 on Notion.`,
      actions: [{ label: "writeups/ ↗", open: "writeups-index" }, { label: "achievements.log ↗", open: "achievements" }],
    };

  // a specific skill or technology
  const hit = skillAliases().find((s) => s.names.some((n) => new RegExp("(^|[^a-z0-9])" + n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "($|[^a-z0-9])").test(q)));
  if (hit) {
    const used = DATA.projects.filter((p) => p.stack.some((t) => hit.names.includes(t.toLowerCase())));
    return {
      text: `Yes, ${hit.skill} is on my ${hit.group} list.` + (used.length ? ` I've used it in ${used.map((p) => p.title).join(", ")}.` : ""),
      actions: used.length ? projectActions(used) : [{ label: "skills.yaml \u2197", open: "skills" }],
    };
  }

  if (has(/(resume|r\u00e9sum\u00e9|\bcv\b)/))
    return { text: resumeLink ? "You can download my r\u00e9sum\u00e9 as a PDF." : "My r\u00e9sum\u00e9 isn't linked yet, but the experience file has the highlights.", actions: resumeLink ? [{ label: "Download r\u00e9sum\u00e9", run: downloadResume }] : [{ label: "experience.py \u2197", open: "experience" }] };

  if (has(/(contact|e-?mail|reach|hire|hiring|available|availability|message|linkedin|github|get in touch|talk)/)) {
    const open = (DATA.now || []).find((n) => /open/i.test(n.k));
    return { text: `${open ? open.v + ". " : ""}The quickest way is email: ${DATA.email}. There's also a message form in contact.sh.`, actions: [{ label: "contact.sh \u2197", open: "contact" }] };
  }

  if (has(/(project|built|build|made|portfolio|showcase|side)/))
    return { text: `Here are ${DATA.projects.length} things I've built: ` + DATA.projects.map((p) => p.title).join(", ") + ". Tap one to read more.", actions: projectActions(DATA.projects) };

  if (has(/(skill|stack|tech|language|tools?|framework|know|good at|expert)/))
    return { text: Object.entries(DATA.skills).map(([g, v]) => `${g}: ${v.join(", ")}`).join("\n"), actions: [{ label: "skills.yaml \u2197", open: "skills" }] };

  if (has(/(experience|job|worked|work history|career|employ|company|intern|education|study|degree|university)/))
    return { text: DATA.experience.map((e) => `${e.when}: ${e.role}, ${e.org}`).join("\n"), actions: [{ label: "experience.py \u2197", open: "experience" }] };

  if (has(/(where|location|based|city|live|country)/))
    return { text: `I'm based in ${DATA.city}.` };

  if (has(/(who|about|yourself|introduce|tell me|background|bio)/))
    return { text: `${DATA.name} is a ${DATA.role.toLowerCase()} in ${DATA.city}. ${DATA.intro}`, actions: [{ label: "about.md \u2197", open: "about" }] };

  if (has(/(help|what can|what do you|how do you work|commands?)/))
    return { text: "I can talk about projects, skills, experience, r\u00e9sum\u00e9 and contact details. Try one of the suggestions below, or name a technology like React." };

  return { text: "I'm only a small scripted assistant, so I didn't catch that. Try asking about projects, skills, experience or contact." };
}

function addMsg(role, text, actions) {
  const m = el("div", "msg msg--" + (role === "me" ? "me" : "bot"));
  text.split("\n").forEach((line, i) => { if (i) m.append(document.createElement("br")); m.append(document.createTextNode(line)); });
  if (actions && actions.length) {
    const box = el("div", "msg__actions");
    actions.forEach((a) => {
      const b = el("button", null, a.label);
      b.type = "button";
      b.addEventListener("click", () => (a.run ? a.run() : openFile(a.open)));
      box.append(b);
    });
    m.append(box);
  }
  asstLog.append(m);
  asstLog.scrollTop = asstLog.scrollHeight;
  return m;
}

function ask(text) {
  const q = text.trim();
  if (!q) return;
  addMsg("me", q);
  const reply = answer(q);
  const instant = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const typing = addMsg("bot", "\u2026");
  typing.classList.add("msg--typing");
  setTimeout(() => {
    typing.remove();
    addMsg("bot", reply.text, reply.actions);
  }, instant ? 0 : 450);
}

function drawChips() {
  const box = $("#asstChips");
  box.replaceChildren();
  SUGGESTIONS.forEach((s) => {
    const b = el("button", null, s);
    b.type = "button";
    b.addEventListener("click", () => ask(s));
    box.append(b);
  });
}

function toggleAsst(force) {
  const show = typeof force === "boolean" ? force : asst.hidden;
  asst.hidden = !show;
  app.classList.toggle("has-asst", show);
  $("#actAsst").classList.toggle("is-on", show);
  $("#actAsst").setAttribute("aria-pressed", String(show));
  if (show) {
    if (!asstStarted) {
      asstStarted = true;
      addMsg("bot", `Hi, I'm ${FIRST}'s portfolio assistant. Ask me about projects, skills, experience or how to get in touch.`);
      drawChips();
    }
    asstInput.focus();
  }
}

$("#actAsst").addEventListener("click", () => toggleAsst());
$("#asstClose").addEventListener("click", () => toggleAsst(false));
$("#asstForm").addEventListener("submit", (e) => { e.preventDefault(); const v = asstInput.value; asstInput.value = ""; ask(v); });
asst.addEventListener("keydown", (e) => { if (e.key === "Escape") toggleAsst(false); });

/* --------------------------- Sidebar views ----------------------------- */
const VIEWS = {
  explorer: { btn: "#actExplorer", panel: "#viewExplorer", title: "Explorer" },
  search: { btn: "#actSearch", panel: "#viewSearch", title: "Search" },
  git: { btn: "#actGit", panel: "#viewGit", title: "Source Control" },
  ext: { btn: "#actExt", panel: "#viewExt", title: "Extensions" },
};
state.view = "explorer";

function syncActivity() {
  const open = !app.classList.contains("no-side");
  Object.entries(VIEWS).forEach(([k, v]) => {
    const on = open && state.view === k;
    $(v.btn).classList.toggle("is-on", on);
    $(v.btn).setAttribute("aria-pressed", String(on));
  });
}

function showView(name) {
  const open = !app.classList.contains("no-side");
  if (open && state.view === name) { app.classList.add("no-side"); syncActivity(); return; }
  state.view = name;
  app.classList.remove("no-side");
  Object.entries(VIEWS).forEach(([k, v]) => { $(v.panel).hidden = k !== name; });
  $("#sbTitle").textContent = VIEWS[name].title;
  syncActivity();
  if (name === "search") { $("#searchIn").focus(); $("#searchIn").select(); }
}

function revealLine(i) {
  const row = $("#pane").querySelector(`.row[data-line="${i}"]`);
  if (!row) return;
  row.scrollIntoView({ block: "center" });
  row.classList.add("flash");
  setTimeout(() => row.classList.remove("flash"), 1800);
}
function openAt(id, line) { openFile(id); if (line != null && line >= 0) revealLine(line); }

function highlight(text, needle) {
  const frag = document.createDocumentFragment();
  const low = text.toLowerCase();
  let pos = 0, at;
  while ((at = low.indexOf(needle, pos)) >= 0) {
    if (at > pos) frag.append(document.createTextNode(text.slice(pos, at)));
    frag.append(el("mark", null, text.slice(at, at + needle.length)));
    pos = at + needle.length;
  }
  if (pos < text.length) frag.append(document.createTextNode(text.slice(pos)));
  return frag;
}

function runSearch() {
  const out = $("#searchOut");
  out.replaceChildren();
  const q = $("#searchIn").value.trim();
  if (q.length < 2) { out.append(el("p", "side-note", "Type at least 2 characters to search every file.")); return; }
  const needle = q.toLowerCase();
  let total = 0, fileCount = 0;
  const groups = [];
  visible().forEach((f) => {
    if (!f.lines || f.view === "home" || f.download) return;
    const hits = [];
    plain(f).forEach((line, i) => { if (line.toLowerCase().includes(needle)) hits.push({ i, line }); });
    if (hits.length) { groups.push({ f, hits }); total += hits.length; fileCount++; }
  });
  if (!total) { out.append(el("p", "side-note", `No results for "${q}".`)); return; }
  out.append(el("p", "side-note", `${total} result${total === 1 ? "" : "s"} in ${fileCount} file${fileCount === 1 ? "" : "s"}`));
  let shown = 0;
  groups.forEach(({ f, hits }) => {
    const head = el("div", "sr-file");
    head.append(fileIcon(f.lang), el("span", null, pathOf(f)), el("small", null, String(hits.length)));
    out.append(head);
    hits.forEach(({ i, line }) => {
      if (shown++ >= 200) return;
      const t = line.trim();
      const idx = t.toLowerCase().indexOf(needle);
      const snip = t.length > 70 ? (idx > 20 ? "\u2026" + t.slice(idx - 20, idx + 50) : t.slice(0, 70)) : t;
      const b = el("button", "sr-hit");
      b.type = "button";
      const txt = el("span", "sr-text");
      txt.append(highlight(snip, needle));
      b.append(el("span", "sr-ln", String(i + 1)), txt);
      b.addEventListener("click", () => openAt(f.id, i));
      out.append(b);
    });
  });
}
$("#searchIn").addEventListener("input", runSearch);
$("#searchIn").addEventListener("keydown", (e) => { if (e.key === "Escape") { $("#searchIn").value = ""; runSearch(); } });
runSearch();

/* extensions: your skills as "installed" extensions */
function buildExt() {
  const out = $("#extOut");
  out.replaceChildren();
  const q = $("#extIn").value.trim().toLowerCase();
  const skillLines = byId("skills") ? plain(byId("skills")) : [];
  let n = 0;
  const list = el("div", "ext-list");
  Object.entries(DATA.skills).forEach(([group, items], gi) => {
    items.forEach((name) => {
      if (q && !name.toLowerCase().includes(q) && !group.toLowerCase().includes(q)) return;
      n++;
      const card = el("button", "ext");
      card.type = "button";
      const badge = el("span", "ext__badge", name.replace(/[^A-Za-z0-9]/g, "").slice(0, 2).toUpperCase() || "?");
      badge.dataset.n = String(gi % 5);
      const body = el("span", "ext__body");
      body.append(el("strong", null, name), el("small", null, group), el("em", null, "\u2713 Installed"));
      card.append(badge, body);
      card.addEventListener("click", () => openAt("skills", skillLines.findIndex((l) => l.includes(name))));
      list.append(card);
    });
  });
  out.append(el("p", "side-note", `INSTALLED (${n})`), n ? list : el("p", "side-note", "No extensions match."));
}
$("#extIn").addEventListener("input", buildExt);

/* source control: work history as commits */
function commitHash(e) {
  let h = 5381;
  for (const c of `${e.role}|${e.org}|${e.when}`) h = ((h << 5) + h + c.charCodeAt(0)) >>> 0;
  return h.toString(16).padStart(8, "0").slice(0, 7);
}
function buildGit() {
  const root = $("#viewGit");
  root.replaceChildren();
  const branch = el("div", "git-branch");
  branch.append(el("span", "git-branch__ico", "\u2387"), el("strong", null, "main"), el("small", null, "\u2713 up to date"));
  root.append(branch, el("p", "side-note", "CHANGES"), el("p", "git-clean", "No changes. Working tree clean."), el("p", "side-note", "COMMITS"));
  const expLines = byId("experience") ? plain(byId("experience")) : [];
  DATA.experience.forEach((e) => {
    const b = el("button", "commit");
    b.type = "button";
    const top = el("span", "commit__top");
    top.append(el("strong", null, e.role), el("code", null, commitHash(e)));
    b.append(top, el("small", null, `${e.org} \u00b7 ${e.when}`));
    b.addEventListener("click", () => openAt("experience", expLines.findIndex((l) => l.includes(e.org))));
    root.append(b);
  });
}

/* ------------------------- Not found + persistence --------------------- */
function makeNotFound(name) {
  const shown = name.slice(0, 60);
  const low = shown.toLowerCase();
  const near = visible().filter((f) => f.id !== "home" && (f.id.includes(low) || low.includes(f.id) || f.name[0].toLowerCase() === low[0])).slice(0, 3);
  const idx = FILES.findIndex((f) => f.id === "notfound");
  if (idx >= 0) FILES.splice(idx, 1);
  FILES.push({
    id: "notfound", name: "not-found.log", dir: "", lang: "log", hidden: true,
    lines: [
      [tk("t-com", "// 404")],
      [tk("t-head", "FileNotFoundError"), tk("t-punc", ": "), tk("t-str", `'${shown}'`)],
      blank(),
      [tk("t-com", "# That file doesn't exist (yet).")],
      [tk("t-key", "did_you_mean"), tk("t-punc", near.length ? " = [" : " = []")],
      ...near.map((f) => [tk("t-punc", "    "), tk("t-link", f.name, { open: f.id }), tk("t-punc", ",")]),
      ...(near.length ? [[tk("t-punc", "]")]] : []),
      blank(),
      [tk("t-key", "go_home"), tk("t-punc", " = "), tk("t-link", "index.tsx", { open: "home" })],
    ],
  });
}

const TAB_KEY = "tabs";
function saveTabs() {
  try {
    localStorage.setItem(TAB_KEY, JSON.stringify({
      open: state.open.filter((id) => id !== "notfound"),
      active: state.active === "notfound" ? null : state.active,
    }));
  } catch (e) { /* storage unavailable */ }
}
function loadTabs() {
  try { return JSON.parse(localStorage.getItem(TAB_KEY) || "{}") || {}; } catch (e) { return {}; }
}

/* -------------------------------- Boot --------------------------------- */
initMenus();
setThemeLabel();
if (isMobile()) app.classList.add("no-side");
buildExt();
buildGit();
let start = location.hash.slice(1);
try { start = decodeURIComponent(start); } catch (e) { /* keep raw */ }
const openable = (id) => byId(id) && !byId(id).download && !byId(id).hidden;
const saved = loadTabs();
state.open = (Array.isArray(saved.open) ? saved.open : []).filter((id, i, a) => openable(id) && a.indexOf(id) === i);
if (start && start !== "resume" && !openable(start)) {
  makeNotFound(start);
  state.open.push("notfound");
  openFile("notfound");
} else if (openable(start)) {
  openFile(start);
} else {
  openFile(openable(saved.active) ? saved.active : state.open[0] || "home");
}
