import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';

/** The signature motif: the logo's red line travels the whole page. */
export default function PowerLine() {
  const root = useRef();
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set('.pw-fill', { scaleY: 0 });
        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.4, invalidateOnRefresh: true },
          })
          .to('.pw-fill', { scaleY: 1 }, 0)
          .fromTo('.pw-head', { y: 0 }, { y: () => window.innerHeight - 13 }, 0);
      });
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.pw-fill', { scaleY: 1 });
      });
    },
    { scope: root }
  );
  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none fixed bottom-0 left-2.5 top-0 z-30 w-[3px] md:left-5">
      <div className="absolute inset-0 bg-steel/25" />
      <div className="pw-fill absolute inset-0 origin-top bg-signal" />
      <div className="pw-head absolute -left-[5px] top-0 h-[13px] w-[13px] rounded-full bg-signal shadow-[0_0_18px_6px_rgba(238,36,0,0.55)]" />
    </div>
  );
}
