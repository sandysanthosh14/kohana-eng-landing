import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap';

const STEPS = [
  ['Site survey', 'Walk the site, confirm access, foundations and utilities.'],
  ['Installation', 'Position, assemble, cable and terminate the equipment.'],
  ['Testing', 'Verify every circuit and protection function before power.'],
  ['Commissioning', 'Energise in stages with the client present.'],
  ['Handover', 'Test records, documentation and sign-off.'],
];

export default function Process() {
  const root = useRef();

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop + ', ' + MQ.mobile, () => {
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: q('.pr-list')[0], start: 'top 65%', end: 'bottom 70%', scrub: 1 },
        });
        tl.fromTo(q('.pr-fill'), { scaleY: 0 }, { scaleY: 1, duration: STEPS.length }, 0);
        q('.pr-step').forEach((s, i) => {
          tl.fromTo(s, { opacity: 0.25, x: 16 }, { opacity: 1, x: 0, duration: 0.6 }, i + 0.1);
          tl.fromTo(s.querySelector('.pr-dot'), { backgroundColor: '#ffffff' }, { backgroundColor: '#EE2400', duration: 0.3 }, i + 0.1);
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="process" ref={root} className="bg-white px-5 py-24 pl-9 md:px-20 md:py-36">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_1.2fr]">
        <div className="md:sticky md:top-32 md:self-start">
          <p className="kicker mb-3 text-signal">Process</p>
          <h2 data-reveal className="display text-[clamp(2.2rem,5vw,4.5rem)] text-charcoal">From survey to handover.</h2>
          <p className="placeholder-tag mt-5 inline-block text-steel">[CONFIRM: process steps with client]</p>
        </div>
        <ol className="pr-list relative pl-10">
          <div className="absolute bottom-3 left-[11px] top-3 w-[3px] bg-charcoal/10" />
          <div className="pr-fill absolute bottom-3 left-[11px] top-3 w-[3px] origin-top bg-signal" />
          {STEPS.map(([t, d], i) => (
            <li key={t} className="pr-step relative pb-14 last:pb-0">
              <span className="pr-dot absolute -left-[39px] top-1 h-6 w-6 rounded-full border-[3px] border-signal bg-signal" />
              <p className="kicker text-steel">Step 0{i + 1}</p>
              <h3 className="display mt-1 text-2xl text-charcoal md:text-4xl">{t}</h3>
              <p className="mt-2 max-w-md text-charcoal/70">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
