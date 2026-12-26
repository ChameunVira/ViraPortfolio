import { Code2, Folder, GraduationCap } from 'lucide-react';
import Image from 'next/image';

import { Motion } from '@/components/ui/Motion';
import { Section } from '@/components/ui/Section';
import illustration from '@/public/images/ViraPromptIllustration.svg';
import { RESUME_URL } from '@/lib/site';
import { Tape } from '../ui/Tape';

const INLINE_ICON_CLASS = 'mr-1.5 inline-block size-5 rounded border border-gray-200 bg-paper p-0.5 align-text-bottom';

export function ProfessionalSection() {
  return (
    <Section id="professional" title="Professional" note="// what i do">
      <div className="grid gap-6 md:grid-cols-[1.05fr_0.95fr] md:items-center md:gap-8">
        <Motion delay={0.1}>
          <div className="max-w-140 space-y-4 font-sans text-body text-ink-soft">
            <p>
              I’m a third-year{' '}
              <span className="font-semibold text-ink">
                <Code2 aria-hidden="true" className={INLINE_ICON_CLASS} />
                Computer Science
              </span>{' '}
              student at the{' '}
              <a
                href="https://rupp.edu.kh"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ink hover:underline"
              >
                <GraduationCap aria-hidden="true" className={INLINE_ICON_CLASS} />
                Royal University of Phnom Penh
              </a>
              , passionate about <span className="font-semibold text-ink">Software Engineering</span> and building
              practical digital solutions. I’m an aspiring{' '}
              <span className="font-semibold text-ink">
                Full
                <span className="px-2">
                  <Image
                    src="/icons/stack-icon.png"
                    alt=""
                    width={20}
                    height={20}
                    aria-hidden="true"
                    className={INLINE_ICON_CLASS}
                  />
                </span>
                Developer
              </span>
              .
            </p>

            <p>
              I like taking a real problem and turning it into software people can use: reliable underneath, simple on
              the surface. I’m still learning, and every project I ship teaches me something new.
            </p>
          </div>

          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 border-b border-ink pb-1 font-mono text-mono-tag text-ink transition-colors hover:border-pen hover:text-pen focus-visible:border-pen focus-visible:text-pen"
          >
            <Folder aria-hidden="true" className="size-4" />
            View résumé
          </a>
        </Motion>

        <Motion delay={0.2}>
          <figure className="relative bg-paper p-2 shadow-[6px_6px_0_0] shadow-ink/15 sm:p-4">
            <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-1" />
            <Image src={illustration} alt="Illustration of Vira typing a prompt at his desk" />
            <figcaption className="mt-3 border-t border-dashed border-ink/25 pt-3 font-mono text-mono-tag text-ink-soft">
              typing <span className="text-pen">ideas</span> into reality
            </figcaption>
          </figure>
        </Motion>
      </div>
    </Section>
  );
}
