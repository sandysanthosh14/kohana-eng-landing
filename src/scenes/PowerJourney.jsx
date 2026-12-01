import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap';

const NODES = [
  { k: 'hv', num: '01', label: 'Incoming HV', sub: '11 kV – 220 kV' },
  { k: 'tx', num: '02', label: 'HV Transformer', sub: 'Step-Down' },
  { k: 'sg', num: '03', label: 'Switchgear', sub: 'Protect & Switch' },
  { k: 'lv', num: '04', label: 'LV Switchboard', sub: 'Distribute' },
];

function Symbol({ k }) {
  switch (k) {
    case 'hv':
      return (
        <>
          <circle r="28" />
          <path d="M-16 0 q8 -14 16 0 t16 0" />
        </>
      );
    case 'tx':
      return (
        <>
          <circle cx="-12" r="20" />
          <circle cx="12" r="20" />
        </>
      );
    case 'sg':
      return (
        <>
          <rect x="-24" y="-20" width="48" height="40" rx="4" />
          <path d="M-10 -10 L10 10 M10 -10 L-10 10" />
        </>
      );
    default:
      return (
        <>
          <path d="M-30 -10 H30" strokeWidth="4" />
          <path d="M-20 -10 V20 M0 -10 V20 M20 -10 V20" />
          <circle cx="-20" cy="24" r="3" />
          <circle cx="0" cy="24" r="3" />
          <circle cx="20" cy="24" r="3" />
        </>
      );
  }
}

export default function PowerJourney() {
  const root = useRef();

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop + ', ' + MQ.mobile, () => {
        gsap.from(q('.pj-node'), {
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: root.current, start: 'top 72%', toggleActions: 'play none none reverse' },
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="journey" ref={root} className="grid-bg relative border-t border-white/10 bg-charcoal px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="kicker mb-3 text-signal">Single-Line Architecture</p>
            <h2 data-reveal className="display max-w-2xl text-[clamp(2.2rem,4.5vw,3.8rem)] text-white">
              Follow the power. We work at every stage.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/60">
            From utility grid incomers down to final low-voltage distribution, one specialist team owns every interface.
          </p>
        </div>

        <div className="relative mt-14 grid gap-4 md:grid-cols-4 md:gap-5">
          {/* Connecting bus line (desktop) */}
          <div className="pointer-events-none absolute left-10 right-10 top-[68px] hidden h-px bg-gradient-to-r from-signal/20 via-signal/60 to-signal/20 md:block" aria-hidden="true" />

          {NODES.map((n) => (
            <div
              key={n.k}
              className="pj-node relative flex flex-col items-start rounded-3xl border border-white/10 bg-ink p-6 shadow-[0_16px_48px_rgba(0,0,0,0.3)] md:p-7"
            >
              <div className="flex w-full items-center justify-between">
                <div className="relative z-10 grid h-20 w-20 place-items-center rounded-2xl border border-white/12 bg-slate-surface">
                  <svg viewBox="-40 -40 80 80" className="h-12 w-12" fill="none" stroke="#E12D19" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <Symbol k={n.k} />
                  </svg>
                </div>
                <span className="font-mono text-xs text-steel">{n.num}</span>
              </div>
              <h3 className="display mt-6 text-xl text-white md:text-2xl">{n.label}</h3>
              <p className="mt-1.5 font-mono text-xs text-white/55">{n.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
