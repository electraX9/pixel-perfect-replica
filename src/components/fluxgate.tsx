import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Instagram, Menu, Moon, Sun, X } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { LiquidNavigation, useLiquidNavigation } from '@/components/liquid-navigation';

const navigation = [{ label: 'Home', id: 'home' }, { label: 'Projects', id: 'projects' }, { label: 'About', id: 'about' }, { label: 'Contact', id: 'contact' }];
const instagramUrl = 'https://www.instagram.com/fluxgate_projects/';
// Set this only when an official contact email has been supplied.
const contactEmail: string = '';
const projects = [{ name: 'ICT Toolkit', category: 'Educational Technology / Computer Science', description: 'A comprehensive digital workspace designed to support computer science and ICT learning through practical, interactive and accessible tools.', url: 'https://icttoolkit.vercel.app/', image: '/ict-toolkit-preview.jpg' }];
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
  return <header className="floating-header"><a href="#home" aria-label="Fluxgate Projects home" onClick={() => setOpen(false)}><Brand compact /></a><nav className="desktop-nav" aria-label="Main navigation">{navigation.map(item => <a key={item.id} href={`#${item.id}`} className={active === item.id ? 'active' : ''} aria-current={active === item.id ? 'location' : undefined}>{active === item.id && <motion.span className="nav-active-capsule" layoutId="desktop-glass-capsule" transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32, mass: .8 }} aria-hidden="true"/>}<span className="nav-label">{item.label}</span></a>)}</nav><div className="header-actions">{ready && <button className="appearance-button" aria-label={light ? 'Switch to dark appearance' : 'Switch to light appearance'} onClick={() => setLight(!light)}>{light ? <Moon size={17} /> : <Sun size={17} />}</button>}<span className="header-divider"/><a className="header-contact" href="#contact">Let’s talk <ArrowUpRight size={15}/></a><button className="menu-button" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X size={22}/> : <Menu size={22}/>}</button></div><nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" hidden={!open}>{navigation.map(item => <a key={item.id} href={`#${item.id}`} className={active === item.id ? 'active' : ''} aria-current={active === item.id ? 'location' : undefined} onClick={() => setOpen(false)}>{active === item.id && <motion.span className="nav-active-capsule" layoutId="mobile-glass-capsule" transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }} aria-hidden="true"/>}<span className="nav-label">{item.label}</span><ArrowUpRight size={18}/></a>)}</nav></header>;
}
function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.matchMedia('(pointer: fine)').matches) return;
    let frame = 0;
    const move = (event: MouseEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = event.clientX / window.innerWidth - .5;
        const y = event.clientY / window.innerHeight - .5;
        hero.style.setProperty('--earth-x', `${(x * -18).toFixed(2)}px`);
        hero.style.setProperty('--earth-y', `${(y * -12).toFixed(2)}px`);
      });
    };
    const reset = () => { hero.style.setProperty('--earth-x', '0px'); hero.style.setProperty('--earth-y', '0px'); };
    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('mouseleave', reset);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('mousemove', move); window.removeEventListener('mouseleave', reset); };
  }, []);
  return <section id="home" className="hero" ref={heroRef}><div className="hero-orbit" aria-hidden="true"/><div className="hero-visual" aria-hidden="true"><div className="hero-sunrise"><div className="sunrise-drift"><span className="sunrise-glow"/><div className="sunrise-world"><div className="sunrise-planet"/><span className="sunrise-rim"/></div><span className="sunrise-haze"/><span className="sunrise-sun"/><span className="sunrise-streak"/></div></div><span className="sculpture-caption">FORM / FUNCTION / POSSIBILITY</span></div><div className="hero-content"><div className="eyebrow hero-eyebrow"><span className="status-dot"/> INDEPENDENT THINKING. PURPOSEFUL MAKING.</div><h1>Ideas into<br/>systems<span className="headline-dot">.</span></h1><p className="hero-subheading">Technology into possibilities.</p><p className="hero-description">We create purposeful digital experiences and practical technology solutions designed to make a difference.</p><div className="hero-buttons"><a className="button-primary" href="#projects">Explore Our Work <ArrowUpRight size={18}/></a><a className="button-text" href="#about">Our Philosophy <ArrowRight size={17}/></a></div></div><div className="hero-bottom"><a href="#what-we-do" className="scroll-link"><span className="scroll-icon"><ArrowDown size={15}/></span> SCROLL TO DISCOVER</a><span>BASED IN SRI LANKA <span className="small-cross">+</span> BUILDING FOR EVERYWHERE</span></div></section>;
}
function WhatWeDo() {
  const areas = [{ title: 'Digital experiences', text: 'Creating useful, accessible and thoughtfully designed web-based platforms.' }, { title: 'Educational technology', text: 'Developing digital tools that make technical education more interactive, accessible and practical.' }, { title: 'Experimental projects', text: 'Exploring new ideas, technologies and creative approaches to solving real-world problems.' }];
  return <section id="what-we-do" className="section what-we-do"><Reveal><div className="section-label"><span>01 / WHAT WE DO</span><span>IDEAS, WITH DIRECTION.</span></div><div className="intro-grid"><h2>Technology,<br/><span className="muted-heading">with intention.</span></h2><p className="section-description">We believe technology should serve a purpose. Our work focuses on transforming ideas into accessible, functional and thoughtfully designed digital experiences.</p></div><div className="areas-grid">{areas.map((area, index) => <article className="area" key={area.title}><span className="area-number">0{index + 1}<ArrowUpRight size={19}/></span><h3>{area.title}</h3><p>{area.text}</p></article>)}</div></Reveal></section>;
}
function Projects() {
  const [imageError, setImageError] = useState(false);
  return <section id="projects" className="section projects-section"><Reveal><div className="section-label"><span>02 / SELECTED PROJECTS</span><span>CONCEPT TO REALITY.</span></div><div className="section-heading-row"><h2>Selected work<span className="muted-heading">.</span></h2><span className="project-count">01 — ONGOING EXPLORATION</span></div>{projects.map(project => <article key={project.name} className="project-showcase"><a href={project.url} target="_blank" rel="noopener noreferrer" className="project-preview" aria-label="Visit ICT Toolkit (opens in a new tab)"><div className="preview-topline"><span className="preview-dots"><i/><i/><i/></span><span>icttoolkit.vercel.app</span><ArrowUpRight size={14}/></div>{imageError ? <div className="preview-unavailable">Preview unavailable. Explore the live ICT Toolkit website <ArrowUpRight/></div> : <img src={project.image} width="1440" height="960" alt="Actual ICT Toolkit website showing its toolkit overview and computer science learning tools" loading="lazy" onError={() => setImageError(true)}/>}<div className="preview-overlay"><span>OPEN THE WORKSPACE <ArrowUpRight size={19}/></span></div></a><div className="project-details"><div className="project-title-row"><div><span className="eyebrow">FLAGSHIP PROJECT</span><h3>{project.name}</h3></div><a className="round-link" href={project.url} target="_blank" rel="noopener noreferrer" aria-label="Explore ICT Toolkit"><ArrowUpRight size={25}/></a></div><p className="project-category">{project.category}</p><p className="project-description">{project.description}</p><div className="project-statistics"><div><strong>20+</strong><span>INTERACTIVE TOOLS</span></div><div><strong>7</strong><span>TECHNICAL CATEGORIES</span></div><span className="project-tag">Built for learning.</span></div><a className="button-text project-link" href={project.url} target="_blank" rel="noopener noreferrer">Explore Project <ArrowUpRight size={17}/></a></div></article>)}</Reveal></section>;
}
function CommissionedWork() {
 if (!showCommissionedWork) return null;
 return <section id="commissioned-work" className="section commissioned-section"><Reveal><div className="section-label"><span>03 / COMMISSIONED WORK</span><span>BUILT FOR OTHERS.</span></div><div className="section-heading-row"><h2>Commissioned work<span className="muted-heading">.</span></h2><span className="project-count">{String(commissionedProjects.length).padStart(2, '0')} — DELIVERED FOR CLIENTS</span></div>{commissionedProjects.map(project => <article key={project.name} className="commissioned-item"><h3>{project.name}</h3><p className="project-category">{project.category}</p><p className="project-description">{project.description}</p><a className="button-text project-link" href={project.url} target="_blank" rel="noopener noreferrer">Explore Project <ArrowUpRight size={17}/></a></article>)}</Reveal></section>;
}
function About() {
 return <section id="about" className="section about-section"><Reveal><div className="section-label"><span>{showCommissionedWork ? '04' : '03'} / OUR PHILOSOPHY</span><span>LESS NOISE. MORE MEANING.</span></div><div className="about-grid"><div><h2>Built around<br/><span className="muted-heading">purpose.</span></h2><div className="purpose-symbol" aria-hidden="true"><div/><div/><div/><span>INDEPENDENT BY DESIGN.</span></div></div><div className="about-copy"><p className="about-lead">Fluxgate Projects is an independent digital initiative exploring the possibilities of technology through purposeful projects and practical solutions.</p><p>We believe meaningful innovation doesn’t always require complexity. Sometimes, the most valuable solutions are those that make everyday tasks simpler, knowledge more accessible and technology easier to use.</p><p>Our focus is on creating, experimenting and continuously improving.</p><div className="about-values"><span>INDEPENDENT</span><span>NON-PROFIT</span><span>PURPOSE-DRIVEN</span></div></div></div></Reveal></section>;
}
function Contact() {
 return <section id="contact" className="section contact-section"><Reveal><div className="section-label"><span>{showCommissionedWork ? '05' : '04'} / START A CONVERSATION</span><span>POSSIBILITY STARTS HERE.</span></div><div className="contact-grid"><div><h2>Have an idea<span className="muted-heading">?</span></h2><p>Every meaningful project starts somewhere.<br/>Let’s explore what’s possible.</p></div><div className="contact-links"><a href={instagramUrl} target="_blank" rel="noopener noreferrer"><span><Instagram size={22}/><span>Find us on Instagram<small>@fluxgate_projects</small></span></span><ArrowUpRight size={24}/></a>{contactEmail ? <a href={`mailto:${contactEmail}`}><span><span>Send us an email<small>{contactEmail}</small></span></span><ArrowUpRight size={24}/></a> : <p className="contact-note">Connect with us on Instagram to start a conversation.</p>}</div></div></Reveal></section>;
}
function Footer() {
 return <footer className="footer"><div className="footer-main"><div><a href="#home" aria-label="Fluxgate Projects back to top"><Brand/></a><p>Purposeful ideas.<br/>Practical possibilities.</p></div><div className="footer-navigation"><span className="eyebrow">EXPLORE</span>{navigation.map(item => <a href={`#${item.id}`} key={item.id}>{item.label}</a>)}</div><div className="footer-navigation"><span className="eyebrow">ELSEWHERE</span><a href="https://icttoolkit.vercel.app/" target="_blank" rel="noopener noreferrer">ICT Toolkit <ArrowUpRight size={13}/></a><a href={instagramUrl} target="_blank" rel="noopener noreferrer">Instagram <ArrowUpRight size={13}/></a></div><a className="back-to-top" href="#home" aria-label="Back to top"><ArrowRight size={22}/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Fluxgate Projects.</span><span>DESIGNED WITH PURPOSE. BUILT TO MAKE A DIFFERENCE.</span><span>SRI LANKA <span className="small-cross">+</span></span></div></footer>;
}
export function FluxgateWebsite() { return <LiquidNavigation><a href="#main" className="skip-link">Skip to content</a><Header/><div className="liquid-content"><main id="main"><Hero/><WhatWeDo/><Projects/><CommissionedWork/><About/><Contact/></main><Footer/></div></LiquidNavigation>; }
