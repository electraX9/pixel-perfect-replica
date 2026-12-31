import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowRight, ArrowUpRight, Instagram, Menu, Moon, Sun, X } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { LiquidNavigation, useLiquidNavigation } from '@/components/liquid-navigation';

const navigation = [{ label: 'Home', id: 'home' }, { label: 'Projects', id: 'projects' }, { label: 'About', id: 'about' }, { label: 'Contact', id: 'contact' }];
const instagramUrl = 'https://www.instagram.com/fluxgate_projects/';
// Set this only when an official contact email has been supplied.
const contactEmail: string = '';
const projects = [{ name: 'ICT Toolkit', description: 'A digital workspace for computer science and ICT learning, with practical, interactive and accessible tools.', url: 'https://icttoolkit.vercel.app/', image: '/ict-toolkit-preview.jpg' }];
// Commissioned work stays hidden until the first commissioned project is delivered.
const showCommissionedWork = false;
const commissionedProjects: typeof projects = [];

export function Brand({ compact = false }: { compact?: boolean }) {
  return <span className={`brand ${compact ? 'brand-compact' : ''}`}><img className="brand-mark" src="/fluxgate-logo.png" width="64" height="64" alt="" aria-hidden="true"/><span className="brand-text">FLUXGATE<span>PROJECTS</span></span></span>;
}
function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) { el.classList.add('is-visible'); observer.disconnect(); }
    }, { threshold: .1 });
    el.classList.add('reveal-ready'); observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}
function Header() {
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);
  const [ready, setReady] = useState(false);
  const { active, setActive, busy } = useLiquidNavigation();
  const reduced = useReducedMotion();
  const busyRef = useRef(busy);
  busyRef.current = busy;
  useEffect(() => { setReady(true); }, []);
  useEffect(() => {
    document.documentElement.classList.toggle('light', light);
    return () => document.documentElement.classList.remove('light');
  }, [light]);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (busyRef.current) return;
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
    }, { rootMargin: '-15% 0px -55% 0px' });
    navigation.forEach(({ id }) => { const el = document.getElementById(id); if (el) observer.observe(el); });
    return () => observer.disconnect();
  }, [setActive]);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [open]);
  return <header className="floating-header"><a href="#home" aria-label="Fluxgate Projects home" onClick={() => setOpen(false)}><Brand compact /></a><nav id="site-navigation" className={`site-nav${open ? ' is-open' : ''}`} aria-label="Main navigation">{navigation.map(item => <a key={item.id} href={`#${item.id}`} className={active === item.id ? 'active' : ''} aria-current={active === item.id ? 'location' : undefined} onClick={() => setOpen(false)}>{active === item.id && <motion.span className="nav-active-capsule" layoutId="glass-capsule" transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32, mass: .8 }} aria-hidden="true"/>}<span className="nav-label">{item.label}</span><ArrowUpRight size={18} className="nav-arrow"/></a>)}</nav><div className="header-actions">{ready && <button className="appearance-button" aria-label={light ? 'Switch to dark appearance' : 'Switch to light appearance'} onClick={() => setLight(!light)}>{light ? <Moon size={17} /> : <Sun size={17} />}</button>}<span className="header-divider"/><a className="header-contact" href="#contact">Let’s talk <ArrowUpRight size={15}/></a><button className="menu-button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>{open ? <X size={22}/> : <Menu size={22}/>}</button></div></header>;
}
const MARK_MASK = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 104'%3E%3Cg fill='none' stroke='%23fff' stroke-width='5.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M38 4 L56 22 L38 40 L20 22 Z'/%3E%3Cpath d='M42 42 L60 60 L42 78 L24 60 Z'/%3E%3C/g%3E%3C/svg%3E\")";
const MARK_COLS = 56;
const MARK_ROWS = 42;
const CELL_ASPECT = 1.9;
const MARK_SCALE = 0.614;
const MARK_SEGMENTS: [number, number, number, number, string][] = [
  [38, 4, 56, 22, '\\'], [56, 22, 38, 40, '/'], [38, 40, 20, 22, '\\'], [20, 22, 38, 4, '/'],
  [42, 42, 60, 60, '\\'], [60, 60, 42, 78, '/'], [42, 78, 24, 60, '\\'], [24, 60, 42, 42, '/'],
];
function nearestMark(x: number, y: number) {
  let min = Infinity;
  let glyph = '/';
  for (const [ax, ay, bx, by, g] of MARK_SEGMENTS) {
    const dx = bx - ax, dy = by - ay;
    const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
    const d = Math.hypot(x - (ax + dx * t), y - (ay + dy * t));
    if (d < min) { min = d; glyph = g; }
  }
  return { d: min, glyph };
}
function hash(col: number, row: number, seed: number) {
  const v = Math.sin(col * 127.1 + row * 311.7 + seed * 74.7) * 43758.5453;
  return v - Math.floor(v);
}
const CORE_CHARS = ['#', '+', '#', ':'];
const MID_CHARS = [':', '.', ':', '`'];
const DUST_CHARS = ['.', '.', '`', ','];

