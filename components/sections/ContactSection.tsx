'use client';

import { useEffect, useState } from 'react';
import { Motion, StaggerMotion, StaggerItem } from '@/components/ui/Motion';
import { Section } from '@/components/ui/Section';
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard';
import { contactChannels } from '@/data/contactData';
import { profile } from '@/data/profileData';
import { ContactChannelCard } from './ContactChannelCard';
import { ContactForm } from './ContactForm';

export function ContactSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { status, copy } = useCopyToClipboard();

  useEffect(() => {
    if (status === 'idle') setCopiedId(null);
  }, [status]);

  async function handleCopy(id: string, text: string) {
    const ok = await copy(text);
    if (ok) setCopiedId(id);
  }

  return (
    <Section id="contact" title="Say hi" note={`// ${profile.location} · UTC+7`}>
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <StaggerMotion className="grid gap-4 sm:grid-cols-2" staggerDelay={0.08}>
          {contactChannels.map((channel) => (
            <StaggerItem key={channel.id}>
              <ContactChannelCard
                channel={channel}
                isCopied={copiedId === channel.id}
                onCopy={handleCopy}
              />
            </StaggerItem>
          ))}
        </StaggerMotion>

        <Motion from="right" delay={0.15}>
          <ContactForm />
        </Motion>
      </div>
    </Section>
  );
}
