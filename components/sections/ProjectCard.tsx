import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, Globe } from 'lucide-react';

import { Tape } from '@/components/ui/Tape';
import { Project } from '@/types';
import { getTechSkills } from '@/data/techSkillData';

interface ProjectCardProps {
  project: Project;
}

const githubImg = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg';

export function ProjectCard({ project }: ProjectCardProps) {
  const techStack = getTechSkills(project.techStackIds);
  const projectHref = `/projects/${project.slug}`;
  const hasExternalLinks = Boolean(project.githubUrl || project.liveUrl);

  return (
    <article className="group relative flex h-full flex-col justify-between shadow bg-card transition-all duration-200 hover:-translate-y-1">
      <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-1" />
      <Link href={projectHref} aria-label={`View ${project.title} details`} className="block">
        <div className="relative aspect-video overflow-hidden bg-paper">
          <Image
            src={project.thumbnail}
            alt={`${project.title} preview`}
            width={800}
            height={450}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </Link>
      <div className="p-3 md:p-4">
        <div className="pt-4">
          <h3 className="font-hand text-2xl font-bold tracking-wide text-red-600">{project.title}</h3>

          <p className="mt-2 line-clamp-2 font-sans text-body-sm leading-relaxed text-ink">
            {project.tagline || project.summary}
          </p>

          <ul aria-label={`${project.title} technology stack`} className="mt-3 flex items-center -space-x-0.5">
            {techStack.map((tech) => (
              <li
                key={tech.id}
                title={tech.name}
                className="relative flex h-4.5 w-4.5 items-center justify-center rounded-full bg-white/50 dark:bg-white p-0.5 ring-1 ring-white transition-transform hover:z-10 hover:-translate-y-0.5"
              >
                <img src={tech.icon} alt={tech.name} loading="lazy" className="h-full w-full object-contain" />
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-dashed border-ink/30 pt-3">
          <Link
            href={projectHref}
            className="inline-flex items-center gap-1.5 bg-ink px-3 py-1.5 font-mono text-mono-tag text-paper transition-transform hover:-translate-y-0.5"
          >
            details
            <ChevronRight size={16} aria-hidden="true" className="hover:translate-x-2" />
          </Link>

          {hasExternalLinks ? (
            <div className="inline-flex items-center gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} source code on GitHub`}
                  className="transition-transform hover:scale-110"
                >
                  <img
                    src={githubImg}
                    alt="github"
                    className="h-5 w-5 dark:bg-white dark:rounded-full object-contain"
                  />
                </a>
              )}
              {project.liveUrl && (
                <div className="relative">
                  <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} live site`}
                    className="text-ink-soft transition-transform hover:scale-110 hover:text-ink"
                  >
                    <Globe size={20} />
                  </a>
                </div>
              )}
            </div>
          ) : (
            <span className="font-mono text-[11px] text-ink-soft/60">private release</span>
          )}
        </div>
      </div>
    </article>
  );
}
