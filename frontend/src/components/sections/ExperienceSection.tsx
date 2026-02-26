import { Briefcase, GraduationCap, Calendar } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export default function ExperienceSection() {
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section id="experience" ref={sectionRef} className="py-24 lg:py-32 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className={`section-fade-in ${isVisible ? 'visible' : ''} mb-16`}>
          <p className="text-teal text-sm font-medium tracking-widest uppercase mb-3">Journey</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground">
            Experience &{' '}
            <span className="text-gradient-teal">Education</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Experience */}
          <div>
            <div className={`section-fade-in ${isVisible ? 'visible' : ''} flex items-center gap-3 mb-8`}>
              <div className="w-8 h-8 rounded-lg bg-teal/10 border border-teal/20 flex items-center justify-center">
                <Briefcase size={14} className="text-teal" />
              </div>
              <h3 className="font-display font-semibold text-foreground text-lg">Experience</h3>
            </div>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-4 top-2 bottom-2 w-px timeline-line" />

              <div className="space-y-6">
                <div
                  className={`section-fade-in ${isVisible ? 'visible' : ''} relative pl-12`}
                  style={{ transitionDelay: '0.1s' }}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-2.5 top-4 w-3 h-3 rounded-full bg-teal border-2 border-background -translate-x-1/2" />

                  <div className="glass-card glass-card-hover rounded-xl p-5">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div>
                        <h4 className="font-display font-semibold text-foreground text-sm">
                          Machine Learning Practitioner
                        </h4>
                      </div>
                      <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
                        <Calendar size={11} />
                        <span>Since December 2024</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Education */}
          <div>
            <div
              className={`section-fade-in ${isVisible ? 'visible' : ''} flex items-center gap-3 mb-8`}
              style={{ transitionDelay: '0.1s' }}
            >
              <div className="w-8 h-8 rounded-lg bg-teal/10 border border-teal/20 flex items-center justify-center">
                <GraduationCap size={14} className="text-teal" />
              </div>
              <h3 className="font-display font-semibold text-foreground text-lg">Education</h3>
            </div>

            <div className="relative">
              <div className="absolute left-4 top-2 bottom-2 w-px timeline-line" />

              <div className="space-y-6">
                <div
                  className={`section-fade-in ${isVisible ? 'visible' : ''} relative pl-12`}
                  style={{ transitionDelay: '0.2s' }}
                >
                  <div className="absolute left-2.5 top-4 w-3 h-3 rounded-full bg-teal border-2 border-background -translate-x-1/2" />

                  <div className="glass-card glass-card-hover rounded-xl p-5">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div>
                        <h4 className="font-display font-semibold text-foreground text-sm">
                          B.Tech — CSE (AI &amp; ML)
                        </h4>
                        <p className="text-teal text-xs font-medium mt-0.5">VIT-AP University</p>
                      </div>
                      <div className="flex items-center gap-1.5 text-muted-foreground text-xs">
                        <Calendar size={11} />
                        <span>2024 – 2028</span>
                      </div>
                    </div>
                    <p className="text-muted-foreground text-xs leading-relaxed">
                      Pursuing a specialization in Artificial Intelligence and Machine Learning at VIT-AP University, Vijayawada.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
