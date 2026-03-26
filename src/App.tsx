/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView, useScroll, useTransform, useSpring } from 'motion/react';
import { 
  Menu, X, ArrowDown, ArrowRight, MapPin, Sparkles, 
  Calendar, Linkedin, ExternalLink, ChevronDown, 
  Award, Briefcase, User, Mail, Download
} from 'lucide-react';

// --- Types ---
interface Project {
  id: number;
  title: string;
  category: 'Branding' | 'Graphic Design' | 'Web Design';
  image: string;
}

interface Expertise {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

interface Experience {
  company: string;
  role: string;
  location: string;
  date: string;
  achievements: string[];
}

// --- Data ---
const PROJECTS: Project[] = [
  { id: 1, title: 'AI Brand Identity', category: 'Branding', image: 'https://picsum.photos/seed/brand1/800/1000' },
  { id: 2, title: 'FutureCraft Web', category: 'Web Design', image: 'https://picsum.photos/seed/web1/800/600' },
  { id: 3, title: 'Cinematic Poster Series', category: 'Graphic Design', image: 'https://picsum.photos/seed/graphic1/800/1000' },
  { id: 4, title: 'Muse Marketing UI', category: 'Web Design', image: 'https://picsum.photos/seed/web2/800/1200' },
  { id: 5, title: 'JumpFactor Rebrand', category: 'Branding', image: 'https://picsum.photos/seed/brand2/800/800' },
  { id: 6, title: 'Digital Creative Expo', category: 'Graphic Design', image: 'https://picsum.photos/seed/graphic2/800/1000' },
];

const EXPERTISE: Expertise[] = [
  {
    id: '01',
    title: 'Artificial Intelligence',
    description: 'Leveraging cutting-edge generative systems to accelerate creative workflows and unlock unprecedented visual possibilities.',
    skills: ['Generative AI Systems', 'Custom LoRA Training', 'AI-Driven Content Strategy', 'Prompt Engineering']
  },
  {
    id: '02',
    title: 'Creative Leadership',
    description: 'Guiding cross-functional teams to deliver world-class creative solutions that align with core business objectives.',
    skills: ['Team Mentorship', 'Creative Direction', 'Strategic Planning', 'Agency Management']
  },
  {
    id: '03',
    title: 'Branding',
    description: 'Developing deep, strategy-driven brand identities that resonate with audiences and stand the test of time.',
    skills: ['Brand Strategy', 'Visual Identity Systems', 'Brand Voice & Tone', 'Market Positioning']
  },
  {
    id: '04',
    title: 'Web Design & Development',
    description: 'Crafting high-performance digital experiences that combine aesthetic excellence with technical precision.',
    skills: ['UI/UX Design', 'Responsive Web Systems', 'Interaction Design', 'Frontend Strategy']
  },
  {
    id: '05',
    title: 'Digital Creative',
    description: 'Producing engaging digital content across platforms that drives conversion and builds brand loyalty.',
    skills: ['Social Media Campaigns', 'Digital Advertising', 'Motion Graphics', 'Content Production']
  }
];

const EXPERIENCE: Experience[] = [
  {
    company: 'TSF Studios',
    role: 'Creative Director',
    location: 'Remote',
    date: '2020 – Present',
    achievements: [
      'Led agency-wide creative strategy for high-growth B2B tech clients.',
      'Implemented AI-driven design workflows reducing production time by 40%.',
      'Directed multi-channel campaigns resulting in 200% increase in lead quality.'
    ]
  },
  {
    company: 'FutureCraft',
    role: 'Creative Director / Partner',
    location: 'New York, NY',
    date: '2015 – 2020',
    achievements: [
      'Co-founded a boutique creative studio specializing in luxury branding.',
      'Managed a team of 12 designers and developers across 3 continents.',
      'Secured 5+ global tech leader accounts through strategic pitching.'
    ]
  },
  {
    company: 'Muse Marketing Group',
    role: 'Founding Partner & Creative Director',
    location: 'Hamilton, ON',
    date: '2008 – 2015',
    achievements: [
      'Established the agency as a local leader in video and web services.',
      'Won multiple Platinum awards for video production and advertising.',
      'Scaled the agency from 2 to 25 employees over 7 years.'
    ]
  }
];

const CLIENT_CATEGORIES = [
  { name: 'Arts & Entertainment', clients: ['Global Music Group', 'Art Basel', 'Criterion Collection', 'A24 Films'] },
  { name: 'Legal & Professional', clients: ['Smith & Associates', 'Lexington Law', 'Global Consulting', 'ProLegal'] },
  { name: 'Construction & Trades', clients: ['BuildRight', 'SteelCore', 'Modern Masonry', 'TerraForm'] },
  { name: 'Manufacturing', clients: ['Industrial Dynamics', 'Precision Parts', 'Global Logistics', 'TechFab'] },
  { name: 'Healthcare & Wellness', clients: ['PureLife', 'Vitality Health', 'Zenith Wellness', 'MediCore'] },
  { name: 'Tech & Agency', clients: ['CloudScale', 'DataFlow', 'Vortex AI', 'Nexus Creative'] },
];

// --- Components ---

const GlitchDivider = ({ progress }: { progress: any }) => {
  const x = useTransform(progress, [0, 1], ["-10%", "110%"]);
  const opacity = useTransform(progress, [0, 0.05, 0.95, 1], [0, 1, 1, 0]);
  
  // Generate a jagged path for the glitch line
  const [path, setPath] = useState("");
  
  useEffect(() => {
    const generatePath = () => {
      let p = "M 0 0 ";
      for (let i = 0; i <= 100; i += 4) {
        // More organic, "liquid" jaggedness
        const offset = (Math.sin(i * 0.5) * 10) + (Math.random() - 0.5) * 25;
        p += `L ${offset} ${i} `;
      }
      setPath(p);
    };
    
    const interval = setInterval(generatePath, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      style={{ left: x, opacity }}
      className="fixed top-0 bottom-0 w-1 z-[80] pointer-events-none"
    >
      {/* Chromatic Aberration / RGB Split Lines */}
      <div className="absolute inset-y-0 -left-[2px] w-[4px] bg-[#ff00ff] mix-blend-screen blur-[1px] opacity-50" />
      <div className="absolute inset-y-0 -left-[0px] w-[4px] bg-[#00ffff] mix-blend-screen blur-[1px] opacity-50" />
      <div className="absolute inset-y-0 -left-1 w-2 bg-accent shadow-[0_0_30px_rgba(255,77,0,1)]" />
      
      {/* Floating Data Tags (Gen Z Aesthetic) */}
      <motion.div 
        animate={{ y: [0, -20, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute top-[20%] -left-32 w-28 py-1 px-2 bg-accent text-bg text-[8px] font-mono font-bold uppercase tracking-tighter"
      >
        MORPH_SYSTEM_v2.5
      </motion.div>

      <motion.div 
        animate={{ y: [0, 20, 0], opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
        className="absolute bottom-[30%] -left-24 w-20 py-1 px-2 border border-accent text-accent text-[8px] font-mono font-bold uppercase tracking-tighter bg-bg/80"
      >
        THEME_CRIMSON
      </motion.div>
      
      {/* Glitchy zigzag SVG with RGB Split */}
      <svg 
        viewBox="0 0 60 100" 
        preserveAspectRatio="none" 
        className="absolute inset-y-0 -left-20 w-40 h-full overflow-visible"
      >
        {/* Cyan Layer */}
        <motion.path
          d={path}
          fill="none"
          stroke="#00ffff"
          strokeWidth="3"
          opacity="0.4"
          vectorEffect="non-scaling-stroke"
          style={{ x: -4 }}
        />
        {/* Magenta Layer */}
        <motion.path
          d={path}
          fill="none"
          stroke="#ff00ff"
          strokeWidth="3"
          opacity="0.4"
          vectorEffect="non-scaling-stroke"
          style={{ x: 4 }}
        />
        {/* Main Accent Layer */}
        <motion.path
          d={path}
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      
      {/* Rapid Glitch Blocks */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          animate={{ 
            height: [5, 60, 10],
            y: [Math.random() * 100 + "vh", Math.random() * 100 + "vh"],
            opacity: [0, 0.8, 0],
            x: [0, (Math.random() - 0.5) * 60, 0],
            backgroundColor: i % 2 === 0 ? "#00ffff" : "#ff00ff"
          }}
          transition={{ duration: 0.15, repeat: Infinity }}
          className="absolute w-12 mix-blend-overlay"
          style={{ top: 0 }}
        />
      ))}
    </motion.div>
  );
};

const MainContent = ({ isVisible, heroImage }: { isVisible: boolean; heroImage?: string }) => {
  return (
    <main>
      <Hero isVisible={isVisible} backgroundImage={heroImage} />
      <ScrollReveal><Portfolio /></ScrollReveal>
      <ScrollReveal><ExpertiseSection /></ScrollReveal>
      <ScrollReveal><ExperienceSection /></ScrollReveal>
      <Manifesto />
      <ScrollReveal><Clients /></ScrollReveal>
      <Stats />
      <ScrollReveal><Awards /></ScrollReveal>
      <ScrollReveal><About /></ScrollReveal>
      <ScrollReveal><Contact /></ScrollReveal>
      <Footer />
    </main>
  );
};

const IntroLoader = ({ onComplete }: { onComplete: () => void }) => {
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const words = [
    "GRIND", "VISION", "STRATEGY", "DESIGN", "AI", 
    "CREATIVE", "LEADERSHIP", "TSK LEGEND"
  ];

  useEffect(() => {
    if (index < words.length - 1) {
      const timer = setTimeout(() => {
        setIndex(prev => prev + 1);
      }, index === 0 ? 800 : 100);
      return () => clearTimeout(timer);
    }
  }, [index, words.length]);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 2;
      });
    }, 20);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.6, delay: 3.2, ease: [0.16, 1, 0.3, 1] }}
      onAnimationComplete={onComplete}
      className="fixed inset-0 z-[100] bg-bg flex items-center justify-center overflow-hidden pointer-events-none"
    >
      {/* Grid Background for Loader */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#888_1px,transparent_1px),linear-gradient(to_bottom,#888_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      {/* User Requested Image in Loader */}
      <motion.div 
        initial={{ opacity: 0, scale: 1.2 }}
        animate={{ opacity: 0.25, scale: 1 }}
        transition={{ duration: 3, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 z-0"
      >
        <img 
          src="https://i.postimg.cc/fRgQ1CcQ/Enhanced-Original.png" 
          alt="Intro Background" 
          className="w-full h-full object-cover grayscale contrast-150 brightness-75"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-bg/30" />
      </motion.div>

      <div className="relative w-full h-full flex flex-col items-center justify-center">
        <div className="absolute top-12 left-12 flex items-center gap-4">
          <div className="w-12 h-[2px] bg-accent" />
          <span className="text-xs font-mono text-accent tracking-[0.3em]">EST. 2008</span>
        </div>

        <div className="absolute bottom-12 right-12 flex flex-col items-end">
          <span className="text-[12vw] font-display leading-none text-accent opacity-10 select-none italic">
            {progress}%
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8, skewX: -20 }}
            animate={{ opacity: 1, scale: 1, skewX: 0 }}
            exit={{ opacity: 0, scale: 1.2, skewX: 20 }}
            transition={{ duration: 0.1, ease: "linear" }}
            className="flex flex-col items-center"
          >
            <h1 className="text-[18vw] md:text-[12vw] font-display leading-none tracking-tighter text-ink italic uppercase">
              {words[index]}
            </h1>
            <div className="h-1 bg-accent w-full mt-4" />
          </motion.div>
        </AnimatePresence>
        
        {/* Aggressive Reveal Blocks */}
        <div className="absolute inset-0 flex flex-col z-20">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: [0, 0, 1] }}
              transition={{ 
                duration: 0.8, 
                times: [0, 0.4, 1],
                delay: 2.4 + (i * 0.05), 
                ease: [0.16, 1, 0.3, 1] 
              }}
              className="flex-1 bg-accent origin-left"
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const SectionLabel = ({ english, japanese }: { english: string; japanese: string }) => (
  <div className="flex items-center gap-4 mb-6">
    <span className="text-accent uppercase tracking-[0.3em] text-xs font-bold font-mono">{english}</span>
    <div className="h-[2px] w-12 bg-accent"></div>
    <span className="text-muted text-[10px] font-medium uppercase tracking-widest">{japanese}</span>
  </div>
);

