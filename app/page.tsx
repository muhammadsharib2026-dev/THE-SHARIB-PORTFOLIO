"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUpRight, ArrowRight, Menu, X, Github, Instagram, Mail, Smartphone, Globe2, BrainCircuit, Code2, Layers3, Sparkles, Play } from "lucide-react";

const skills = [
  { title: "Frontend Development", icon: Globe2, items: ["HTML & CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"], detail: "I build responsive interfaces with clear structure, reusable components and thoughtful interactions. My focus is on making digital products feel fast, intuitive and consistent across screen sizes." },
  { title: "Backend & Data", icon: Layers3, items: ["Node.js", "Supabase", "PostgreSQL", "REST APIs", "Authentication"], detail: "I connect interfaces to reliable data systems, build authentication flows, structure databases and integrate APIs while keeping access rules and application security in mind." },
  { title: "Mobile Applications", icon: Smartphone, items: ["React Native", "Expo", "Responsive UI"], detail: "I work on mobile-first product experiences and application interfaces, with attention to navigation, usability and consistency across devices." },
  { title: "AI & Automation", icon: BrainCircuit, items: ["AI API Integration", "Prompt Design", "Workflow Automation"], detail: "I explore practical AI features and automation workflows that help products respond intelligently and reduce repetitive work." },
  { title: "Tools & Deployment", icon: Code2, items: ["Git & GitHub", "Cloudflare", "Vercel", "Figma"], detail: "I manage source code, collaborate through Git workflows and deploy applications using modern cloud platforms." },
];

const projects = [
  { number: "01", name: "WonderHub", type: "GAMING · WEB PLATFORM", description: "A browser-based entertainment hub bringing a large game library into one searchable, organized experience, with accounts and management tools.", tags: ["Next.js", "Supabase", "Cloudflare"], visual: "wonder" },
  { number: "02", name: "THE UNFOUGHT", type: "ORIGINAL STORY · CREATIVE IP", description: "An original fantasy world in development, shaped through character design, world-building, visual references and cinematic storytelling.", tags: ["World Building", "Story Design", "AI Visual Production"], visual: "unfought" },
];

const process = [
  ["01", "Understand", "Start with the real problem, the people using the product and the outcome that matters."],
  ["02", "Shape", "Turn the idea into a clear direction, structure and experience before building."],
  ["03", "Build", "Develop the product in focused steps, keeping quality, performance and usability in view."],
  ["04", "Refine", "Test the details, improve what feels rough and prepare the experience for real use."],
];

