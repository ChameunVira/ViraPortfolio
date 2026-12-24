import type { ReactNode } from 'react';
import { Motion } from '@/components/ui/Motion';
import { SectionHeading } from '@/components/ui/SectionHeading';

interface SectionProps {
  id: string;
  title: string;
  note?: string;
  children: ReactNode;
}

/** Standard home-page section with consistent spacing and animated heading. */
export function Section({ id, title, note, children }: SectionProps) {
  const headingId = `${id}-title`;

  return (
    <section id={id} aria-labelledby={headingId} className="page-container py-24">
      <Motion>
        <SectionHeading id={headingId} title={title} note={note} />
      </Motion>
      {children}
    </section>
  );
}
