import { ContactSection } from '@/components/sections/ContactSection';
import { Hero } from '@/components/sections/Hero';
import { JourneySection } from '@/components/sections/JourneySection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { ProfessionalSection } from '@/components/sections/ProfessionalSection';
import { StackSection } from '@/components/sections/StackSection';
import { BlogSection } from '@/components/sections/BlogSection';
import { SketchDivider } from '@/components/ui/SketchDivider';
import { ScrollToTopButton } from '@/components/ui/ScrollToTopButton';
import { ActivitySection } from '@/components/sections/ActivitySection';
import { Metadata } from 'next';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="page-container">
        <SketchDivider />
      </div>
      <ActivitySection />
      <div className="page-container">
        <SketchDivider />
      </div>
      <ProjectsSection />
      <div className="page-container">
        <SketchDivider />
      </div>
      <ProfessionalSection />
      <div className="page-container">
        <SketchDivider />
      </div>
      <JourneySection />
      <div className="page-container">
        <SketchDivider />
      </div>
      <StackSection />
      <div className="page-container">
        <SketchDivider />
      </div>
      <BlogSection />
      <div className="page-container">
        <SketchDivider />
      </div>
      <ContactSection />
      <ScrollToTopButton />
    </>
  );
}
