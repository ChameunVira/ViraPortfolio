'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Annotation } from '@/components/ui/Annotation';

interface SectionHeadingProps {
  id: string;
  title: string;
  note?: string;
}

export function SectionHeading({ id, title, note }: SectionHeadingProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="mb-8 flex flex-wrap items-end gap-x-5 gap-y-1">
      <div>
        <h2 id={id} className="font-hand text-hand-heading text-ink">
          {title}
        </h2>

        {/* Red-pen underline that draws itself when scrolled into view */}
        <svg
          aria-hidden="true"
          viewBox="0 0 200 12"
          preserveAspectRatio="none"
          className="mt-0.5 block h-3 w-[min(15rem,60%)] text-pen"
        >
          <motion.path
            d="M2 8 Q40 0 80 7 T198 5"
            fill="none"
            stroke="currentColor"
            strokeWidth={3}
            strokeLinecap="round"
            initial={{ pathLength: shouldReduceMotion ? 1 : 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15, ease: 'easeOut' }}
          />
        </svg>
      </div>

      {note ? <Annotation className="pb-2">{note}</Annotation> : null}
    </div>
  );
}
