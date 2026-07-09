import React, { useState, useCallback, useEffect } from "react";
import {
  User,
  GraduationCap,
  Code2,
  FolderGit2,
  Award,
  Trophy,
  Mail,
  Github,
  Linkedin,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  ListOrdered,
  Phone,
  MapPin,
} from "lucide-react";

// ---- Design tokens ----
// A refined ledger, not a template CV: deep ink-navy cover with brushed-brass
// foil, warm ivory pages, muted emerald for structural accents. Display face:
// Playfair Display (editorial, restrained). Body face: Lora (warm, highly
// readable serif). Utility face: JetBrains Mono (used only for tech-stack
// tags and page folios, like a printer's index).
const C = {
  navy: "#0F1B2D",
  navyDeep: "#0A1420",
  ivory: "#FAF5E9",
  ivoryShade: "#EFE6D3",
  brass: "#B08D57",
  brassLight: "#D3B37E",
  emerald: "#2F5D50",
  ink: "#26303B",
  inkLight: "#5B6773",
};

const FONT_IMPORT = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=Lora:ital,wght@0,400;0,600;1,400&family=JetBrains+Mono:wght@400;600&display=swap');
`;

const BOOK_W = 660;
const BOOK_H = 440;
const HALF_W = 300;

const PROJECTS_A = [
  {
    icon: "🐔",
    name: "MooCluckGo",
    desc: "A smart poultry management platform to streamline farm operations and monitor flock health.",
    points: [
      "React.js frontend with real-time backend APIs",
      "Inventory, feed tracking & analytics dashboards",
    ],
    tags: ["React.js", "REST APIs"],
  },
  {
    icon: "⚖️",
    name: "LegalMind",
    desc: "An AI-powered legal assistant explaining Indian laws and procedures in plain language.",
    points: [
      "AI legal search across BNS, BNSS, IPC, CrPC & the Constitution",
      "Secure auth & conversational AI, built full-stack",
    ],
    tags: ["Next.js", "Prisma"],
  },
];

const PROJECTS_B = [
  {
    icon: "📊",
    name: "AI Mark Prediction System",
    desc: "A supervised ML model predicting student academic performance from historical data.",
    points: ["Python, Pandas, NumPy & Scikit-learn", "Feature engineering & model evaluation"],
    tags: ["Python", "Scikit-learn"],
  },
  {
    icon: "🏫",
    name: "Campus Room Management System",
    desc: "A full-stack app for campus room booking, scheduling, and administrator control.",
    points: ["Role-based access, real-time availability", "Conflict detection reduced manual effort"],
    tags: ["Full Stack", "MySQL"],
  },
];

const CERT_GROUPS = [
  {
    issuer: "Cisco",
    items: [
      "Introduction to Cybersecurity",
      "Introduction to Data Science",
      "Apply AI: Analyze Customer Reviews",
      "Introduction to Modern AI",
      "Operating Systems Basics",
      "Python Essentials 1 & 2",
    ],
  },
  {
    issuer: "Microsoft",
    items: [
      "Introduction to Natural Language Processing",
      "Introduction to Generative AI and Agents",
      "Introduction to AI Concepts",
    ],
  },
  { issuer: "AWS", items: ["AWS Technical Essentials", "AWS Foundations: Machine Learning Basics"] },
];

function Tag({ children }) {
  return (
    <span
      style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: "10px",
        color: C.emerald,
        background: "rgba(47,93,80,0.10)",
        border: `1px solid ${C.emerald}`,
        borderRadius: "3px",
        padding: "2px 6px",
        marginRight: "5px",
        display: "inline-block",
        marginTop: "5px",
      }}
    >
      {children}
    </span>
  );
}

function Folio({ n, align }) {
  return (
    <div
      style={{
        position: "absolute",
        bottom: "12px",
        [align]: "18px",
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: "10px",
        color: C.inkLight,
        opacity: 0.7,
      }}
    >
      {n}
    </div>
  );
}

function PageShell({ n, align = "left", children }) {
  return (
    <div className="h-full w-full relative" style={{ color: C.ink, fontFamily: "'Lora', serif" }}>
      <div className="h-full w-full overflow-y-auto" style={{ padding: "26px 26px 34px" }}>
        {children}
      </div>
      <Folio n={n} align={align === "left" ? "left" : "right"} />
    </div>
  );
}

function Heading({ icon: Icon, children }) {
  return (
    <div
      className="flex items-center gap-2"
      style={{ marginBottom: "12px", borderBottom: `1.5px solid ${C.brass}`, paddingBottom: "8px" }}
    >
      {Icon && <Icon size={16} color={C.emerald} />}
      <span
        style={{
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
          fontSize: "16px",
          letterSpacing: "0.03em",
          color: C.navy,
        }}
      >
        {children}
      </span>
    </div>
  );
}

// ---- Individual page contents ----
function PagePreface() {
  return (
    <PageShell n="i">
      <Heading icon={BookOpen}>Preface</Heading>
      <p style={{ fontSize: "14.5px", lineHeight: 1.7, fontStyle: "italic", color: C.inkLight }}>
        This is a working record of what I've built and learned so far — kept
        the way I'd want a colleague to read it: honestly, and in order.
      </p>
      <div style={{ marginTop: "20px" }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "22px", color: C.navy }}>
          Vignesh B
        </div>
        <div style={{ fontSize: "13.5px", color: C.emerald, marginTop: "4px" }}>
          B.Tech AI &amp; Data Science · Full Stack Developer
        </div>
      </div>
      <div
        style={{
          marginTop: "26px",
          borderLeft: `3px solid ${C.brass}`,
          paddingLeft: "12px",
          fontStyle: "italic",
          fontSize: "13.5px",
          color: C.inkLight,
        }}
      >
        "Turning ideas into working products, one page at a time."
      </div>
    </PageShell>
  );
}

function PageContents({ onJump }) {
  const items = [
    { n: 1, label: "About", icon: User },
    { n: 2, label: "Education & Experience", icon: GraduationCap },
    { n: 3, label: "Skills", icon: Code2 },
    { n: 4, label: "Projects — Part I", icon: FolderGit2 },
    { n: 5, label: "Projects — Part II", icon: FolderGit2 },
    { n: 6, label: "Certifications", icon: Award },
    { n: 7, label: "Competitive Programming", icon: Trophy },
    { n: 8, label: "Contact", icon: Mail },
  ];
  return (
    <PageShell n="ii" align="right">
      <Heading icon={ListOrdered}>Contents</Heading>
      <div className="flex flex-col gap-2">
        {items.map((it) => (
          <button
            key={it.n}
            onClick={() => onJump(it.n)}
            className="flex items-center justify-between text-left"
            style={{
              fontSize: "14px",
              color: C.ink,
              paddingBottom: "5px",
              borderBottom: `1px dotted ${C.ivoryShade}`,
              background: "none",
              cursor: "pointer",
            }}
          >
            <span className="flex items-center gap-2">
              <it.icon size={13} color={C.emerald} />
              {it.label}
            </span>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: C.brass }}>
              {it.n}
            </span>
          </button>
        ))}
      </div>
    </PageShell>
  );
}

function PageAbout() {
  return (
    <PageShell n="1">
      <Heading icon={User}>About</Heading>
      <p style={{ fontSize: "14px", lineHeight: 1.65 }}>
        I'm a 2nd-year B.Tech student in Artificial Intelligence &amp; Data
        Science at KIT, Coimbatore, focused on building practical, AI-driven
        applications.
      </p>
      <p style={{ fontSize: "14px", lineHeight: 1.65, marginTop: "10px" }}>
        I've interned as a Full Stack Developer at{" "}
        <strong style={{ color: C.emerald }}>Cognifyz Technologies</strong>,
        and trained in web development at Training Trains Software
        Technologies. Outside of internships, I solve problems on LeetCode
        &amp; CodeChef — 550+ and counting.
      </p>
    </PageShell>
  );
}

function PageEducation() {
  return (
    <PageShell n="2" align="right">
      <Heading icon={GraduationCap}>Education & Experience</Heading>
      <div style={{ fontSize: "13px" }}>
        <div style={{ fontWeight: 600, color: C.navy }}>
          KIT — Kalaignar Karunanidhi Institute of Technology
        </div>
        <div style={{ fontSize: "11.5px", color: C.inkLight }}>
          B.Tech, AI &amp; Data Science · 2024 – 2028 · CGPA: <strong>8.06/10.0</strong>
        </div>
        <div style={{ fontSize: "11px", color: C.inkLight, marginTop: "4px", fontStyle: "italic" }}>
          Coursework: DSA, Machine Learning, Operating Systems, Computer
          Networks, DBMS, Artificial Intelligence
        </div>

        <div className="flex items-start gap-2" style={{ marginTop: "13px" }}>
          <Briefcase size={13} color={C.emerald} style={{ marginTop: "3px" }} />
          <div>
            <div style={{ fontWeight: 600, color: C.navy }}>Full Stack Development Intern</div>
            <div style={{ fontSize: "11.5px", color: C.inkLight }}>Cognifyz Technologies · Coimbatore (Online) · Feb 2026</div>
            <ul style={{ fontSize: "11px", paddingLeft: "16px", marginTop: "3px" }}>
              <li>Designed responsive frontend interfaces using HTML, CSS &amp; JavaScript</li>
              <li>Built and integrated backend API services across the full stack</li>
              <li>Shipped production-ready features on schedule with the engineering team</li>
            </ul>
          </div>
        </div>

        <div className="flex items-start gap-2" style={{ marginTop: "10px" }}>
          <Briefcase size={13} color={C.emerald} style={{ marginTop: "3px" }} />
          <div>
            <div style={{ fontWeight: 600, color: C.navy }}>Web Development Intern</div>
            <div style={{ fontSize: "11.5px", color: C.inkLight }}>
              Training Trains Software Technologies (Offline) · June 2026
            </div>
            <ul style={{ fontSize: "11px", paddingLeft: "16px", marginTop: "3px" }}>
              <li>Hands-on internship training in web development tasks</li>
            </ul>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

function PageSkills() {
  const groups = [
    { label: "Languages", items: ["Python", "Java", "C", "JavaScript"] },
    { label: "Web", items: ["HTML5", "CSS3", "React.js", "Next.js"] },
    { label: "Data & Tools", items: ["MySQL", "Prisma", "Git", "GitHub"] },
  ];
  return (
    <PageShell n="3">
      <Heading icon={Code2}>Skills</Heading>
      {groups.map((g) => (
        <div key={g.label} style={{ marginBottom: "12px" }}>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "13px", color: C.emerald }}>
            {g.label}
          </div>
          <div>
            {g.items.map((it) => (
              <Tag key={it}>{it}</Tag>
            ))}
          </div>
        </div>
      ))}
    </PageShell>
  );
}

function PageProjects({ n, align, label, projects }) {
  return (
    <PageShell n={n} align={align}>
      <Heading icon={FolderGit2}>{label}</Heading>
      {projects.map((p) => (
        <div key={p.name} style={{ marginBottom: "14px" }}>
          <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "14.5px", color: C.navy }}>
            {p.icon} {p.name}
          </div>
          <p style={{ fontSize: "12.5px", marginTop: "3px", lineHeight: 1.5 }}>{p.desc}</p>
          <ul style={{ fontSize: "12px", paddingLeft: "16px", marginTop: "3px" }}>
            {p.points.map((pt, i) => (
              <li key={i}>{pt}</li>
            ))}
          </ul>
          <div>
            {p.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        </div>
      ))}
    </PageShell>
  );
}

function PageCertifications() {
  return (
    <PageShell n="6">
      <Heading icon={Award}>Certifications</Heading>
      {CERT_GROUPS.map((g) => (
        <div key={g.issuer} style={{ marginBottom: "10px" }}>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "13px", color: C.emerald }}>
            {g.issuer}
          </div>
          <ul style={{ fontSize: "12.5px", lineHeight: 1.65 }}>
            {g.items.map((c) => (
              <li key={c} className="flex items-center gap-2">
                <span style={{ color: C.brass }}>•</span> {c}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </PageShell>
  );
}

function PageCompetitive() {
  return (
    <PageShell n="7" align="right">
      <Heading icon={Trophy}>Competitive Programming</Heading>
      <div style={{ fontSize: "13.5px" }}>
        <div style={{ marginBottom: "12px" }}>
          <div style={{ fontWeight: 600, color: C.navy }}>LeetCode</div>
          <div>Max Rating: <strong>1459</strong> · Solved: <strong>250+</strong></div>
          <div style={{ fontSize: "12px", color: C.inkLight }}>Global Rank 578,890</div>
        </div>
        <div>
          <div style={{ fontWeight: 600, color: C.navy }}>CodeChef</div>
          <div>Max Rating: <strong>1235</strong> · Solved: <strong>300+</strong> · Rank 2★</div>
          <div style={{ fontSize: "12px", color: C.inkLight, marginTop: "3px" }}>
            🏅 Certificate — 500 difficulty tier (ID: 072d7c1)
          </div>
        </div>
        <div
          style={{
            marginTop: "14px",
            paddingTop: "10px",
            borderTop: `1px dotted ${C.ivoryShade}`,
            fontSize: "11.5px",
            fontStyle: "italic",
            color: C.inkLight,
            lineHeight: 1.5,
          }}
        >
          Achievements: 550+ problems solved combined across LeetCode &amp;
          CodeChef; completed 11 certifications spanning AI, Data Science,
          Cloud &amp; Cybersecurity.
          <br />
          Actively engaged in regular contest participation on both
          platforms.
        </div>
      </div>
    </PageShell>
  );
}

function PageContact() {
  return (
    <PageShell n="8">
      <Heading icon={Mail}>Contact</Heading>
      <p style={{ fontSize: "13px", lineHeight: 1.6, marginBottom: "12px" }}>
        Always glad to connect over interesting projects or opportunities.
      </p>
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2" style={{ color: C.ink, fontSize: "12.5px" }}>
          <MapPin size={13} color={C.emerald} /> Coimbatore, Tamil Nadu
        </div>
        <a href="mailto:kit28.24bad178@gmail.com" className="flex items-center gap-2" style={{ color: C.ink, fontSize: "12.5px" }}>
          <Mail size={13} color={C.emerald} /> kit28.24bad178@gmail.com
        </a>
        <a href="tel:+919655335444" className="flex items-center gap-2" style={{ color: C.ink, fontSize: "12.5px" }}>
          <Phone size={13} color={C.emerald} /> +91 9655335444
        </a>
        <a
          href="https://github.com/VIGNESH-B-GIT"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2"
          style={{ color: C.ink, fontSize: "12.5px" }}
        >
          <Github size={13} color={C.emerald} /> github.com/VIGNESH-B-GIT
        </a>
        <a
          href="https://linkedin.com/in/vignesh-b-9b4a66393"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2"
          style={{ color: C.ink, fontSize: "12.5px" }}
        >
          <Linkedin size={13} color={C.emerald} /> linkedin.com/in/vignesh-b-9b4a66393
        </a>
      </div>
      <div
        style={{
          marginTop: "16px",
          paddingTop: "10px",
          borderTop: `1px dotted ${C.ivoryShade}`,
          fontSize: "11px",
          fontStyle: "italic",
          color: C.inkLight,
        }}
      >
        References available upon request.
      </div>
    </PageShell>
  );
}

function PageClosing() {
  return (
    <PageShell n="fin." align="right">
      <div className="h-full w-full flex items-center justify-center text-center" style={{ paddingTop: "40px" }}>
        <div>
          <div style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic", fontSize: "15px", color: C.navy, lineHeight: 1.6 }}>
            "Every page here is a project.
            <br />
            Every project, a page still being written."
          </div>
        </div>
      </div>
    </PageShell>
  );
}

// ---- Spreads: each = { left, right } ----
const SPREADS = [
  { left: <PagePreface />, right: null }, // right injected with onJump below
  { left: <PageAbout />, right: <PageEducation /> },
  { left: <PageSkills />, right: <PageProjects n="4" align="right" label="Projects — Part I" projects={PROJECTS_A} /> },
  { left: <PageProjects n="5" align="left" label="Projects — Part II" projects={PROJECTS_B} />, right: <PageCertifications /> },
  { left: <PageCompetitive />, right: <PageContact /> },
  { left: <PageClosing />, right: null },
];

function CoverFace({ onOpen }) {
  return (
    <div
      onClick={onOpen}
      className="h-full w-full flex flex-col items-center justify-center text-center px-8 cursor-pointer relative overflow-hidden"
      style={{
        background: `radial-gradient(circle at 30% 20%, ${C.navy} 0%, ${C.navyDeep} 80%)`,
      }}
    >
      {/* subtle shimmer sweep */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(115deg, transparent 40%, rgba(211,179,126,0.16) 50%, transparent 60%)",
          backgroundSize: "250% 250%",
          animation: "shimmer 6s ease-in-out infinite",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          border: `2px solid ${C.brass}`,
          borderRadius: "4px",
          padding: "34px 28px",
          width: "84%",
          position: "relative",
        }}
      >
        <div
          style={{
            width: "52px",
            height: "52px",
            margin: "0 auto 16px",
            borderRadius: "50%",
            border: `1.5px solid ${C.brassLight}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "'Playfair Display', serif",
            fontSize: "24px",
            color: C.brassLight,
          }}
        >
          V
        </div>
        <div
          style={{
            fontFamily: "'Lora', serif",
            fontStyle: "italic",
            fontSize: "11px",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: C.brassLight,
            marginBottom: "12px",
          }}
        >
          Portfolio Journal
        </div>
        <div
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
            fontSize: "38px",
            color: C.ivory,
            letterSpacing: "0.01em",
          }}
        >
          Vignesh B
        </div>
        <div style={{ fontFamily: "'Lora', serif", fontStyle: "italic", fontSize: "14px", marginTop: "10px", color: "#C9BFA5" }}>
          AI &amp; Data Science · Full Stack Developer
        </div>
        <div
          style={{
            marginTop: "20px",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "9.5px",
            letterSpacing: "0.08em",
            color: C.emerald,
          }}
        >
          KIT · COIMBATORE · 2024 — 2028
        </div>
      </div>
      <div style={{ marginTop: "20px", fontFamily: "'Lora', serif", fontStyle: "italic", fontSize: "12.5px", color: "#C9BFA5" }}>
        click to open →
      </div>
      <style>{`
        @keyframes shimmer {
          0%, 100% { background-position: 0% 0%; }
          50% { background-position: 100% 100%; }
        }
      `}</style>
    </div>
  );
}

