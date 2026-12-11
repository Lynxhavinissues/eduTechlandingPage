import './kodefaberStyles.css';
import { lazy, Suspense, useEffect, useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  ArrowUp,
  Check,
  Code2,
  Box,
  Cpu,
  GitBranch,
  Layers3,
  Terminal,
  Users,
  Workflow,
  ShieldCheck,
  Menu,
  X,
  Play,
  FileCode2,
  Folder,
  ChevronRight,
  Lock,
  Circle,
  Crosshair,
  Braces,
  Command,
  Network,
  ExternalLink,
} from "lucide-react";
import { EnrollmentForm } from "../components/kodefaber/enrollment-form";

const EngineeringScene = lazy(() => import("../components/kodefaber/engineering-scene"));

function Button({ variant = "default", size = "default", asChild = false, className = "", children, ...props }: any) {
  const variantStyles: Record<string, string> = {
    premium: "inline-flex items-center justify-center gap-2 rounded-md font-medium text-sm transition-colors",
    quiet: "inline-flex items-center justify-center gap-2 rounded-md font-medium text-sm border border-white/15 text-white hover:bg-white/10 transition-colors",
  };
  const inlineStyle: React.CSSProperties =
    variant === "premium"
      ? { backgroundColor: "#facc15", color: "#09090b", padding: size === "hero" ? "0.75rem 1.5rem" : "0.5rem 1rem", borderRadius: "6px", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: "0.5rem" }
      : variant === "quiet"
      ? { border: "1px solid rgba(255,255,255,0.18)", color: "#fafafa", padding: size === "hero" ? "0.75rem 1.5rem" : "0.45rem 0.9rem", borderRadius: "6px", fontWeight: 500, display: "inline-flex", alignItems: "center", gap: "0.5rem" }
      : {};
  const classes = `btn btn-${variant} btn-${size} ${variantStyles[variant] || ""} ${className}`.trim();
  if (asChild && children && typeof children === "object" && "type" in children) {
    const child = children as any;
    const ChildTag = child.type;
    return <ChildTag {...child.props} {...props} style={{ ...inlineStyle, ...child.props?.style }} className={`${classes} ${child.props?.className || ""}`.trim()} />;
  }
  return <button className={classes} style={inlineStyle} {...props}>{children}</button>;
}


function Brand() {
  return (
    <a className="brand" href="#top" aria-label="KodeFaber home">
      <img src="/kodefaberlogowhite.svg" alt="KodeFaber" className="brand-logo" />
    </a>
  );
}
function Eyebrow({ children, active = false }: { children: React.ReactNode; active?: boolean }) {
  return (
    <div className="eyebrow">
      {active ? <span className="status-dot" /> : <span aria-hidden="true">+</span>}
      {children}
    </div>
  );
}
const features = [
  {
    icon: Braces,
    title: "Learn the fundamentals.",
    description:
      "Build a deep understanding of the principles behind the tools. Not just how something works—but why.",
    label: "FIRST PRINCIPLES",
  },
  {
    icon: Box,
    title: "Build something real.",
    description:
      "Move from concepts to working systems. Solve open-ended problems and ship projects you can stand behind.",
    label: "PROJECT-LED LEARNING",
  },
  {
    icon: GitBranch,
    title: "Think like an engineer.",
    description:
      "Make decisions, navigate trade-offs, and develop the judgment that separates a builder from a tutorial follower.",
    label: "ENGINEERING MINDSET",
  },
];
const journey = [
  {
    title: "Understand.",
    description: "Develop your foundations in programming, systems, and computational thinking.",
    tag: "FOUNDATIONS",
  },
  {
    title: "Experiment.",
    description:
      "Explore ideas in a live environment. Break things. Discover how to make them better.",
    tag: "GUIDED LABS",
  },
  {
    title: "Engineer.",
    description: "Connect the pieces. Design and build complete solutions to real-world problems.",
    tag: "REAL-WORLD PROJECTS",
  },
  {
    title: "Launch.",
    description:
      "Refine your work with expert feedback. Present a portfolio that speaks for itself.",
    tag: "CAPSTONE & PORTFOLIO",
  },
];

