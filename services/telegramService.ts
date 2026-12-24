import https from 'node:https';

export interface ContactMessage {
  topic: string;
  name: string;
  replyTo?: string;
  message: string;
}

export class TelegramConfigError extends Error {
  constructor(message = 'Telegram bot is not configured on the server.') {
    super(message);
    this.name = 'TelegramConfigError';
  }
}

export class TelegramDeliveryError extends Error {
  constructor(message: string, public readonly statusCode?: number) {
    super(message);
    this.name = 'TelegramDeliveryError';
  }
}

function escapeHtml(value: string): string {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function postJsonIpv4(url: string, body: unknown): Promise<{ statusCode: number; body: string }> {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify(body);
    const req = https.request(
      url,
      {
        method: 'POST',
        family: 4,
        timeout: 10000,
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(payload),
        },
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on('data', (chunk: Buffer) => chunks.push(chunk));
        res.on('end', () => {
          resolve({
            statusCode: res.statusCode ?? 500,
            body: Buffer.concat(chunks).toString('utf8'),
          });
        });
      },
    );

    req.on('timeout', () => {
      req.destroy(new Error('Request to Telegram timed out'));
    });
    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

function formatContactMessage({ topic, name, replyTo, message }: ContactMessage): string {
  return [
    `<b>New Portfolio Message</b>`,
    `<b>Topic:</b> ${escapeHtml(topic)}`,
    `<b>From:</b> ${escapeHtml(name)}`,
    replyTo ? `<b>Reply to:</b> ${escapeHtml(replyTo)}` : null,
    '',
    escapeHtml(message),
  ]
    .filter((line): line is string => line !== null)
    .join('\n');
}

export const telegramService = {
  async sendContactMessage(contact: ContactMessage): Promise<void> {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      throw new TelegramConfigError();
    }

    let telegramRes: { statusCode: number; body: string };
    try {
      telegramRes = await postJsonIpv4(`https://api.telegram.org/bot${token}/sendMessage`, {
        chat_id: chatId,
        text: formatContactMessage(contact),
        parse_mode: 'HTML',
        disable_web_page_preview: true,
      });
    } catch (error) {
      console.error('Telegram network error:', error);
      throw new TelegramDeliveryError('Network error while reaching Telegram. Please try again.');
    }

    if (telegramRes.statusCode < 200 || telegramRes.statusCode >= 300) {
      console.error('Telegram API error:', telegramRes.statusCode, telegramRes.body);
      throw new TelegramDeliveryError(
        'Could not deliver message to Telegram. Please try again or use a direct link.',
        telegramRes.statusCode,
      );
    }
  },
};
