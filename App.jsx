import { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  Github, Linkedin, Mail, MapPin, ArrowUpRight, Download,
  Database, Cpu, Code2, GraduationCap, Award, ExternalLink, Menu, X,
  Boxes, Sparkles
} from "lucide-react";

/* =============================================================
   PORTFOLIO — Bita Khodadad Kouchaki
   "OBSIDIAN" — cinematic dark AI/data-engineering aesthetic.
   Layered onyx surfaces, electric-teal accents, topology mesh
   background, mouse-reactive light trail.
   ============================================================= */

/* ---------------------- DATA ---------------------- */
const profile = {
  name: "Bita Khodadad Kouchaki",
  rotatingTitles: [
    "Data Engineering Co-op",
    "Analytics & Pipelines",
    "AI Quality & Evaluation",
    "Computer Science @ York",
  ],
  tagline:
    "I turn raw, messy data into reliable systems and clear insight — from enterprise pipelines to AI evaluation.",
  location: "Toronto, Ontario, Canada",
  email: "bitakoucheki@gmail.com",
  linkedin: "https://www.linkedin.com/in/bitakhodadadkouchaki",
  github: "https://github.com/your-username",
  resumeFile: "/Bita_Khodadad_Kouchaki_Resume.pdf",
};

const about = {
  paragraphs: [
    "I'm a Computer Science student at York University with a focus that has steadily sharpened toward one thing: building dependable systems out of data. What started as coursework in databases and algorithms has become hands-on work with production-grade enterprise data platforms.",
    "Right now I'm a Data Engineering Co-op on the Enterprise Analytics & Data team at Meridian Credit Union, where I work with Microsoft Fabric, SQL, and modern data technologies to support data pipelines, transformation workflows, and architecture that drive analytics across the organization.",
    "Before this, I spent time in AI quality and evaluation — training, prompting, and stress-testing large language models and AI agent workflows. That taught me to think adversarially about systems: to find edge cases, surface failure modes, and care deeply about correctness. I bring that same rigor to data.",
  ],
  highlights: [
    { label: "Current focus", value: "Data" },
    { label: "Languages", value: "Py · SQL · Java · JS" },
    { label: "AI evaluation", value: "LLMs + Agents" },
    { label: "Graduating", value: "2027" },
  ],
};

const experience = [
  {
    company: "Meridian Credit Union",
    role: "Data Engineering Co-op (Intern)",
    period: "May 2026 — Present",
    location: "Enterprise Analytics & Data",
    current: true,
    bullets: [
      "Support development of Meridian's enterprise data platform as a co-op student — contributing to data architecture, ingestion pipelines, and transformation workflows alongside the team.",
      "Work with Microsoft Fabric, SQL, and modern data technologies to help structure, govern, and surface data for analytics across the organization.",
      "Gain hands-on exposure to how enterprise-scale data is managed, governed, and leveraged for business insight.",
    ],
    stack: ["Microsoft Fabric", "SQL", "Data Pipelines", "Data Governance"],
  },
  {
    company: "Fleet AI, Inc.",
    role: "AI QA Analyst & Task Designer",
    period: "Feb 2026 — Present",
    location: "Remote",
    bullets: [
      "Evaluate and validate AI agent workflows across enterprise environments — assessing task accuracy, execution consistency, and reliability.",
      "Review verifier logic and evaluation criteria to surface model capability gaps and meaningful failure modes.",
      "Design structured tasks and evaluation scenarios that train and benchmark AI agents, focused on edge-case coverage.",
    ],
    stack: ["Agentic Workflows", "QA Engineering", "Task Design", "Verifier Logic"],
  },
  {
    company: "Outlier (Braintrust)",
    role: "LLM Code Evaluation Analyst",
    period: "Nov 2024 — Dec 2025",
    location: "Remote",
    bullets: [
      "Contributed to training and optimizing large language models on code generation tasks across Python, Java, and C.",
      "Evaluated model-generated code for correctness, efficiency, and instruction adherence; authored corrected solutions to feed back into training.",
      "Designed high-impact prompts that surfaced model weaknesses, contributing to a measured 15% improvement in response accuracy during evaluations.",
    ],
    stack: ["Python", "Java", "C", "Prompt Engineering", "Code Review"],
  },
  {
    company: "York Region",
    role: "IT Support Analyst — Internship",
    period: "May 2024 — Aug 2024",
    location: "Newmarket, Ontario",
    bullets: [
      "Provided comprehensive IT support, resolving hardware, software, and system issues across the organization through a ticketing system.",
      "Logged and tracked support tickets, ensuring timely resolution and clear communication with users.",
      "Documented recurring issues and solutions to streamline support workflows.",
    ],
    stack: ["Technical Support", "Documentation", "Troubleshooting", "Ticketing"],
  },
];

