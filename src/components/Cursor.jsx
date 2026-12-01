import { useRef } from 'react';
import { gsap, useGSAP } from '../lib/gsap';

/** Desktop-only custom cursor. GSAP quickTo; disabled on touch / reduced motion. */
export default function Cursor() {
  const root = useRef();
  useGSAP(
    () => {
      if (!window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
      const dot = root.current.querySelector('.cursor-dot');
      const ring = root.current.querySelector('.cursor-ring');
      const dx = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power3' });
      const dy = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power3' });
      const rx = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' });
      const ry = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' });
      gsap.set([dot, ring], { opacity: 0 });
      const move = (e) => {
        dx(e.clientX);
        dy(e.clientY);
        rx(e.clientX);
        ry(e.clientY);
        gsap.to([dot, ring], { opacity: 1, duration: 0.2, overwrite: 'auto' });
      };
      const over = (e) => {
        const hot = e.target.closest('a, button, input, select, textarea, label');
        gsap.to(ring, { scale: hot ? 1.7 : 1, backgroundColor: hot ? 'rgba(238,36,0,0.12)' : 'rgba(238,36,0,0)', duration: 0.3 });
      };
      window.addEventListener('mousemove', move);
      window.addEventListener('mouseover', over);
      return () => {
        window.removeEventListener('mousemove', move);
        window.removeEventListener('mouseover', over);
      };
    },
    { scope: root }
  );
  return (
    <div ref={root} aria-hidden="true">
      <div className="cursor-ring" />
      <div className="cursor-dot" />
    </div>
  );
}
