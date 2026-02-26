import { ExternalLink, Github } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

const PROJECTS = [
  {
    title: 'NutriCalciPro',
    liveUrl: 'https://nutricalcipro.streamlit.app/',
    githubUrl: 'https://github.com/VasuML07/NutriCalciPro',
  },
  {
    title: 'NeuralNetworkFromScratch',
    liveUrl: null,
    githubUrl: 'https://github.com/VasuML07/NeuralNetworkfromscratch',
  },
  {
    title: 'ZeroMemory',
    liveUrl: 'https://zeromemory-mcupmffc8s3jjkkaphyjni.streamlit.app/',
    githubUrl: 'https://github.com/VasuML07/ZeroMemory',
  },
  {
    title: 'FakePrediction',
    liveUrl: 'https://fakeprediction-a8wpvpp3uifhwxeduehaev.streamlit.app/',
    githubUrl: 'https://github.com/VasuML07/fakeprediction',
  },
  {
    title: 'Text-to-Image',
    liveUrl: 'https://text-to-image-ksiwqntr2tbn5onze55tox.streamlit.app/',
    githubUrl: 'https://github.com/VasuML07/text-to-image',
  },
] as const;

export default function ProjectsSection() {
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <section id="projects" ref={sectionRef} className="py-24 lg:py-32 relative">
      <div
        className="absolute right-0 bottom-0 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, oklch(0.78 0.18 175 / 0.04) 0%, transparent 70%)' }}
      />

      <div className="max-w-6xl mx-auto px-6">
        <div className={`section-fade-in ${isVisible ? 'visible' : ''} mb-16`}>
          <p className="text-teal text-sm font-medium tracking-widest uppercase mb-3">Portfolio</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground">
            Featured <span className="text-gradient-teal">Projects</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <div
              key={project.title}
              className={`section-fade-in ${isVisible ? 'visible' : ''} glass-card glass-card-hover rounded-xl p-6 flex flex-col group`}
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <h3 className="font-display font-semibold text-foreground text-base mb-5 group-hover:text-teal transition-colors">
                {project.title}
              </h3>

              <div className="flex flex-wrap gap-2 mt-auto">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold btn-teal"
                  >
                    <ExternalLink size={12} />
                    Live
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold btn-outline-teal"
                >
                  <Github size={12} />
                  GitHub
                </a>
              </div>
            </div>
          ))}
        </div>

        <div
          className={`section-fade-in ${isVisible ? 'visible' : ''} mt-12 text-center`}
          style={{ transitionDelay: '0.4s' }}
        >
          <a
            href="https://github.com/VasuML07"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3 btn-outline-teal rounded-md font-display font-semibold text-sm"
          >
            <Github size={16} />
            View All on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
