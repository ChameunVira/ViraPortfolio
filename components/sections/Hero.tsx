import { ArrowDown } from 'lucide-react';
import { Annotation } from '@/components/ui/Annotation';
import { Tape } from '@/components/ui/Tape';
import { profile } from '@/data/profileData';
import RocketIcon from '../icons/RocketIcon';
import Image from 'next/image';
import { OpenToWorkRibbon } from '../OpenToWorkBanner';
import { LinkedInIcon } from '../icons/LinkedInIcon';
import { TelegramIcon } from '../icons/TelegramIcon';
import { EmailIcon } from '../icons/EmailIcon';

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="page-container grid gap-12 py-24 md:grid-cols-[3fr_2fr] md:items-center"
    >
      <div>
        <Annotation className="mb-2">hi there, i&apos;m</Annotation>
        <h1 id="hero-title" className="font-hand text-hand-hero text-ink">
          {profile.name}
        </h1>
        <p className="mt-4 font-mono text-base text-ink-soft">{profile.role}</p>
        <p className="mt-6 max-w-136 font-sans text-body text-ink-soft">
          {profile.intro} Based in {profile.location} 📍
        </p>
        <div className="mt-12 flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 border border-ink bg-ink px-5 py-2.5 font-mono text-mono-tag text-paper transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
          >
            Projects
            <ArrowDown className="size-5 animate-bounce" aria-hidden="true" />
          </a>
          <a
            href="/images/ChamreunVira_Software_Developer_Intern.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-white bg-linear-to-br from-purple-600 to-indigo-500 px-5 py-2.5 font-mono text-mono-tag transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5"
          >
            <RocketIcon className="rotate-30 size-5 fill-white" />
            Hire Me
          </a>
        </div>

        {/* social contacts */}
        <nav aria-label="Social contacts" className="mt-12 flex items-center gap-3">
          <a
            href={`https://t.me/${profile.telegramHandle}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Telegram"
            title="Telegram"
            className="flex h-10 w-10 items-center justify-center text-[#229ED9] transition-transform hover:-translate-y-0.5 focus-visible:text-[#229ED9]"
          >
            <TelegramIcon className="w-7 h-7" />
          </a>
          <a
            href={profile.linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="flex h-10 w-10 items-center justify-center text-[#0A66C2] transition-transform hover:-translate-y-0.5 focus-visible:text-[#0A66C2]"
          >
            <LinkedInIcon className="w-7 h-7" />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            title="Email"
            className="flex h-10 w-10 items-center justify-center text-[#d93025] transition-transform hover:-translate-y-0.5 focus-visible:text-[#d93025]"
          >
            <EmailIcon className="w-7 h-7" />
          </a>
        </nav>
      </div>

      <div className="space-y-10">
        <figure className="relative mx-auto max-w-md rotate-1">
          <Tape className="-top-3 left-1/2 z-10 -translate-x-1/2 -rotate-2" />
          <div className="relative overflow-hidden shadow-[6px_6px_0_0] shadow-ink/15">
            <Image
              src={profile.photo.src}
              alt={profile.photo.alt}
              width={profile.photo.width}
              height={profile.photo.height}
              preload
              fetchPriority="high"
              sizes="(min-width: 768px) 28rem, 90vw"
              className="block h-auto w-full"
            />
            {profile.isOpenToWork && <OpenToWorkRibbon />}
            {profile.isOpenToWork && <span className="sr-only">Open to work</span>}
          </div>
          <figcaption className="mt-3 font-hand text-hand-note text-pen">{profile.photo.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
