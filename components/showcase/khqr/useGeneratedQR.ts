'use client';

import { useEffect, useState } from 'react';
import QRCode from 'qrcode';

export function useGeneratedQR(value: string, size = 200): string {
  const [svg, setSvg] = useState('');

  useEffect(() => {
    let active = true;

    QRCode.toString(value, {
      type: 'svg',
      width: size,
      margin: 1,
      errorCorrectionLevel: 'H',
      color: { dark: '#000000', light: '#FFFFFF' },
    })
      .then((markup) => {
        if (active) setSvg(markup);
      })
      .catch(() => {
        if (active) setSvg('');
      });

    return () => {
      active = false;
    };
  }, [value, size]);

  return svg;
}
