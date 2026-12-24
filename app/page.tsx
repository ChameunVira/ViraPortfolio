import { Metadata } from 'next';
import { ContactSection } from '@/components/sections/ContactSection';
import { Hero } from '@/components/sections/Hero';
import { JourneySection } from '@/components/sections/JourneySection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { ProfessionalSection } from '@/components/sections/ProfessionalSection';
import { StackSection } from '@/components/sections/StackSection';
import { BlogSection } from '@/components/sections/BlogSection';
import { SectionDivider } from '@/components/ui/SketchDivider';
import { ScrollToTopButton } from '@/components/ui/ScrollToTopButton';
import { ActivitySection } from '@/components/sections/ActivitySection';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <SectionDivider />
      <ProjectsSection />
      <SectionDivider />
      <ProfessionalSection />
      <SectionDivider />
      <StackSection />
      <SectionDivider />
      <JourneySection />
      <SectionDivider />
      <BlogSection />
      <SectionDivider />
      <ActivitySection />
      <SectionDivider />
      <ContactSection />
      <ScrollToTopButton />
    </>
  );
}
