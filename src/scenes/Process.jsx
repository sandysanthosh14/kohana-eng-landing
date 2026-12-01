import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap';

const STEPS = [
  ['Site Survey', 'Walk the site, confirm rigging access, civil foundations, earthing grid, and utility clearances.'],
  ['Installation', 'Position, level, assemble, torque busbars, and complete HV/LV cabling and terminations.'],
  ['Testing', 'Execute insulation, ratio, relay injection, and interlock diagnostics before any power is applied.'],
  ['Commissioning', 'Energise in controlled stages with client engineers and protection teams present.'],
  ['Handover', 'Deliver calibrated test dossiers, relay settings, as-built drawings, and formal sign-off.'],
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
          scrollTrigger: { trigger: q('.pr-list')[0], start: 'top 70%', end: 'bottom 70%', scrub: 1 },
        });
        tl.fromTo(q('.pr-fill'), { scaleY: 0 }, { scaleY: 1, duration: STEPS.length }, 0);
        q('.pr-step').forEach((s, i) => {
          tl.fromTo(s, { opacity: 0.35 }, { opacity: 1, duration: 0.6 }, i + 0.1);
          tl.fromTo(s.querySelector('.pr-dot'), { backgroundColor: '#0e1116' }, { backgroundColor: '#E12D19', duration: 0.3 }, i + 0.1);
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="process" ref={root} className="border-t border-white/10 bg-ink px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.25fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="kicker mb-3 text-signal">Execution Protocol</p>
          <h2 data-reveal className="display text-[clamp(2.2rem,4.5vw,3.8rem)] text-white">From survey to handover.</h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60 md:text-base">
            Five structured phases with documented client sign-off at every critical hold point.
          </p>
        </div>

        <ol className="pr-list relative pl-10">
          <div className="absolute bottom-3 left-[11px] top-3 w-[2px] bg-white/10" />
          <div className="pr-fill absolute bottom-3 left-[11px] top-3 w-[2px] origin-top bg-signal" />
          {STEPS.map(([t, d], i) => (
            <li key={t} className="pr-step relative pb-12 last:pb-0">
              <span className="pr-dot absolute -left-[37px] top-1.5 h-4 w-4 rounded-full border-2 border-signal bg-ink" />
              <div className="rounded-2xl border border-white/10 bg-slate-surface/70 p-6 md:p-7">
                <p className="kicker text-signal">Phase 0{i + 1}</p>
                <h3 className="display mt-2 text-2xl text-white md:text-3xl">{t}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/65 md:text-base">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
