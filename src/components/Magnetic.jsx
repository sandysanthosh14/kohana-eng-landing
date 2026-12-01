import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';

/** Magnetic wrapper — GSAP only (no Motion on the same element). */
export default function Magnetic({ children, strength = 0.4, className = '' }) {
  const wrap = useRef();
  useGSAP(
    () => {
      if (!window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
      const host = wrap.current;
      const el = host.firstElementChild;
      const xTo = gsap.quickTo(el, 'x', { duration: 0.7, ease: 'elastic.out(1, 0.45)' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.7, ease: 'elastic.out(1, 0.45)' });
      const move = (e) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * strength);
        yTo((e.clientY - (r.top + r.height / 2)) * strength);
      };
      const leave = () => {
        xTo(0);
        yTo(0);
      };
      host.addEventListener('mousemove', move);
      host.addEventListener('mouseleave', leave);
      return () => {
        host.removeEventListener('mousemove', move);
        host.removeEventListener('mouseleave', leave);
      };
    },
    { scope: wrap }
  );
  return (
    <div ref={wrap} className={`-m-8 inline-block p-8 ${className}`}>
      {children}
    </div>
  );
}
