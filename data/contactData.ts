import { EmailIcon } from '@/components/icons/EmailIcon';
import { GitHubIcon } from '@/components/icons/GitHubIcon';
import { PhoneIcon } from '@/components/icons/PhoneIcon';
import { TelegramIcon } from '@/components/icons/TelegramIcon';
import { profile } from '@/data/profileData';
import type { ContactChannel } from '@/types';

export const contactChannels: ContactChannel[] = [
  {
    id: 'email',
    label: 'EMAIL',
    value: profile.email,
    href: `mailto:${profile.email}`,
    copyValue: profile.email,
    icon: EmailIcon,
  },
  {
    id: 'telegram',
    label: 'TELEGRAM',
    value: `@${profile.telegramHandle}`,
    href: `https://t.me/${profile.telegramHandle}`,
    external: true,
    copyValue: `@${profile.telegramHandle}`,
    icon: TelegramIcon,
  },
  {
    id: 'github',
    label: 'GITHUB',
    value: `github.com/${profile.githubHandle}`,
    href: profile.githubUrl,
    external: true,
    icon: GitHubIcon,
  },
  {
    id: 'phone',
    label: 'PHONE',
    value: profile.phone,
    href: `tel:${profile.phone.replaceAll(' ', '')}`,
    copyValue: profile.phone,
    icon: PhoneIcon,
  },
];

export const noteTopics = ['Project idea', 'Freelance', 'Say hi'] as const;

export type NoteTopic = (typeof noteTopics)[number];
