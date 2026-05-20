/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  Map, 
  Code, 
  Palette, 
  TrendingUp, 
  HeartPulse, 
  Scale, 
  Settings, 
  Brush, 
  ArrowRight,
  Menu,
  X,
  Facebook,
  Linkedin,
  Github,
  Shield,
  Cpu,
  Database,
  Search,
  Briefcase,
  Stethoscope,
  Activity,
  Beaker,
  GraduationCap,
  HardHat,
  Zap,
  DraftingCompass,
  Gamepad2,
  Lock,
  Network,
  Radio,
  Signal,
  Wifi,
  LifeBuoy,
  Server,
  Terminal,
  Skull,
  FileCheck
} from 'lucide-react';
import { careers } from './data';
import { Career } from './types';
import { RoadmapDetail } from './components/RoadmapDetail';
import { SearchFilters } from './components/SearchFilters';

// --- Navbar Component ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Roadmaps', href: '#categories' },
    { name: 'How It Works', href: '#how-it-works' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-brand-dark/80 backdrop-blur-lg border-b border-white/5 py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-8 h-8 bg-brand-amber rounded flex items-center justify-center text-brand-dark font-bold shadow-[0_0_15px_rgba(245,166,35,0.4)]">P</div>
          <span className="text-xl font-display font-bold tracking-tight">PATHFINDER</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-white/70 hover:text-brand-amber transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-brand-dark border-t border-white/10 p-6 md:hidden flex flex-col gap-4 shadow-xl"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-lg font-medium py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const NodeMotif = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30 select-none">
      <svg className="w-full h-full" viewBox="0 0 1000 1000" fill="none">
        <motion.path
          d="M100,500 L300,300 L600,400 L900,200"
          stroke="url(#amber-grad)"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, repeat: Infinity, repeatType: 'reverse' }}
        />
        <motion.path
          d="M200,800 L400,600 L700,700 L800,400"
          stroke="url(#amber-grad)"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 4, delay: 1, repeat: Infinity, repeatType: 'reverse' }}
        />
        <defs>
          <linearGradient id="amber-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F5A623" stopOpacity="0" />
            <stop offset="50%" stopColor="#F5A623" stopOpacity="1" />
            <stop offset="100%" stopColor="#F5A623" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[
          { x: 100, y: 500 }, { x: 300, y: 300 }, { x: 600, y: 400 }, { x: 900, y: 200 },
          { x: 200, y: 800 }, { x: 400, y: 600 }, { x: 700, y: 700 }, { x: 800, y: 400 },
          { x: 500, y: 100 }, { x: 850, y: 850 }
        ].map((node, i) => (
          <motion.circle
            key={i}
            cx={node.x}
            cy={node.y}
            r={4}
            fill="#F5A623"
            initial={{ opacity: 0.2, scale: 0.8 }}
            animate={{ 
              opacity: [0.2, 1, 0.2], 
              scale: [0.8, 1.2, 0.8],
              y: node.y + (Math.random() * 20 - 10)
            }}
            transition={{ duration: 2 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 2 }}
          />
        ))}
      </svg>
    </div>
  );
};

const iconMap: Record<string, any> = { Shield, Code, Palette, Cpu, Database, TrendingUp, HeartPulse, Scale, Settings, Brush, Briefcase, Stethoscope, Activity, Beaker, GraduationCap, HardHat, Zap, DraftingCompass, Gamepad2, Lock, Network, Radio, Signal, Wifi, LifeBuoy, Server, Terminal, Skull, FileCheck };

const CareerCategoryCard = ({ career, onSelect }: { career: Career, onSelect: (id: string) => void, key?: string }) => {
  const Icon = iconMap[career.icon] || Code;
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      onClick={() => onSelect(career.id)}
      className="group relative glass-card p-8 rounded-[32px] overflow-hidden cursor-pointer"
    >
      <div className="relative z-10">
        <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-6 text-brand-amber transition-colors group-hover:bg-brand-amber/20">
          <Icon size={28} />
        </div>
        <h3 className="text-2xl font-bold mb-1 font-display">{career.title}</h3>
        <p className="text-brand-amber text-xs font-bold uppercase tracking-widest mb-4">{career.count} ROADMAPS</p>
        <p className="text-white/40 text-sm leading-relaxed mb-6 line-clamp-2">
          {career.description}
        </p>
      </div>
      <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-brand-amber/5 rounded-full blur-3xl group-hover:bg-brand-amber/20 transition-all" />
    </motion.div>
  );
};

