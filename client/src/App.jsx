import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Terminal, Binary, FlaskConical, GitBranch, FileText, X, Cpu, Layers, ShieldCheck } from 'lucide-react';
import Lenis from '@studio-freight/lenis';

// --- Custom Brand Icons ---
const GithubIcon = ({ className = "", size = 24, strokeWidth = 2, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5 0-1.4-.5-2.5-1.5-3.4.1-.3.5-1.6-.1-3.4 0 0-1.2-.4-3.8 1.4a12.8 12.8 0 0 0-7 0C6 2.4 4.8 2.8 4.8 2.8c-.6 1.8-.2 3.1-.1 3.4-1 1-1.5 2-1.5 3.4 0 5 3 6.2 6 6.5-.5.4-.9 1.1-1 2.2-.8.4-2.8.9-4-1.1 0 0-.8-1.5-2.2-1.6 0 0-1.4-.1-.1 1.1 0 0 1.1 1.6 2.5 2.5 1.4.9 3 1 3 1v2.5" />
  </svg>
);

const LinkedinIcon = ({ className = "", size = 24, strokeWidth = 2, ...props }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" className={className} {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// --- Isolated Live Clock ---
const LiveClock = () => {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => setTime(new Date().toLocaleTimeString('en-US', { timeZone: 'Asia/Kolkata', hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }) + " IST");
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);
  return <span className="font-mono text-xs text-neutral-400 bg-neutral-900/60 px-3 py-1 rounded-md border border-neutral-800">{time}</span>;
};

// --- Magnetic Wrapper ---
const Magnetic = ({ children, tolerance = 0.5 }) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    setPosition({ x: (clientX - (left + width / 2)) * tolerance, y: (clientY - (top + height / 2)) * tolerance }); 
  };
  const reset = () => setPosition({ x: 0, y: 0 });

  return <motion.div ref={ref} onMouseMove={handleMouse} onMouseLeave={reset} animate={{ x: position.x, y: position.y }} transition={{ type: "spring", stiffness: 150, damping: 20, mass: 0.1 }}>{children}</motion.div>;
};

// --- Staggered Text Reveal ---
const SplitText = ({ text, delay = 0, stroke = false }) => (
  <div className="flex overflow-hidden">
    {text.split('').map((char, index) => (
      <motion.span key={index} initial={{ y: "100%" }} animate={{ y: "0%" }} transition={{ duration: 1, delay: delay + (index * 0.05), ease: [0.16, 1, 0.3, 1] }} className={stroke ? "text-stroke" : ""}>
        {char === " " ? "\u00A0" : char}
      </motion.span>
    ))}
  </div>
);

// --- Generative Canvas Background ---
const GenerativeBackground = ({ mouseX, mouseY }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth; canvas.height = window.innerHeight;

    const particles = Array.from({ length: 85 }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      size: Math.random() * 1.5 + 0.5, baseX: Math.random() * canvas.width, baseY: Math.random() * canvas.height,
      density: (Math.random() * 30) + 1,
    }));

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        const dx = mouseX - p.baseX; const dy = mouseY - p.baseY;
        const dist = Math.hypot(dx, dy);
        const force = dist / 450; 
        p.x = p.baseX - (dx / dist) * force * p.density; p.y = p.baseY - (dy / dist) * force * p.density;

        particles.forEach(p2 => {
          const distC = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (distC < 75) { 
            ctx.strokeStyle = `rgba(120, 120, 120, ${0.08 * (1 - distC/75)})`; 
            ctx.lineWidth = 0.5; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
          }
        });
        ctx.fillStyle = 'rgba(255, 255, 255, 0.15)'; ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
      });
      requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [mouseX, mouseY]);

  return <canvas ref={canvasRef} className="absolute inset-0 z-0 opacity-50 pointer-events-none" />;
};