function PlatformShowcase() {
  const [result, setResult] = useState(false);
  const [running, setRunning] = useState(false);
  const run = () => {
    if (running) return;
    setRunning(true);
    setResult(false);
    window.setTimeout(() => {
      setResult(true);
      setRunning(false);
    }, 650);
  };
  const lines = [
    <span className="code-comment">// From an idea to something real.</span>,
    <>
      <span className="code-keyword">import</span> {"{ Scene, Box }"}{" "}
      <span className="code-keyword">from</span> <span className="code-string">'@form/engine'</span>
      ;
    </>,
    <></>,
    <>
      <span className="code-keyword">const</span> scene = <span className="code-keyword">new</span>{" "}
      <span className="code-function">Scene</span>();
    </>,
    <>
      <span className="code-keyword">const</span> geometry ={" "}
      <span className="code-keyword">new</span> <span className="code-function">Box</span>({"{"}
    </>,
    <>
      {" "}
      width: <span className="code-string">1</span>,
    </>,
    <>
      {" "}
      height: <span className="code-string">1</span>,
    </>,
    <>
      {" "}
      depth: <span className="code-string">1</span>,
    </>,
    <>
      {" "}
      wireframe: <span className="code-string">true</span>,
    </>,
    <>{"}"});</>,
    <></>,
    <>
      scene.<span className="code-function">add</span>(geometry);
    </>,
    <>
      scene.<span className="code-function">render</span>();
    </>,
  ];
  return (
    <>
      <div className="browser-frame">
        <div className="browser-top">
          <i className="browser-dot" />
          <i className="browser-dot" />
          <i className="browser-dot" />
          <span className="browser-address">
            <Lock size={8} /> lab.form.institute / workspace
          </span>
        </div>
        <div className="editor-appbar">
          <div className="editor-brand">
            <img src="/kodefaberlogowhite.svg" alt="KodeFaber" className="h-4 w-auto" /><span>Engineering workspace / Geometry</span>
          </div>
          <Button variant="quiet" size="sm" onClick={run} disabled={running}>
            <Play size={11} />
            {running ? "Running…" : "Run example"}
          </Button>
        </div>
        <div className="editor-layout">
          <aside className="editor-sidebar">
            <p>EXPLORER</p>
            <div className="file-item">
              <Folder /> geometry-lab
            </div>
            <div className="file-item active">
              <FileCode2 /> main.ts
            </div>
            <div className="file-item">
              <FileCode2 /> scene.config.ts
            </div>
            <div className="file-item">
              <FileCode2 /> README.md
            </div>
          </aside>
          <div className="editor-main">
            <div className="editor-tabs">
              <span>
                <FileCode2 /> main.ts
              </span>
            </div>
            <div className="code-editor" aria-label="Example geometry source code">
              {lines.map((line, index) => (
                <div className="code-line" key={index}>
                  <span className="line-number">{index + 1}</span>
                  <span>{line}</span>
                </div>
              ))}
            </div>
          </div>
          <aside className="editor-preview">
            <div className="preview-label">
              LIVE PREVIEW
              <span>
                <span className="status-dot" />
                {running ? "RENDERING" : "CONNECTED"}
              </span>
            </div>
            <div className="preview-visual">
              <div className={`preview-cube ${result ? "cube-rendered" : ""}`}>
                <div className="cube-face cube-front" />
                <div className="cube-face cube-back" />
                <div className="cube-face cube-right" />
                <div className="cube-face cube-left" />
                <div className="cube-face cube-top" />
                <div className="cube-face cube-bottom" />
              </div>
            </div>
            <div className="preview-console" aria-live="polite">
              <span>TERMINAL</span>
              <br />
              <span>{running ? "> Rendering geometry…" : "> Geometry workspace ready"}</span>
              <br />
              {result ? (
                <span className="console-result">✓ Scene rendered · 8 vertices · 12 edges</span>
              ) : (
                <span>&gt; Awaiting execution_</span>
              )}
            </div>
          </aside>
        </div>
        <div className="editor-status">
          <span>⌘ main &nbsp; · &nbsp; No errors</span>
          <span>TypeScript &nbsp; UTF-8 &nbsp; FORM Engine</span>
        </div>
      </div>
      <div className="platform-benefits">
        <span>
          <Check /> Zero setup
        </span>
        <span>
          <Check /> Instant feedback
        </span>
        <span>
          <Check /> Code meets visualization
        </span>
        <span>
          <Check /> Built for exploration
        </span>
      </div>
    </>
  );
}

