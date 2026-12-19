import { TechCategory, TechSkill } from '@/types';

export const techSkills: TechSkill[] = [
  {
    id: 'java',
    name: 'Java',
    category: 'Backend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',
    brandColor: '#ea2d2e',
  },
  {
    id: 'spring-boot',
    name: 'Spring Boot',
    category: 'Backend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg',
    brandColor: '#4f9a2b',
  },
  {
    id: 'php',
    name: 'PHP',
    category: 'Backend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg',
    brandColor: '#777bb4',
  },
  {
    id: 'laravel',
    name: 'Laravel',
    category: 'Backend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg',
    brandColor: '#ff2d20',
  },
  {
    id: 'node',
    name: 'Node.js',
    category: 'Backend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
    brandColor: '#5fa04e',
  },
  {
    id: 'express',
    name: 'Express',
    category: 'Backend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg',
    brandColor: '#5fa04e',
  },
  {
    id: 'jwt',
    name: 'JWT Auth',
    category: 'Backend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/json/json-original.svg',
    brandColor: '#d63aff',
  },

  // Data
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'Data',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
    brandColor: '#336791',
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'Data',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
    brandColor: '#47a248',
  },

  // Frontend
  {
    id: 'html',
    name: 'HTML',
    category: 'Frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
    brandColor: '#e34f26',
  },
  {
    id: 'dart',
    name: 'Dart',
    category: 'Frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg',
    brandColor: '#0175c2',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'Frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
    brandColor: '#3178c6',
  },
  {
    id: 'react',
    name: 'React',
    category: 'Frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    brandColor: '#149eca',
  },
  {
    id: 'next-js',
    name: 'Next.js',
    category: 'Frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
    brandColor: '#000000',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'Frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
    brandColor: '#06b6d4',
  },
  {
    id: 'redux-toolkit',
    name: 'Redux Toolkit',
    category: 'Frontend',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg',
    brandColor: '#764abc',
  },

  // Cloud & DevOps
  {
    id: 'docker',
    name: 'Docker',
    category: 'Cloud & DevOps',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
    brandColor: '#2496ed',
  },
  {
    id: 'aws-ec2',
    name: 'AWS EC2',
    category: 'Cloud & DevOps',
    icon: '/icons/aws-ec2.svg',
    brandColor: '#ff9900',
  },
  {
    id: 'aws-s3',
    name: 'AWS S3',
    category: 'Cloud & DevOps',
    icon: '/icons/aws-s3.svg',
    brandColor: '#569a31',
  },
  {
    id: 'ci-cd',
    name: 'CI/CD',
    category: 'Cloud & DevOps',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/githubactions/githubactions-original.svg',
    brandColor: '#2088ff',
  },

  // Tools
  {
    id: 'git',
    name: 'Git',
    category: 'Tools',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
    brandColor: '#f05032',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Tools',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
    brandColor: '#181717',
  },
  {
    id: 'postman',
    name: 'Postman',
    category: 'Tools',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg',
    brandColor: '#ff6c37',
  },

  // Hardware
  {
    id: 'esp32',
    name: 'ESP32',
    category: 'Hardware',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/arduino/arduino-original.svg',
    brandColor: '#e7352c',
  },
  {
    id: 'raspberry-pi',
    name: 'Raspberry Pi',
    category: 'Hardware',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/raspberrypi/raspberrypi-original.svg',
    brandColor: '#c51a4a',
  },
];

export function getTechSkills(techIds: string[]): TechSkill[] {
  return techIds
    .map((techId) => techSkills.find((skill) => skill.id === techId))
    .filter((skill): skill is TechSkill => skill !== undefined);
}

export const techCategories: TechCategory[] = ['Backend', 'Frontend', 'Data', 'Cloud & DevOps', 'Tools', 'Hardware'];
