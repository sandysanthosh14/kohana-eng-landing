import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap';

const WORDS = ['HV Transformers', 'Switchgear', 'GIS', 'LV Switchboards', 'Installation', 'Testing', 'Commissioning'];

export default function Marquee() {
  const root = useRef();
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop + ', ' + MQ.mobile, () => {
        gsap.to('.mq-track', { xPercent: -50, duration: 28, ease: 'none', repeat: -1 });
      });
    },
    { scope: root }
  );
  const row = WORDS.map((w) => (
    <span key={w} className="display flex items-center gap-8 pr-8 text-2xl md:text-4xl">
      {w}
      <i className="inline-block h-[3px] w-10 bg-white/70" />
    </span>
  ));
  return (
    <div ref={root} className="relative overflow-hidden bg-signal py-4 text-white md:py-6" aria-hidden="true">
      <div className="mq-track flex w-max whitespace-nowrap">
        <div className="flex">{row}</div>
        <div className="flex">{row}</div>
      </div>
    </div>
  );
}
