import { useEffect, useState } from 'react';
import { ArrowDown, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import type { PortfolioData } from '../../backend';

interface HeroSectionProps {
  data?: PortfolioData;
}

const VASU_DATA = {
  fullName: 'Vasu Margana',
  subtitle: 'B.Tech (2024–2028) | CSE (AI & ML) | VIT-AP University',
  location: 'Vijayawada, India',
  email: 'vasumargana2028@gmail.com',
  linkedIn: 'https://www.linkedin.com/in/vasu-margana-49265031b/',
  github: 'https://github.com/VasuML07',
};

export default function HeroSection({ data }: HeroSectionProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const email = VASU_DATA.email;

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/assets/generated/hero-bg.dim_1920x1080.png)' }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 hero-bg-overlay" />

      {/* Dot grid */}
      <div className="absolute inset-0 dot-grid opacity-40" />

      {/* Teal glow orb */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, oklch(0.78 0.18 175 / 0.08) 0%, transparent 70%)',
        }}
      />

      {/* Content — fully centered */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 pt-24 pb-16 flex flex-col items-center text-center">
        {/* Badge */}
        <div
          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-6 skill-badge transition-all duration-700 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse-teal" />
          <span className="text-teal">Available for opportunities</span>
        </div>

        {/* Name */}
        <h1
          className={`font-display font-extrabold leading-none mb-4 transition-all duration-700 delay-100 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <span className="block text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-foreground">
            Vasu
          </span>
          <span className="block text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-gradient">
            Margana
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className={`text-base sm:text-lg font-display font-medium text-teal mb-3 transition-all duration-700 delay-200 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {VASU_DATA.subtitle}
        </p>

        {/* Location */}
        <div
          className={`flex items-center justify-center gap-1.5 text-muted-foreground text-sm mb-8 transition-all duration-700 delay-250 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <MapPin size={14} className="text-teal" />
          <span>{VASU_DATA.location}</span>
        </div>

        {/* CTAs */}
        <div
          className={`flex flex-wrap gap-3 justify-center mb-10 transition-all duration-700 delay-400 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-6 py-3 font-display font-semibold text-sm btn-teal rounded-md"
          >
            View Projects
          </a>
          <a
            href={`mailto:${email}`}
            className="px-6 py-3 font-display font-semibold text-sm btn-outline-teal rounded-md"
          >
            Get In Touch
          </a>
        </div>

        {/* Social Links */}
        <div
          className={`flex items-center gap-4 justify-center transition-all duration-700 delay-500 ${
            mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <a
            href={VASU_DATA.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 glass-card rounded-lg text-muted-foreground hover:text-teal hover:border-teal/40 transition-all duration-200"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href={VASU_DATA.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 glass-card rounded-lg text-muted-foreground hover:text-teal hover:border-teal/40 transition-all duration-200"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={`mailto:${email}`}
            className="p-2.5 glass-card rounded-lg text-muted-foreground hover:text-teal hover:border-teal/40 transition-all duration-200"
            aria-label="Email"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToAbout}
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-teal transition-all duration-700 delay-700 ${
          mounted ? 'opacity-100' : 'opacity-0'
        }`}
        aria-label="Scroll down"
      >
        <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
        <ArrowDown size={16} className="animate-bounce" />
      </button>
    </section>
  );
}
