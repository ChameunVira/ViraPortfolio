import { Motion } from '@/components/ui/Motion';
import { Section } from '@/components/ui/Section';
import { Tape } from '../ui/Tape';
import { Code2, Folder, GraduationCap } from 'lucide-react';
import Image from 'next/image';
import illustration from '@/public/images/ViraPromptIllustration.svg';
import { RESUME_URL } from '@/lib/site';

export function ProfessionalSection() {
  return (
    <Section id="professional" title="Professional" note="// what i do">
      <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-center md:gap-8">
        <div>
          <Motion delay={0.1}>
            <p className="max-w-140 font-sans text-body text-ink-soft">
              I'm a third-year{' '}
              <b className="hover:cursor-pointer hover:underline">
                <Code2 className="inline-flex p-0.5 bg-paper border border-gray-200 rounded mr-1.5" /> Computer Science
              </b>{' '}
              student at the{' '}
              <b className="hover:cursor-pointer hover:underline">
                <a href="https://rupp.edu.kh" target="_blank" rel="noopener noreferrer">
                  <span>
                    <GraduationCap className="inline-flex p-0.5 bg-paper border border-gray-200 rounded mr-1.5" />
                  </span>{' '}
                  Royal University of Phnom Penh
                </a>
              </b>{' '}
              and a <b>full-stack</b> developer passionate about building practical software solutions.
            </p>

            <p className="mt-4 max-w-140 font-sans text-body text-ink-soft">
              I enjoy solving real-world problems, designing reliable systems, and creating user-friendly applications.
              I'm continuously learning, improving my engineering skills, and turning ideas into working products.
            </p>

            <a
              href={RESUME_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center text-[16px] gap-2 border-b border-ink pb-1 font-mono text-mono-tag text-ink transition-colors hover:border-pen hover:text-pen focus-visible:text-pen"
            >
              <Folder size={20} /> View résumé
              {/* <span aria-hidden="true" className="ml-2">
                ↗
              </span> */}
            </a>
          </Motion>
        </div>

        <Motion delay={0.2}>
          <figure className="relative bg-paper p-2 shadow-[6px_6px_0_0] shadow-ink/15 sm:p-4">
            <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-1" />
            <Image src={illustration} alt="vira write prompt illustration svg" />
            {/* <DeveloperIllustration /> */}
            <figcaption className="mt-3 border-t border-dashed border-ink/25 pt-3 font-mono text-mono-tag text-ink-soft">
              typing <span className="text-pen">ideas</span> into reality
            </figcaption>
          </figure>
        </Motion>
      </div>
    </Section>
  );
}
