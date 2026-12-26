'use client';

import { useState, type FormEvent } from 'react';
import { Loader2, Send } from 'lucide-react';
import { Annotation } from '@/components/ui/Annotation';
import { Tape } from '@/components/ui/Tape';
import { cn } from '@/lib/cn';
import { noteTopics, type NoteTopic } from '@/data/contactData';
import { profile } from '@/data/profileData';

type SubmitStatus = 'idle' | 'sending' | 'sent' | 'error';

const fieldClassName =
  'mt-1 w-full border-b border-dashed border-ink bg-transparent py-1.5 font-sans text-body-sm text-ink placeholder:text-ink-soft/50 focus:border-solid focus:border-pen focus:outline-none';
const labelClassName = 'block font-mono text-mono-tag text-ink-soft';

export function ContactForm() {
  const [selectedTopic, setSelectedTopic] = useState<NoteTopic>('Project idea');
  const [senderName, setSenderName] = useState('');
  const [replyTo, setReplyTo] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!message.trim()) {
      setSubmitStatus('error');
      setErrorMessage('Write a short note first.');
      return;
    }

    setSubmitStatus('sending');
    setErrorMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: selectedTopic,
          name: senderName,
          replyTo,
          message,
          website: honeypot,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as { error?: string };

      if (!response.ok) {
        setSubmitStatus('error');
        setErrorMessage(data.error ?? 'Failed to send. Try again.');
        return;
      }

      setSubmitStatus('sent');
      setMessage('');
    } catch {
      setSubmitStatus('error');
      setErrorMessage('Network error. Try one of the direct links.');
    }
  }

  return (
    <aside aria-label="Quick Telegram postcard" className="relative shadow bg-card p-6 pt-8 lg:rotate-1">
      <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-2" />

      <div className="flex items-baseline justify-between gap-2">
        <Annotation tilt="none">quick note</Annotation>
        <span className="font-mono text-mono-tag text-ink-soft">@{profile.telegramHandle}</span>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-4">
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          aria-hidden="true"
          className="hidden"
        />

        <div role="group" aria-label="Message topic" className="flex flex-wrap gap-2">
          {noteTopics.map((topic) => {
            const isActive = selectedTopic === topic;

            return (
              <button
                key={topic}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedTopic(topic)}
                className={cn(
                  'cursor-pointer border px-2.5 py-1 font-mono text-[0.8rem] transition-colors',
                  isActive
                    ? 'border-ink bg-ink text-paper'
                    : 'border-ink/40 bg-paper text-ink-soft hover:border-ink hover:text-ink',
                )}
              >
                {topic}
              </button>
            );
          })}
        </div>

        <div className="mt-4 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className={labelClassName}>
                NAME
              </label>
              <input
                id="contact-name"
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Your name"
                className={fieldClassName}
              />
            </div>
            <div>
              <label htmlFor="contact-reply" className={labelClassName}>
                REPLY TO
              </label>
              <input
                id="contact-reply"
                type="text"
                value={replyTo}
                onChange={(e) => setReplyTo(e.target.value)}
                placeholder="@handle or email"
                className={fieldClassName}
              />
            </div>
          </div>

          <div>
            <label htmlFor="contact-message" className={labelClassName}>
              MESSAGE <span className="text-rose-500 font-semibold">*</span>
            </label>
            <textarea
              id="contact-message"
              rows={3}
              required
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (submitStatus !== 'idle') setSubmitStatus('idle');
              }}
              placeholder="Write your note..."
              className={cn(fieldClassName, 'resize-none')}
            />
          </div>
        </div>

        {submitStatus === 'error' && errorMessage ? (
          <p role="alert" className="mt-3 font-mono text-mono-tag text-pen">
            {errorMessage}
          </p>
        ) : null}

        {submitStatus === 'sent' ? (
          <p role="status" className="mt-3 font-mono text-mono-tag text-ink">
            ✓ Sent to Telegram.
          </p>
        ) : null}

        <div className="mt-5">
          <button
            type="submit"
            disabled={submitStatus === 'sending'}
            className="inline-flex cursor-pointer items-center gap-2 border border-ink bg-ink px-4 py-2 font-mono text-mono-tag text-paper transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitStatus === 'sending' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Sending...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
                Send
              </>
            )}
          </button>
        </div>
      </form>
    </aside>
  );
}
