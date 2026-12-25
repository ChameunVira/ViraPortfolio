import { COMPONENT_TECH_ICONS } from '../componentTechIcons';
import type { PortfolioComponentItem } from '../componentTypes';

export const qrkitKhqrComponent: PortfolioComponentItem = {
  slug: 'qrkit-khqr',
  index: '01',
  title: 'QRKit — KHQR Card',
  brandTag: 'KHQR',
  subtitle:
    'Framework-agnostic QR payment card with official 20:29 KHQR proportions, live countdown, status pills, and checkout modal.',
  category: 'payment',
  status: 'ready',
  sourceProject: 'vSt4re / eSt4re',
  techStack: [
    COMPONENT_TECH_ICONS.core,
    COMPONENT_TECH_ICONS.react,
    COMPONENT_TECH_ICONS.nextjs,
    COMPONENT_TECH_ICONS.vue,
  ],
  version: '0.1.0',
  highlights: [
    'Preserves the official 20:29 KHQR card proportions, red corner fold, and vector logo.',
    'Shared @qrkit/core handles SVG/Canvas QR generation, Intl.NumberFormat (USD/KHR), and expiration math.',
    'Supports both a ready-made <QRPaymentCheckout /> modal and composable <QRPayment.* /> primitives.',
    'Countdown stays decoupled from payment status so the backend remains authoritative.',
  ],
  installCommands: {
    pnpm: 'pnpm add @qrkit/react @qrkit/styles',
    npm: 'npm install @qrkit/react @qrkit/styles',
    bun: 'bun add @qrkit/react @qrkit/styles',
  },
  snippets: [
    {
      id: 'react',
      label: 'React / Next.js',
      filename: 'CheckoutModal.tsx',
      code: `import '@qrkit/styles';
import { QRPaymentCheckout } from '@qrkit/react';

export function CheckoutModal({ qrString, expiresAt, status, onClose }) {
  return (
    <QRPaymentCheckout
      value={qrString}
      merchantName="CHAMREUN VIRA"
      amount={0.1}
      currency="USD"
      status={status}
      expiresAt={expiresAt}
      onExpire={() => console.log('Verify payment status with backend')}
      onClose={onClose}
    />
  );
}`,
    },
    {
      id: 'vue',
      label: 'Vue 3',
      filename: 'CheckoutModal.vue',
      code: `<script setup lang="ts">
import '@qrkit/styles';
import { QRPaymentCheckout } from '@qrkit/vue';

defineProps<{
  qrString: string;
  expiresAt: number;
  status: 'pending' | 'processing' | 'paid' | 'expired' | 'failed' | 'cancelled';
}>();
</script>

<template>
  <QRPaymentCheckout
    :value="qrString"
    merchant-name="CHAMREUN VIRA"
    :amount="0.1"
    currency="USD"
    :status="status"
    :expires-at="expiresAt"
    closable
    @expire="() => console.log('Verify payment status with backend')"
  />
</template>`,
    },
    {
      id: 'core',
      label: 'Core Only',
      filename: 'qr-utils.ts',
      code: `import { generateQRSvg, formatAmount, calculateRemaining, formatRemaining } from '@qrkit/core';

const svg = await generateQRSvg(qrString, { size: 240, errorCorrectionLevel: 'H' });
const label = formatAmount(25, 'USD');
const khrLabel = formatAmount(10000, 'KHR');
const clock = formatRemaining(calculateRemaining(expiresAt));`,
    },
  ],
  props: [
    {
      name: 'value',
      type: 'string',
      description: 'Raw EMVCo / KHQR payload string returned by your backend.',
    },
    {
      name: 'merchantName',
      type: 'string',
      description: 'Display name shown above the payment amount.',
    },
    {
      name: 'amount',
      type: 'number',
      description: 'Optional amount. Leave undefined for static open-amount QR codes.',
    },
    {
      name: 'currency',
      type: "'USD' | 'KHR'",
      defaultValue: "'USD'",
      description: 'Formats the amount via Intl.NumberFormat and drives the center badge symbol.',
    },
    {
      name: 'status',
      type: "'pending' | 'processing' | 'paid' | 'expired' | 'failed' | 'cancelled'",
      defaultValue: "'pending'",
      description: 'Authoritative payment state supplied by your application or backend.',
    },
    {
      name: 'theme',
      type: "'khqr' | 'light' | 'dark' | 'minimal' | 'custom'",
      defaultValue: "'khqr'",
      description: 'Applies a built-in visual theme or lets you override CSS variables.',
    },
    {
      name: 'expiresAt',
      type: 'number | string | Date',
      description: 'Unix ms timestamp, ISO 8601 string, or Date for the countdown timer.',
    },
  ],
  events: [
    {
      name: 'onExpire / @expire',
      description: 'Fires at most once when a valid countdown hits 00:00. Does not mutate status.',
    },
    {
      name: 'onClose / @close',
      description: 'Invoked when the optional close button is clicked in the checkout modal.',
    },
  ],
  cssSnippet: `[data-qrkit-theme="custom"] {
  --qrkit-header-bg: #1c1b19;
  --qrkit-header-fg: #f8f6f0;
  --qrkit-divider: 1px dashed #a3a095;
  --qrkit-radius: 1rem;
}`,
  accessibility: [
    'QR wrapper exposes role="img" with a descriptive aria-label.',
    'Payment status badge uses role="status" and aria-live="polite".',
    'Countdown uses role="timer" and renders "--:--" cleanly for invalid dates.',
    'QR code stays dark-on-white even in dark mode so mobile banking scanners read it reliably.',
  ],
};
