import { Mail, Linkedin, Github, MapPin, Send, ArrowRight } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import type { PortfolioData } from '../../backend';

interface ContactSectionProps {
  data?: PortfolioData;
}

const VASU_CONTACT = {
  email: 'vasumargana2028@gmail.com',
  linkedIn: 'https://www.linkedin.com/in/vasu-margana-49265031b/',
  github: 'https://github.com/VasuML07',
  location: 'Vijayawada, AP',
};

export default function ContactSection({ data }: ContactSectionProps) {
  const { ref: sectionRef, isVisible } = useScrollAnimation<HTMLElement>();

  const email = VASU_CONTACT.email;
  const location = VASU_CONTACT.location;
  const linkedIn = VASU_CONTACT.linkedIn;
  const github = VASU_CONTACT.github;

  const contactLinks = [
    {
      icon: Mail,
      label: 'Email',
      value: email,
      href: `mailto:${email}`,
      description: 'Drop me a message anytime',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'vasu-margana-49265031b',
      href: linkedIn,
      description: 'Connect professionally',
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'VasuML07',
      href: github,
      description: 'Check out my code',
    },
  ];

  return (
    <section id="contact" ref={sectionRef} className="py-24 lg:py-32 relative">
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 40% at 50% 100%, oklch(0.78 0.18 175 / 0.06) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className={`section-fade-in ${isVisible ? 'visible' : ''} mb-16 text-center`}>
          <p className="text-teal text-sm font-medium tracking-widest uppercase mb-3">Get In Touch</p>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-foreground mb-4">
            Let's <span className="text-gradient-teal">Work Together</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Contact info */}
          <div
            className={`section-fade-in ${isVisible ? 'visible' : ''} space-y-4`}
            style={{ transitionDelay: '0.1s' }}
          >
            {contactLinks.map(({ icon: Icon, label, value, href, description }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                className="flex items-center gap-4 glass-card glass-card-hover rounded-xl p-5 group"
              >
                <div className="w-12 h-12 rounded-xl bg-teal/10 border border-teal/20 flex items-center justify-center flex-shrink-0 group-hover:bg-teal/20 transition-colors">
                  <Icon size={20} className="text-teal" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground mb-0.5">{description}</p>
                  <p className="font-display font-semibold text-foreground text-sm truncate group-hover:text-teal transition-colors">
                    {value}
                  </p>
                </div>
                <ArrowRight size={16} className="text-muted-foreground group-hover:text-teal group-hover:translate-x-1 transition-all flex-shrink-0" />
              </a>
            ))}

            {/* Location */}
            <div className="flex items-center gap-3 px-5 py-3">
              <MapPin size={16} className="text-teal flex-shrink-0" />
              <span className="text-muted-foreground text-sm">{location}</span>
            </div>
          </div>

          {/* CTA card */}
          <div
            className={`section-fade-in ${isVisible ? 'visible' : ''}`}
            style={{ transitionDelay: '0.2s' }}
          >
            <div className="glass-card rounded-2xl p-8 relative overflow-hidden">
              {/* Decorative glow */}
              <div
                className="absolute top-0 right-0 w-48 h-48 rounded-full pointer-events-none"
                style={{
                  background: 'radial-gradient(circle, oklch(0.78 0.18 175 / 0.1) 0%, transparent 70%)',
                  transform: 'translate(30%, -30%)',
                }}
              />

              <div className="relative z-10">
                <div className="w-12 h-12 rounded-xl bg-teal/10 border border-teal/20 flex items-center justify-center mb-6">
                  <Send size={20} className="text-teal" />
                </div>

                <h3 className="font-display font-bold text-foreground text-xl mb-3">
                  Ready to start a project?
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  Whether you need an ML model, data pipeline, or a full-stack AI application — I'm here to help bring your ideas to life.
                </p>

                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2.5 px-6 py-3 btn-teal rounded-md font-display font-semibold text-sm w-full justify-center"
                >
                  <Mail size={16} />
                  Send Me an Email
                </a>

                <div className="mt-4 flex items-center gap-3">
                  <a
                    href={github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 btn-outline-teal rounded-md text-sm font-medium"
                  >
                    <Github size={15} />
                    GitHub
                  </a>
                  <a
                    href={linkedIn}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 btn-outline-teal rounded-md text-sm font-medium"
                  >
                    <Linkedin size={15} />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
