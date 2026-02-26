import Navigation from '../components/Navigation';
import HeroSection from '../components/sections/HeroSection';
import AboutSection from '../components/sections/AboutSection';
import SkillsSection from '../components/sections/SkillsSection';
import ExperienceSection from '../components/sections/ExperienceSection';
import ProjectsSection from '../components/sections/ProjectsSection';
import ContactSection from '../components/sections/ContactSection';
import Footer from '../components/Footer';
import { usePortfolioData, useSkills } from '../hooks/useQueries';

export default function Portfolio() {
  const { data: portfolioData, isLoading: isLoadingPortfolio } = usePortfolioData();
  const { data: skills, isLoading: isLoadingSkills } = useSkills();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />

      <main>
        <HeroSection data={portfolioData} />

        <div className="relative">
          <div className="absolute inset-0 pointer-events-none">
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{ background: 'linear-gradient(90deg, transparent, oklch(0.78 0.18 175 / 0.15), transparent)' }}
            />
          </div>

          <AboutSection data={portfolioData} />

          <div
            className="h-px mx-6 lg:mx-auto max-w-6xl"
            style={{ background: 'linear-gradient(90deg, transparent, oklch(1 0 0 / 0.06), transparent)' }}
          />

          <SkillsSection skills={skills} isLoading={isLoadingSkills} />

          <div
            className="h-px mx-6 lg:mx-auto max-w-6xl"
            style={{ background: 'linear-gradient(90deg, transparent, oklch(1 0 0 / 0.06), transparent)' }}
          />

          <ExperienceSection />

          <div
            className="h-px mx-6 lg:mx-auto max-w-6xl"
            style={{ background: 'linear-gradient(90deg, transparent, oklch(1 0 0 / 0.06), transparent)' }}
          />

          <ProjectsSection />

          <div
            className="h-px mx-6 lg:mx-auto max-w-6xl"
            style={{ background: 'linear-gradient(90deg, transparent, oklch(1 0 0 / 0.06), transparent)' }}
          />

          <ContactSection data={portfolioData} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
