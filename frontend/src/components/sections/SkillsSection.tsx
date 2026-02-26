import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { Skeleton } from '@/components/ui/skeleton';
import type { Skill } from '../../backend';

interface SkillsSectionProps {
  skills?: Skill[];
  isLoading?: boolean;
}

const VASU_SKILLS: Skill[] = [
  { name: 'Python', category: 'Languages' },
  { name: 'Java', category: 'Languages' },
  { name: 'TensorFlow', category: 'ML/AI' },
  { name: 'PyTorch', category: 'ML/AI' },
  { name: 'Scikit-Learn', category: 'ML/AI' },
  { name: 'NumPy', category: 'Data' },
  { name: 'Pandas', category: 'Data' },
  { name: 'Seaborn', category: 'Data' },
  { name: 'Streamlit', category: 'Deployment' },
  { name: 'Git', category: 'Tools' },
];

export default function SkillsSection({ skills, isLoading }: SkillsSectionProps) {
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>();

  const displaySkills = skills && skills.length > 0 ? skills : VASU_SKILLS;

  return (
    <section id="skills" ref={sectionRef} className="py-24 lg:py-32 relative">
      {/* Background */}
      <div
        className="absolute left-0 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, oklch(0.78 0.18 175 / 0.05) 0%, transparent 70%)' }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className={`section-fade-in ${isVisible ? 'visible' : ''} mb-12`}>
          <p className="text-teal text-sm font-medium tracking-widest uppercase mb-3">Technologies</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground">
            Tech <span className="text-gradient-teal">Stack</span>
          </h2>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 gap-4">
            {Array.from({ length: 10 }).map((_, i) => (
              <Skeleton key={i} className="h-20 rounded-xl bg-white/5" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {displaySkills.map((skill, i) => (
              <div
                key={i}
                className={`section-fade-in ${isVisible ? 'visible' : ''} glass-card rounded-xl p-5 flex flex-col gap-1`}
                style={{ transitionDelay: `${i * 0.05}s` }}
              >
                <span className="font-display font-semibold text-foreground text-base">
                  {skill.name}
                </span>
                <span className="text-muted-foreground text-sm">
                  {skill.category}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
