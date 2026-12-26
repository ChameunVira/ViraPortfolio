import Link from 'next/link';
import { Annotation } from '@/components/ui/Annotation';
import { ChevronRight } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="page-container py-24">
      <Annotation>page torn out of the notebook</Annotation>
      <h1 className="mt-2 font-hand text-hand-hero text-ink">404</h1>
      <p className="mt-4 max-w-136 font-sans text-body text-ink-soft">
        That page doesn&apos;t exist. Head back to the projects and pick another one.
      </p>
      <Link
        href="/#projects"
        className="group mt-6 inline-flex border border-ink bg-ink px-5 py-2.5 font-mono text-mono-tag text-paper"
      >
        Back to projects <ChevronRight className="group-hover:translate-x-2" />
      </Link>
    </section>
  );
}