// --- Portfolio Data ---
const projects = [
  {
    id: "01",
    title: "Cloud IDE",
    tagline: "real-time collaborative environment",
    description: "Engineered a collaborative web-based IDE featuring real-time multiplayer editing using WebSockets and Yjs (CRDTs). Architected isolated backend execution engines using Docker to safely compile code within dedicated Linux sandboxes.",
    tech: ["React", "Node.js", "Docker", "WebSockets"],
    img: "https://images.unsplash.com/photo-1605379399642-870262d3d051?q=80&w=600&auto=format&fit=crop",
    link: "https://github.com/Aarav-Jain-official",
    features: [
      "Conflict-free Replicated Data Types (CRDTs) via Y.js for sub-millisecond sync",
      "Ephemeral Docker container spin-up for isolated user code compilation",
      "Custom stdout/stderr stream parser wired directly to frontend terminal UI",
      "Redis-backed session caching to preserve workspace states across disconnects"
    ]
  },
  {
    id: "02",
    title: "RootCause.io",
    tagline: "automated devops telemetry & diagnostic engine",
    description: "An automated observability and incident response platform for distributed architectures. Built to ingest container telemetry, parse system logs, and dynamically isolate microservice failure nodes in real time.",
    tech: ["Docker", "Linux", "Python", "Node.js"],
    img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=600&auto=format&fit=crop",
    link: "https://github.com/Aarav-Jain-official/RootCause.io",
    features: [
      "Daemonized Python worker consuming raw Docker socket (/var/run/docker.sock) streams",
      "Regex & NLP-lite log pre-processor to flag anomalous stack traces automatically",
      "Automated webhook dispatcher hooked into Slack/Discord API for incident escalation",
      "Zero-dependency lightweight host footprint designed for high-density VPS clusters"
    ]
  },
  {
    id: "03",
    title: "EXPEM System",
    tagline: "financial management architecture",
    description: "A comprehensive full-stack platform to track expenses and analyze spending behavior. Features responsive dashboards, data-driven budgeting insights, and scalable REST API architecture.",
    tech: ["MongoDB", "Express", "React", "Node.js"],
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop",
    link: "https://github.com/Aarav-Jain-official",
    features: [
      "Strict JWT-based stateless authentication with automatic refresh-token rotation",
      "Complex MongoDB Aggregation Pipelines to calculate historical rolling burn rates",
      "Dynamic client-side CSV/JSON data export engine generated inside Web Workers",
      "Fully responsive CSS grid dashboard optimized for mobile on-the-go logging"
    ]
  }
];