const TimelineItem = ({ step, title, description, isLast = false }: { step: string, title: string, description: string, isLast?: boolean }) => {
  return (
    <div className="flex gap-10 relative">
      <div className="flex flex-col items-center">
        <div className="w-14 h-14 rounded-full border-2 border-brand-amber flex items-center justify-center bg-brand-dark text-brand-amber font-bold text-xl z-10 shrink-0 amber-glow">
          {step}
        </div>
        {!isLast && <div className="w-0.5 h-full bg-gradient-to-b from-brand-amber/50 to-transparent my-2" />}
      </div>
      <div className="pb-16 pt-2">
        <h3 className="text-2xl font-bold mb-4 font-display">{title}</h3>
        <p className="text-white/50 text-lg max-w-md leading-relaxed">{description}</p>
      </div>
    </div>
  );
};

export default function App() {
  const [selectedCareerId, setSelectedCareerId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const filteredCareers = careers.filter(career => {
    const matchesSearch = career.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || career.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const selectedCareer = careers.find(c => c.id === selectedCareerId) || null;

  return (
    <div className="min-h-screen bg-brand-dark text-white selection:bg-brand-amber/30 selection:text-brand-amber">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 md:pt-60 md:pb-40 overflow-hidden min-h-[95vh] flex flex-col justify-center">
        <NodeMotif />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-amber/10 border border-brand-amber/20 text-brand-amber text-[10px] font-bold tracking-[0.2em] uppercase mb-10">
              <span className="w-2 h-2 rounded-full bg-brand-amber animate-pulse" />
              Accelerate your destiny
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-extrabold leading-[0.9] mb-10 tracking-tighter">
              YOUR CAREER.<br/>
              <span className="text-brand-amber amber-text-glow">MAPPED.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-white/40 mb-14 max-w-2xl font-medium leading-relaxed">
              Navigate high-growth industries with curated, logic-first roadmaps. Built by experts, followed by the ambitious.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6">
              <button 
                onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })}
                className="group px-10 py-5 rounded-2xl bg-brand-amber text-brand-dark font-bold text-xl hover:scale-105 active:scale-95 transition-all shadow-[0_10px_40px_rgba(245,166,35,0.3)] flex items-center justify-center gap-3"
              >
                Start Exploring <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-10 py-5 rounded-2xl border border-white/10 font-bold text-xl hover:bg-white/5 hover:border-white/20 transition-all"
              >
                The Platform Thesis
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Search & Filters */}
      <SearchFilters 
        searchQuery={searchQuery} 
        setSearchQuery={setSearchQuery} 
        categoryFilter={categoryFilter} 
        setCategoryFilter={setCategoryFilter} 
      />

      {/* Career Categories */}
      <section id="categories" className="py-24 md:py-40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 tracking-tight">Active Tracks.</h2>
              <p className="text-white/30 text-xl font-medium leading-relaxed">Specialized career modules designed to bypass the noise and focus on mastery.</p>
            </div>
            <div className="text-brand-amber font-display font-bold text-xl flex items-center gap-3">
              <span className="text-brand-amber/30">{filteredCareers.length} Found</span>
            </div>
          </div>

          {filteredCareers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredCareers.map((career) => (
                <CareerCategoryCard 
                  key={career.id} 
                  career={career} 
                  onSelect={setSelectedCareerId}
                />
              ))}
            </div>
          ) : (
            <div className="py-40 text-center bg-white/5 border border-dashed border-white/10 rounded-[40px]">
               <Search size={64} className="mx-auto mb-8 text-white/10" />
               <h3 className="text-3xl font-display font-bold mb-4">No results for "{searchQuery}"</h3>
               <p className="text-white/40 text-lg">Try searching for broad domains like "Tech" or "Security".</p>
            </div>
          )}
        </div>
      </section>

      {/* Mindset Shifts / Paradigms Section */}
      <section className="py-24 md:py-40 bg-brand-dark relative overflow-hidden">
        {/* Ambient background glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-brand-amber/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-amber/10 border border-brand-amber/20 text-brand-amber text-[10px] font-bold tracking-[0.2em] uppercase mb-6">
              Paradigm Protocol
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 tracking-tight">Mindset Blueprints.</h2>
            <p className="text-white/40 text-lg md:text-xl font-medium leading-relaxed">
              Intellectual levers engineered to shatter conventional, linear thinking patterns and unlock asymmetric professional equity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                quote: "You do not rise to the level of your goals. You fall to the level of your systems.",
                author: "James Clear",
                label: "SYSTEMS-FIRST",
                metric: "01"
              },
              {
                quote: "Everything around you that you call life was made up by people that were no smarter than you. You can change it, you can influence it, you can build your own things.",
                author: "Steve Jobs",
                label: "AGENCY",
                metric: "02"
              },
              {
                quote: "If you want to be exceptional, you must build unique combinations of skills that make your competition irrelevant.",
                author: "Naval Ravikant",
                label: "ASYMMETRY",
                metric: "03"
              },
              {
                quote: "The major barrier to rapid skill mastery is emotional, not intellectual. Difficult subjects are only hard until they are modularized.",
                author: "Pathfinder Thesis",
                label: "MODULARITY",
                metric: "04"
              },
              {
                quote: "If you don’t design your own career roadmap, you will default into someone else's. And guess what they have planned for you? Not much.",
                author: "Jim Rohn",
                label: "AUTONOMY",
                metric: "05"
              },
              {
                quote: "Knowledge is not power. The curation and rigorous application of structured knowledge is the only genuine leverage.",
                author: "Systems Thinking",
                label: "LEVERAGE",
                metric: "06"
              }
            ].map((q, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -8, scale: 1.01 }}
                className="group relative glass-card p-10 rounded-[32px] overflow-hidden border border-white/5 bg-white/[0.02] flex flex-col justify-between min-h-[320px] transition-all duration-300 hover:border-brand-amber/30"
              >
                {/* Visual Accent */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-amber/0 via-brand-amber/10 to-brand-amber/0 group-hover:via-brand-amber/50 transition-all duration-500" />
                
                {/* Header info */}
                <div className="flex justify-between items-start mb-8">
                  <span className="text-[10px] font-mono font-black tracking-[0.3em] text-white/30 group-hover:text-brand-amber transition-colors">
                    {q.label}
                  </span>
                  <span className="text-[11px] font-mono text-white/20">
                    {q.metric}
                  </span>
                </div>

                {/* Body Quote */}
                <div className="relative mb-8 flex-grow">
                  {/* Big styled double quotation symbol in background */}
                  <span className="absolute -top-6 -left-4 text-7xl font-serif text-white/[0.03] select-none pointer-events-none group-hover:text-brand-amber/[0.07] transition-all duration-500">“</span>
                  <p className="text-white/80 font-display text-lg font-medium leading-relaxed relative z-10 italic group-hover:text-white transition-colors">
                    "{q.quote}"
                  </p>
                </div>

                {/* Footer Author */}
                <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                  <span className="font-mono text-xs text-white/40 tracking-wider">
                    — {q.author}
                  </span>
                  
                  {/* Small decorative pulsing node symbol */}
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-amber/20 group-hover:bg-brand-amber group-hover:scale-125 transition-all duration-300" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 md:py-40 bg-black/40 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-32">
          <div>
            <div className="sticky top-40">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-10 tracking-tight">Architected Logic.</h2>
              <p className="text-white/40 text-xl font-medium mb-16 leading-relaxed">Information is free, but structure is scarce. We provide the scaffolding for sustainable professional growth.</p>
              
              <div className="relative group overflow-hidden rounded-[40px] aspect-square bg-gradient-to-br from-brand-amber/20 to-transparent p-1">
                <div className="w-full h-full bg-brand-dark rounded-[40px] flex items-center justify-center p-16 overflow-hidden">
                  <div className="relative w-full h-full flex flex-col items-center justify-center gap-8">
                    <motion.div 
                      animate={{ rotate: 360 }} 
                      transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                      className="absolute inset-0 border-2 border-dashed border-white/5 rounded-full" 
                    />
                    <Map size={120} className="text-brand-amber opacity-10" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-40 h-40 bg-brand-amber/5 rounded-full blur-[80px] animate-pulse" />
                    </div>
                    <div className="text-center z-10">
                      <div className="text-xs font-bold uppercase tracking-[0.4em] text-brand-amber mb-2">Algorithm</div>
                      <div className="text-3xl font-display font-bold">Curated Node-Graph</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-24 space-y-12">
            <TimelineItem 
              step="01" 
              title="Baseline Assessment" 
              description="Identify your current competency level. Don't start from zero if you have existing equity."
            />
            <TimelineItem 
              step="02" 
              title="Sequential Mastery" 
              description="Progress through logical modules. Each node is a prerequisite for the next stage of specialization."
            />
            <TimelineItem 
              step="03" 
              title="Skill Verification" 
              description="Build a proof-of-work portfolio as you progress. Our ledger verifies your roadmap completion for employers."
              isLast
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 border-t border-white/5 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-6 font-display">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-32">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-10">
                <div className="w-10 h-10 bg-brand-amber rounded-xl flex items-center justify-center text-brand-dark font-bold text-xl shadow-[0_0_20px_rgba(245,166,35,0.4)]">P</div>
                <span className="text-2xl font-bold tracking-tighter uppercase italic">PATHFINDER</span>
              </div>
              <p className="text-white/30 text-lg max-w-sm mb-10 leading-relaxed font-sans">
                Professional growth is an engineering problem. We provide the blueprints. No noise, just precise progression.
              </p>
              <p className="text-white/30 text-xs font-bold uppercase tracking-[0.2em] mb-4">By: Phath Sopheakmeangkuol</p>
              <div className="flex gap-4">
                <a href="https://www.facebook.com/share/1ax53HPPuX/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-2xl border border-white/5 flex items-center justify-center text-white/30 hover:text-brand-amber hover:border-brand-amber transition-all"><Facebook size={20} /></a>
                <a href="https://www.linkedin.com/in/phath-sopheakmeangkuol-97058b3ab?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-2xl border border-white/5 flex items-center justify-center text-white/30 hover:text-brand-amber hover:border-brand-amber transition-all"><Linkedin size={20} /></a>
                <a href="https://github.com/phathsopheakmeangkuol2007-netizen" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-2xl border border-white/5 flex items-center justify-center text-white/30 hover:text-brand-amber hover:border-brand-amber transition-all"><Github size={20} /></a>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-20">
              <div className="space-y-8">
                <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20">Learning</h4>
                <ul className="space-y-6 text-lg font-bold text-white/40">
                  <li><a href="#" className="hover:text-white transition-colors">Tech Tracks</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Design Lab</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Strategy</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Enterprise</a></li>
                </ul>
              </div>
              <div className="space-y-8">
                <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20">Company</h4>
                <ul className="space-y-6 text-lg font-bold text-white/40">
                  <li><a href="#" className="hover:text-white transition-colors">The Thesis</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Leadership</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Support</a></li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center py-10 border-t border-white/5 gap-8">
            <p className="text-white/20 text-xs font-bold uppercase tracking-[0.2em] font-sans">© 2026 PATHFINDER SYSTEMS INC. PRECISE GROWTH.</p>
            <p className="text-brand-amber/60 text-xs font-medium tracking-wide">
              This website is completely free to use. No account required. No personal data is collected.
            </p>
          </div>
        </div>
      </footer>

      {/* Modals & Overlays */}
      <RoadmapDetail 
        career={selectedCareer}
        onClose={() => setSelectedCareerId(null)}
      />
    </div>
  );
}
