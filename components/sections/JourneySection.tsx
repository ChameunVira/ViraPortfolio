'use client';

import { useState } from 'react';
import { ArrowUpRight, Briefcase, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/cn';
import { Motion, StaggerMotion, StaggerItem } from '@/components/ui/Motion';
import { experienceItems } from '@/data/experienceData';
import { SectionHeading } from '../ui/SectionHeading';
import { JourneyItem } from './JourneyItem';

export function JourneySection() {
  return (
    <section id="journey" aria-labelledby="journey-title" className="page-container py-24">
      <Motion>
        <SectionHeading id="journey-title" title="My journey" />
      </Motion>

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
    </section>
  );
}
