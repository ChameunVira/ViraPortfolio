import type { Metadata, Viewport } from 'next';
import { Caveat, Inter, JetBrains_Mono } from 'next/font/google';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { profile } from '@/data/profileData';
import './globals.css';

const caveat = Caveat({ subsets: ['latin'], variable: '--font-caveat', display: 'swap' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const jetBrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains-mono', display: 'swap' });

const siteUrl = 'https://chamreunvira.me';
const profileImage = '/images/ChamreunVira_Profile.png';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: 'Chamreun Vira - Software Developer Portfolio',
    template: '%s | Chamreun Vira',
  },
  applicationName: 'Chamreun Vira Portfolio',
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  publisher: profile.name,
  description:
    'Explore Chamreun Vira’s developer portfolio, projects, and experience in backend development, Java, Spring Boot, Node.js, Express.js, REST APIs, and databases in Cambodia.',

  openGraph: {
    title: 'Chamreun Vira - Software Developer Portfolio',
    description:
      'Discover my software development projects, backend engineering skills, and experience building web applications and REST APIs.',
    url: '/',
    siteName: 'Chamreun Vira Portfolio',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: profileImage,
        alt: 'Chamreun Vira, backend developer in Phnom Penh',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Chamreun Vira | Backend Developer Portfolio',
    description: 'Backend development projects, technical skills, and software engineering experience.',
    images: [profileImage],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  verification: {
    google: 'nFDGQyiyBE-ZajWVj8nMkBqpBBW93WCtLZJI32PeYWM',
  },
};

export const viewport: Viewport = {
  themeColor: '#f8f6f0',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const telegramHandle = profile.telegramHandle.replace(/^@/, '');

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${siteUrl}/#person`,
    name: profile.name,
    url: siteUrl,
    image: `${siteUrl}${profileImage}`,
    jobTitle: profile.role,
    description: profile.intro,
    email: `mailto:${profile.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Phnom Penh',
      addressCountry: 'KH',
    },
    sameAs: [`https://t.me/${telegramHandle}`, profile.githubUrl, profile.linkedInUrl].filter(Boolean),
    knowsAbout: profile.desk,
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: 'Chamreun Vira Portfolio',
    url: siteUrl,
    description: metadata.description,
    author: { '@id': `${siteUrl}/#person` },
  };

  return (
    <html
      lang="en"
      className={`${caveat.variable} ${inter.variable} ${jetBrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          id="theme-init"
          dangerouslySetInnerHTML={{
            __html: `try { const saved = localStorage.getItem('portfolio-theme') || 'light'; const dark = saved === 'dark' || (saved === 'system' && matchMedia('(prefers-color-scheme: dark)').matches); document.documentElement.dataset.theme = dark ? 'dark' : 'light'; } catch {}`,
          }}
        />
        <script
          id="person-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          id="website-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="bg-grid-paper font-sans text-ink antialiased">
        <ThemeProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:font-mono focus:text-paper"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main id="main">{children}</main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
