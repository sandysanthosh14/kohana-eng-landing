import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';

/** Minimal top 1.5px reading progress hairline. */
export default function ScrollProgress() {
  const bar = useRef();

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.set(bar.current, { scaleX: 0 });
    gsap.to(bar.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.25,
        invalidateOnRefresh: true,
      },
    });
  });

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] bg-white/[0.04]">
      <div ref={bar} className="h-full origin-left bg-signal shadow-[0_0_10px_rgba(225,45,25,0.65)]" />
    </div>
  );
}

