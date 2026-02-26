import { Code2, Brain, Zap } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import type { PortfolioData } from '../../backend';

interface AboutSectionProps {
  data?: PortfolioData;
}

const highlights = [
  { icon: Brain, label: 'ML & AI', desc: 'Deep learning, NLP, computer vision' },
  { icon: Code2, label: 'Full Stack', desc: 'Python, React, TypeScript' },
  { icon: Zap, label: 'Data Science', desc: 'Analytics, visualization, insights' },
];

export default function AboutSection({ data: _data }: AboutSectionProps) {
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section id="about" ref={sectionRef} className="py-24 lg:py-32 relative">
      {/* Background accent */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, oklch(0.78 0.18 175 / 0.04) 0%, transparent 70%)' }}
      />

      <div className="max-w-4xl mx-auto px-6">
        {/* Section header */}
        <div className={`section-fade-in ${isVisible ? 'visible' : ''} mb-16`}>
          <p className="text-teal text-sm font-medium tracking-widest uppercase mb-3">About Me</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground">
            Crafting Intelligence,{' '}
            <span className="text-gradient-teal">One Model at a Time</span>
          </h2>
        </div>

        {/* Text content — full width single column */}
        <div
          className={`section-fade-in ${isVisible ? 'visible' : ''}`}
          style={{ transitionDelay: '0.1s' }}
        >
          <div className="space-y-5 text-muted-foreground leading-relaxed mb-8">
            <p className="text-base sm:text-lg">
              I'm a passionate <span className="text-foreground font-medium">Machine Learning Engineer</span> and{' '}
              <span className="text-foreground font-medium">Data Scientist</span> with a strong foundation in building
              intelligent systems that solve real-world problems.
            </p>
            <p className="text-base sm:text-lg">
              My expertise spans across <span className="text-teal font-medium">deep learning</span>,{' '}
              <span className="text-teal font-medium">natural language processing</span>, and{' '}
              <span className="text-teal font-medium">computer vision</span>. I love transforming raw data into
              actionable insights and deploying scalable ML pipelines.
            </p>
            <p className="text-base sm:text-lg">
              When I'm not training models, I contribute to open-source projects and explore the latest advancements
              in AI research. I believe in writing clean, maintainable code and building systems that scale.
            </p>
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {highlights.map(({ icon: Icon, label, desc }) => (
              <div key={label} className="glass-card glass-card-hover rounded-xl p-4">
                <div className="w-9 h-9 rounded-lg bg-teal/10 border border-teal/20 flex items-center justify-center mb-3">
                  <Icon size={16} className="text-teal" />
                </div>
                <p className="font-display font-semibold text-foreground text-sm mb-1">{label}</p>
                <p className="text-muted-foreground text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
