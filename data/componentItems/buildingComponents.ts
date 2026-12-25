import { COMPONENT_TECH_ICONS } from '../componentTechIcons';
import type { PortfolioComponentItem } from '../componentTypes';

export const buildingComponents: PortfolioComponentItem[] = [
  {
    slug: 'dual-currency-input',
    index: '02',
    title: 'Dual Currency Input',
    brandTag: 'USD ⇄ KHR',
    subtitle:
      'Bilingual USD & Khmer Riel amount input with live rate conversion, quick-amount chips, and POS keypad ergonomics.',
    category: 'input',
    status: 'building',
    sourceProject: 'vPOS',
    techStack: [COMPONENT_TECH_ICONS.core, COMPONENT_TECH_ICONS.react, COMPONENT_TECH_ICONS.tailwind],
    version: '0.1.0-alpha',
    highlights: [
      'Converts cleanly between USD decimals and rounded KHR multiples (e.g. 100 ៛ steps).',
      'Uses Intl.NumberFormat for locale-aware display without mutating raw numeric state.',
      'Designed for cashier POS screens and checkout tender inputs.',
    ],
    installCommands: {
      pnpm: 'pnpm add @qrkit/currency-input # coming soon',
      npm: 'npm install @qrkit/currency-input # coming soon',
      bun: 'bun add @qrkit/currency-input # coming soon',
    },
    snippets: [
      {
        id: 'react',
        label: 'Planned API',
        filename: 'CashierTender.tsx',
        code: `import { CurrencyInput } from '@qrkit/currency-input';

export function CashierTender() {
  return (
    <CurrencyInput
      value={12.5}
      currency="USD"
      exchangeRate={4050}
      presets={[5, 10, 20, 50]}
      onChange={(next) => console.log(next)}
    />
  );
}`,
      },
    ],
    props: [
      { name: 'value', type: 'number', description: 'Controlled numeric amount in the active currency.' },
      { name: 'currency', type: "'USD' | 'KHR'", defaultValue: "'USD'", description: 'Active input currency.' },
      { name: 'exchangeRate', type: 'number', defaultValue: '4050', description: 'Conversion rate used for secondary preview.' },
      { name: 'presets', type: 'number[]', description: 'Optional quick-tap amount chips.' },
    ],
    events: [
      { name: 'onChange', description: 'Emits normalized numeric value and active currency.' },
      { name: 'onCurrencyToggle', description: 'Fires when switching between USD and KHR.' },
    ],
    cssSnippet: `.currency-input-field {
  font-variant-numeric: tabular-nums;
}`,
    accessibility: [
      'Uses inputMode="decimal" for USD and inputMode="numeric" for KHR.',
      'Secondary converted value is linked via aria-describedby.',
    ],
  },
  {
    slug: 'webhook-order-stepper',
    index: '03',
    title: 'Webhook Order Stepper',
    brandTag: 'Pay Flow',
    subtitle:
      'Compact payment verification timeline tracking order creation, KHQR scan, and HMAC-verified webhook confirmation.',
    category: 'feedback',
    status: 'building',
    sourceProject: 'vSt4re',
    techStack: [
      COMPONENT_TECH_ICONS.core,
      COMPONENT_TECH_ICONS.react,
      COMPONENT_TECH_ICONS.nextjs,
      COMPONENT_TECH_ICONS.tailwind,
    ],
    version: '0.1.0-alpha',
    highlights: [
      'Models real asynchronous payment settlement instead of optimistic fake success.',
      'Cleanly handles pending, polling, webhook-verified, and idempotent retry states.',
      'Extracted directly from the vSt4re & eSt4re order confirmation flow.',
    ],
    installCommands: {
      pnpm: 'pnpm add @qrkit/order-stepper # coming soon',
      npm: 'npm install @qrkit/order-stepper # coming soon',
      bun: 'bun add @qrkit/order-stepper # coming soon',
    },
    snippets: [
      {
        id: 'react',
        label: 'Planned API',
        filename: 'OrderProgress.tsx',
        code: `import { OrderStepper } from '@qrkit/order-stepper';

export function OrderProgress({ stage }: { stage: 'created' | 'scanned' | 'verified' }) {
  return <OrderStepper currentStage={stage} referenceId="ORD-2026-0194" />;
}`,
      },
    ],
    props: [
      { name: 'currentStage', type: "'created' | 'scanned' | 'verified' | 'failed'", description: 'Current settlement milestone.' },
      { name: 'referenceId', type: 'string', description: 'Optional order or transaction reference shown inline.' },
    ],
    events: [{ name: 'onRetry', description: 'Optional callback offered when verification times out.' }],
    cssSnippet: `.order-stepper {
  --step-active: #0ea5e9;
  --step-done: #10b981;
}`,
    accessibility: [
      'Renders an ordered list (<ol>) with aria-current="step" on the active stage.',
      'Settlement transitions announce politely via a status region.',
    ],
  },
  {
    slug: 'bacii-grade-card',
    index: '04',
    title: 'BAC II Grade Breakdown',
    brandTag: 'Edu UI',
    subtitle:
      'Compact score summary card showing weighted exam totals, letter grade badge (A–F), and subject progress bars.',
    category: 'layout',
    status: 'building',
    sourceProject: 'bacii.online',
    techStack: [COMPONENT_TECH_ICONS.core, COMPONENT_TECH_ICONS.react, COMPONENT_TECH_ICONS.tailwind],
    version: '0.1.0-alpha',
    highlights: [
      'Displays total points, percentile/grade threshold, and per-subject contribution at a glance.',
      'Zero external charting library — pure semantic HTML & responsive flex bars.',
      'Built from the result breakdown view used by thousands of students on bacii.online.',
    ],
    installCommands: {
      pnpm: 'pnpm add @qrkit/grade-card # coming soon',
      npm: 'npm install @qrkit/grade-card # coming soon',
      bun: 'bun add @qrkit/grade-card # coming soon',
    },
    snippets: [
      {
        id: 'react',
        label: 'Planned API',
        filename: 'ExamSummary.tsx',
        code: `import { GradeBreakdownCard } from '@qrkit/grade-card';

export function ExamSummary() {
  return (
    <GradeBreakdownCard
      stream="science"
      totalScore={468}
      maxScore={500}
      grade="A"
    />
  );
}`,
      },
    ],
    props: [
      { name: 'stream', type: "'science' | 'social'", description: 'Selects Cambodian BAC II grading stream.' },
      { name: 'totalScore', type: 'number', description: 'Calculated total points.' },
      { name: 'grade', type: "'A' | 'B' | 'C' | 'D' | 'E' | 'F'", description: 'Overall exam letter grade.' },
    ],
    events: [{ name: 'onSelectSubject', description: 'Triggered when a student inspects a subject bar.' }],
    cssSnippet: `.grade-badge {
  font-variant-numeric: tabular-nums;
}`,
    accessibility: ['Each subject bar exposes role="progressbar" with aria-valuenow and aria-valuemax.'],
  },
];
