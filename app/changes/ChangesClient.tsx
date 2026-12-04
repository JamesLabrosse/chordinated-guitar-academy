'use client';

import { useRef, useState } from 'react';

function track(event: string) {
  try {
    const w = window as unknown as { dataLayer?: unknown[] };
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ event });
  } catch {
    /* tracking must never break the page */
  }
}

export function BuyButton({ href, where }: { href: string; where: string }) {
  return (
    <a
      className="ch-cta"
      href={href}
      onClick={() => track('changes_buy_click_' + where)}
    >
      Get the course: $37
    </a>
  );
}

export function DemoVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [soundOn, setSoundOn] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed) return null;

  const enableSound = () => {
    const v = ref.current;
    if (!v || soundOn) return;
    v.muted = false;
    v.controls = true;
    v.currentTime = 0;
    void v.play();
    setSoundOn(true);
    track('changes_demo_sound');
  };

  return (
    <div>
      <div className="ch-video" onClick={enableSound}>
        <video
          ref={ref}
          src="/changes/demo.mp4"
          poster="/changes/poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onError={() => setFailed(true)}
        />
      </div>
      {!soundOn && (
        <button type="button" className="ch-sound" onClick={enableSound}>
          Tap for sound
        </button>
      )}
    </div>
  );
}

export function JamesPhoto() {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className="ch-photo ch-photo-fallback">J</div>;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      className="ch-photo"
      src="/changes/james.jpg"
      alt="James Labrosse, guitar teacher"
      width={120}
      height={120}
      onError={() => setFailed(true)}
    />
  );
}
