'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';

import { useDismissible } from '@/hooks/useDismissible';
import { profile } from '@/data/profileData';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { ThemeToggle } from '@/components/theme/ThemeToggle';

import HEADER_LOGO_LIGHT from '@/public/images/header_logo.svg';
import HEADER_LOGO_DARK from '@/public/images/header_logo_dark.svg';
import { CommandPalette } from './CommandPalette';

interface NavLinkProps {
  link: NavigationLink;
  isActive: boolean;
  onNavigate?: () => void;
}

interface NavigationLink {
  id: string;
  label: string;
  index: string;
  href: string;
}

const NAVIGATION_LINKS: readonly NavigationLink[] = [
  { id: 'projects', label: 'Projects', index: '01', href: '/#projects' },
  { id: 'components', label: 'Components', index: '02', href: '/components' },
  { id: 'journey', label: 'Journey', index: '03', href: '/#journey' },
  { id: 'blog', label: 'Blog', index: '04', href: '/#blog' },
  // { id: 'contact', label: 'Contact', index: '05', href: '/#contact' },
];

const SECTION_IDS = NAVIGATION_LINKS.filter((link) => link.href.startsWith('/#')).map((link) => link.id);
const DESKTOP_MEDIA_QUERY = '(min-width: 768px)';
const LOGO_CLASS_NAME = 'h-6 w-auto object-contain transition-transform group-hover:-rotate-6';

export function SiteHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const headerRef = useRef<HTMLElement>(null);
  const pathname = usePathname();
  const activeSectionId = useActiveSection(SECTION_IDS);
  const { isScrolled, progressBarRef } = useScrollProgress();

  const isLinkActive = (link: NavigationLink) => {
    if (link.href === '/components') {
      return pathname.startsWith('/components');
    }
    return pathname === '/' && activeSectionId === link.id;
  };

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  useDismissible({
    enabled: isMobileMenuOpen,
    ref: headerRef,
    onDismiss: closeMobileMenu,
  });

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const desktopQuery = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsMobileMenuOpen(false);
    };

    desktopQuery.addEventListener('change', handleViewportChange);

    return () => {
      desktopQuery.removeEventListener('change', handleViewportChange);
    };
  }, [isMobileMenuOpen]);

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-40 border-b-2 border-dashed bg-paper/90 backdrop-blur-md transition-[border-color,box-shadow] duration-300 ${
        isScrolled ? 'border-ink/30 shadow-[0_6px_0_-4px] shadow-ink/10' : 'border-ink/15'
      }`}
    >
      {/* Scroll progress, drawn like a red-pen line */}
      <div aria-hidden className="h-1 w-full bg-ink/5">
        <div ref={progressBarRef} className="h-full origin-left scale-x-0 bg-red-500 will-change-transform" />
      </div>

      <div className="page-container flex items-center justify-between gap-4 px-4 py-3 sm:px-8">
        {/* Brand */}
        <Link href="/" className="group flex items-center gap-3" aria-label={`${profile.name} – home`}>
          <Image
            src={HEADER_LOGO_LIGHT}
            alt=""
            width={52}
            height={34}
            unoptimized
            priority
            className={`${LOGO_CLASS_NAME} dark:hidden`}
          />
          <Image
            src={HEADER_LOGO_DARK}
            alt=""
            width={52}
            height={34}
            unoptimized
            priority
            className={`${LOGO_CLASS_NAME} hidden dark:block`}
          />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-4 font-mono text-[15px]">
            {NAVIGATION_LINKS.map((link) => (
              <li key={link.id}>
                <DesktopNavLink link={link} isActive={isLinkActive(link)} />
              </li>
            ))}
          </ul>
        </nav>

        {/* action button  */}
        <div className="flex items-center gap-3">
          <CommandPalette />
          <ThemeToggle />
          {/* Call to action */}
          <Link
            href="/#contact"
            className="hidden items-center gap-1.5 px-3 py-1.5 font-mono text-sm font-medium text-ink transition-colors hover:text-red-600 lg:inline-flex"
          >
            Say hi
            <span aria-hidden="true" className="inline-block origin-[70%_70%] animate-wave">
              👋
            </span>
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            className="flex h-9 w-9 items-center justify-center border-2 border-ink/30 bg-paper transition-colors hover:bg-ink/5 md:hidden"
          >
            {isMobileMenuOpen ? <X className="h-5 w-5 text-ink" /> : <Menu className="h-5 w-5 text-ink" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-navigation"
        inert={!isMobileMenuOpen}
        className={`grid transition-[grid-template-rows] duration-300 ease-out md:hidden ${
          isMobileMenuOpen ? 'grid-rows-[1fr] border-t border-dashed border-ink/20' : 'grid-rows-[0fr]'
        }`}
      >
        <nav aria-label="Mobile" className="overflow-hidden">
          <ul className="flex flex-col gap-1 px-6 py-4 font-mono text-sm">
            {NAVIGATION_LINKS.map((link) => (
              <li key={link.id}>
                <MobileNavLink link={link} isActive={isLinkActive(link)} onNavigate={closeMobileMenu} />
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

function DesktopNavLink({ link, isActive }: NavLinkProps) {
  return (
    <Link
      href={link.href}
      aria-current={isActive ? 'page' : undefined}
      className={`group relative font-medium flex items-center gap-1.5 px-1 py-1 transition-colors ${
        isActive ? 'font-semibold text-ink' : 'text-ink-soft hover:text-ink'
      }`}
    >
      {/* Highlighter swipe behind the active link */}
      <span
        aria-hidden
        className={`absolute inset-x-0 bottom-0.5 -z-10 h-2.5 -rotate-1 bg-amber-300/60 transition-all duration-300 ${
          isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
        }`}
      />

      {/* <span
        className={`text-xs transition-transform ${
          isActive ? '-translate-y-0.5 font-bold text-red-500' : 'text-red-500/70 group-hover:-translate-y-0.5'
        }`}
      >
        {link.index}.
      </span> */}
      <span>{link.label}</span>

      {/* Red-pen underline on hover */}
      <span
        aria-hidden
        className={`absolute -bottom-0.5 left-0 h-0.5 bg-red-500 transition-all duration-300 ${
          isActive ? 'w-0 opacity-0' : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-100'
        }`}
      />
    </Link>
  );
}

function MobileNavLink({ link, isActive, onNavigate }: NavLinkProps) {
  return (
    <Link
      href={link.href}
      onClick={onNavigate}
      aria-current={isActive ? 'page' : undefined}
      className={`flex items-center gap-3 border-l-2 py-2 pl-3 transition-colors ${
        isActive
          ? 'border-red-500 bg-amber-200/40 text-ink'
          : 'border-transparent text-ink-soft hover:border-red-500/50 hover:text-ink'
      }`}
    >
      <span className="text-xs font-bold text-red-500">// {link.index}</span>
      <span className="font-hand text-xl font-bold leading-none">{link.label}</span>
      {isActive && <span className="ml-auto pr-3 text-xs text-red-500">← you are here</span>}
    </Link>
  );
}