const projects = [
  {
    name: "TaskPilot",
    subtitle: "AI-Assisted Task Management System",
    description:
      "A full-stack task management and scheduling platform that pairs calendar-style scheduling with AI-assisted workload balancing. The system automatically detects overloaded schedules, suggests smarter task distribution, and intelligently reschedules around timing, priority, and availability.",
    implementation:
      "Built on the PERN stack with a normalized PostgreSQL schema, RESTful APIs in Express/Node, and a React front end supporting calendar views and prioritization logic.",
    outcome:
      "Delivers a more adaptive alternative to conventional calendar apps — with conflict detection, dynamic rescheduling, and context-aware organization at its core.",
    stack: ["PostgreSQL", "Express", "React", "Node.js", "REST APIs"],
    links: { github: "#", demo: "#" },
    accent: "#2dd4bf",
  },
  {
    name: "Motif",
    subtitle: "Live-Coded Music Engine",
    description:
      "A browser-based generative music system built around one idea: what if a composition could have logic, not just notes? Motif lets you write music that evolves, reacts, and surprises — driven by conditions and loops rather than a fixed timeline.",
    implementation:
      "A custom JavaScript DSL layered on the Web Audio API, with modular audio modules, an event scheduler, and a scrolling piano-roll canvas that visualizes each beat as it triggers.",
    outcome:
      "Produced complete tracks end-to-end — from rhythm coding to mastering — showcasing modular audio design, real-time visualization, and a blend of engineering with a classical music background.",
    stack: ["JavaScript", "Web Audio API", "Tone.js / Strudel", "Canvas"],
    links: { github: "#", demo: "#" },
    accent: "#22d3ee",
  },
  {
    name: "Hotel Booking Database",
    subtitle: "Relational Data System",
    description:
      "A normalized relational database system for a hotel booking platform, designed from ER diagrams through to optimized, production-style SQL.",
    implementation:
      "Modeled rooms, guests, and reservations with enforced referential integrity, then wrote and tuned SQL queries to manage relationships and extract insight from booking data.",
    outcome:
      "A reliable, consistent schema with performant queries that simulate real-world booking workflows and prevent data inconsistency.",
    stack: ["SQL", "Database Design", "ER Modeling", "Query Optimization"],
    links: { github: "#", demo: null },
    accent: "#818cf8",
  },
];

const skillGroups = [
  { title: "Data & Analytics", icon: Database, skills: ["SQL", "Microsoft Fabric", "PostgreSQL", "Data Pipelines", "Data Modeling", "ER Design"] },
  { title: "Languages", icon: Code2, skills: ["Python", "Java", "JavaScript", "C / C++", "HTML", "SQL"] },
  { title: "Engineering & Practice", icon: Cpu, skills: ["Algorithms & Data Structures", "REST APIs", "Software Design", "Testing & Debugging", "Code Review", "Git"] },
  { title: "AI & Evaluation", icon: Sparkles, skills: ["LLM Evaluation", "Prompt Engineering", "Agentic Workflow QA", "Task Design", "Machine Learning (basic)"] },
];

const education = [
  {
    school: "York University",
    credential: "BSc (Specialized Honours), Computer Science",
    period: "2023 — 2027 (Expected)",
    detail: "Coursework: Data Structures & Algorithms, Databases, Applied Machine Learning, Artificial Intelligence, Operating Systems, Probability & Statistics, Theory of Computation.",
  },
  {
    school: "Sampad — Nat'l Org. for Development of Exceptional Talents",
    credential: "Diploma, Mathematics & Physics",
    period: "Graduated 2022",
    detail: "GPA 19.20 / 20 · Kerman, Iran.",
  },
];

