import { Project, ProjectFilter } from '@/types';

export const projects: Project[] = [
  {
    slug: 'vpos',
    index: 1,
    title: 'vPOS',
    thumbnail: '/projects/project-thumbnail/v-pos-thumbnail.jpg',
    githubUrl: 'https://github.com/ChamreunVira/vPOS-system',
    tagline: 'A point-of-sale system for managing sales, inventory, and daily business operations.',
    summary:
      'A Laravel-based POS system featuring product management, sales processing, inventory tracking, customer management, and expense monitoring.',
    idea: [
      'vPOS is a point-of-sale system designed to simplify daily business operations by bringing product management, sales, inventory, and expense tracking into one platform.',
      'The system provides product and category management, SKU generation, customer management, and inventory tracking. It also supports stock movements to help monitor changes in product quantities.',
      'The sales workflow allows users to manage transactions, calculate totals, apply discounts, and generate sales records. The dashboard provides an overview of business activities and sales performance.',
    ],
    keyFlows: [
      'Administrators manage products, categories, and product images.',
      'Staff process sales transactions and manage customer information.',
      'The system tracks inventory levels and records stock movements.',
      'Administrators monitor expenses and review sales performance through dashboard analytics.',
    ],
    techStackIds: ['laravel', 'php', 'sqlite'],
    accentColor: '#6366f1',
    heroVariant: 'dashboard',
    gallery: [
      { src: '/projects/v-pos-admin.jpg', caption: 'POS dashboard' },
      { src: '/projects/v-pos-product-management.jpg', caption: 'Product management' },
      { src: '/projects/v-pos-sale-transaction.jpg', caption: 'Sales and transactions' },
    ],
  },
  {
    slug: 'est4re',
    index: 2,
    title: 'eSt4re',
    thumbnail: '/projects/project-thumbnail/estore-thumbnail.jpg',
    tagline: 'A full-stack e-commerce platform with inventory and QR payment integration.',
    liveUrl: 'https://est4re.vercel.app',
    githubUrl: 'https://github.com/ChamreunVira/mini-ecommerce-web',
    summary:
      'A Laravel and Next.js e-commerce platform with product management, inventory tracking, order processing, and digital payments.',
    idea: [
      'eSt4re provides an online shopping experience where customers can browse products, manage their shopping carts, place orders, and complete payments through QR-based payment integration.',
      'The Laravel backend manages products, categories, customers, inventory, and orders, with PostgreSQL for data storage. Laravel Sanctum handles API authentication, while role-based access control separates customer and administrator permissions.',
      'The platform integrates ABA PayWay Dynamic QR payments and supports order processing, stock management, and invoice generation to simplify daily e-commerce operations.',
    ],
    keyFlows: [
      'Customers browse products, manage their cart, and place orders.',
      'Customers complete payments through QR-based payment integration.',
      'Administrators manage products, categories, customers, inventory, and orders.',
      'The system processes orders, updates stock, and generates invoices.',
    ],
    techStackIds: ['laravel', 'php', 'postgresql', 'sanctum', 'next-js', 'typescript', 'tailwind', 'khqr'],
    accentColor: '#e1232e',
    heroVariant: 'storefront',
    gallery: [
      { src: '/projects/estore-infront.jpg', caption: 'Online storefront' },
      { src: '/projects/estore-profile.jpg', caption: 'Profile' },
      { src: '/projects/estore-product-management.jpg', caption: 'Product management' },
      { src: '/projects/estore-order-management.jpg', caption: 'Order management' },
    ],
  },
  {
    slug: 'vst4re',
    index: 3,
    title: 'vSt4re',
    githubUrl: 'https://github.com/ChamreunVira/ecommerce-web',
    thumbnail: '/projects/project-thumbnail/v-st4re-thumbnail.jpg',
    tagline: 'An e-commerce platform featuring Bakong KHQR payments.',
    liveUrl: 'https://vst4re.vercel.app',
    summary:
      'A Spring Boot and Next.js store with order management, inventory control, and QR payments verified through secure webhooks.',
    idea: [
      'vSt4re is an online shopping platform built around Cambodia’s QR payment experience. Customers can browse products, add items to their cart, and pay by scanning a Bakong KHQR code.',
      'The Spring Boot backend handles product, inventory, customer, shipping, promotion, and order management. Order processing uses database transactions to maintain stock consistency, while payment webhooks use HMAC verification and idempotency to prevent duplicate processing.',
      'The Next.js frontend uses JWT authentication and middleware for role-based navigation, while Spring Security enforces access control on the backend.',
    ],
    keyFlows: [
      'Customers browse products, add items to their cart, and check out using KHQR.',
      'Payment webhooks verify transactions and automatically update order status.',
      'Administrators manage products, banners, inventory, and customer orders.',
    ],
    techStackIds: ['spring-boot', 'java', 'mongodb', 'khqr', 'jwt', 'next-js', 'typescript', 'tailwind'],
    accentColor: '#e1232e',
    heroVariant: 'storefront',
    gallery: [
      { src: '/projects/vstore-khqr-checkout.jpg', caption: 'KHQR checkout' },
      { src: '/projects/estore-admin.jpg', caption: 'Admin dashboard' },
      { src: '/projects/estore-shopping-mobile.jpg', caption: 'Shopping on mobile' },
      { src: '/projects/estore-shipping-mobile.jpg', caption: 'Shipping on mobile' },
    ],
  },
  {
    slug: 'journal',
    index: 4,
    title: 'Journal',
    thumbnail: '/projects/project-thumbnail/journal-thumbnail.jpg',
    tagline: 'A bilingual academic journal platform for student research.',
    liveUrl: 'https://journal-academic.vercel.app',
    summary:
      'A university journal platform that supports research submissions, editorial reviews, and published academic issues in Khmer and English.',
    idea: [
      'Journal provides a centralized platform for university research, allowing students to submit academic papers and follow their publication progress instead of managing submissions through separate emails and messages.',
      'The platform uses Next.js with bilingual routing through next-intl and an Express.js API connected to MongoDB. Redux Toolkit manages application data, while role-based permissions separate administrators, editors, and students.',
      'The editorial workflow supports paper submissions, review processes, revision requests, acceptance, and publication. Editors can organize accepted research into academic issues for readers to explore.',
    ],
    keyFlows: [
      'Students register, submit research papers, and track their submission status.',
      'Editors review submissions, request revisions, and manage publication decisions.',
      'Administrators manage users, roles, categories, and journal issues.',
      'Readers browse published issues and explore academic articles in Khmer and English.',
    ],
    techStackIds: ['next-js', 'typescript', 'redux-toolkit', 'tailwind', 'express', 'mongodb', 'i18n'],
    accentColor: '#1c1b19',
    heroVariant: 'journal',
    gallery: [
      { src: '/projects/journal-01.jpg', caption: 'Current issue' },
      { src: '/projects/journal-02.jpg', caption: 'Editor dashboard' },
      { src: '/projects/journal-03.jpg', caption: 'Reading on mobile' },
    ],
  },
  {
    slug: 'khmer-social',
    index: 5,
    title: 'Khmer Social',
    thumbnail: '/projects/project-thumbnail/khmer-social-thumbnail.jpg',
    tagline: 'A social networking platform for sharing posts and connecting with friends.',
    liveUrl: 'http://khmer-social.vercel.app',
    githubUrl: 'https://github.com/ChamreunVira/khmer-social-api',
    summary:
      'A Spring Boot and React social network featuring user profiles, posts, interactions, and friend relationship management.',
    idea: [
      'Khmer Social is a social networking application designed to let users connect with others, share updates, and interact through a familiar social media experience.',
      'The Spring Boot backend provides REST APIs for user profiles, posts, comments, likes, shares, and friend relationships. The friend system supports sending, accepting, rejecting, and removing friend requests.',
      'The React frontend uses TypeScript and shared application context to manage authenticated user information and notifications, providing immediate feedback when users interact with the platform.',
    ],
    keyFlows: [
      'Users create profiles, publish posts, and browse the social feed.',
      'Users interact with posts through comments, likes, and shares.',
      'Users send friend requests and accept or reject incoming requests.',
      'Users manage their friends list and remove existing connections.',
    ],
    techStackIds: ['spring-boot', 'java', 'react', 'typescript', 'vite', 'tailwind'],
    accentColor: '#149eca',
    heroVariant: 'feed',
    gallery: [
      { src: '/projects/social-01.jpg', caption: 'Posts feed' },
      { src: '/projects/social-03.jpg', caption: 'Friend requests' },
      { src: '/projects/social-04.jpg', caption: 'Mobile feed' },
    ],
  },
  {
    slug: 'bacii',
    index: 6,
    title: 'bacii',
    thumbnail: '/projects/project-thumbnail/bacii-thumbnail.jpg',
    tagline: 'A BAC II calculator designed to help Cambodian students calculate exam results.',
    githubUrl: 'https://github.com/ChamreunVira/bacii-grade-calculate',
    liveUrl: 'https://bacii.online',
    summary:
      'A responsive calculator that simplifies BAC II score calculations using examination grading criteria and saves calculation history for students. The platform has demonstrated strong organic reach, achieving 2.5K clicks from Google Search in 28 days on August 13, 2026, and is currently tracking toward 3K clicks with 110 clicks[cite: 1].',
    idea: [
      'bacii.online was created to help Cambodian students calculate and check their BAC II examination results more easily. Instead of calculating subject scores manually, students can enter their results and get their calculated scores through a simple interface.',
      'The application provides structured input forms, score calculation logic, and validation to help students enter their subject results and understand their examination scores.',
      'To make it more convenient, calculation history is saved using browser Local Storage, allowing students to revisit previous calculations without needing an account. The responsive interface also supports both desktop and mobile devices.',
    ],
    keyFlows: [
      'Students enter their subject scores into the calculator.',
      'The application validates inputs and calculates examination results based on grading criteria.',
      'Students review their calculated scores and save their calculation history.',
      'Students revisit previous calculations from their browser.',
    ],
    techStackIds: ['react-js', 'typescript', 'tailwind'],
    accentColor: '#336791',
    heroVariant: 'dashboard',
    gallery: [
      { src: '/projects/bacii-01.jpg', caption: 'Score calculator' },
      { src: '/projects/bacii-02.jpg', caption: 'Calculation results' },
      { src: '/projects/bacii-05.jpg', caption: 'Mobile layout' },
    ],
  },
];

export const projectFilters: ProjectFilter[] = [
  { id: 'all', label: 'All' },
  {
    id: 'laravel',
    label: 'Laravel',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg',
  },
  {
    id: 'express',
    label: 'Express.js',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
  },
  {
    id: 'spring-boot',
    label: 'Spring Boot',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg',
  },
  {
    id: 'next-js',
    label: 'Next.js',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
  },
  { id: 'react', label: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
