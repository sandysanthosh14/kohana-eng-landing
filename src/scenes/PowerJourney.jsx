import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap';

const NODES = [
  { k: 'hv', label: 'Incoming HV', sub: '[CONFIRM: voltage]' },
  { k: 'tx', label: 'HV Transformer', sub: 'Step-down' },
  { k: 'sg', label: 'Switchgear', sub: 'Protect & switch' },
  { k: 'lv', label: 'LV Switchboard', sub: 'Distribute' },
];

function Symbol({ k }) {
  switch (k) {
    case 'hv':
      return (
        <>
          <circle r="40" />
          <path d="M-24 0 q12 -22 24 0 t24 0" />
        </>
      );
    case 'tx':
      return (
        <>
          <circle cx="-18" r="28" />
          <circle cx="18" r="28" />
        </>
      );
    case 'sg':
      return (
        <>
          <rect x="-38" y="-30" width="76" height="60" rx="4" />
          <path d="M-16 -16 L16 16 M16 -16 L-16 16" />
        </>
      );
    default:
      return (
        <>
          <path d="M-46 -14 H46" strokeWidth="7" />
          <path d="M-32 -14 V32 M0 -14 V32 M32 -14 V32" />
          <circle cx="-32" cy="36" r="4" />
          <circle cx="0" cy="36" r="4" />
          <circle cx="32" cy="36" r="4" />
        </>
      );
  }
}

function Diagram({ vertical }) {
  const W = vertical ? 420 : 1200;
  const H = vertical ? 1000 : 380;
  const pos = (i) => (vertical ? { x: 110, y: 130 + i * 250 } : { x: 150 + i * 300, y: 170 });
  const path = vertical ? `M110 30 V970` : `M30 170 H1170`;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={`${vertical ? 'jd-v mx-auto h-full max-h-[62svh] w-auto md:hidden' : 'jd-h hidden w-full md:block'}`}
      role="img"
      aria-label="Single-line diagram: incoming HV, transformer, switchgear, LV switchboard"
    >
      <path d={path} stroke="#8A9099" strokeOpacity=".35" strokeWidth="4" fill="none" />
      <path className="jl-line" d={path} stroke="#EE2400" strokeWidth="4" fill="none" strokeLinecap="round" />
      {NODES.map((n, i) => {
        const { x, y } = pos(i);
        return (
          <g key={n.k} className="jn" transform={`translate(${x} ${y})`}>
            <circle className="jn-glow" r="62" fill="#EE2400" opacity=".16" />
            <g className="jn-bg"><circle r="52" fill="#F3F4F5" /></g>
            <g className="jn-sym" fill="none" stroke="#EE2400" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
              <Symbol k={n.k} />
            </g>
            <text x={vertical ? 80 : 0} y={vertical ? -4 : 92} textAnchor={vertical ? 'start' : 'middle'} className="display" fontSize={vertical ? 26 : 22} fill="#1B1D1F">
              {n.label}
            </text>
            <text x={vertical ? 80 : 0} y={vertical ? 24 : 118} textAnchor={vertical ? 'start' : 'middle'} fontSize={vertical ? 17 : 15} fill="#8A9099">
              {n.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export default function PowerJourney() {
  const root = useRef();

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add({ d: MQ.desktop, m: MQ.mobile }, (ctx) => {
        const { d } = ctx.conditions;
        const svg = d ? '.jd-h' : '.jd-v';
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: root.current, start: 'top top', end: d ? '+=200%' : '+=150%', pin: true, scrub: 1, anticipatePin: 1 },
        });
        tl.fromTo(q(`${svg} .jl-line`), { drawSVG: '0%' }, { drawSVG: '100%', duration: 4 }, 0);
        // nodes at 1/8, 3/8, 5/8, 7/8 of the line (≈ symmetric positions)
        const at = [0.42, 1.48, 2.54, 3.6];
        q(`${svg} .jn`).forEach((n, i) => {
          const sym = n.querySelector('.jn-sym');
          tl.fromTo(sym, { stroke: '#8A9099' }, { stroke: '#EE2400', duration: 0.3 }, at[i])
            .fromTo(n.querySelector('.jn-glow'), { opacity: 0, scale: 0.6 }, { opacity: 0.16, scale: 1, duration: 0.4, transformOrigin: '50% 50%' }, at[i])
            .fromTo(n.querySelectorAll('text'), { opacity: 0.25 }, { opacity: 1, duration: 0.3 }, at[i]);
        });
        tl.fromTo(q('.jr-copy'), { opacity: 0.4 }, { opacity: 1, duration: 0.5 }, 0);
      });
    },
    { scope: root }
  );

  return (
    <section id="journey" ref={root} className="relative flex h-[100svh] min-h-[620px] flex-col justify-center overflow-hidden bg-mist pb-6 pl-9 pr-5 pt-24 md:px-20">
      <div className="jr-copy mb-2 max-w-2xl md:mb-8">
        <p className="kicker mb-2 text-signal md:mb-3">The power journey</p>
        <h2 data-reveal className="display text-[clamp(1.8rem,4.6vw,4rem)] text-charcoal">Follow the power. We work at every stage.</h2>
      </div>
      <div className="relative min-h-0 flex-1 md:flex-none">
        <Diagram />
        <Diagram vertical />
      </div>
    </section>
  );
}
