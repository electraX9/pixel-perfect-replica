import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, ArrowUpRight, Clock3, Instagram, Linkedin, Menu, Moon, Sun, X } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { LiquidNavigation, useLiquidNavigation } from '@/components/liquid-navigation';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';

const navigation = [{ label: 'Home', id: 'home' }, { label: 'Projects', id: 'projects' }, { label: 'About', id: 'about' }, { label: 'Contact', id: 'contact' }];
const instagramUrl = 'https://www.instagram.com/fluxgate_projects/';
const linkedinUrl = 'https://www.linkedin.com/company/fluxgate-projects/';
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
const LOGO_VERT = 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}';
const LOGO_FRAG = `precision highp float;
uniform sampler2D L,A;uniform vec2 R,tilt,cell;uniform float T,W,M,asp;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
vec2 uv(vec2 p){return vec2(p.x/asp,-p.y)*.5+.5;}
vec2 tex(vec2 p){vec2 u=uv(p);if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec2(0);return texture2D(L,u).rg;}
vec3 env(vec3 r){
 float a=smoothstep(.55,.95,sin(r.x*3.+r.y*2.+T*.5)*.5+.5);
 float b=pow(max(dot(r,normalize(vec3(-.5,.7,.5))),0.),18.);
 float d=pow(max(dot(r,normalize(vec3(.7,-.3,.6))),0.),40.);
 return vec3(a*.35+b+d*.8);}
vec4 scene(vec2 frag){
 vec2 s=(frag-.5*R)/min(R.y*.5,R.x*.8)*1.3;
 float cy=cos(tilt.x),sy=sin(tilt.x),cx=cos(tilt.y),sx=sin(tilt.y);
 mat3 m=mat3(cy,0,-sy, 0,1,0, sy,0,cy)*mat3(1,0,0, 0,cx,sx, 0,-sx,cx);
 vec3 o=vec3(0,0,4)*m, d=normalize(vec3(s,-4))*m;
 vec3 bg=mix(vec3(0),vec3(1),W);
 bg-=W*.12*tex(s*.97+vec2(-.04,.06)).g;
 const float H=.11;
 float t0=(H-o.z)/d.z, dt=(-2.*H/d.z)/56.;
 for(int i=0;i<57;i++){
  vec3 p=o+d*(t0+dt*float(i));
  vec2 k=tex(p.xy);
  float h=H*(.35+.65*sqrt(max(0.,1.-(1.-k.g)*(1.-k.g))));
  if(k.r>.5&&abs(p.z)<=h){
   float e=.012;
   vec2 g=vec2(tex(p.xy+vec2(e,0)).g-tex(p.xy-vec2(e,0)).g,tex(p.xy+vec2(0,e)).g-tex(p.xy-vec2(0,e)).g);
   vec2 out2=-g/(length(g)+.001);
   float edge=1.-k.g;
   vec3 n=normalize(vec3(out2*edge*1.6,sign(p.z)*(.25+k.g)));
   n.xy+=.12*vec2(sin(p.y*7.+T*1.3+p.x*4.),cos(p.x*9.-T+p.y*3.));
   n=normalize(m*n);
   vec3 v=normalize(-m*d);
   float fr=pow(1.-clamp(dot(n,v),0.,1.),2.);
   vec3 r=reflect(-v,n);
   vec2 q=p.xy+n.xy*.35;
   vec3 flow;
   for(int j=0;j<3;j++){
    float z=q.x*5.+q.y*3.+float(j)*.35+sin(q.y*4.-T*.8)*1.5;
    flow[j]=.5+.5*sin(z+T*.6);}
   vec3 dark=vec3(.13,.14,.16)+flow*.3+env(r)*.9+fr*.75;
   vec3 light=vec3(.17,.18,.2)+flow*.22+env(r)*.75-fr*.18;
   vec3 col=mix(dark,light,W);
   col+=smoothstep(.55,.15,abs(k.g-.35))*pow(max(dot(n,normalize(vec3(-.4,.6,.7))),0.),6.)*.3;
   if(i>2) col*=.8;
   return vec4(clamp(col,0.,1.),1);
  }}
 return vec4(clamp(bg,0.,1.),0);}
void main(){
 vec2 id=floor(gl_FragCoord.xy/cell), mid=(id+.5)*cell;
 float thr=.65*((id.x*cell.x/R.x)+(1.-id.y*cell.y/R.y))*.5+.35*hash(id);
 float on=step(thr,M*1.02-.01);
 if(on<.5){vec4 s=scene(gl_FragCoord.xy);gl_FragColor=vec4(s.rgb*s.a,s.a);return;}
 vec4 s=scene(mid);
 float con=abs(dot(s.rgb,vec3(.333))-W);
 float lvl=s.a>.5?clamp(floor(con*9.+2.+step(.93,hash(id+floor(T*5.)))*2.),1.,9.):0.;
 vec2 f=fract(gl_FragCoord.xy/cell);
 float ink=texture2D(A,vec2((lvl+f.x)/10.,1.-f.y)).a;
 vec3 fg=mix(mix(vec3(1),vec3(0),W),s.rgb,.35);
 float front=(1.-smoothstep(0.,.08,abs(M-thr)))*step(M,.999);
 float cover=clamp(ink*(1.+front),0.,1.);
 gl_FragColor=vec4(fg*cover,cover);}`;

