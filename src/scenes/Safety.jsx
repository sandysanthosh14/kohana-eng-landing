import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap';

const CARDS = [
  ['Zero-Harm Protocol', 'Strict Lockout/Tagout, HV permit-to-work, and insulated PPE compliance on every live site.'],
  ['Standards-Aligned', 'Pre-commissioning and relay testing executed in alignment with IEC, IEEE, and IS norms.'],
  ['Full Voltage Spectrum', 'Dedicated field teams covering 415 V LV distribution up to 220 kV HV substations.'],
  ['Single-Point Handover', 'Complete test records, relay calibration logs, and as-built sign-off prior to energisation.'],
];

export default function Safety() {
  const root = useRef();
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop + ', ' + MQ.mobile, () => {
        gsap.from(gsap.utils.selector(root)('.sf-card'), {
          y: 36,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: root.current, start: 'top 74%', toggleActions: 'play none none reverse' },
        });
      });
    },
    { scope: root }
  );
  return (
    <section id="safety" ref={root} className="grid-bg border-t border-white/10 bg-charcoal px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <p className="kicker mb-3 text-signal">Safety & Quality</p>
        <h2 data-reveal className="display max-w-3xl text-[clamp(2.2rem,4.5vw,3.8rem)] text-white">
          Live equipment leaves no room for shortcuts.
        </h2>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map(([t, d], i) => (
            <div
              key={t}
              className="sf-card group rounded-2xl border border-white/10 bg-ink p-7 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-slate-surface"
            >
              <div className="mb-6 flex items-center justify-between">
                <div className="h-[2px] w-8 bg-signal transition-all duration-300 group-hover:w-12" />
                <span className="font-mono text-xs text-steel">0{i + 1}</span>
              </div>
              <h3 className="display text-xl text-white">{t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
