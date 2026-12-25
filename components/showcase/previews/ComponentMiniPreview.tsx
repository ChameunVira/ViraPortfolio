import { CurrencyInputMiniPreview } from './CurrencyInputMiniPreview';
import { GradeCardMiniPreview } from './GradeCardMiniPreview';
import { KHQRMiniPreview } from './KHQRMiniPreview';
import { OrderStepperMiniPreview } from './OrderStepperMiniPreview';

export function ComponentMiniPreview({ slug }: { slug: string }) {
  switch (slug) {
    case 'qrkit-khqr':
      return <KHQRMiniPreview />;
    case 'dual-currency-input':
      return <CurrencyInputMiniPreview />;
    case 'webhook-order-stepper':
      return <OrderStepperMiniPreview />;
    case 'bacii-grade-card':
      return <GradeCardMiniPreview />;
    default:
      return null;
  }
}