function LiquidGlassLogo() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true });
    if (!gl) { canvas.style.display = 'none'; return; }
    const shader = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const vs = shader(gl.VERTEX_SHADER, LOGO_VERT);
    const fs = shader(gl.FRAGMENT_SHADER, LOGO_FRAG);
    const program = gl.createProgram();
    if (!vs || !fs || !program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      canvas.style.display = 'none';
      return;
    }
    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const atlas = document.createElement('canvas');
    atlas.width = 320;
    atlas.height = 48;
    const ctx = atlas.getContext('2d');
    if (ctx) {
      ctx.font = 'bold 40px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fff';
      [...' .:-=+*#%@'].forEach((ch, i) => ctx.fillText(ch, i * 32 + 16, 25));
    }
    const load = (image: HTMLImageElement | HTMLCanvasElement) => {
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(k => gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE));
      [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(k => gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR));
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
    };
    const img = new Image();
    let started = false;
    let frame = 0;
    let last = 0;
    let T = 0;
    let W = 0;
    let M = 0;
    let visible = true;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let uR: WebGLUniformLocation | null = null;
    let uCell: WebGLUniformLocation | null = null;
    let uTilt: WebGLUniformLocation | null = null;
    let uT: WebGLUniformLocation | null = null;
    let uW: WebGLUniformLocation | null = null;
    let uM: WebGLUniformLocation | null = null;
    const draw = (now: number) => {
      if (!started) return;
      frame = requestAnimationFrame(draw);
      const dt = Math.min(.05, (now - last) / 1000);
      last = now;
      if (visible) {
        T += still ? 0 : dt;
        const d = Math.min(window.devicePixelRatio || 1, 1.5);
        const w = Math.round(canvas.clientWidth * d);
        const h = Math.round(canvas.clientHeight * d);
        if (!w || !h) return;
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
          gl.viewport(0, 0, w, h);
        }
        const light = document.documentElement.classList.contains('light');
        const wt = light ? 1 : 0;
        W += (wt - W) * Math.min(1, dt * 4);
        const mt = still ? 0 : (T % 9 > 4.5 ? 1 : 0);
        M += Math.sign(mt - M) * Math.min(Math.abs(mt - M), dt * .65);
        const tiltX = still ? .3 : Math.sin(T * .6) * .42;
        const tiltY = still ? -.1 : Math.sin(T * .43) * .1;
        gl.uniform2f(uR, w, h);
        gl.uniform2f(uCell, 8 * d, 12 * d);
        gl.uniform2f(uTilt, tiltX, tiltY);
        gl.uniform1f(uT, T);
        gl.uniform1f(uW, W);
        gl.uniform1f(uM, M);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
    };
    const start = () => {
      if (started) return;
      gl.uniform1i(gl.getUniformLocation(program, 'L'), 0);
      gl.uniform1i(gl.getUniformLocation(program, 'A'), 1);
      gl.uniform1f(gl.getUniformLocation(program, 'asp'), img.width / img.height);
      uR = gl.getUniformLocation(program, 'R');
      uCell = gl.getUniformLocation(program, 'cell');
      uTilt = gl.getUniformLocation(program, 'tilt');
      uT = gl.getUniformLocation(program, 'T');
      uW = gl.getUniformLocation(program, 'W');
      uM = gl.getUniformLocation(program, 'M');
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(k => gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE));
      [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER].forEach(k => gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR));
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
      gl.activeTexture(gl.TEXTURE0);
      started = true;
      if (still) {
        const w = Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio || 1, 1.5));
        const h = Math.round(canvas.clientHeight * Math.min(window.devicePixelRatio || 1, 1.5));
        canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h);
        const d = Math.min(window.devicePixelRatio || 1, 1.5);
        gl.uniform2f(uR, w, h);
        gl.uniform2f(uCell, 8 * d, 12 * d);
        gl.uniform2f(uTilt, .3, -.1);
        gl.uniform1f(uT, 0);
        gl.uniform1f(uW, document.documentElement.classList.contains('light') ? 1 : 0);
        gl.uniform1f(uM, 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        return;
      }
      frame = requestAnimationFrame(draw);
    };
    img.onload = () => {
      load(img);
      start();
    };
    img.src = '/fluxgate-mark.png';
    const observer = new IntersectionObserver(entries => {
      visible = entries[0]?.isIntersecting ?? true;
    });
    observer.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      img.onload = null;
      gl.getExtension('WEBGL_lose_context')?.loseContext();
    };
  }, []);
  return <canvas ref={canvasRef} className="liquid-canvas" aria-hidden="true"/>;
}
function Hero() {
  return <section id="home" className="hero"><div className="hero-orbit" aria-hidden="true"/><div className="hero-visual" aria-hidden="true"><LiquidGlassLogo/></div><div className="hero-content"><h1>Ideas into<br/>systems<span className="headline-dot">.</span></h1><p className="hero-subheading">An independent studio in Sri Lanka, focused on web design, web development and system development.</p><div className="hero-buttons"><a className="button-primary" href="#projects">Explore Our Work <ArrowUpRight size={18}/></a><a className="button-text" href="#about">About Us <ArrowRight size={17}/></a></div></div><div className="hero-bottom"><span>Based in Sri Lanka</span></div></section>;
}
function WhatWeDo() {
  const areas = [
    { title: 'Web design', text: 'Clean, modern designs that make your idea clear and easy to use.' },
    { title: 'Web development', text: 'Fast, reliable websites that work on phones, tablets and computers.' },
    { title: 'System development', text: 'Custom systems that make your daily work simpler and faster.' },
  ];
  return <section id="what-we-do" className="section what-we-do"><Reveal><div className="what-grid"><div className="what-intro"><h2>What we do<span className="muted-heading">.</span></h2><p className="section-description">We specialize in three areas: web design, web development and system development.</p></div><div className="what-list">{areas.map(area => <article className="what-item" key={area.title}><h3>{area.title}</h3><p>{area.text}</p></article>)}</div></div></Reveal></section>;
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
  return <section id="about" className="section about-section"><Reveal><div className="about-grid"><div><h2>About Fluxgate<br/><span className="muted-heading">Projects.</span></h2><div className="purpose-symbol" aria-hidden="true"><div/><div/><div/></div></div><div className="about-copy"><p className="about-lead">Fluxgate Projects is an independent initiative based in Sri Lanka. We specialize in web design, web development and system development.</p><p>We believe useful technology does not always need to be complex. Good tools make everyday tasks simpler, make knowledge easier to access and make technology easier to use.</p><p>Our focus is on creating, experimenting and improving our work over time.</p></div></div></Reveal></section>;
}
function RequestForm() {
  return <div className="request-panel">
    <div className="request-panel-header">
      <div><span className="request-kicker">Project requests</span><h3>Tell us about your idea.</h3></div>
      <span className="request-closed-badge"><Clock3 size={14} aria-hidden="true"/> Closed for now</span>
    </div>
    <div className="request-status" id="request-status" role="status">
      <Clock3 size={17} aria-hidden="true"/>
      <div><strong>Requests are closed for now.</strong><p>Stay tuned — this form will be available when project requests reopen. No information is sent or stored while it is closed.</p></div>
    </div>
    <form className="request-form" aria-label="Project request form" aria-describedby="request-status" onSubmit={event => event.preventDefault()}>
      <fieldset disabled>
        <legend className="sr-only">Project request details</legend>
        <div className="request-form-grid">
          <div className="request-field"><Label htmlFor="request-name" className="request-label">Full name</Label><Input id="request-name" name="name" type="text" autoComplete="name" required maxLength={100} placeholder="Your name" className="request-input"/></div>
          <div className="request-field"><Label htmlFor="request-email" className="request-label">Email address</Label><Input id="request-email" name="email" type="email" autoComplete="email" required maxLength={255} placeholder="Your email address" className="request-input"/></div>
          <div className="request-field"><Label htmlFor="request-organization" className="request-label">Company or organization <span className="request-optional">Optional</span></Label><Input id="request-organization" name="organization" type="text" autoComplete="organization" maxLength={120} placeholder="If applicable" className="request-input"/></div>
          <div className="request-field"><Label htmlFor="request-project-type" className="request-label">Project type</Label><Select name="projectType" disabled><SelectTrigger id="request-project-type" aria-label="Project type" className="request-select-trigger"><SelectValue placeholder="Choose a project type"/></SelectTrigger><SelectContent><SelectItem value="website">Website or web design</SelectItem><SelectItem value="web-development">Web development</SelectItem><SelectItem value="system-development">System development</SelectItem><SelectItem value="ict-education">ICT or educational tool</SelectItem><SelectItem value="other">Something else</SelectItem></SelectContent></Select></div>
          <div className="request-field request-field-full" role="group" aria-labelledby="request-services-label"><span id="request-services-label" className="request-label">What do you need?</span><div className="request-checkbox-grid"><label className="request-checkbox-option" htmlFor="request-service-design"><Checkbox id="request-service-design" name="services" value="web-design" aria-label="Web design" disabled className="request-checkbox"/><span>Web design</span></label><label className="request-checkbox-option" htmlFor="request-service-development"><Checkbox id="request-service-development" name="services" value="web-development" aria-label="Web development" disabled className="request-checkbox"/><span>Web development</span></label><label className="request-checkbox-option" htmlFor="request-service-system"><Checkbox id="request-service-system" name="services" value="system-development" aria-label="System development" disabled className="request-checkbox"/><span>System development</span></label></div></div>
          <div className="request-field"><Label htmlFor="request-budget" className="request-label">Estimated budget <span className="request-optional">Optional</span></Label><Input id="request-budget" name="budget" type="text" maxLength={120} placeholder="A range, if you have one" className="request-input"/></div>
          <div className="request-field"><Label htmlFor="request-timeline" className="request-label">Preferred timeline</Label><Select name="timeline" disabled><SelectTrigger id="request-timeline" aria-label="Preferred timeline" className="request-select-trigger"><SelectValue placeholder="Choose a timeline"/></SelectTrigger><SelectContent><SelectItem value="flexible">Flexible</SelectItem><SelectItem value="one-to-three-months">Within 1–3 months</SelectItem><SelectItem value="three-to-six-months">Within 3–6 months</SelectItem><SelectItem value="exploring">Just exploring</SelectItem></SelectContent></Select></div>
          <div className="request-field request-field-full"><Label htmlFor="request-details" className="request-label">Project details</Label><Textarea id="request-details" name="details" required maxLength={2000} placeholder="What are you hoping to build, and why?" className="request-textarea"/></div>
          <div className="request-field request-field-full"><Label htmlFor="request-referral" className="request-label">How did you find Fluxgate? <span className="request-optional">Optional</span></Label><Input id="request-referral" name="referral" type="text" maxLength={200} placeholder="Instagram, LinkedIn, a friend…" className="request-input"/></div>
        </div>
        <div className="request-consent"><Checkbox id="request-consent" name="consent" value="contact-permission" aria-label="Permission to be contacted" disabled className="request-checkbox"/><Label htmlFor="request-consent" className="request-label">I agree to be contacted about this request.</Label></div>
        <div className="request-form-footer"><p className="request-form-note">The form is visible so you know what to expect. It will become available when requests reopen.</p><Button type="submit" disabled className="request-submit">Requests closed <ArrowUpRight size={16}/></Button></div>
      </fieldset>
    </form>
  </div>;
}
function Contact() {
  return <section id="contact" className="section contact-section"><Reveal><div className="contact-grid"><div><h2>Have an idea<span className="muted-heading">?</span></h2><p>Contact us to turn your idea into a reality. We specialize in web design, web development and system development.</p></div><div className="contact-links"><a href={instagramUrl} target="_blank" rel="noopener noreferrer"><span><Instagram size={22}/><span>Find us on Instagram<small>@fluxgate_projects</small></span></span><ArrowUpRight size={24}/></a><a href={linkedinUrl} target="_blank" rel="noopener noreferrer"><span><Linkedin size={22}/><span>Follow us on LinkedIn<small>Fluxgate Projects</small></span></span><ArrowUpRight size={24}/></a>{contactEmail ? <a href={`mailto:${contactEmail}`}><span><span>Send us an email<small>{contactEmail}</small></span></span><ArrowUpRight size={24}/></a> : <p className="contact-note">Instagram is the best place to reach us.</p>}</div></div><RequestForm /></Reveal></section>;
}
function Footer() {
  return <footer className="footer"><div className="footer-main"><div><a href="#home" aria-label="Fluxgate Projects back to top"><Brand/></a><p>An independent initiative in Sri Lanka.</p></div><div className="footer-navigation"><span className="footer-heading">Explore</span>{navigation.map(item => <a href={`#${item.id}`} key={item.id}>{item.label}</a>)}</div><div className="footer-navigation"><span className="footer-heading">Elsewhere</span><a href="https://icttoolkit.vercel.app/" target="_blank" rel="noopener noreferrer">ICT Toolkit <ArrowUpRight size={13}/></a><a href={instagramUrl} target="_blank" rel="noopener noreferrer">Instagram <ArrowUpRight size={13}/></a><a href={linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={13}/></a></div><a className="back-to-top" href="#home" aria-label="Back to top"><ArrowRight size={22}/></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Fluxgate Projects.</span><span className="footer-legal"><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms of Use</Link></span><span>Sri Lanka</span></div></footer>;
}
export function FluxgateWebsite() { return <LiquidNavigation><a href="#main" className="skip-link">Skip to content</a><Header/><div className="liquid-content"><main id="main"><Hero/><WhatWeDo/><Projects/><CommissionedWork/><About/><Contact/></main><Footer/></div></LiquidNavigation>; }
