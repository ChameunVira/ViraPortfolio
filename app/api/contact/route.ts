import { NextResponse } from 'next/server';
import { createRateLimiter, getClientIp, rateLimitHeaders } from '@/lib/rateLimit';
import {
  TelegramConfigError,
  TelegramDeliveryError,
  telegramService,
} from '@/services/telegramService';

export const runtime = 'nodejs';

interface ContactPayload {
  topic?: unknown;
  name?: unknown;
  replyTo?: unknown;
  message?: unknown;
  website?: unknown;
}

const contactRateLimiter = createRateLimiter({
  windowMs: 60_000,
  maxRequests: 5,
});

function asTrimmedString(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

export async function POST(request: Request) {
  const rateLimit = contactRateLimiter.check(getClientIp(request));
  const headers = rateLimitHeaders(rateLimit);

  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: `Too many requests. Please try again in ${rateLimit.retryAfterSeconds}s.` },
      { status: 429, headers },
    );
  }

  let payload: ContactPayload;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return NextResponse.json({ error: 'Invalid request body.' }, { status: 400, headers });
    }
    payload = parsed as ContactPayload;
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400, headers });
  }

  if (typeof payload.website === 'string' && payload.website.trim().length > 0) {
    return NextResponse.json({ ok: true }, { headers });
  }

  const topic = asTrimmedString(payload.topic, 60) || 'General';
  const name = asTrimmedString(payload.name, 100) || 'Anonymous';
  const replyTo = asTrimmedString(payload.replyTo, 120);
  const message = asTrimmedString(payload.message, 2000);

  if (!message) {
    return NextResponse.json(
      { error: 'Please write a short note before sending.' },
      { status: 400, headers },
    );
  }

  try {
    await telegramService.sendContactMessage({ topic, name, replyTo, message });
    return NextResponse.json({ ok: true }, { headers });
  } catch (error) {
    if (error instanceof TelegramConfigError) {
      return NextResponse.json({ error: error.message }, { status: 500, headers });
    }
    if (error instanceof TelegramDeliveryError) {
      return NextResponse.json({ error: error.message }, { status: 502, headers });
    }
    console.error('Unexpected contact error:', error);
    return NextResponse.json(
      { error: 'Could not send message. Please try again.' },
      { status: 500, headers },
    );
  }
}