export default function LandingPage2forAds() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const prevBg = document.body.style.backgroundColor;
    const prevColor = document.body.style.color;
    document.body.style.backgroundColor = "#09090b";
    document.body.style.color = "#fafafa";
    return () => {
      document.body.style.backgroundColor = prevBg;
      document.body.style.color = prevColor;
    };
  }, []);

  return (
    <div id="top">
      <header className="site-wrap">
        <div className="topbar">
          <Brand />
          <nav className="nav-links" aria-label="Main navigation">
            <a href="#program">The program</a>
            <a href="#journey">Curriculum</a>
            <a href="#platform">Platform</a>
            <a href="#cohort">The cohort</a>
          </nav>
          <div className="header-actions">
            <Button variant="quiet" size="sm" asChild>
              <a href="#enroll">
                Register
                <ArrowUpRight />
              </a>
            </Button>
            <Button
              className="mobile-nav"
              size="icon"
              variant="ghost"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {menuOpen && (
          <nav className="mobile-menu" aria-label="Mobile navigation">
            {[
              ["The program", "program"],
              ["Curriculum", "journey"],
              ["Platform", "platform"],
              ["The cohort", "cohort"],
            ].map(([title, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
                {title}
              </a>
            ))}
          </nav>
        )}
      </header>
      <main>
        <section className="site-wrap" aria-labelledby="hero-title">
          <div className="hero">
            <div className="engineering-scene" />
              <Suspense fallback={<div className="engineering-scene" />}>
                <EngineeringScene />
              </Suspense>
            
            <div className="hero-copy reveal">
              <Eyebrow active>A NEW STANDARD IN ENGINEERING EDUCATION</Eyebrow>
              <h1 id="hero-title">
                Don&apos;t compete with AI.
                <br />
                <span>Learn to engineer with it.</span>
              </h1>
              <p className="hero-description">
                For those who don’t just want to learn technology.
                <br />
                They want to build what comes next.
              </p>
              <div className="hero-actions">
                <Button variant="premium" size="hero" asChild>
                  <a href="#enroll">
                    Register
                    <ArrowUpRight />
                  </a>
                </Button>
                <Button variant="quiet" size="hero" asChild>
                  <a href="#journey">
                    View curriculum
                    <ArrowRight />
                  </a>
                </Button>
              </div>
              <div className="hero-footnote">
                <Users /> Small cohorts.<span>·</span>Real projects.<span>·</span>Exceptional
                standards.
              </div>
            </div>
          </div>
          <div className="hero-bottom">
            <p>BUILT AT THE INTERSECTION OF</p>
            <div className="discipline-list">
              <span>
                <Code2 /> Software
              </span>
              <span>
                <Cpu /> Systems
              </span>
              <span>
                <Box /> Design
              </span>
              <span>
                <Workflow /> Real-world engineering
              </span>
            </div>
          </div>
        </section>
        <section id="enroll" className="site-wrap section-inner">
          <EnrollmentForm endpoint={import.meta.env.VITE_FORM_ENDPOINT_KODEFABER2NDAD} />
        </section>
        <section id="program" className="section-band">
          <div className="site-wrap section-inner">
            <div className="section-heading">
              <div>
                <Eyebrow>01 / THE FORM APPROACH</Eyebrow>
                <h2>
                  Less watching.
                  <br />
                  More building.
                </h2>
              </div>
              <p>
                Great engineers aren’t made by following instructions. They’re made by asking better
                questions—and building their own answers.
              </p>
            </div>
            <div className="feature-grid">
              {features.map((feature) => (
                <article className="feature-card" key={feature.title}>
                  <feature.icon />
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                  <div className="card-bottom">
                    <span>{feature.label}</span>
                    <ArrowUpRight />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="journey" className="site-wrap section-inner">
          <div className="section-heading">
            <div>
              <Eyebrow>02 / YOUR LEARNING JOURNEY</Eyebrow>
              <h2>
                From curiosity.
                <br />
                To capability.
              </h2>
            </div>
            <p>
              A deliberate progression. Every concept connects.
              <br />
              Every project takes you a step further.
            </p>
          </div>
          <div className="journey-grid">
            {journey.map((step, index) => (
              <article className="journey-step" key={step.title}>
                <span className="step-number">0{index + 1} /</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <span className="step-tag">{step.tag}</span>
              </article>
            ))}
          </div>
          <div style={{ marginTop: "32px", display: "flex", justifyContent: "flex-start" }}>
            <Button variant="premium" size="hero" asChild>
              <a href="#enroll">
                Download Syllabus
                <ArrowRight size={15} />
              </a>
            </Button>
          </div>
        </section>
        <section id="platform" className="section-band">
          <div className="site-wrap section-inner">
            <div className="platform-header">
              <Eyebrow>03 / THE BUILDING ENVIRONMENT</Eyebrow>
              <h2 className="section-title">Your ideas. A real workspace.</h2>
              <p>
                Write. Run. See. Iterate.
                <br />
                One integrated environment that keeps you in the flow of building.
              </p>
            </div>
            <PlatformShowcase />
          </div>
        </section>
        <section id="cohort" className="site-wrap section-inner">
          <div className="section-heading">
            <div>
              <Eyebrow>04 / THE COHORT ADVANTAGE</Eyebrow>
              <h2>
                Ambition is better
                <br />
                in good company.
              </h2>
            </div>
            <p>
              Surround yourself with people who care about the craft as much as you do. Growth
              becomes inevitable.
            </p>
          </div>
          <div className="bento-grid">
            <article className="bento-card bento-mentors">
              <div>
                <h3>Guidance, not guesswork.</h3>
                <p>
                  Learn alongside experienced practitioners who challenge your thinking and help you
                  find your own answers.
                </p>
              </div>
              <div className="mentor-visual">
                {[
                  ["SE", "Systems engineering", "Architecture & first principles"],
                  ["SD", "Software development", "Code quality & craftsmanship"],
                  ["PD", "Product design", "Ideas into working solutions"],
                ].map(([initial, title, subtitle]) => (
                  <div className="mentor-row" key={initial}>
                    <span className="mentor-avatar">{initial}</span>
                    <div>
                      <strong>{title}</strong>
                      <small>{subtitle}</small>
                    </div>
                    <ArrowUpRight />
                  </div>
                ))}
              </div>
              <div className="card-bottom">
                <span>PRACTITIONER-LED MENTORSHIP</span>
                <Crosshair />
              </div>
            </article>
            <article className="bento-card">
              <Users />
              <h3>Small by design.</h3>
              <p>
                A focused cohort. Meaningful conversations. A place where your work gets noticed.
              </p>
            </article>
            <article className="bento-card">
              <GitBranch />
              <h3>Build together.</h3>
              <p>Collaborate on real problems. Learn to communicate, review, and ship as a team.</p>
            </article>
            <article className="bento-card bento-wide">
              <div>
                <h3>A network that goes beyond the program.</h3>
                <p>
                  Shared ambition. Different perspectives. Connections built through the work—not
                  just a group chat.
                </p>
              </div>
              <div className="network-visual" aria-hidden="true">
                <svg viewBox="0 0 110 90" fill="none">
                  <path
                    d="M55 45 18 15M55 45 92 15M55 45 12 65M55 45 98 65M55 45 55 84M18 15 92 15M12 65 18 15M92 15 98 65M12 65 55 84 98 65"
                    stroke="currentColor"
                    strokeWidth=".6"
                  />
                  {[
                    [18, 15],
                    [92, 15],
                    [12, 65],
                    [98, 65],
                    [55, 84],
                  ].map(([x, y], i) => (
                    <circle key={i} cx={x} cy={y} r="4" stroke="currentColor" />
                  ))}
                  <circle cx="55" cy="45" r="9" className="text-primary" stroke="currentColor" />
                  <circle cx="55" cy="45" r="3" className="text-primary" fill="currentColor" />
                </svg>
              </div>
            </article>
          </div>
        </section>
        <section className="section-band">
          <div className="site-wrap section-inner">
            <Eyebrow>05 / THE OUTCOME</Eyebrow>
            <h2 className="section-title">
              Not just a certificate.
              <br />A different kind of <span className="text-primary">engineer.</span>
            </h2>
            <div className="outcome-grid">
              <article className="outcome-item">
                <Layers3 />
                <h3>A portfolio with substance.</h3>
                <p>
                  Real projects. Clear decisions. Working systems that show what you can do—not just
                  what you’ve studied.
                </p>
              </article>
              <article className="outcome-item">
                <Network />
                <h3>The confidence to solve.</h3>
                <p>
                  Approach unfamiliar problems with a structured mindset and the ability to figure
                  things out.
                </p>
              </article>
              <article className="outcome-item">
                <ShieldCheck />
                <h3>Standards that stay with you.</h3>
                <p>
                  Carry a commitment to quality, clarity, and craftsmanship into everything you
                  build next.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section className="final-section">
          <div className="site-wrap">
            <Eyebrow active>YOUR NEXT CHAPTER STARTS HERE</Eyebrow>
            <h2>
              Don’t just learn the future.
              <br />
              <span className="text-primary">Engineer it.</span>
            </h2>
            <p>Bring your curiosity. Your ambition. Your willingness to build.</p>
            <Button variant="premium" size="hero" asChild>
              <a href="#enroll">
                Register
                <ArrowUpRight />
              </a>
            </Button>
            <div className="final-note">BUILT FOR THE CURIOUS. DESIGNED FOR THE COMMITTED.</div>
          </div>
        </section>
      </main>
      <footer className="site-wrap footer">
        <Brand />
        <a href="#top">
          Back to top
          <ArrowUp size={12} />
        </a>
      </footer>
    </div>
  );
}
