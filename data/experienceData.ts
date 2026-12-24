import { ExperienceItem } from '@/types';
import { Building2, GraduationCap, Hammer } from 'lucide-react';

export const experienceItems: ExperienceItem[] = [
  {
    id: 'personal-projects',
    icon: Hammer,
    category: 'CAREER',
    period: '2024 — Present',
    title: 'Full-Stack & Backend Developer',
    organization: 'Independent Projects',
    summary:
      'Building and deploying full-stack applications to strengthen backend engineering skills and explore career opportunities.',
    details: [
      'vSt4re: E-commerce platform with a Spring Boot backend, Next.js storefront, and Bakong KHQR payment integration.',
      'Camnoi Journal: Bilingual academic publishing platform supporting research submissions, peer review, and publication workflows.',
      'bacii.online: Full-stack web application developed and deployed end to end.',
      'Khmer Social: Social networking application with a posts feed and friend request functionality.',
    ],
  },
  // {
  //   id: 'journal-teaching-assistant',
  //   icon: Building2,
  //   category: 'CAREER',
  //   period: 'Mar 2026 — Present',
  //   title: 'Teaching Assistant & Journal Developer',
  //   organization: 'Royal University of Phnom Penh (RUPP)',
  //   summary: 'Collaborating with Prof. Ouk Khean on an academic journal platform for publishing research papers.',
  //   details: [
  //     'Developing a platform to support academic research submissions and publication workflows.',
  //     'Implementing backend APIs, authentication, and role-based access control.',
  //     'Building a bilingual interface for academic publishing and content management.',
  //   ],
  // },
  {
    id: 'rupp-computer-science',
    icon: GraduationCap,
    category: 'EDUCATION',
    period: 'Jan 2024 — Present',
    title: 'Bachelor of Computer Science',
    refUrl: 'https://rupp.edu.kh',
    organization: 'Royal University of Phnom Penh (RUPP)',
    summary: 'Studying computer science fundamentals and applying them to practical software development projects.',
    details: [
      'Algorithms, data structures, and database systems.',
      'Software engineering and web application development.',
      'Embedded systems and IoT projects using ESP32 and Raspberry Pi.',
    ],
  },
  {
    id: 'instinct-frontend-course',
    icon: GraduationCap,
    category: 'EDUCATION',
    period: '2024 — 2025',
    title: 'Professional Front-End Development',
    refUrl: 'https://instinct.edu.kh',
    organization: 'Instinct Institute',
    summary: 'Completed a short course focused on modern front-end development.',
    details: [
      'Practiced building responsive user interfaces.',
      'Learned modern JavaScript and front-end development workflows.',
    ],
  },
];