export default function PortfolioBook() {
  const totalSpreads = SPREADS.length; // 0..5
  const [opened, setOpened] = useState(false);
  const [current, setCurrent] = useState(0);
  const [flipping, setFlipping] = useState(null); // { from, to, dir }
  const [closedAfterOpen, setClosedAfterOpen] = useState(false);

  const spreadContent = (idx, side) => {
    if (idx === 0 && side === "right") {
      return <PageContents onJump={(chapter) => jumpToChapter(chapter)} />;
    }
    return SPREADS[idx][side];
  };

  const jumpToChapter = (chapterNo) => {
    // map single chapter numbers 1-8 to spread index
    const map = { 1: 1, 2: 1, 3: 2, 4: 2, 5: 3, 6: 3, 7: 4, 8: 4 };
    goTo(map[chapterNo] ?? 1);
  };

  const goTo = useCallback(
    (target) => {
      if (target < 0 || target > totalSpreads - 1 || target === current || flipping) return;
      const dir = target > current ? "fwd" : "back";
      setFlipping({ from: current, to: target, dir });
      window.setTimeout(() => {
        setCurrent(target);
        setFlipping(null);
        if (target === totalSpreads - 1) {
          window.setTimeout(() => {
            setOpened(false);
            setClosedAfterOpen(true);
          }, 900);
        }
      }, 750);
    },
    [current, flipping, totalSpreads]
  );

  const next = useCallback(() => goTo(current + 1), [current, goTo]);
  const prev = useCallback(() => goTo(current - 1), [current, goTo]);

  useEffect(() => {
    if (!opened) return;
    const handler = (e) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [next, prev, opened]);

  const handleOpen = () => {
    setClosedAfterOpen(false);
    setOpened(true);
    setCurrent(0);
  };

  const handleReopen = () => {
    setClosedAfterOpen(false);
    setCurrent(0);
    setOpened(true);
  };

  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center relative"
      style={{ background: "#EAE3D3", minHeight: "560px", padding: "24px", fontFamily: "'Lora', serif" }}
    >
      <style>{FONT_IMPORT}</style>

      {!opened && (
        <div
          style={{
            width: HALF_W + 20,
            height: BOOK_H,
            borderRadius: "6px",
            overflow: "hidden",
            boxShadow: "0 22px 55px rgba(15,27,45,0.35)",
            transition: "opacity 0.4s ease",
          }}
        >
          <CoverFace onOpen={closedAfterOpen ? handleReopen : handleOpen} />
        </div>
      )}

      {closedAfterOpen && (
        <div
          style={{
            marginTop: "18px",
            fontFamily: "'Playfair Display', serif",
            fontStyle: "italic",
            fontSize: "14px",
            color: "#5B6773",
            textAlign: "center",
            maxWidth: "360px",
            animation: "fadeInThought 1.1s ease",
          }}
        >
          "Every page here is a project. Every project, a page still being
          written."
        </div>
      )}

      {opened && (
        <>
          <div
            style={{
              perspective: "2600px",
              width: BOOK_W,
              height: BOOK_H,
              position: "relative",
            }}
          >
            {/* book base shadow */}
            <div
              style={{
                position: "absolute",
                inset: "-10px",
                borderRadius: "8px",
                boxShadow: "0 26px 60px rgba(15,27,45,0.4)",
                zIndex: 0,
              }}
            />

            {/* spine */}
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: 0,
                bottom: 0,
                width: "18px",
                marginLeft: "-9px",
                background: "linear-gradient(90deg, rgba(15,27,45,0.18), rgba(15,27,45,0.32), rgba(15,27,45,0.18))",
                zIndex: 3,
                pointerEvents: "none",
              }}
            />

            {/* static left page */}
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                width: HALF_W,
                height: BOOK_H,
                background: C.ivory,
                borderRadius: "6px 0 0 6px",
                overflow: "hidden",
                border: `1px solid ${C.ivoryShade}`,
                zIndex: 1,
              }}
            >
              {spreadContent(flipping ? flipping.to : current, "left")}
            </div>

            {/* static right page */}
            <div
              style={{
                position: "absolute",
                right: 0,
                top: 0,
                width: HALF_W,
                height: BOOK_H,
                background: C.ivory,
                borderRadius: "0 6px 6px 0",
                overflow: "hidden",
                border: `1px solid ${C.ivoryShade}`,
                zIndex: 1,
              }}
            >
              {spreadContent(flipping ? flipping.to : current, "right")}
            </div>

            {/* flipping page: right half turning forward */}
            {flipping && flipping.dir === "fwd" && (
              <div
                key={`fwd-${flipping.from}-${flipping.to}`}
                style={{
                  position: "absolute",
                  left: "50%",
                  top: 0,
                  width: HALF_W,
                  height: BOOK_H,
                  transformStyle: "preserve-3d",
                  transformOrigin: "left center",
                  animation: "flipFwd 0.75s ease-in-out forwards",
                  zIndex: 6,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    backfaceVisibility: "hidden",
                    background: C.ivory,
                    borderRadius: "0 6px 6px 0",
                    overflow: "hidden",
                    boxShadow: "0 0 30px rgba(15,27,45,0.25)",
                    border: `1px solid ${C.ivoryShade}`,
                  }}
                >
                  {spreadContent(flipping.from, "right")}
                </div>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                    background: C.ivory,
                    borderRadius: "6px 0 0 6px",
                    overflow: "hidden",
                    boxShadow: "0 0 30px rgba(15,27,45,0.25)",
                    border: `1px solid ${C.ivoryShade}`,
                  }}
                >
                  {spreadContent(flipping.to, "left")}
                </div>
              </div>
            )}

            {/* flipping page: left half turning backward */}
            {flipping && flipping.dir === "back" && (
              <div
                key={`back-${flipping.from}-${flipping.to}`}
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: HALF_W,
                  height: BOOK_H,
                  transformStyle: "preserve-3d",
                  transformOrigin: "right center",
                  animation: "flipBack 0.75s ease-in-out forwards",
                  zIndex: 6,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    backfaceVisibility: "hidden",
                    background: C.ivory,
                    borderRadius: "6px 0 0 6px",
                    overflow: "hidden",
                    boxShadow: "0 0 30px rgba(15,27,45,0.25)",
                    border: `1px solid ${C.ivoryShade}`,
                  }}
                >
                  {spreadContent(flipping.from, "left")}
                </div>
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                    background: C.ivory,
                    borderRadius: "0 6px 6px 0",
                    overflow: "hidden",
                    boxShadow: "0 0 30px rgba(15,27,45,0.25)",
                    border: `1px solid ${C.ivoryShade}`,
                  }}
                >
                  {spreadContent(flipping.to, "right")}
                </div>
              </div>
            )}

            <style>{`
              @keyframes flipFwd {
                0% { transform: rotateY(0deg); }
                100% { transform: rotateY(-180deg); }
              }
              @keyframes flipBack {
                0% { transform: rotateY(0deg); }
                100% { transform: rotateY(180deg); }
              }
              @keyframes fadeInThought {
                0% { opacity: 0; transform: translateY(-6px); }
                100% { opacity: 1; transform: translateY(0); }
              }
            `}</style>
          </div>

          {/* controls */}
          <div className="flex items-center gap-4" style={{ marginTop: "20px" }}>
            <button
              onClick={prev}
              disabled={current <= 0}
              style={{
                background: C.navy,
                border: `1px solid ${C.brass}`,
                borderRadius: "50%",
                width: "34px",
                height: "34px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: current <= 0 ? 0.35 : 1,
                cursor: current <= 0 ? "default" : "pointer",
              }}
            >
              <ChevronLeft size={16} color={C.ivory} />
            </button>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: C.inkLight }}>
              {current + 1} / {totalSpreads}
            </span>
            <button
              onClick={next}
              disabled={!!flipping}
              style={{
                background: C.navy,
                border: `1px solid ${C.brass}`,
                borderRadius: "50%",
                width: "34px",
                height: "34px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: flipping ? 0.5 : 1,
                cursor: flipping ? "default" : "pointer",
              }}
            >
              <ChevronRight size={16} color={C.ivory} />
            </button>
          </div>
        </>
      )}
    </div>
  );
}