export default function Portfolio() {
  const { scrollYProgress } = useScroll();
  const yMarquee = useTransform(scrollYProgress, [0, 1], [0, -400]);
  const yImageParallax = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorVariant, setCursorVariant] = useState("default");
  const [emailCopied, setEmailCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [activeProject, setActiveProject] = useState(null);

  const resumeLink = "https://drive.google.com/file/d/1AFQCB2IqpPCaaYbdpiSJswakuMHwa12-/view?usp=sharing";

  // LENIS SMOOTH SCROLL
  useLayoutEffect(() => {
    const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), orientation: 'vertical', smoothWheel: true });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  // TRUE BODY SCROLL LOCK WHEN DRAWER IS OPEN
  useEffect(() => {
    document.body.style.overflow = activeProject ? 'hidden' : 'auto';
  }, [activeProject]);

  // HARDWARE ACCESSIBILITY: ESC KEY TO CLOSE DRAWER
  useEffect(() => {
    const handleKeyDown = (e) => { if (e.key === 'Escape') setActiveProject(null); };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => { setTimeout(() => setIsLoading(false), 2200); }, []);

  useEffect(() => {
    const handleMouse = (e) => setMousePosition({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  const handleEmailCopy = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText("aaravjainofficial10@gmail.com");
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  const cursorVariants = {
    default: { x: mousePosition.x - 12, y: mousePosition.y - 12, scale: 1, backgroundColor: "#fff" },
    text: { x: mousePosition.x - 30, y: mousePosition.y - 30, scale: 2.5, backgroundColor: "#fff", mixBlendMode: "difference" },
    hover: { x: mousePosition.x - 12, y: mousePosition.y - 12, scale: 4, backgroundColor: "#fff", mixBlendMode: "difference" },
    project: { x: mousePosition.x - 40, y: mousePosition.y - 40, scale: 1, backgroundColor: "transparent", border: "1px solid rgba(255,255,255,0.6)" }
  };

  return (
    <div className="bg-black text-white min-h-screen font-sans overflow-x-hidden selection:bg-white/10 relative">
      
      {/* 1. THE EDGE SCROLL GAUGE */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[2px] bg-white origin-left z-[200] pointer-events-none"
        style={{ scaleX: scrollYProgress }} 
      />

      {/* Preloader */}
      <AnimatePresence>
        {isLoading && (
          <motion.div initial={{ opacity: 1 }} exit={{ opacity: 0, y: "-100%" }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className="fixed inset-0 z-[200] bg-black flex flex-col items-center justify-center pointer-events-none">
            <div className="overflow-hidden mb-4">
              <motion.div initial={{ y: "100%" }} animate={{ y: "0%" }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} className="text-neutral-500 tracking-widest uppercase text-sm flex items-center gap-2">
                <Terminal className="w-4 h-4"/> INITIATING PARADIGM
              </motion.div>
            </div>
            <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.5, ease: "easeInOut" }} className="w-48 h-[1px] bg-white origin-left mt-4" />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-noise" />

      {/* Custom Cursor */}
      <motion.div className="fixed top-0 left-0 w-6 h-6 rounded-full pointer-events-none z-[190] items-center justify-center mix-blend-difference hidden md:flex" variants={cursorVariants} animate={cursorVariant} transition={{ type: "tween", ease: "backOut", duration: 0.1 }}>
        <AnimatePresence>
          {cursorVariant === "project" && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-[10px] tracking-tighter uppercase font-mono">Inspect</motion.div>}
        </AnimatePresence>
      </motion.div>

      {/* Cleaned Nav */}
      <motion.nav initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.5, duration: 1 }} className="fixed top-0 w-full p-6 md:p-8 flex justify-between items-center z-50 mix-blend-difference backdrop-blur-[2px]">
        <div className="text-xs md:text-sm font-medium tracking-widest uppercase flex items-center gap-2">
          <Terminal className="w-4 h-4 text-neutral-500"/>
          <span className="font-bold">AARAV JAIN</span>
          <span className="text-neutral-600 hidden sm:inline">/</span>
          <span className="hidden sm:inline text-neutral-400 font-light">IIIT KOTA</span>
        </div>

        <div className="flex gap-6 md:gap-8 items-center">
            <div className="hidden sm:block"><LiveClock /></div>
            <Magnetic tolerance={0.15}>
                <a href={resumeLink} target="_blank" rel="noopener noreferrer" onMouseEnter={() => setCursorVariant("hover")} onMouseLeave={() => setCursorVariant("default")} className="hidden md:block text-xs uppercase tracking-widest text-neutral-400 hover:text-white transition-colors duration-300 font-mono">Resume</a>
            </Magnetic>
            <Magnetic tolerance={0.15}>
                <a href="https://github.com/Aarav-Jain-official" target="_blank" rel="noopener noreferrer" onMouseEnter={() => setCursorVariant("hover")} onMouseLeave={() => setCursorVariant("default")} className="hidden md:block text-xs uppercase tracking-widest text-neutral-400 hover:text-white transition-colors duration-300 font-mono">GitHub</a>
            </Magnetic>
            <Magnetic tolerance={0.2}>
                <a href="#contact" onMouseEnter={() => setCursorVariant("hover")} onMouseLeave={() => setCursorVariant("default")} className="text-xs uppercase tracking-widest bg-white text-black px-6 py-2.5 rounded-full hover:bg-neutral-200 transition-colors duration-300 font-medium font-mono">Collaborate</a>
            </Magnetic>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col justify-center px-8 md:px-24">
        <GenerativeBackground mouseX={mousePosition.x} mouseY={mousePosition.y} />

        <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: isLoading ? 0 : 1, x: isLoading ? 50 : 0 }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 2.8 }} style={{ y: yImageParallax }} className="absolute right-8 md:right-[10vw] top-1/3 md:top-1/4 w-48 md:w-[22vw] max-w-md aspect-[3/4] z-0 overflow-hidden rounded-xl opacity-70 hover:opacity-100 transition-opacity duration-500">
          <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop" alt="Hero Visual" className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700"/>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        </motion.div>

        <div className="z-10 relative mt-20 pointer-events-none" onMouseEnter={() => setCursorVariant("text")} onMouseLeave={() => setCursorVariant("default")}>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: isLoading ? 0 : 1, y: isLoading ? 20 : 0 }} transition={{ duration: 1, delay: 2.5, ease: [0.16, 1, 0.3, 1] }} className="text-neutral-400 tracking-widest uppercase text-xs mb-6 pointer-events-auto w-max font-mono">
            // DATA & BACKEND ARCHITECT
          </motion.p>

          <div className="mb-2 pointer-events-auto w-max text-6xl md:text-[9vw] font-bold tracking-tighter leading-[0.85]">
            {!isLoading && <SplitText text="AARAV" delay={2.6} />}
          </div>
          <div className="pointer-events-auto w-max text-6xl md:text-[9vw] font-bold tracking-tighter leading-[0.85]">
            {!isLoading && <SplitText text="JAIN." delay={2.9} stroke={true} />}
          </div>
          
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: isLoading ? 0 : 1 }} transition={{ delay: 3.5, duration: 1 }} className="mt-16 max-w-lg ml-auto mr-0 md:mr-[10vw] pointer-events-auto">
            <p className="text-lg md:text-xl text-neutral-400 font-light leading-relaxed">
              Second-year B.Tech in AI & Data Engineering. Specializing in high-throughput backend services, MERN stack infrastructure, and embedding machine learning models into live, low-latency web applications.
            </p>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: isLoading ? 0 : 1 }} transition={{ delay: 4, duration: 1 }} className="absolute bottom-8 left-8 md:left-24 flex flex-col items-center gap-4">
          <span className="text-[9px] tracking-[0.3em] text-neutral-500 uppercase -rotate-90 origin-bottom mb-4 font-mono">Scroll</span>
          <div className="w-[1px] h-12 bg-neutral-800 overflow-hidden relative">
             <motion.div animate={{ y: ["-100%", "100%"] }} transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }} className="w-full h-full bg-neutral-400 absolute inset-0" />
          </div>
        </motion.div>
      </section>

      {/* Marquee */}
      <section className="py-20 border-y border-neutral-900 bg-neutral-950/40 flex whitespace-nowrap overflow-hidden items-center relative z-10">
        <motion.div style={{ x: yMarquee }} className="flex gap-16 text-6xl md:text-8xl font-black tracking-tighter text-neutral-800/60 uppercase">
          {['High-Performance APIs', 'Applied AI', 'Distributed Systems', 'MERN Architecture', 'Docker Sandboxing', 'WebSockets'].map((text) => (
              <React.Fragment key={text}><span>{text}</span><span className="text-neutral-900">•</span></React.Fragment>
          ))}
        </motion.div>
      </section>

      {/* Bento Manifesto with 4. TACTILE PHYSICS */}
      <section className="pt-40 pb-20 px-8 md:px-24 bg-black relative z-10 max-w-7xl mx-auto">
        <div className="mb-16">
          <p className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-3">// THE PHILOSOPHY</p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">Architectural Principles</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div whileHover={{ y: -6, borderColor: "rgba(255,255,255,0.2)" }} transition={{ duration: 0.3 }} className="bg-neutral-950 border border-neutral-900/80 rounded-2xl p-8 flex flex-col justify-between">
            <div>
              <Cpu className="w-8 h-8 text-neutral-400 mb-6" strokeWidth={1} />
              <h3 className="text-xl font-medium mb-3">Compute Optimism</h3>
              <p className="text-neutral-400 text-sm leading-relaxed font-light">
                Never pass to the client what the server can resolve. Prioritizing lean client bundles, aggressive Redis caching layers, and optimized database indexing.
              </p>
            </div>
            <span className="text-xs font-mono text-neutral-600 mt-8 block">01 / PERFORMANCE</span>
          </motion.div>

          <motion.div whileHover={{ y: -6, borderColor: "rgba(255,255,255,0.2)" }} transition={{ duration: 0.3 }} className="bg-neutral-950 border border-neutral-900/80 rounded-2xl p-8 flex flex-col justify-between">
            <div>
              <Layers className="w-8 h-8 text-neutral-400 mb-6" strokeWidth={1} />
              <h3 className="text-xl font-medium mb-3">Decoupled Systems</h3>
              <p className="text-neutral-400 text-sm leading-relaxed font-light">
                Building microservice-ready codebases. If a single feature drops offline, the core engine must persist. Strict separation of stateless APIs and stateful workers.
              </p>
            </div>
            <span className="text-xs font-mono text-neutral-600 mt-8 block">02 / MODULARITY</span>
          </motion.div>

          <motion.div whileHover={{ y: -6, borderColor: "rgba(255,255,255,0.2)" }} transition={{ duration: 0.3 }} className="bg-neutral-950 border border-neutral-900/80 rounded-2xl p-8 flex flex-col justify-between">
            <div>
              <ShieldCheck className="w-8 h-8 text-neutral-400 mb-6" strokeWidth={1} />
              <h3 className="text-xl font-medium mb-3">Defensive AI</h3>
              <p className="text-neutral-400 text-sm leading-relaxed font-light">
                Treating Machine Learning models as untrusted data engines. Always wrapping model outputs in strict deterministic validation schemas before hitting user UIs.
              </p>
            </div>
            <span className="text-xs font-mono text-neutral-600 mt-8 block">03 / RELIABILITY</span>
          </motion.div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="py-20 px-8 md:px-24 bg-black relative z-10 max-w-7xl mx-auto">
        <div className="mb-24 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-neutral-900 pb-10 gap-4">
          <h2 className="text-5xl md:text-6xl font-medium tracking-tight">Capabilities Matrix</h2>
          <div className="flex gap-3 items-center text-neutral-500 text-xs tracking-widest uppercase font-mono">
            <span>SELECTED WORKS</span><span className="text-neutral-800">/</span><span>[ 2024 — 26 ]</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id} initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group relative cursor-pointer"
              onMouseEnter={() => setCursorVariant("project")} onMouseLeave={() => setCursorVariant("default")}
              onClick={() => setActiveProject(project)} 
            >
              <div className="aspect-[16/10] overflow-hidden rounded-xl bg-neutral-950 mb-8 relative border border-neutral-900/60">
                  <img src={project.img} alt={project.title} className="absolute inset-0 w-full h-full object-cover filter grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700 ease-out"/>
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-70 group-hover:opacity-20 transition-opacity duration-700" />
                  <div className="absolute top-6 left-6 text-xl font-mono text-neutral-500 group-hover:text-white transition-colors duration-700">{project.id}</div>
              </div>

              <div className="mb-4">
                <h3 className="text-3xl md:text-4xl font-semibold tracking-tight mb-2 flex items-center justify-between">
                  {project.title}
                  <span className="text-xs font-mono text-neutral-500 group-hover:text-white transition-colors flex items-center gap-1">INSPECT <ArrowUpRight className="w-4 h-4"/></span>
                </h3>
                <p className="text-neutral-500 tracking-wide uppercase text-xs font-mono">{project.tagline}</p>
              </div>

              <p className="text-neutral-400 text-base font-light leading-relaxed mb-6 line-clamp-2">{project.description}</p>
              
              <div className="flex flex-wrap gap-2">
                {project.tech.map(t => <span key={t} className="px-3.5 py-1.5 rounded-md border border-neutral-900 bg-neutral-950 text-[11px] tracking-wider uppercase text-neutral-400 font-mono">{t}</span>)}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <section id="contact" className="py-40 px-8 md:px-24 bg-neutral-950 relative overflow-hidden flex flex-col items-center justify-center min-h-[90vh]">
        <div className="absolute bottom-[-10%] w-[90vw] h-[60vh] bg-neutral-900 rounded-full mix-blend-screen filter blur-[150px] opacity-40 pointer-events-none" />

        <div className="text-center z-10 max-w-5xl" onMouseEnter={() => setCursorVariant("text")} onMouseLeave={() => setCursorVariant("default")}>
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="flex justify-center gap-6 text-neutral-500 tracking-widest uppercase text-xs mb-10 font-mono">
              <span>// INITIATE CONTACT</span>
          </motion.div>
          
          <motion.h2 initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }} className="text-[8vw] md:text-[6.5vw] font-bold tracking-tighter leading-[0.9] mb-16 hover:text-stroke cursor-pointer transition-all duration-700">
            LET'S CONSTRUCT THE NEXT PARADIGM.
          </motion.h2>

          <div className="flex flex-wrap gap-4 md:gap-6 justify-center items-center">
            <Magnetic tolerance={0.1}>
              <a href="#" onClick={handleEmailCopy} onMouseEnter={() => setCursorVariant("hover")} onMouseLeave={() => setCursorVariant("default")} className="flex items-center justify-center w-28 h-28 md:w-32 md:h-32 rounded-full bg-white text-black font-semibold text-xs tracking-widest uppercase hover:scale-105 transition-all duration-300 font-mono">
                {emailCopied ? "Copied!" : "Email Me"}
              </a>
            </Magnetic>
            <Magnetic tolerance={0.2}>
              <a href={resumeLink} target="_blank" rel="noopener noreferrer" onMouseEnter={() => setCursorVariant("hover")} onMouseLeave={() => setCursorVariant("default")} className="flex items-center justify-center w-28 h-28 md:w-32 md:h-32 rounded-full border border-neutral-800 text-white font-medium text-xs tracking-widest uppercase hover:bg-white/5 transition-colors font-mono">
                <FileText size={18} className="mr-2"/> Resume
              </a>
            </Magnetic>
            <Magnetic tolerance={0.2}>
              <a href="https://www.linkedin.com/in/aarav-jain-76ab74334/" target="_blank" rel="noopener noreferrer" onMouseEnter={() => setCursorVariant("hover")} onMouseLeave={() => setCursorVariant("default")} className="flex items-center justify-center w-28 h-28 md:w-32 md:h-32 rounded-full border border-neutral-800 text-white font-medium text-xs tracking-widest uppercase hover:bg-white/5 transition-colors font-mono">
                <LinkedinIcon size={18} className="mr-2"/> LinkedIn
              </a>
            </Magnetic>
            <Magnetic tolerance={0.2}>
              <a href="https://github.com/Aarav-Jain-official" target="_blank" rel="noopener noreferrer" onMouseEnter={() => setCursorVariant("hover")} onMouseLeave={() => setCursorVariant("default")} className="flex items-center justify-center w-28 h-28 md:w-32 md:h-32 rounded-full border border-neutral-800 text-white font-medium text-xs tracking-widest uppercase hover:bg-white/5 transition-colors font-mono">
                <GithubIcon size={18} className="mr-2"/> GitHub
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="absolute bottom-10 w-full text-center text-xs text-neutral-600 tracking-widest font-mono z-10">
            © 2026 / AARAV JAIN / SECURE CONNECTION
        </div>
      </section>

      {/* --- THE MASTER DRAWER MODAL --- */}
      <AnimatePresence>
        {activeProject && (
          <div className="fixed inset-0 z-[250] flex justify-end">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 0.8 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="absolute inset-0 bg-black cursor-pointer" onClick={() => setActiveProject(null)} />

            <motion.div initial={{ x: "100%" }} animate={{ x: "0%" }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 30, stiffness: 300 }} className="relative w-full max-w-2xl bg-neutral-950 h-full border-l border-neutral-800 p-8 md:p-14 overflow-y-auto z-10 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center pb-8 border-b border-neutral-900 mb-8">
                  <div>
                    <span className="text-xs font-mono text-neutral-500">// PROJECT SPECIFICATION</span>
                    <h3 className="text-3xl md:text-4xl font-bold tracking-tight mt-1">{activeProject.title}</h3>
                  </div>
                  <button onClick={() => setActiveProject(null)} className="p-3 rounded-full bg-neutral-900 text-neutral-400 hover:text-white hover:bg-neutral-800 transition-all">
                    <X size={20} />
                  </button>
                </div>

                <p className="text-neutral-300 text-base leading-relaxed font-light mb-8">{activeProject.description}</p>

                <div className="mb-10">
                  <h4 className="text-xs font-mono text-neutral-500 uppercase mb-4">// Core Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.tech.map(t => <span key={t} className="px-3.5 py-1.5 bg-neutral-900 text-neutral-300 text-xs font-mono rounded border border-neutral-800">{t}</span>)}
                  </div>
                </div>

                <div className="mb-12">
                  <h4 className="text-xs font-mono text-neutral-500 uppercase mb-4">// System Architecture Highlights</h4>
                  <ul className="space-y-3">
                    {activeProject.features?.map((feat, i) => (
                      <li key={i} className="flex items-start text-sm text-neutral-400 font-light">
                        <span className="text-neutral-600 mr-3 font-mono">{(i+1).toString().padStart(2, '0')}</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-8 border-t border-neutral-900">
                <a href={activeProject.link} target="_blank" rel="noopener noreferrer" className="w-full py-5 bg-white text-black font-semibold text-xs font-mono tracking-widest uppercase rounded-xl flex items-center justify-center gap-3 hover:bg-neutral-200 transition-colors shadow-lg">
                  <span>Access Source Repository</span> <ArrowUpRight size={18} />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