const Nav = ({ isVisible }: { isVisible: boolean }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={isVisible ? { y: 0, opacity: 1 } : { y: -100, opacity: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'py-4 bg-bg/95 border-b border-border' : 'py-8 bg-transparent'}`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#" className="text-3xl font-display tracking-tighter italic hover:text-accent transition-colors">TSF.</a>
          
          <div className="hidden md:flex items-center gap-12">
            {['Work', 'Expertise', 'About'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-[10px] uppercase tracking-[0.4em] font-bold hover:text-accent transition-colors relative group">
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-accent transition-all group-hover:w-full" />
              </a>
            ))}
            <a href="#contact" className="px-8 py-3 bg-accent text-bg text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-white transition-all duration-300">
              Connect
            </a>
          </div>

          <button onClick={() => setIsMenuOpen(true)} className="md:hidden text-ink">
            <Menu size={24} />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-bg flex flex-col p-8"
          >
            <div className="flex justify-between items-center">
              <span className="text-2xl font-display italic">TSF.</span>
              <button onClick={() => setIsMenuOpen(false)} className="text-ink">
                <X size={32} />
              </button>
            </div>
            <div className="flex-1 flex flex-col justify-center gap-4">
              {['Work', 'Expertise', 'Experience', 'About', 'Contact'].map((item) => (
                <motion.a 
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  onClick={() => setIsMenuOpen(false)}
                  className="text-7xl font-display italic uppercase tracking-tighter hover:text-accent transition-colors"
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Hero = ({ isVisible, backgroundImage }: { isVisible: boolean; backgroundImage?: string }) => {
  const name = "TSK LEGEND";
  const { scrollY } = useScroll();
  const bgTextX = useTransform(scrollY, [0, 1000], [0, -200]);
  
  const heroImage = backgroundImage || "https://i.postimg.cc/fRgQ1CcQ/Enhanced-Original.png";
  
  return (
    <section className="relative h-screen w-full flex flex-col justify-end items-center overflow-hidden pb-24">
      {/* Background Image with Reveal Animation */}
      <motion.div 
        initial={{ scale: 1.1, filter: 'blur(20px)', opacity: 0 }}
        animate={isVisible ? { scale: 1, filter: 'blur(0px)', opacity: 1 } : { scale: 1.1, filter: 'blur(20px)', opacity: 0 }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent z-10" />
        <img 
          src={heroImage} 
          alt="Hero Background" 
          className="w-full h-full object-cover object-top brightness-75 contrast-110"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* Background Text "CRAFTING DIGITAL EXPERIENCES" */}
      <div className="absolute inset-0 z-5 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <motion.h2 
          style={{ x: bgTextX }}
          initial={{ opacity: 0, scale: 1.2 }}
          animate={isVisible ? { opacity: 0.05, scale: 1 } : { opacity: 0, scale: 1.2 }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          className="text-[20vw] leading-none font-display uppercase tracking-tighter text-ink whitespace-nowrap"
        >
          CRAFTING DIGITAL EXPERIENCES
        </motion.h2>
      </div>
      
      <div className="relative z-20 max-w-7xl w-full px-6">
        <div className="flex flex-col items-end"> {/* Changed from items-start to items-end to move to the right */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex flex-wrap gap-8 justify-end mb-6"
          >
            <div className="flex flex-col items-end">
              <span className="text-[10px] uppercase tracking-widest text-accent font-bold mb-1">Expertise</span>
              <span className="text-sm uppercase tracking-widest font-mono">AI / Branding / Web</span>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[10px] uppercase tracking-widest text-accent font-bold mb-1">Location</span>
              <span className="text-sm uppercase tracking-widest font-mono">Hamilton, ON</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={isVisible ? { x: 0, opacity: 1 } : { x: 100, opacity: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mb-4"
          >
            <span className="px-4 py-1 bg-accent text-bg text-[10px] uppercase tracking-[0.5em] font-bold italic">
              Creative Director
            </span>
          </motion.div>
          
          <div className="overflow-hidden">
            <h1 className="text-[15vw] md:text-[12vw] leading-[0.85] font-display italic uppercase tracking-tighter text-right">
              {name.split(" ").map((word, wIdx) => (
                <div key={wIdx} className="flex overflow-hidden justify-end">
                  {word.split("").map((char, cIdx) => (
                    <motion.span
                      key={cIdx}
                      initial={{ y: "100%" }}
                      animate={isVisible ? { y: 0 } : { y: "100%" }}
                      transition={{ 
                        duration: 1, 
                        delay: 1.2 + (wIdx * 0.2) + (cIdx * 0.05), 
                        ease: [0.16, 1, 0.3, 1] 
                      }}
                      className="inline-block"
                    >
                      {char}
                    </motion.span>
                  ))}
                  {wIdx === 0 && <span className="mr-[0.2em]" />}
                </div>
              ))}
            </h1>
          </div>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 2 }}
        className="absolute bottom-12 left-6 flex items-center gap-6"
      >
        <div className="w-24 h-[1px] bg-accent" />
        <span className="text-[10px] uppercase tracking-[0.5em] font-bold italic">Scroll to Explore</span>
      </motion.div>
    </section>
  );
};

const Portfolio = () => {
  const [filter, setFilter] = useState('All');
  const filteredProjects = filter === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === filter);

  return (
    <section id="work" className="py-32 px-6 max-w-7xl mx-auto">
      <SectionLabel english="Featured Work" japanese="代表作" />
      <div className="relative mb-16">
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-12">
          <h2 className="text-5xl md:text-7xl max-w-3xl">Selected Work Shaping Brands, Products, and Experiences</h2>
        </div>
        
        {/* Integrated Cinematic Poster (Requested) */}
        <motion.div 
          initial={{ opacity: 0, scale: 1.1 }}
          whileInView={{ opacity: 0.4, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute -top-20 -right-20 w-full md:w-[600px] aspect-[3/4] pointer-events-none -z-10"
          style={{
            maskImage: 'radial-gradient(circle at center, black 20%, transparent 80%)',
            WebkitMaskImage: 'radial-gradient(circle at center, black 20%, transparent 80%)',
          }}
        >
          <img 
            src="https://i.postimg.cc/V6rZXTzw/TSK-Poster-4.png" 
            alt="TSK Poster" 
            className="w-full h-full object-cover grayscale contrast-150 brightness-110 mix-blend-screen"
            referrerPolicy="no-referrer"
          />
          {/* Subtle Glitch Overlay */}
          <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(255,77,0,0.05)_50%)] bg-[size:100%_2px] opacity-20" />
        </motion.div>
      </div>
      
      <div className="flex flex-wrap gap-4 mb-16">
        {['All', 'Branding', 'Graphic Design', 'Web Design'].map((cat) => (
          <button 
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-8 py-3 rounded-full text-xs uppercase tracking-widest transition-all duration-300 ${filter === cat ? 'bg-accent text-bg' : 'border border-border hover:border-accent'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, idx) => (
            <motion.div 
              layout
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`group relative overflow-hidden bg-border aspect-[4/5] ${idx % 2 !== 0 ? 'md:mt-24' : ''}`}
            >
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-bg/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-12">
                <p className="text-accent text-xs uppercase tracking-widest mb-2">{project.category}</p>
                <h3 className="text-4xl flex items-center gap-4">
                  {project.title} <ArrowRight size={24} />
                </h3>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
};

const ExpertiseSection = () => {
  const [expanded, setExpanded] = useState<string | null>('01');

  return (
    <section id="expertise" className="py-32 px-6 bg-bg border-t border-border">
      <div className="max-w-7xl mx-auto">
        <SectionLabel english="My Expertise" japanese="専門分野" />
        <h2 className="text-5xl md:text-7xl mb-24 max-w-3xl">Crafting Digital Experiences Through Vision, Design, and AI</h2>
        
        <div className="border-t border-border">
          {EXPERTISE.map((item) => (
            <div key={item.id} className="border-b border-border">
              <button 
                onClick={() => setExpanded(expanded === item.id ? null : item.id)}
                className="w-full py-12 flex items-center justify-between group text-left"
              >
                <div className="flex items-center gap-8 md:gap-16">
                  <span className="text-muted font-display text-2xl md:text-4xl opacity-30 group-hover:opacity-100 transition-opacity">{item.id}</span>
                  <h3 className="text-3xl md:text-5xl group-hover:text-accent transition-colors">{item.title}</h3>
                </div>
                <motion.div 
                  animate={{ rotate: expanded === item.id ? 180 : 0 }}
                  className="text-muted"
                >
                  <ChevronDown size={32} />
                </motion.div>
              </button>
              
              <AnimatePresence>
                {expanded === item.id && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="pb-12 grid grid-cols-1 md:grid-cols-2 gap-12 pl-16 md:pl-32">
                      <p className="text-muted text-lg leading-relaxed max-w-md">{item.description}</p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {item.skills.map((skill, i) => (
                          <li key={i} className="flex items-center gap-3 text-sm uppercase tracking-widest text-ink/80">
                            <div className="w-1.5 h-1.5 bg-accent rounded-full" /> {skill}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-32 px-6 max-w-7xl mx-auto">
      <SectionLabel english="My Experience" japanese="経験" />
      <h2 className="text-5xl md:text-7xl mb-24 max-w-4xl">Work Experience spanning 15+ years of Creativity, Imagination, and Passion</h2>
      
      <div className="relative pl-8 md:pl-16 border-l border-border space-y-24">
        {EXPERIENCE.map((exp, idx) => (
          <div key={idx} className="relative">
            <div className="absolute -left-[33px] md:-left-[65px] top-0 w-4 h-4 bg-accent rounded-full border-4 border-bg" />
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
              <div>
                <p className="text-accent uppercase tracking-widest text-sm mb-2">{exp.date}</p>
                <h3 className="text-4xl md:text-5xl mb-2">{exp.company}</h3>
                <p className="text-xl text-muted mb-6 italic">{exp.role} — {exp.location}</p>
                <ul className="space-y-3 max-w-2xl">
                  {exp.achievements.map((ach, i) => (
                    <li key={i} className="text-muted leading-relaxed flex gap-4">
                      <span className="text-accent">—</span> {ach}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const ScrollSensitiveText = ({ text }: { text: string }) => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "start 0.2"]
  });

  const words = text.split(" ");

  return (
    <div ref={containerRef} className="flex flex-wrap justify-center gap-x-4 gap-y-2">
      {words.map((word, i) => {
        const start = i / words.length;
        const end = (i + 1) / words.length;
        const opacity = useTransform(scrollYProgress, [start, end], [0.1, 1]);
        const y = useTransform(scrollYProgress, [start, end], [20, 0]);
        
        return (
          <motion.span
            key={i}
            style={{ opacity, y }}
            className="inline-block"
          >
            {word}
          </motion.span>
        );
      })}
    </div>
  );
};

const Manifesto = () => {
  return (
    <section className="py-48 px-6 bg-ink text-bg">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-[clamp(32px,6vw,56px)] font-sans font-light italic leading-tight">
          <ScrollSensitiveText text="In a world filled with generic AI noise, I help brands uncover their why and scale it with creativity and technology driven by strategy." />
        </h2>
      </div>
    </section>
  );
};

const Clients = () => {
  return (
    <section className="py-32 px-6 max-w-7xl mx-auto">
      <SectionLabel english="Clients I've Worked With" japanese="これまでのクライアント" />
      <h2 className="text-5xl md:text-7xl mb-24 max-w-4xl">A decade of shaping brand identities for global tech leaders and local cultural icons</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-12">
        {CLIENT_CATEGORIES.map((cat, idx) => (
          <div key={idx}>
            <h4 className="text-muted uppercase tracking-widest text-[10px] font-bold mb-6 border-b border-border pb-2">{cat.name}</h4>
            <ul className="space-y-3">
              {cat.clients.map((client, i) => (
                <li key={i} className="text-sm text-ink/70 hover:text-accent transition-colors cursor-default">{client}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-24 flex justify-center">
        <a href="#contact" className="px-12 py-4 border border-border rounded-full text-xs uppercase tracking-widest hover:border-accent hover:text-accent transition-all">Connect with me</a>
      </div>
    </section>
  );
};

const BreakingText = ({ text, isInView }: { text: string; isInView: boolean }) => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Map scroll progress to tighter, more controlled slice offsets
  const y1 = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [-30, 0, 30]);
  const y2 = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [-15, 0, 15]);
  const x2 = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [10, 0, -10]);
  const y4 = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [15, 0, -15]);
  const x4 = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [10, 0, -10]);
  const y5 = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [30, 0, -30]);
  
  // Rotation and skew for a more "broken" feel
  const skew1 = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [-5, 0, 5]);
  const skew5 = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [5, 0, -5]);
  
  const opacity = useTransform(scrollYProgress, [0.2, 0.4, 0.5, 0.6, 0.8], [0, 0.6, 1, 0.6, 0]);

  const slices = [
    { clip: 'inset(0% 0% 80% 0%)', y: y1, x: 0, skew: skew1 },
    { clip: 'inset(20% 0% 60% 0%)', y: y2, x: x2, skew: 0 },
    { clip: 'inset(40% 0% 40% 0%)', y: 0, x: 0, skew: 0 },
    { clip: 'inset(60% 0% 20% 0%)', y: y4, x: x4, skew: 0 },
    { clip: 'inset(80% 0% 0% 0%)', y: y5, x: 0, skew: skew5 },
  ];

  return (
    <div ref={containerRef} className="relative inline-block py-4">
      {/* Hidden reference to maintain layout size */}
      <span className="opacity-0 text-6xl md:text-8xl font-display uppercase italic px-4">
        {text}
      </span>
      
      {slices.map((slice, i) => (
        <motion.span
          key={i}
          style={{ 
            clipPath: slice.clip,
            y: slice.y,
            x: slice.x,
            skewX: slice.skew,
            opacity: opacity
          }}
          className="absolute inset-0 text-6xl md:text-8xl font-display text-accent uppercase italic whitespace-nowrap flex items-center justify-center"
        >
          {text}
        </motion.span>
      ))}
      
      {/* Glitch lines and flashes */}
      <AnimatePresence>
        {isInView && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.3, 0, 0.3, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 bg-accent/5 z-0 pointer-events-none"
          />
        )}
      </AnimatePresence>
    </div>
  );
};

const Stats = () => {
  const stats = [
    { value: '85+', label: 'Brands Directed' },
    { value: '18+', label: 'Sectors Served' },
    { value: '500+', label: 'Creative Deployments' },
    { value: '16+', label: 'Years of Vision' },
  ];

  return (
    <section className="py-48 border-y border-border bg-bg relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-24 md:gap-12">
        {stats.map((stat, idx) => (
          <StatItem key={idx} stat={stat} />
        ))}
      </div>
    </section>
  );
};

const StatItem = ({ stat }: any) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.5 });

  return (
    <div ref={ref} className="flex flex-col items-center justify-center text-center group">
      <div className="mb-6 relative">
        <BreakingText text={stat.value} isInView={isInView} />
      </div>
      <motion.p 
        initial={{ opacity: 0, y: 10 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="text-muted uppercase tracking-[0.4em] text-[10px] font-bold"
      >
        {stat.label}
      </motion.p>
    </div>
  );
};

const Awards = () => {
  const awards = [
    { org: 'Clutch', title: 'Top Marketing Agency in Canada', date: '2020' },
    { org: 'Hamilton Spectator', title: 'Best Local Advertising Agency (Platinum)', date: '2015–2016' },
    { org: 'Hamilton Spectator', title: 'Best Video Services (Platinum)', date: '2016' },
  ];

  return (
    <section className="py-32 px-6 max-w-7xl mx-auto">
      <SectionLabel english="Awards & Recognition" japanese="受賞・表彰" />
      <h2 className="text-5xl md:text-7xl mb-24 max-w-4xl">Creative leadership that directly drove agency-wide recognition and growth</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {awards.map((award, idx) => (
          <div key={idx} className="p-12 border border-border bg-bg hover:border-accent transition-all group">
            <Award className="text-accent mb-8 group-hover:scale-110 transition-transform" size={40} />
            <p className="text-muted uppercase tracking-widest text-xs mb-4">{award.org} — {award.date}</p>
            <h3 className="text-3xl leading-tight">{award.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-32 px-6 bg-bg border-t border-border">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div className="relative aspect-[4/5] overflow-hidden grayscale hover:grayscale-0 transition-all duration-1000">
          <img 
            src="https://picsum.photos/seed/portrait/800/1000" 
            alt="Portrait" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-accent/10 pointer-events-none" />
        </div>
        
        <div>
          <SectionLabel english="About Me" japanese="私について" />
          <h2 className="text-4xl md:text-6xl mb-8">Creative Director</h2>
          <div className="space-y-6 text-muted text-lg leading-relaxed">
            <p>
              My obsession with design started at 13, building DragonBall Z fan sites on GeoCities. What began as a hobby quickly evolved into a lifelong pursuit of visual excellence and strategic thinking.
            </p>
            <p className="text-ink font-bold text-2xl border-l-4 border-accent pl-6 py-2">
              "Not logos or colors — the Why."
            </p>
            <p>
              Frustrated with mediocre agencies that focused on surface-level aesthetics, I founded my first agency at 20 to uncover the core "Why" behind every brand. I believe that true creativity is driven by strategy, not just style.
            </p>
            <p className="text-ink font-bold text-2xl border-l-4 border-accent pl-6 py-2">
              "Ideas hit me at 1000 per minute."
            </p>
            <p>
              Today, I leverage AI to move 10x faster, allowing me to explore more ideas and deliver higher-impact results for global tech leaders and cultural icons alike.
            </p>
          </div>
          
          <div className="mt-12 flex gap-6">
            <a href="#" className="flex items-center gap-2 text-accent hover:underline uppercase tracking-widest text-xs font-bold">
              <Download size={16} /> Download CV
            </a>
            <a href="#" className="flex items-center gap-2 text-accent hover:underline uppercase tracking-widest text-xs font-bold">
              <Linkedin size={16} /> LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-32 px-6 max-w-7xl mx-auto">
      <SectionLabel english="Say Hello" japanese="こんにちは" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
        <div>
          <h2 className="text-5xl md:text-8xl mb-12">Want to discuss a big idea? Let's Connect.</h2>
          <a href="mailto:hello@tsfstudios.com" className="text-3xl md:text-5xl text-accent hover:underline break-all">
            hello@tsfstudios.com
          </a>
          
          <div className="mt-16 space-y-4">
            <p className="text-muted uppercase tracking-widest text-xs">Follow Me</p>
            <div className="flex gap-8">
              <a href="#" className="text-2xl hover:text-accent transition-colors">LinkedIn</a>
              <a href="#" className="text-2xl hover:text-accent transition-colors">Behance</a>
              <a href="#" className="text-2xl hover:text-accent transition-colors">Instagram</a>
            </div>
          </div>
        </div>

        <form className="space-y-8 bg-bg p-12 border border-border">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-muted">First Name</label>
              <input type="text" className="w-full bg-transparent border-b border-border py-2 focus:border-accent outline-none transition-colors" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-muted">Last Name</label>
              <input type="text" className="w-full bg-transparent border-b border-border py-2 focus:border-accent outline-none transition-colors" />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-muted">Email Address</label>
            <input type="email" className="w-full bg-transparent border-b border-border py-2 focus:border-accent outline-none transition-colors" />
          </div>

          <div className="space-y-4">
            <label className="text-[10px] uppercase tracking-widest text-muted">Service Type</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                'AI Product Dev & Automations', 'Creative Direction', 'Branding',
                'Web Design & Dev', 'Digital Creative', 'Consulting'
              ].map((service) => (
                <label key={service} className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="hidden peer" />
                  <div className="w-5 h-5 border border-border rounded-sm peer-checked:bg-accent peer-checked:border-accent transition-all flex items-center justify-center">
                    <div className="w-2 h-2 bg-bg rounded-full opacity-0 peer-checked:opacity-100" />
                  </div>
                  <span className="text-xs text-muted group-hover:text-ink transition-colors">{service}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest text-muted">Message</label>
            <textarea rows={4} className="w-full bg-transparent border-b border-border py-2 focus:border-accent outline-none transition-colors resize-none" />
          </div>

          <button className="w-full py-6 bg-accent text-bg font-display text-2xl tracking-widest hover:bg-white transition-all duration-500">
            Connect With Me
          </button>
        </form>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-24 px-6 border-t border-border overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <h2 className="text-[20vw] font-display text-border/20 leading-none select-none pointer-events-none mb-12">
          TSK LEGEND
        </h2>
        <div className="w-full flex flex-col md:flex-row justify-between items-center gap-8 text-muted text-[10px] uppercase tracking-widest">
          <p>© 2026 TSK Legend. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
          </div>
          <p>Handcrafted with Passion & AI</p>
        </div>
      </div>
    </footer>
  );
};

const ScrollReveal = ({ children }: { children: React.ReactNode }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
    >
      {children}
    </motion.div>
  );
};

// --- Main App ---

export default function App() {
  const [isIntroComplete, setIsIntroComplete] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  
  // Map scroll to a 0-1 progress for the wipe effect
  // Transition happens between 45% and 55% scroll (faster)
  const wipeProgress = useTransform(scrollYProgress, [0.45, 0.55], [0, 1]);
  const smoothWipe = useSpring(wipeProgress, { stiffness: 80, damping: 25 });
  
  // Sync the scroll of the revealed layer with the main scroll
  const negativeScrollY = useTransform(scrollY, (v) => -v);
  
  // Generate the clip-path polygon for the jagged edge
  const [clipPath, setClipPath] = useState("polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)");
  
  useEffect(() => {
    const unsubscribe = smoothWipe.on("change", (v) => {
      const x = v * 100;
      let polygon = `polygon(0% 0%, ${x}% 0%`;
      
      // More complex, "liquid" jagged points
      for (let i = 2; i <= 98; i += 4) {
        const jitter = (Math.sin(i * 0.2) * 3) + (Math.random() - 0.5) * 6;
        polygon += `, ${x + jitter}% ${i}%`;
      }
      
      polygon += `, ${x}% 100%, 0% 100%)`;
      setClipPath(polygon);
    });
    return () => unsubscribe();
  }, [smoothWipe]);

  return (
    <div className="relative min-h-screen bg-bg text-ink selection:bg-accent selection:text-bg overflow-x-hidden">
      <div className="grain-overlay" />
      
      <AnimatePresence>
        {!isIntroComplete && (
          <IntroLoader onComplete={() => setIsIntroComplete(true)} />
        )}
      </AnimatePresence>

      {/* Base Theme Layer */}
      <div className="relative z-10">
        <Nav isVisible={isIntroComplete} />
        <MainContent isVisible={isIntroComplete} />
      </div>

      {/* Crimson Theme Layer (Revealed via Clip Path) */}
      <motion.div 
        className="theme-crimson fixed inset-0 z-20 pointer-events-none overflow-hidden bg-bg"
        style={{ clipPath }}
      >
        {/* Fixed Background Image for the whole theme */}
        <motion.div 
          animate={{ opacity: [0.3, 0.4, 0.35, 0.4, 0.3] }}
          transition={{ duration: 0.5, repeat: Infinity }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://i.postimg.cc/V6V0MGDr/Darker-Crimson-V2.png" 
            alt="Theme Background" 
            className="w-full h-full object-cover grayscale contrast-150 brightness-110"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <Nav isVisible={isIntroComplete} />
        <motion.div 
          style={{ y: negativeScrollY }}
          className="absolute top-0 left-0 w-full z-10"
        >
          <MainContent 
            isVisible={isIntroComplete} 
            heroImage="https://i.postimg.cc/V6V0MGDr/Darker-Crimson-V2.png" 
          />
        </motion.div>
      </motion.div>

      {/* Glitch Divider Line */}
      <GlitchDivider progress={smoothWipe} />
    </div>
  );
}
