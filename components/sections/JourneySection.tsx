'use client';

import { StaggerMotion, StaggerItem } from '@/components/ui/Motion';
import { experienceItems } from '@/data/experienceData';
import { Section } from '@/components/ui/Section';
import { JourneyItem } from './JourneyItem';

export function JourneySection() {
  return (
    <Section id="journey" title="My journey">
      <StaggerMotion
        className="relative ml-2 space-y-8 border-l-2 border-dashed border-ink pl-7 sm:ml-3 sm:pl-8"
        staggerDelay={0.12}
        threshold={0.05}
      >
        {experienceItems.map((item) => (
          <StaggerItem key={item.id}>
            <JourneyItem item={item} />
          </StaggerItem>
        ))}
      </StaggerMotion>
    </Section>
  );
}
