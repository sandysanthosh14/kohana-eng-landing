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
          .fromTo('.pw-head', { y: 0 }, { y: () => window.innerHeight - 9 }, 0);
      });
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.pw-fill', { scaleY: 1 });
      });
    },
    { scope: root }
  );
  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none fixed bottom-0 left-3 top-0 z-30 w-[1.5px] md:left-6">
      <div className="absolute inset-0 bg-steel/20" />
      <div className="pw-fill absolute inset-0 origin-top bg-signal/90" />
      <div className="pw-head absolute -left-[3.5px] top-0 h-[9px] w-[9px] rounded-full bg-signal shadow-[0_0_12px_3px_rgba(225,45,25,0.45)]" />
    </div>
  );
}
