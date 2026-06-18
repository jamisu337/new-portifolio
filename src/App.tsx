import React, { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useMotionTemplate, useTransform } from "motion/react";
import {
  Sparkles,
  Gamepad2,
  Dice5,
  Calculator,
  ArrowRight,
  ExternalLink,
  Github,
  Instagram,
  Mail,
  Smartphone,
  Layers,
  Moon,
  Sun
} from "lucide-react";
import { 
  SiReact, 
  SiTypescript, 
  SiTailwindcss, 
  SiNodedotjs, 
  SiFigma, 
  SiNextdotjs, 
  SiPostgresql, 
  SiGit 
} from "react-icons/si";

interface PortfolioProject {
  id: string;
  num: string;
  title: string;
  category: string;
  year: string;
  description: string;
  badge: string;
  icon: any;
  externalUrl: string;
  logoUrl?: string;
  logoClassName?: string;
}

const techStack = [
  { name: "React", icon: SiReact },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "Node.js", icon: SiNodedotjs },
  { name: "Figma", icon: SiFigma },
  { name: "Next.js", icon: SiNextdotjs },
  { name: "PostgreSQL", icon: SiPostgresql },
  { name: "Git", icon: SiGit }
];

function ProjectCard({ proj, index }: { proj: PortfolioProject; index: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const smoothX = useSpring(x, { damping: 20, stiffness: 100 });
  const smoothY = useSpring(y, { damping: 20, stiffness: 100 });

  const rotateX = useTransform(smoothY, [-100, 100], [10, -10]);
  const rotateY = useTransform(smoothX, [-100, 100], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative flex flex-col border border-border/40 rounded-xl p-6 bg-card/40 backdrop-blur-md text-foreground hover:border-border/80 hover:shadow-2xl hover:bg-card/60 transition-colors duration-300 h-full"
    >
      <div className="flex justify-between items-start gap-4 mb-4" style={{ transform: "translateZ(30px)" }}>
        {/* Infos Principais */}
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-bold font-mono tracking-wider text-foreground/30">
              {proj.num}
            </span>
            <span className="text-[10px] uppercase font-mono tracking-widest font-semibold text-primary">
              {proj.badge}
            </span>
            <span className="ml-auto text-[10px] font-mono text-foreground/40">
              {proj.year}
            </span>
          </div>
          <div className="flex justify-between items-center mb-1">
            <h3 className="text-xl font-bold tracking-tight z-10 flex items-center gap-2">
              {proj.title}
              <a href={proj.externalUrl} target="_blank" rel="noreferrer" className="text-muted hover:text-foreground transition-colors" title="Acessar Projeto">
                <ExternalLink className="w-4 h-4" />
              </a>
            </h3>
          </div>
        </div>
        {/* Espaço para Logo / Imagem */}
        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#EEEEEE] rounded flex items-center justify-center shrink-0 overflow-hidden relative z-10 border border-[#DDDDDD]/50 shadow-inner">
          {proj.logoUrl ? (
            <img src={proj.logoUrl} alt={`Logo ${proj.title}`} className={`w-full h-full object-cover ${proj.logoClassName || ""}`} />
          ) : (
            <span className="text-muted text-[9px] font-mono font-bold tracking-widest uppercase">
              Logo
            </span>
          )}
        </div>
      </div>

      <p className="text-sm leading-relaxed text-muted-foreground flex-1 z-10" style={{ transform: "translateZ(20px)" }}>
        {proj.description}
      </p>

      <div className="mt-4 flex flex-col gap-3 z-10" style={{ transform: "translateZ(30px)" }}>
        <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono text-muted-foreground">
          <span>
            Tecnologia: <b className="text-foreground">{proj.category}</b>
          </span>
        </div>

        <a
          href={proj.externalUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-2 inline-flex w-fit items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-background bg-foreground hover:bg-primary px-4 py-2 rounded transition-colors"
        >
          Acessar Projeto
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </motion.div>
  );
}

export default function App() {
  const [contactResult, setContactResult] = useState<string | null>(null);
  
  const [typedCode, setTypedCode] = useState("");
  const fullText = "Código.";

  useEffect(() => {
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i <= fullText.length) {
        setTypedCode(fullText.substring(0, i));
        i++;
      } else {
        clearInterval(typingInterval);
      }
    }, 150); // Velocidade da digitação
    
    return () => clearInterval(typingInterval);
  }, []);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") === "dark" || 
        (!("theme" in localStorage) && window.matchMedia("(prefers-color-scheme: dark)").matches);
    }
    return false;
  });

  React.useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { damping: 20, stiffness: 100 });
  const smoothY = useSpring(mouseY, { damping: 20, stiffness: 100 });

  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const projects: PortfolioProject[] = [
    {
      id: "bella-pizza",
      num: "01",
      title: "Bella Pizza",
      category: "React & Tailwind",
      year: "2026",
      description: "Landing page para pizzaria com foco em conversão e design moderno.",
      badge: "UI/UX",
      icon: Sparkles,
      externalUrl: "https://jamisu337.github.io/Bella-Pizza/",
      logoUrl: "/logos/bella-pizza.png",
    },
    {
      id: "gestor-notas",
      num: "02",
      title: "Gestor de Notas",
      category: "Full-Stack App",
      year: "2026",
      description: "App completo para gerenciamento de notas e organização de tarefas.",
      badge: "Web App",
      icon: Layers,
      externalUrl: "https://gestor-de-notas-nu.vercel.app",
      logoUrl: "/logos/gestor-notas.png",
    },
    {
      id: "minesweeper",
      num: "03",
      title: "Campo Minado",
      category: "Lógica Algorítmica",
      year: "2025",
      description: "Recriação do jogo clássico utilizando algoritmos de busca recursiva.",
      badge: "Algorithm",
      icon: Gamepad2,
      externalUrl: "https://jamisu337.github.io/Campo-minado/",
      logoUrl: "/logos/campo-minado.png",
    },
    {
      id: "calculator",
      num: "04",
      title: "Calculadora",
      category: "JavaScript",
      year: "2024",
      description: "Interface matemática responsiva com histórico de operações.",
      badge: "JS Puro",
      icon: Calculator,
      externalUrl: "https://jamisu337.github.io/calculadora/",
      logoUrl: "/logos/calculadora.png",
    },
    {
      id: "dice",
      num: "05",
      title: "Lançador de Dado (d6)",
      category: "CSS 3D",
      year: "2026",
      description: "Dado virtual em 3D interativo, perfeito para jogos rápidos.",
      badge: "CSS 3D",
      icon: Dice5,
      externalUrl: "https://jamisu337.github.io/lancador-dado/",
      logoUrl: "/logos/lancador-dado.png",
    },
    {
      id: "tic-tac-toe",
      num: "06",
      title: "Jogo da Velha",
      category: "Lógica & Estado",
      year: "2024",
      description: "Jogo da velha com inteligência artificial para bloquear e atacar.",
      badge: "Logic Game",
      icon: Gamepad2,
      externalUrl: "https://jamisu337.github.io/Jogo-da-velha---dark-mode/",
      logoUrl: "/logos/jogo da velha.png",
      logoClassName: "object-cover scale-[1.4] object-center",
    },
    {
      id: "car-slider",
      num: "07",
      title: "Car Slider",
      category: "Animações Web",
      year: "2026",
      description: "Slider interativo focado em animações fluidas e micro-interações.",
      badge: "Motion",
      icon: Sparkles,
      externalUrl: "https://jamisu337.github.io/car-slider-animation/",
      logoUrl: "/logos/carro.png",
    }
  ];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactResult("Obrigado pelo interesse! Como este é um portfólio demonstrativo estático, sinta-se à vontade para me chamar diretamente no WhatsApp: +55 84 99210-5768!");
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row font-sans selection:bg-selection-bg selection:text-selection-text">
      
      {/* BACKGROUND TEXTURE/GRAIN EFFECT */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.015] z-40 bg-dots"></div>

      {/* GLOW EFFECT */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
        style={{
          background: useMotionTemplate`radial-gradient(600px circle at ${smoothX}px ${smoothY}px, rgba(78,205,196,0.06), transparent 80%)`
        }}
      />

      {/* VERTICAL SIDEBAR NAVIGATION */}
      <nav className="w-full md:w-16 h-auto md:h-screen border-b md:border-b-0 md:border-r border-border flex md:flex-col justify-center items-center py-6 md:py-12 px-6 md:px-0 bg-background sticky top-0 z-45">
        
        {/* Navigation rotate Links on Desktop */}
        <div className="hidden md:flex flex-col gap-12 flex-1 justify-center items-center mt-12">
          <a href="#works" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }} className="text-[10px] font-bold uppercase tracking-[0.3em] hover:text-foreground transition-colors">Projetos</a>
          <a href="#about" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }} className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted hover:text-foreground transition-colors">Sobre</a>
          <a href="#contact" style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }} className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted hover:text-foreground transition-colors">Contato</a>
        </div>

        {/* Dynamic Black vertical mark */}
        <div className="flex flex-col items-center gap-6 mt-auto">
          <button 
            onClick={() => setIsDark(!isDark)}
            className="w-8 h-8 flex items-center justify-center rounded-full bg-card border border-border text-foreground hover:bg-border-hover transition-colors"
            title="Toggle Theme"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          <div className="hidden md:block w-[1px] h-12 bg-foreground"></div>
        </div>
      </nav>

      {/* CORE FRAME LAYOUT */}
      <main className="flex-1 flex flex-col p-8 sm:p-12 md:p-16 lg:p-20 max-w-7xl mx-auto w-full">
        
        {/* TOP META BAR HEADER */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12 mb-24 border-b border-border pb-16">
          
          <div className="flex flex-col">
            {/* BOTAO / NOME DO USUÁRIO */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-4 mb-10"
            >
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-foreground text-background font-serif text-xl italic shadow-lg">
                J
                <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full bg-green-500 ring-2 ring-background" title="Disponível para novos projetos"></span>
              </div>
              <div className="flex flex-col">
                <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-foreground">
                  Jamerson Lima
                </h2>
                <span className="text-[10px] uppercase font-mono tracking-[0.2em] text-primary">
                  Disponível para Freelance
                </span>
              </div>
            </motion.div>

            <h1 className="text-5xl sm:text-7xl lg:text-[90px] font-light leading-[1.0] tracking-tight text-foreground flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="font-serif italic text-foreground">Design</span>
              <span className="font-serif italic text-muted-foreground/50">&amp;</span>
              <span className="font-mono font-medium text-foreground tracking-tighter flex items-center">
                {typedCode}<span className="animate-blink inline-block w-[4px] h-[0.8em] bg-primary ml-1 align-middle translate-y-[-2px]"></span>
              </span>
            </h1>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-sm lg:text-right"
          >
            <p className="text-muted-foreground text-sm leading-relaxed">
              Especializado em criar interfaces digitais minimalistas e funcionais, unindo estética gráfica refinada a um front-end robusto.
            </p>
          </motion.div>
        </div>

        {/* WORK BENCH & INTERACTIVE SLATE */}
        <section id="works" className="mb-28">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch">
            {projects.map((proj, index) => (
              <div key={proj.id} style={{ perspective: "1000px" }}>
                <ProjectCard proj={proj} index={index} />
              </div>
            ))}
          </div>
        </section>

        {/* TECH CAROUSEL */}
        <section className="relative overflow-hidden w-full bg-card/40 backdrop-blur-md border border-border/50 rounded-xl py-12 mb-28 flex group">
          {/* Fading edges */}
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-card to-transparent z-10"></div>
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-card to-transparent z-10"></div>
          
          <div className="flex w-max animate-marquee gap-24 px-12 items-center">
            {[...techStack, ...techStack].map((tech, i) => {
              const Icon = tech.icon;
              return (
                <div key={i} className="flex flex-col items-center gap-3 opacity-60 hover:opacity-100 transition-opacity duration-300 cursor-pointer group/icon" title={tech.name}>
                  <Icon className="w-12 h-12 text-muted-foreground group-hover/icon:text-foreground transition-colors" />
                </div>
              );
            })}
          </div>
        </section>

        {/* DETAILED PROFESSIONAL RESUME INFO WRAP */}
        <section id="about" className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-border pt-16 mb-20 text-left">
          <div className="md:col-span-4">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted mb-4">
              Minha Carreira
            </h3>
            <h2 className="text-3xl font-light tracking-tight mb-4">
              Unindo <span className="font-serif italic">Estética</span> Gráfica e <span className="font-serif italic">Código</span> Forte.
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              Sou formado em Desenvolvimento Web pela UFRN e em Design Gráfico, o que me dá uma sensibilidade única para layout, tipografia e cores, aliada a uma base sólida na engenharia de software — focado em construir componentes eficientes e interativos.
            </p>
            
            <a
              href="https://wa.me/5584992105768"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary hover:text-accent transition-colors"
            >
              Falar no WhatsApp
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="bg-card p-6 rounded-lg border border-border">
              <h4 className="text-xs font-mono font-bold tracking-widest uppercase text-foreground mb-3">
                ESPECIALIDADE EM DESIGN
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                Domínio completo de composição visual e experiência do usuário (UX). Entendimento profundo de contrastes, legibilidade e sistemas de grid rígidos.
              </p>
              <ul className="text-xs font-mono space-y-2 text-foreground/80">
                <li className="flex items-center gap-2">✔ Prototipagem (Figma)</li>
                <li className="flex items-center gap-2">✔ Alinhamento &amp; Tipografia (Syne/Manrope)</li>
                <li className="flex items-center gap-2">✔ Motion, SVG Animation &amp; Transições</li>
                <li className="flex items-center gap-2">✔ Design Systems integrados</li>
              </ul>
            </div>

            <div className="bg-card p-6 rounded-lg border border-border">
              <h4 className="text-xs font-mono font-bold tracking-widest uppercase text-foreground mb-3">
                TECNOLOGIAS E FERRAMENTAS
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                Desenvolvimento frontend robusto, responsivo e amigável para motores de busca e frameworks reativos de alta performance.
              </p>
              <ul className="text-xs font-mono space-y-2 text-foreground/80">
                <li className="flex items-center gap-2">✔ React.js / Vue.js</li>
                <li className="flex items-center gap-2">✔ Tailwind CSS / Sass</li>
                <li className="flex items-center gap-2">✔ JavaScript (ES6+) / TypeScript</li>
                <li className="flex items-center gap-2">✔ Express.js / Node.js Backends</li>
              </ul>
            </div>
          </div>
        </section>

        {/* CUSTOM INLine CONTEXT CONTACT ME PORTAL */}
        <section id="contact" className="border-t border-border pt-16 mb-16 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted mb-4">
                Iniciar Orçamento / Contratação
              </h3>
              <h2 className="text-4xl font-light tracking-tighter mb-4">
                Vamos construir algo <span className="font-serif italic">memorável</span> juntos?
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
                Entre em contato caso queira um design moderno baseado em Clean Minimalism para o seu site, plataforma SaaS ou se busca recrutar um desenvolvedor versátil.
              </p>
            </div>

            <div className="lg:col-span-7 bg-card p-6 sm:p-8 rounded-lg border border-border">
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                  <div>
                    <label className="block text-muted-foreground mb-1">Seu Nome</label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: João Silva"
                      className="w-full bg-background border border-border focus:border-black rounded px-3 py-2 outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-muted-foreground mb-1">Seu Email / Contato</label>
                    <input
                      type="email"
                      required
                      placeholder="Ex: joao@empresa.com"
                      className="w-full bg-background border border-border focus:border-black rounded px-3 py-2 outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="text-xs font-mono">
                  <label className="block text-muted-foreground mb-1">Mensagem ou Ideia de Projeto</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Quero criar um portfólio elegante..."
                    className="w-full bg-background border border-border focus:border-black rounded px-3 py-2 outline-none transition-colors"
                  ></textarea>
                </div>

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <button
                    type="submit"
                    className="bg-foreground hover:bg-primary text-background hover:text-foreground font-mono font-bold text-xs uppercase tracking-widest px-6 py-3 rounded transition-colors duration-300"
                  >
                    Enviar Mensagem
                  </button>

                  <span className="text-[10px] text-muted font-mono">
                    Ou chame direto no WhatsApp: <b className="text-primary">+55 84 99210-5768</b>
                  </span>
                </div>
              </form>

              {contactResult && (
                <div className="mt-4 p-3 bg-accent/10 border border-accent/30 rounded text-xs font-mono text-foreground leading-relaxed">
                  {contactResult}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* BOTTOM SECTION FOOTER CONTEXT */}
        <footer className="mt-auto border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-muted">
          <p>© 2026 Jamisu Dev • Designer &amp; Developer</p>
          
          {/* Social connections lists */}
          <div className="flex flex-wrap gap-6 justify-center">
            <a
              href="https://github.com/jamisu337"
              target="_blank"
              rel="noreferrer"
              className="hover:text-foreground transition-colors flex items-center gap-1"
            >
              <Github className="w-3.5 h-3.5" />
              Github
            </a>
            <a
              href="https://wa.me/5584992105768"
              target="_blank"
              rel="noreferrer"
              className="hover:text-foreground transition-colors flex items-center gap-1 text-primary"
            >
              <Smartphone className="w-3.5 h-3.5" />
              WhatsApp
            </a>
            <a
              href="#"
              className="hover:text-foreground transition-colors flex items-center gap-1"
            >
              <Instagram className="w-3.5 h-3.5" />
              Instagram
            </a>
            <a
              href="mailto:jamersonlima337@gmail.com"
              className="hover:text-foreground transition-colors flex items-center gap-1"
            >
              <Mail className="w-3.5 h-3.5" />
              Email
            </a>
          </div>
        </footer>

      </main>
    </div>
  );
}
