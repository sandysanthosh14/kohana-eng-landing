import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';

export default function Preloader({ onDone }) {
  const root = useRef();

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        root.current.style.display = 'none';
        onDone();
        return;
      }
      const tl = gsap.timeline();
      tl.set('.pl-logo', { clipPath: 'inset(0 100% 0 0)' })
        .fromTo('.pl-line', { xPercent: -110 }, { xPercent: 0, duration: 0.4, stagger: 0.07, ease: 'power4.out' })
        .to('.pl-logo', { clipPath: 'inset(0 0% 0 0)', duration: 0.5, ease: 'power2.inOut' }, '-=0.1')
        .to('.pl-line', { xPercent: 115, duration: 0.45, stagger: 0.05, ease: 'power3.in' }, '-=0.2')
        .to(root.current, { clipPath: 'inset(0 0 100% 0)', duration: 0.5, ease: 'power3.inOut' }, '+=0.05')
        .add(onDone, '-=0.3')
        .set(root.current, { display: 'none' });
    },
    { scope: root }
  );

  return (
    <div id="preloader" ref={root} className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-charcoal" aria-hidden="true">
      <div className="relative w-[min(78vw,440px)] rounded-2xl bg-white px-8 py-6 shadow-2xl">
        <img className="pl-logo block w-full" src="/assets/logo.png" alt="" />
        <div className="absolute inset-x-[-50vw] top-1/2 -translate-y-[44%]">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="pl-line mb-[9px] h-[2.5px] bg-gradient-to-r from-transparent via-signal to-signal"
              style={{ width: `${100 - i * 8}%`, marginLeft: `${i * 4}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