const certifications = [
  ["Foundations of Cybersecurity", "Google", "2025"],
  ["Manage Security Risks", "Google", "2025"],
  ["The Bits and Bytes of Computer Networking", "Google", "2024"],
  ["Technical Support Fundamentals", "Google", "2024"],
  ["Music Production", "Ableton", "2022"],
  ["CS50: Python & AI", "Harvard", "Ongoing"],
  ["Supervised Machine Learning", "Stanford / DeepLearning.AI", "Ongoing"],
];

const achievements = [
  { title: "Dean's Honour Roll", detail: "York University — recognized for sustained academic excellence." },
  { title: "Teaching Assistant — Discrete Mathematics", detail: "York University." },
  { title: "Peer Mentor — Computer Science Department", detail: "York University." },
  { title: "President, Mathematics Club", detail: "Sampad High School." },
  { title: "Hackathon Volunteer — ElleHacks 2024", detail: "Supported one of Canada's largest women-focused hackathons." },
  { title: "Orientation Volunteer", detail: "York University." },
];

const navItems = ["About", "Experience", "Projects", "Skills", "Education", "Contact"];

/* ============================================================
   BACKGROUND — "OBSIDIAN MESH"
   Cinematic. Three layered effects on near-black canvas:
     1) Faint hex topology pattern (static, very low alpha)
     2) Slow-drifting node mesh with electric-teal links that
        brighten near the cursor — feels like a live AI graph
     3) Mouse-reactive light trail — soft cyan plume that
        follows movement with smoothed decay
   No flying packets, no perspective floors. Just intelligent
   ambient motion. Pure canvas, perf-scaled, reduced-motion safe.
   ============================================================ */
