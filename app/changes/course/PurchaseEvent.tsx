'use client';

import { useEffect } from 'react';

const KEY = 'changes_purchase_tracked';

export default function PurchaseEvent() {
  useEffect(() => {
    let done = false;
    try {
      if (window.localStorage.getItem(KEY)) return;
    } catch {
      /* storage unavailable, fire anyway */
    }

    const w = window as unknown as {
      dataLayer?: unknown[];
      fbq?: (...args: unknown[]) => void;
    };

    const fire = () => {
      if (done) return;
      done = true;
      w.dataLayer = w.dataLayer || [];
      w.dataLayer.push({
        event: 'changes_purchase',
        value: 37,
        currency: 'USD',
      });
      try {
        w.fbq?.('track', 'Purchase', { value: 37, currency: 'USD' });
      } catch {
        /* ignore */
      }
      try {
        window.localStorage.setItem(KEY, '1');
      } catch {
        /* ignore */
      }
    };

    // GTM loads the Meta Pixel after the page is interactive, so wait for fbq.
    let tries = 0;
    const timer = window.setInterval(() => {
      tries += 1;
      if (typeof w.fbq === 'function') {
        window.clearInterval(timer);
        fire();
      } else if (tries >= 40) {
        window.clearInterval(timer);
        fire();
      }
    }, 250);

    return () => window.clearInterval(timer);
  }, []);

  return null;
}