function LiquidMark() {
  const gridRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const spans = Array.from(grid.querySelectorAll<HTMLSpanElement>('.liquid-cell'));
    const cells = spans.map((el, i) => {
      const col = i % MARK_COLS;
      const row = Math.floor(i / MARK_COLS);
      const x = col + .5;
      const y = (row + .5) * CELL_ASPECT;
      const lx = (x - MARK_COLS / 2) / MARK_SCALE + 40;
      const ly = (y - (MARK_ROWS * CELL_ASPECT) / 2) / MARK_SCALE + 52;
      const near = nearestMark(lx, ly);
      const n = hash(col, row, 1);
      const n2 = hash(col, row, 2);
      const light = 1 - (col / MARK_COLS) * .5 - (row / MARK_ROWS) * .48;
      return { el, x, y, dist: near.d * MARK_SCALE, glyph: near.glyph, n, n2, light, char: ' ', cls: '' };
    });
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const draw = (t: number) => {
      for (const cell of cells) {
        const flow = .52 * Math.sin(cell.x * .3 + t * .55) * Math.cos(cell.y * .24 - t * .42) + .2 * Math.sin((cell.x + cell.y) * .42 + t * .7);
        const v = cell.dist + flow + (cell.n - .5) * .3;
        let char = ' ';
        let cls = '';
        if (v < .95) {
          char = CORE_CHARS[Math.floor(Math.abs(cell.n * 4 + t * .9 + flow * 2.5)) % CORE_CHARS.length] ?? '#';
          const glow = cell.light + cell.n2 * .22 + flow * .18;
          cls = glow > .62 ? 'lc-bright' : 'lc-core';
        } else if (v < 1.7) {
          char = cell.n2 > .82 ? '+' : cell.glyph;
          cls = 'lc-edge';
        } else if (v < 2.7) {
          char = MID_CHARS[Math.floor(Math.abs(cell.n * 4 + t * .6)) % MID_CHARS.length] ?? ':';
          cls = 'lc-mid';
        } else if (v < 6.2 && cell.n2 > .22 + v * .1) {
          char = DUST_CHARS[Math.floor(Math.abs(cell.n * 4 + t * .4)) % DUST_CHARS.length] ?? '.';
          cls = 'lc-soft';
        }
        if (cell.char !== char) { cell.char = char; cell.el.textContent = char; }
        if (cell.cls !== cls) { cell.cls = cls; cell.el.className = cls ? `liquid-cell ${cls}` : 'liquid-cell'; }
      }
    };
    if (reduced) { draw(0); return; }
    let frame = 0;
    let lastTick = 0;
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - lastTick < 50) return;
      lastTick = now;
      draw(now / 1000);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);
  const rows: number[] = Array.from({ length: MARK_ROWS }, (_, row) => row);
  const cols: number[] = Array.from({ length: MARK_COLS }, (_, col) => col);
  return <div className="liquid-stage">
    <div ref={gridRef} className="liquid-ascii">{rows.map(row => <div className="liquid-row" key={row}>{cols.map(col => <span className="liquid-cell" key={col}>{' '}</span>)}</div>)}</div>
    <div className="liquid-glass"><div className="liquid-mark" style={{ ['--mark-mask' as string]: MARK_MASK }}/></div>
  </div>;
}
function Hero() {
  return <section id="home" className="hero"><div className="hero-orbit" aria-hidden="true"/><div className="hero-visual" aria-hidden="true"><LiquidMark/></div><div className="hero-content"><h1>Ideas into<br/>systems<span className="headline-dot">.</span></h1><p className="hero-subheading">An independent, non-profit studio in Sri Lanka, building web platforms and learning tools.</p><div className="hero-buttons"><a className="button-primary" href="#projects">Explore Our Work <ArrowUpRight size={18}/></a><a className="button-text" href="#about">About Us <ArrowRight size={17}/></a></div></div><div className="hero-bottom"><span>Based in Sri Lanka</span></div></section>;
}
function WhatWeDo() {
  const areas = [
    { title: 'Digital experiences', text: 'Useful, accessible web platforms that are simple to use.' },
    { title: 'Educational technology', text: 'Digital tools that make technical education more interactive, accessible and practical.' },
    { title: 'Experimental projects', text: 'Experiments with new ideas, technologies and creative approaches to real-world problems.' },
  ];
  return <section id="what-we-do" className="section what-we-do"><Reveal><div className="what-grid"><div className="what-intro"><h2>What we do<span className="muted-heading">.</span></h2><p className="section-description">We work in three areas: web platforms, educational technology and experimental projects.</p></div><div className="what-list">{areas.map(area => <article className="what-item" key={area.title}><h3>{area.title}</h3><p>{area.text}</p></article>)}</div></div></Reveal></section>;
}
function Projects() {
  const [imageError, setImageError] = useState(false);
  return <section id="projects" className="section projects-section"><Reveal><div className="section-heading-row"><h2>Selected work<span className="muted-heading">.</span></h2></div>{projects.map(project => <article key={project.name} className="project-showcase"><a href={project.url} target="_blank" rel="noopener noreferrer" className="project-preview" aria-label="Visit ICT Toolkit (opens in a new tab)"><div className="preview-topline"><span className="preview-dots"><i/><i/><i/></span><span>icttoolkit.vercel.app</span><ArrowUpRight size={14}/></div>{imageError ? <div className="preview-unavailable">Preview unavailable. Explore the live ICT Toolkit website <ArrowUpRight/></div> : <img src={project.image} width="1440" height="960" alt="Actual ICT Toolkit website showing its toolkit overview and computer science learning tools" loading="lazy" onError={() => setImageError(true)}/>}<div className="preview-overlay"><span>Open ICT Toolkit <ArrowUpRight size={19}/></span></div></a><div className="project-details"><div className="project-title-row"><div><h3>{project.name}</h3></div><a className="round-link" href={project.url} target="_blank" rel="noopener noreferrer" aria-label="Visit ICT Toolkit"><ArrowUpRight size={25}/></a></div><p className="project-description">{project.description}</p><div className="project-statistics"><div><strong>20+</strong><span>interactive tools</span></div><div><strong>7</strong><span>technical categories</span></div></div><a className="button-text project-link" href={project.url} target="_blank" rel="noopener noreferrer">Visit ICT Toolkit <ArrowUpRight size={17}/></a></div></article>)}</Reveal></section>;
}
function CommissionedWork() {
  if (!showCommissionedWork) return null;
  return <section id="commissioned-work" className="section commissioned-section"><Reveal><div className="section-heading-row"><h2>Commissioned work<span className="muted-heading">.</span></h2></div>{commissionedProjects.map(project => <article key={project.name} className="commissioned-item"><h3>{project.name}</h3><p className="project-description">{project.description}</p><a className="button-text project-link" href={project.url} target="_blank" rel="noopener noreferrer">Visit project <ArrowUpRight size={17}/></a></article>)}</Reveal></section>;
}
function About() {
  return <section id="about" className="section about-section"><Reveal><div className="about-grid"><div><h2>About Fluxgate<br/><span className="muted-heading">Projects.</span></h2><div className="purpose-symbol" aria-hidden="true"><div/><div/><div/></div></div><div className="about-copy"><p className="about-lead">Fluxgate Projects is an independent, non-profit initiative based in Sri Lanka. We work on web platforms, educational technology and experimental projects.</p><p>We believe useful technology does not always need to be complex. Good tools make everyday tasks simpler, make knowledge easier to access and make technology easier to use.</p><p>Our focus is on creating, experimenting and improving our work over time.</p></div></div></Reveal></section>;
}
function Contact() {
  return <section id="contact" className="section contact-section"><Reveal><div className="contact-grid"><div><h2>Have an idea<span className="muted-heading">?</span></h2><p>Building something in education or technology, or want to collaborate? Message us on Instagram.</p></div><div className="contact-links"><a href={instagramUrl} target="_blank" rel="noopener noreferrer"><span><Instagram size={22}/><span>Find us on Instagram<small>@fluxgate_projects</small></span></span><ArrowUpRight size={24}/></a>{contactEmail ? <a href={`mailto:${contactEmail}`}><span><span>Send us an email<small>{contactEmail}</small></span></span><ArrowUpRight size={24}/></a> : <p className="contact-note">Instagram is the best place to reach us.</p>}</div></div></Reveal></section>;
}
function Footer() {
  return <footer className="footer"><div className="footer-main"><div><a href="#home" aria-label="Fluxgate Projects back to top"><Brand/></a><p>An independent, non-profit initiative in Sri Lanka.</p></div><div className="footer-navigation"><span className="footer-heading">Explore</span>{navigation.map(item => <a href={`#${item.id}`} key={item.id}>{item.label}</a>)}</div><div className="footer-navigation"><span className="footer-heading">Elsewhere</span><a href="https://icttoolkit.vercel.app/" target="_blank" rel="noopener noreferrer">ICT Toolkit <ArrowUpRight size={13}/></a><a href={instagramUrl} target="_blank" rel="noopener noreferrer">Instagram <ArrowUpRight size={13}/></a></div><a className="back-to-top" href="#home" aria-label="Back to top"><ArrowRight size={22}/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Fluxgate Projects.</span><span>Sri Lanka</span></div></footer>;
}
export function FluxgateWebsite() { return <LiquidNavigation><a href="#main" className="skip-link">Skip to content</a><Header/><div className="liquid-content"><main id="main"><Hero/><WhatWeDo/><Projects/><CommissionedWork/><About/><Contact/></main><Footer/></div></LiquidNavigation>; }