function ObsidianMesh() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d", { alpha: true });
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    ctx.scale(dpr, dpr);

    let raf;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = w < 768;

    // --- nodes ---
    const NODE_COUNT = mobile ? 26 : 56;
    const LINK = mobile ? 140 : 190;
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999, on: false };
    const nodes = Array.from({ length: NODE_COUNT }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.15,
      vy: (Math.random() - 0.5) * 0.15,
      r: Math.random() * 1.1 + 0.6,
    }));

    // --- hex topology dot pattern (precomputed positions) ---
    const hexDots = [];
    const HEX = 44;
    for (let row = 0; row * (HEX * 0.866) < h + HEX; row++) {
      const y = row * HEX * 0.866;
      const offset = row % 2 ? HEX / 2 : 0;
      for (let col = 0; col * HEX + offset < w + HEX; col++) {
        hexDots.push({ x: col * HEX + offset, y });
      }
    }

    // smoothed cursor for the trail
    let trailX = -9999, trailY = -9999;

    const draw = () => {
      // soft fade (no full clear) gives a trailing cinematic feel
      ctx.fillStyle = "rgba(4,6,11,0.55)";
      ctx.fillRect(0, 0, w, h);

      // 1) HEX TOPOLOGY DOTS — extremely faint, static
      ctx.fillStyle = "rgba(45,212,191,0.04)";
      for (const d of hexDots) {
        ctx.beginPath();
        ctx.arc(d.x, d.y, 0.7, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3) MOUSE LIGHT TRAIL (drawn under nodes for depth)
      if (mouse.on) {
        // smooth trail toward cursor
        trailX += (mouse.x - trailX) * 0.08;
        trailY += (mouse.y - trailY) * 0.08;
        const grad = ctx.createRadialGradient(trailX, trailY, 0, trailX, trailY, 220);
        grad.addColorStop(0, "rgba(34,211,238,0.10)");
        grad.addColorStop(0.5, "rgba(34,211,238,0.04)");
        grad.addColorStop(1, "rgba(34,211,238,0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(trailX, trailY, 220, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2) NODE MESH
      for (let i = 0; i < nodes.length; i++) {
        const p = nodes[i];
        if (!reduce) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < -10) p.x = w + 10;
          if (p.x > w + 10) p.x = -10;
          if (p.y < -10) p.y = h + 10;
          if (p.y > h + 10) p.y = -10;
        }

        // links to neighbours — base muted slate
        for (let j = i + 1; j < nodes.length; j++) {
          const q = nodes[j];
          const dx = p.x - q.x, dy = p.y - q.y, d = Math.hypot(dx, dy);
          if (d < LINK) {
            // brighten links that pass near the cursor
            let energy = 0;
            if (mouse.on) {
              const mx = (p.x + q.x) / 2, my = (p.y + q.y) / 2;
              const md = Math.hypot(mouse.x - mx, mouse.y - my);
              if (md < 200) energy = (1 - md / 200) * 0.6;
            }
            const baseAlpha = (1 - d / LINK) * 0.10;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            if (energy > 0.05) {
              ctx.strokeStyle = `rgba(45,212,191,${baseAlpha + energy * 0.35})`;
              ctx.lineWidth = 0.6 + energy * 0.6;
            } else {
              ctx.strokeStyle = `rgba(100,116,139,${baseAlpha})`;
              ctx.lineWidth = 0.5;
            }
            ctx.stroke();
          }
        }

        // node dot — brighter if near cursor
        let nodeAlpha = 0.35;
        if (mouse.on) {
          const md = Math.hypot(mouse.x - p.x, mouse.y - p.y);
          if (md < 200) nodeAlpha += (1 - md / 200) * 0.5;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(148,163,184,${nodeAlpha})`;
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };
    draw();

    const onR = () => {
      w = window.innerWidth; h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr; canvas.height = h * dpr;
      canvas.style.width = w + "px"; canvas.style.height = h + "px";
      ctx.scale(dpr, dpr);
    };
    const onM = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.on = true; if (trailX < -1000) { trailX = e.clientX; trailY = e.clientY; } };
    const onL = () => { mouse.on = false; mouse.x = -9999; mouse.y = -9999; };
    window.addEventListener("resize", onR);
    window.addEventListener("mousemove", onM);
    window.addEventListener("mouseout", onL);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onR);
      window.removeEventListener("mousemove", onM);
      window.removeEventListener("mouseout", onL);
    };
  }, []);
  return <canvas ref={ref} aria-hidden className="fixed inset-0 h-full w-full" style={{ zIndex: 0 }} />;
}

/* ---------------------- SHARED ---------------------- */
const Reveal = ({ children, delay = 0, y = 28, className = "" }) => (
  <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}>
    {children}
  </motion.div>
);

/* Section title — strong, bright, cinematic */
const SectionTitle = ({ index, kicker, children }) => (
  <div className="mb-14">
    <div className="flex items-center gap-3">
      <span className="font-mono text-xs sm:text-sm font-medium tracking-[0.4em] text-teal-300">{index}</span>
      <span className="h-px w-10 bg-teal-300/40" />
      <span className="font-mono text-xs tracking-[0.3em] text-slate-200 uppercase">{kicker}</span>
    </div>
    <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight" style={{ fontFamily: '"Sora",sans-serif', letterSpacing: '-0.02em' }}>{children}</h2>
  </div>
);

/* Surface — the standard dark card. Layered, not transparent. */
const cardSurface = "rounded-2xl border border-white/[0.07] bg-[#0a0e16]/90 backdrop-blur-xl";
const cardHover = "transition-all duration-300 hover:border-teal-400/40 hover:bg-[#0d1320]/95 hover:shadow-[0_8px_40px_-10px_rgba(45,212,191,0.25)]";

/* ---------------------- NAVBAR ---------------------- */
function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const go = (id) => { document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" }); setOpen(false); };
  return (
    <header className={`fixed top-0 z-50 w-full transition-all duration-300 ${scrolled ? "backdrop-blur-xl bg-[#04060b]/90 border-b border-white/[0.06]" : ""}`}>
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="font-mono text-sm tracking-widest text-teal-300 hover:text-teal-200 transition">
          BKK<span className="text-slate-500">.dev</span>
        </button>
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((n) => (
            <button key={n} onClick={() => go(n)} className="text-sm font-medium text-slate-200 hover:text-teal-300 transition relative group">
              {n}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-teal-400 group-hover:w-full transition-all duration-300" />
            </button>
          ))}
          <a href={profile.resumeFile} download className="flex items-center gap-2 rounded-full border border-teal-400/60 px-4 py-1.5 text-sm font-medium text-teal-300 hover:bg-teal-400/10 transition">
            <Download size={14} /> Resume
          </a>
        </div>
        <button className="md:hidden text-slate-100" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-[#04060b]/97 backdrop-blur-xl border-b border-white/[0.06]">
            <div className="flex flex-col px-6 py-4 gap-4">
              {navItems.map((n) => <button key={n} onClick={() => go(n)} className="text-left text-slate-100 hover:text-teal-300">{n}</button>)}
              <a href={profile.resumeFile} download className="text-teal-300">↓ Resume</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ---------------------- HERO ---------------------- */
function Hero() {
  const [idx, setIdx] = useState(0);
  useEffect(() => { const t = setInterval(() => setIdx((i) => (i + 1) % profile.rotatingTitles.length), 2600); return () => clearInterval(t); }, []);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 400], [0, 120]);
  const op = useTransform(scrollY, [0, 350], [1, 0]);
  return (
    <section className="relative flex min-h-screen items-center px-6">
      <motion.div style={{ y, opacity: op }} className="mx-auto max-w-6xl w-full">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/[0.06] px-4 py-1.5 mb-8">
          <span className="h-1.5 w-1.5 rounded-full bg-teal-400 animate-pulse" />
          <span className="font-mono text-xs tracking-[0.25em] text-teal-200">AVAILABLE FOR DATA & ANALYTICS ROLES</span>
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl sm:text-7xl lg:text-8xl font-bold leading-[1.02] text-white" style={{ fontFamily: '"Sora",sans-serif', letterSpacing: '-0.03em' }}>
          Bita<br/><span className="bg-gradient-to-r from-teal-300 via-cyan-300 to-sky-400 bg-clip-text text-transparent">Khodadad</span>
        </motion.h1>
        <div className="mt-8 h-10 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p key={idx} initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -30, opacity: 0 }}
              transition={{ duration: 0.4 }} className="text-xl sm:text-2xl text-slate-100 font-medium" style={{ fontFamily: '"Sora",sans-serif' }}>
              {profile.rotatingTitles[idx]}
            </motion.p>
          </AnimatePresence>
        </div>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-8 max-w-xl text-base sm:text-lg leading-relaxed text-slate-300">
          {profile.tagline}
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-10 flex flex-wrap items-center gap-3">
          <button onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-300 to-cyan-400 px-6 py-3 font-semibold text-[#04060b] hover:shadow-[0_0_40px_-5px_rgba(45,212,191,0.7)] transition-all">
            View my work <ArrowUpRight size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 font-medium text-slate-100 hover:border-teal-400/60 hover:text-teal-300 hover:bg-teal-400/[0.05] transition">
            <Linkedin size={18} /> LinkedIn
          </a>
        </motion.div>
      </motion.div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-400">
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8 }} className="font-mono text-xs tracking-[0.3em]">SCROLL ↓</motion.div>
      </motion.div>
    </section>
  );
}

/* Horizon — a thin gradient divider between sections for depth */
const Horizon = () => (
  <div className="relative h-px w-full overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-teal-400/30 to-transparent" />
  </div>
);

/* ---------------------- ABOUT ---------------------- */
function About() {
  return (
    <section id="about" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal><SectionTitle index="01" kicker="Profile">Signal in the noise.</SectionTitle></Reveal>
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 0.1}><p className="text-lg leading-[1.75] text-slate-100">{p}</p></Reveal>
            ))}
          </div>
          <Reveal delay={0.2}>
            <div className="grid grid-cols-2 gap-3">
              {about.highlights.map((h) => (
                <div key={h.label} className={`${cardSurface} p-5 ${cardHover}`}>
                  <div className="text-base font-bold text-teal-300" style={{ fontFamily: '"Sora",sans-serif' }}>{h.value}</div>
                  <div className="mt-1.5 text-[11px] uppercase tracking-wider text-slate-300">{h.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------------- EXPERIENCE ---------------------- */
function Experience() {
  return (
    <section id="experience" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal><SectionTitle index="02" kicker="Trajectory">Where I've worked.</SectionTitle></Reveal>
        <div className="relative border-l border-teal-400/20 pl-8 sm:pl-12 space-y-10">
          {experience.map((e, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="relative group">
                <span className={`absolute -left-[37px] sm:-left-[53px] top-2 h-3.5 w-3.5 rounded-full ring-4 ring-[#04060b] ${e.current ? "bg-teal-400 shadow-[0_0_18px_rgba(45,212,191,0.7)]" : "bg-slate-500"}`}>
                  {e.current && <span className="absolute inset-0 rounded-full bg-teal-400 animate-ping opacity-50" />}
                </span>
                <div className={`${cardSurface} p-6 sm:p-7 ${cardHover}`}>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-xl font-bold text-white" style={{ fontFamily: '"Sora",sans-serif' }}>{e.role}</h3>
                      <p className="text-teal-300 font-medium mt-0.5">{e.company}<span className="text-slate-300 font-normal"> · {e.location}</span></p>
                    </div>
                    <span className="font-mono text-xs text-slate-200 whitespace-nowrap rounded-full border border-white/10 px-3 py-1 bg-white/[0.03]">{e.period}</span>
                  </div>
                  <ul className="mt-5 space-y-2.5">
                    {e.bullets.map((b, j) => (
                      <li key={j} className="flex gap-3 text-sm leading-relaxed text-slate-200">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-teal-400" />{b}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {e.stack.map((s) => <span key={s} className="rounded-full border border-teal-400/20 bg-teal-400/[0.08] px-3 py-1 text-xs font-medium text-teal-200">{s}</span>)}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------------- PROJECTS ---------------------- */
function ProjectCard({ p, i }) {
  const [hover, setHover] = useState(false);
  return (
    <Reveal delay={i * 0.1}>
      <motion.div onHoverStart={() => setHover(true)} onHoverEnd={() => setHover(false)}
        whileHover={{ y: -8 }} transition={{ type: "spring", stiffness: 280, damping: 22 }}
        className={`relative overflow-hidden ${cardSurface} p-7 h-full transition-shadow duration-300`}
        style={{ boxShadow: hover ? `0 24px 70px -20px ${p.accent}55, 0 0 0 1px ${p.accent}40` : "0 1px 0 rgba(255,255,255,0.04) inset" }}>
        {/* glowing top edge */}
        <div className="absolute inset-x-0 top-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${p.accent}, transparent)`, opacity: hover ? 1 : 0.4, transition: "opacity .3s" }} />
        {/* corner glow */}
        <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl transition-opacity duration-500"
          style={{ background: p.accent, opacity: hover ? 0.18 : 0.08 }} />

        <div className="relative flex items-start justify-between">
          <div>
            <h3 className="text-2xl font-bold text-white" style={{ fontFamily: '"Sora",sans-serif' }}>{p.name}</h3>
            <p className="text-sm font-mono mt-1.5 font-medium" style={{ color: p.accent }}>{p.subtitle}</p>
          </div>
          <div className="flex gap-2">
            {p.links.github && <a href={p.links.github} target="_blank" rel="noreferrer" className="rounded-lg border border-white/15 bg-white/[0.03] p-2 text-slate-200 hover:text-teal-300 hover:border-teal-400/60 transition"><Github size={16} /></a>}
            {p.links.demo && <a href={p.links.demo} target="_blank" rel="noreferrer" className="rounded-lg border border-white/15 bg-white/[0.03] p-2 text-slate-200 hover:text-teal-300 hover:border-teal-400/60 transition"><ExternalLink size={16} /></a>}
          </div>
        </div>
        <p className="relative mt-5 text-[15px] leading-relaxed text-slate-100">{p.description}</p>
        <div className="relative mt-6 space-y-4">
          <div>
            <span className="font-mono text-[10px] tracking-[0.2em] text-teal-300 font-semibold">IMPLEMENTATION</span>
            <p className="mt-1.5 text-sm text-slate-200 leading-relaxed">{p.implementation}</p>
          </div>
          <div>
            <span className="font-mono text-[10px] tracking-[0.2em] text-teal-300 font-semibold">OUTCOME</span>
            <p className="mt-1.5 text-sm text-slate-200 leading-relaxed">{p.outcome}</p>
          </div>
        </div>
        <div className="relative mt-6 flex flex-wrap gap-2">
          {p.stack.map((s) => <span key={s} className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-slate-100 font-medium">{s}</span>)}
        </div>
      </motion.div>
    </Reveal>
  );
}
function Projects() {
  return (
    <section id="projects" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal><SectionTitle index="03" kicker="Build Log">Things I've built.</SectionTitle></Reveal>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => <ProjectCard key={p.name} p={p} i={i} />)}
        </div>
      </div>
    </section>
  );
}

/* ---------------------- SKILLS ---------------------- */
function Skills() {
  return (
    <section id="skills" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal><SectionTitle index="04" kicker="Toolchain">The stack I work in.</SectionTitle></Reveal>
        <div className="grid gap-5 md:grid-cols-2">
          {skillGroups.map((g, i) => {
            const Icon = g.icon;
            return (
              <Reveal key={g.title} delay={i * 0.08}>
                <div className={`group relative overflow-hidden ${cardSurface} p-7 h-full ${cardHover}`}>
                  <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-teal-400/10 blur-3xl group-hover:bg-teal-400/20 transition-all duration-500" />
                  <div className="relative flex items-center gap-3 mb-6">
                    <span className="rounded-lg border border-teal-400/30 bg-teal-400/10 p-2.5 text-teal-300"><Icon size={18} /></span>
                    <h3 className="text-lg font-bold text-white" style={{ fontFamily: '"Sora",sans-serif' }}>{g.title}</h3>
                  </div>
                  <div className="relative flex flex-wrap gap-2.5">
                    {g.skills.map((s) => (
                      <motion.span key={s} whileHover={{ scale: 1.05, y: -2 }}
                        className="cursor-default rounded-lg border border-white/10 bg-[#070b15] px-3.5 py-2 text-sm font-medium text-slate-100 hover:border-teal-400/60 hover:text-teal-200 hover:bg-[#0a1320] hover:shadow-[0_0_20px_-4px_rgba(45,212,191,0.5)] transition-all">
                        {s}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------------- EDUCATION + CERTS + ACHIEVEMENTS ---------------------- */
function Education() {
  return (
    <section id="education" className="relative px-6 py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal><SectionTitle index="05" kicker="Foundation">Learning & recognition.</SectionTitle></Reveal>
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-5">
            {education.map((e, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <div className={`${cardSurface} p-6 ${cardHover}`}>
                  <div className="flex items-center gap-3 mb-3">
                    <GraduationCap size={16} className="text-teal-300" />
                    <span className="font-mono text-xs text-slate-200 rounded-full border border-white/10 px-2.5 py-0.5">{e.period}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white" style={{ fontFamily: '"Sora",sans-serif' }}>{e.school}</h3>
                  <p className="text-teal-300 text-sm font-medium mt-1">{e.credential}</p>
                  <p className="text-sm text-slate-200 mt-3 leading-relaxed">{e.detail}</p>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <div className={`${cardSurface} p-6`}>
                <div className="flex items-center gap-3 mb-5"><Award size={16} className="text-teal-300" /><h3 className="text-lg font-bold text-white" style={{ fontFamily: '"Sora",sans-serif' }}>Achievements</h3></div>
                <ul className="space-y-3.5">
                  {achievements.map((a) => (
                    <li key={a.title} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-teal-300 to-cyan-400 shadow-[0_0_8px_rgba(45,212,191,0.7)]" />
                      <div>
                        <p className="text-sm font-semibold text-white">{a.title}</p>
                        <p className="text-xs text-slate-300 mt-0.5">{a.detail}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <div className={`${cardSurface} p-6`}>
              <h3 className="text-lg font-bold text-white mb-5 flex items-center gap-3" style={{ fontFamily: '"Sora",sans-serif' }}><Boxes size={16} className="text-teal-300" /> Certifications</h3>
              <div className="space-y-2.5">
                {certifications.map(([name, issuer, year]) => (
                  <div key={name} className="flex items-center justify-between rounded-lg border border-white/8 bg-white/[0.02] px-4 py-3 hover:border-teal-400/40 hover:bg-white/[0.04] transition">
                    <div><p className="text-sm font-medium text-white">{name}</p><p className="text-xs text-slate-300 mt-0.5">{issuer}</p></div>
                    <span className="font-mono text-xs text-teal-300 font-medium">{year}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------------- CONTACT ---------------------- */
function Contact() {
  return (
    <section id="contact" className="relative px-6 py-32">
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/[0.06] px-4 py-1.5 mb-6">
            <span className="font-mono text-xs tracking-[0.3em] text-teal-200">06 · CONTACT</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-bold text-white leading-[1.05]" style={{ fontFamily: '"Sora",sans-serif', letterSpacing: '-0.02em' }}>
            Let's build something<br /><span className="bg-gradient-to-r from-teal-300 to-cyan-400 bg-clip-text text-transparent">reliable, together.</span>
          </h2>
          <p className="mt-6 text-slate-200 max-w-md mx-auto leading-relaxed">Open to data, analytics, and software opportunities. The fastest way to reach me is email or LinkedIn.</p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a href={`mailto:${profile.email}`} className="flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-300 to-cyan-400 px-6 py-3 font-semibold text-[#04060b] hover:shadow-[0_0_40px_-5px_rgba(45,212,191,0.7)] transition-all"><Mail size={18} /> {profile.email}</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.02] px-6 py-3 font-medium text-slate-100 hover:border-teal-400/60 hover:text-teal-300 transition"><Linkedin size={18} /> LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-white/25 bg-white/[0.02] px-6 py-3 font-medium text-slate-100 hover:border-teal-400/60 hover:text-teal-300 transition"><Github size={18} /> GitHub</a>
          </div>
          <div className="mt-8 flex items-center justify-center gap-2 text-sm text-slate-300"><MapPin size={14} /> {profile.location}</div>
        </Reveal>
      </div>
      <footer className="mx-auto max-w-6xl mt-24 border-t border-white/[0.06] pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span className="font-mono">Designed & built with React · Last updated {new Date().toLocaleDateString("en-CA", { month: "short", year: "numeric" })}</span>
      </footer>
    </section>
  );
}

/* ---------------------- APP ---------------------- */
export default function App() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    document.documentElement.style.background = "#04060b";
    document.body.style.background = "#04060b";
  }, []);
  return (
    <div className="relative min-h-screen bg-[#04060b] text-slate-100 antialiased overflow-x-hidden" style={{ fontFamily: '"Sora",sans-serif' }}>
      <style>{`.font-mono{font-family:"JetBrains Mono",monospace}`}</style>
      <ObsidianMesh />
      {/* Cinematic depth glows — pinned and very subtle */}
      <div className="pointer-events-none fixed inset-0" style={{ zIndex: 0 }}>
        <div className="absolute -top-48 -left-48 h-[32rem] w-[32rem] rounded-full bg-teal-500/[0.05] blur-[180px]" />
        <div className="absolute bottom-0 right-0 h-[32rem] w-[32rem] rounded-full bg-cyan-500/[0.04] blur-[180px]" />
        {/* Vignette so edges feel cinematic */}
        <div className="absolute inset-0" style={{ background: "radial-gradient(circle at center, transparent 50%, rgba(0,0,0,0.45) 100%)" }} />
      </div>
      <div className="relative" style={{ zIndex: 1 }}>
        <Navbar />
        <main>
          <Hero />
          <Horizon />
          <About />
          <Horizon />
          <Experience />
          <Horizon />
          <Projects />
          <Horizon />
          <Skills />
          <Horizon />
          <Education />
          <Horizon />
          <Contact />
        </main>
      </div>
    </div>
  );
}