export default function Home() {
  const [activeSkill, setActiveSkill] = useState<number | null>(null);
  const [activeStep, setActiveStep] = useState<number | null>(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [intro, setIntro] = useState(false);
  const [introSeen, setIntroSeen] = useState(true);

  useEffect(() => {
    const seen = sessionStorage.getItem("sharib-intro-seen");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!seen && !reduced) { setIntroSeen(false); setIntro(true); }
  }, []);

  const finishIntro = () => {
    sessionStorage.setItem("sharib-intro-seen", "1");
    setIntro(false);
    setIntroSeen(true);
  };

  const links = ["About", "Expertise", "Selected Work", "Process", "Services", "Contact"];
  const go = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMenuOpen(false); };

  return (
    <main>
      {intro && <div className="intro-screen" role="dialog" aria-label="Portfolio introduction">
        <div className="intro-top"><span>INDEPENDENT DEVELOPER</span><span>PAKISTAN · 2026</span></div>
        <div className="intro-center"><p className="mono">A DIGITAL INTRODUCTION</p><h1>THE SHARIB<span>®</span></h1><p className="intro-line">THINK. <i>DESIGN.</i> BUILD.</p></div>
        <div className="intro-bottom"><span>BEYOND THE CODE.</span><button onClick={finishIntro}>SKIP INTRO <ArrowRight size={14}/></button></div>
        <div className="intro-progress"/>
      </div>}
      <header className="site-header">
        <a className="wordmark" href="#top" onClick={e=>{e.preventDefault();go("top")}}>THE SHARIB<span>®</span></a>
        <span className="header-note">DIGITAL CREATOR / DEVELOPER</span>
        <button className="menu-toggle" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>{links.map(l=><button key={l} onClick={()=>go(l.toLowerCase().replaceAll(" ","-"))}>{l}</button>)}<button className="nav-contact" onClick={()=>go("contact")}>LET’S TALK <ArrowUpRight size={14}/></button></nav>
      </header>

      <section className="hero section-wrap" id="top">
        <div className="hero-meta"><span><i className="status-dot"/> AVAILABLE FOR SELECT PROJECTS</span><span>WEB · MOBILE · AI</span></div>
        <div className="hero-grid">
          <div className="hero-copy"><p className="eyebrow">HELLO, I’M SHARIB — DEVELOPER & DIGITAL BUILDER</p><h1>I TURN COMPLEX<br/>IDEAS INTO <em>DIGITAL</em><br/>EXPERIENCES<span className="period">.</span></h1><p className="hero-sub">Building thoughtful products at the intersection of code, creativity and technology.</p><div className="hero-actions"><button className="button-dark" onClick={()=>go("work")}>EXPLORE MY WORK <ArrowUpRight size={16}/></button><button className="text-link" onClick={()=>go("contact")}>LET’S CONNECT <ArrowDown size={15}/></button></div></div>
          <div className="portrait-stage"><div className="portrait-frame"><div className="portrait-placeholder"><span className="portrait-mark">S.</span><span className="portrait-caption">PORTRAIT<br/>IMAGE TO BE ADDED</span></div><div className="portrait-index">FIG. 01 — THE CREATOR</div></div><div className="orbit orbit-one"/><div className="orbit orbit-two"/><span className="side-note">CREATIVE THINKING / PRECISE EXECUTION</span></div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO EXPLORE</span><span>01 / 08</span><span>BASED IN PAKISTAN</span></div>
      </section>

      <section className="intro-band"><p>NOT JUST CODE. <em>THOUGHTFUL DIGITAL EXPERIENCES.</em></p><span>✳</span></section>

      <section className="content-section about section-wrap" id="about"><div className="section-label"><span>01 / ABOUT</span><span>A LITTLE CONTEXT</span></div><div className="about-grid"><h2>Curiosity first.<br/><em>Craft always.</em></h2><div className="about-copy"><p className="large-copy">I’m a developer who enjoys turning ideas into useful, considered digital products.</p><p>I work across web development, application experiences and AI-powered solutions. I care about the thinking behind a product just as much as the code that brings it to life — from the first sketch to the final interaction.</p><p>My approach is practical: understand the goal, choose the right tools, build with care and keep refining.</p><button className="under-link" onClick={()=>go("expertise")}>EXPLORE MY EXPERTISE <ArrowRight size={15}/></button></div></div></section>

      <section className="content-section expertise section-wrap" id="expertise"><div className="section-label"><span>02 / EXPERTISE</span><span>TOOLS ARE ONLY THE START</span></div><div className="section-heading"><h2>What I <em>work with.</em></h2><p>Explore each discipline to see how I use the tools to solve real product problems.</p></div><div className="skill-list">{skills.map((s,i)=>{const Icon=s.icon;return <div className={activeSkill===i?"skill-row active":"skill-row"} key={s.title}><button className="skill-trigger" onClick={()=>setActiveSkill(activeSkill===i?null:i)} aria-expanded={activeSkill===i}><span className="skill-number">0{i+1}</span><Icon size={20}/><span className="skill-title">{s.title}</span><span className="skill-count">{s.items.length} SKILLS</span><span className="plus">{activeSkill===i?"−":"+"}</span></button>{activeSkill===i&&<div className="skill-detail"><p>{s.detail}</p><div className="skill-tags">{s.items.map(item=><span key={item}>{item}</span>)}</div></div>}</div>})}</div></section>

      <section className="content-section work section-wrap" id="selected-work"><div className="section-label"><span>03 / SELECTED WORK</span><span>SELECTED PROJECTS & EXPERIMENTS</span></div><div className="section-heading"><h2>Made with <em>intention.</em></h2><p>A selection of projects that reflect how I think, build and explore.</p></div><div className="project-grid">{projects.map(p=><article className="project-card" key={p.name}><div className={"project-art "+p.visual}>{p.visual==="wonder"?<><div className="game-window"><div className="game-top"><b>WONDERHUB</b><span>PLAY / DISCOVER / EXPLORE</span></div><div className="game-tiles"><i/><i/><i/><i/><i/><i/></div><span className="game-word">PLAY<br/>MORE.</span></div></>:<><span className="unfought-kicker">AN ORIGINAL FANTASY SAGA</span><div className="unfought-title">THE<br/><i>UNFOUGHT</i></div><span className="unfought-foot">A WORLD YET TO BE WRITTEN</span></>}</div><div className="project-info"><div><span className="project-type">{p.number} / {p.type}</span><h3>{p.name}</h3></div><ArrowUpRight size={21}/></div><p className="project-desc">{p.description}</p><div className="project-tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></article>)}</div></section>

      <section className="content-section process section-wrap" id="process"><div className="section-label"><span>04 / PROCESS</span><span>FROM FIRST THOUGHT TO FINAL DETAIL</span></div><div className="section-heading"><h2>Good work has a <em>process.</em></h2><p>Clear thinking, deliberate execution and room to make things better.</p></div><div className="process-grid">{process.map((p,i)=><button className={activeStep===i?"process-card active":"process-card"} key={p[0]} onClick={()=>setActiveStep(activeStep===i?null:i)}><span>{p[0]}</span><h3>{p[1]}</h3><p>{activeStep===i?p[2]:"Explore this step"}</p><ArrowUpRight size={18}/></button>)}</div></section>

      <section className="content-section services section-wrap" id="services"><div className="section-label"><span>05 / SERVICES</span><span>WAYS WE CAN WORK TOGETHER</span></div><div className="section-heading"><h2>Ideas into <em>outcomes.</em></h2><p>Practical development support from concept to launch.</p></div><div className="service-grid"><div><Globe2/><h3>Web Development</h3><p>Responsive websites, web applications and product interfaces built around your goals.</p></div><div><Smartphone/><h3>Application Development</h3><p>Mobile-focused application experiences designed for clarity and everyday use.</p></div><div><Sparkles/><h3>AI Solutions & Integration</h3><p>Useful AI-powered features and workflow integrations for digital products.</p></div></div></section>

      <section className="contact-section section-wrap" id="contact"><div className="section-label"><span>06 / CONTACT</span><span>HAVE SOMETHING IN MIND?</span></div><div className="contact-main"><p className="eyebrow">LET’S MAKE SOMETHING MEANINGFUL</p><h2>Have an idea?<br/><em>Let’s build it.</em></h2><a className="contact-email" href="mailto:msharib2025@gmail.com">msharib2025@gmail.com <ArrowUpRight/></a></div><div className="contact-details"><div><span>EMAIL</span><a href="mailto:msharib2025@gmail.com">msharib2025@gmail.com</a></div><div><span>PHONE / WHATSAPP</span><a href="tel:+923102930753">+92 310 2930753</a></div><div><span>SOCIAL</span><a href="https://www.instagram.com/msharib2025/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13}/></a><a href="https://www.tiktok.com/@mrsharib3" target="_blank" rel="noreferrer">TikTok <ArrowUpRight size={13}/></a></div></div></section>

      <footer className="site-footer"><a className="wordmark" href="#top">THE SHARIB<span>®</span></a><span>BEYOND THE CODE.</span><span>© 2026 THE SHARIB. ALL RIGHTS RESERVED.</span><button onClick={()=>{setIntro(true);setIntroSeen(false)}}><Play size={13}/> REPLAY INTRO</button><button onClick={()=>go("top")}>BACK TO TOP ↑</button></footer>
    </main>
  );
}
