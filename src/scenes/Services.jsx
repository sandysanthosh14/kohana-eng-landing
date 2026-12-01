import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap';

const wavePoints = Array.from({ length: 161 }, (_, i) => {
  const x = -120 + i * 4;
  const a = (x / 120) * Math.PI * 2;
  return `${x},${(60 + Math.sin(a) * 26 + Math.sin(a * 3) * 8).toFixed(1)}`;
}).join(' ');

function Waveform() {
  return (
    <svg viewBox="0 0 400 120" className="w-full overflow-hidden rounded-xl border border-white/10 bg-charcoal" role="img" aria-label="Animated test waveform">
      <g stroke="#ffffff" strokeOpacity=".06">
        {[20, 60, 100].map((y) => (
          <path key={y} d={`M0 ${y} H400`} />
        ))}
        {[80, 160, 240, 320].map((x) => (
          <path key={x} d={`M${x} 0 V120`} />
        ))}
      </g>
      <g className="wave">
        <polyline points={wavePoints} fill="none" stroke="#E12D19" strokeWidth="2" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

const INSTALL = [
  'HV power transformer erection & oil filtration',
  'AIS & GIS switchgear bay assembly',
  'LV switchboard, PCC & busduct integration',
  'HV/LV cabling, glanding & termination',
];

const TEST = [
  'Insulation resistance, PI & dielectric tan-delta',
  'Turns ratio, winding resistance & vector group',
  'Protection relay injection & interlock checks',
  'Pre-commissioning functional energisation',
];

export default function Services() {
  const root = useRef();

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop + ', ' + MQ.mobile, () => {
        gsap.to(q('.wave'), { x: -120, duration: 1.6, ease: 'none', repeat: -1 });
        gsap.from(q('.svc-card'), {
          y: 36,
          opacity: 0,
          duration: 0.8,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: { trigger: root.current, start: 'top 75%', toggleActions: 'play none none reverse' },
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="services" ref={root} className="relative border-t border-white/10 bg-ink px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="kicker mb-3 text-signal">What We Do</p>
            <h2 data-reveal className="display max-w-2xl text-[clamp(2.2rem,4.5vw,3.8rem)] text-white">
              Two jobs. Done properly.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/60">
            Every installation ends with calibrated testing. Every test begins with a clean, verified installation.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <article className="svc-card flex flex-col justify-between rounded-3xl border border-white/10 bg-slate-surface p-8 shadow-[0_20px_60px_rgba(0,0,0,0.35)] md:p-10">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-2xl font-semibold text-signal">01</span>
                <span className="spec-pill text-white/75">Field Erection</span>
              </div>
              <h3 className="display mt-5 text-3xl text-white md:text-4xl">Installation</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/65 md:text-base">
                Precision mechanical positioning, busbar coupling, cabling, and termination on site.
              </p>
              <ul className="mt-8 grid gap-3.5">
                {INSTALL.map((t) => (
                  <li key={t} className="flex items-center gap-3.5 border-t border-white/10 pt-3.5 text-sm font-medium text-white/85">
                    <span className="h-[2px] w-4 shrink-0 bg-signal" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <article className="svc-card flex flex-col justify-between rounded-3xl border border-white/10 bg-charcoal p-8 shadow-[0_20px_60px_rgba(0,0,0,0.45)] md:p-10">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-2xl font-semibold text-signal">02</span>
                <span className="spec-pill text-white/75">Diagnostics & Relay</span>
              </div>
              <h3 className="display mt-5 text-3xl text-white md:text-4xl">Testing & Commissioning</h3>
              <div className="mt-5">
                <Waveform />
              </div>
              <ul className="mt-6 grid gap-3">
                {TEST.map((t) => (
                  <li key={t} className="flex items-center gap-3.5 border-t border-white/10 pt-3 text-sm font-medium text-white/85">
                    <span className="h-[2px] w-4 shrink-0 bg-signal" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-7 flex flex-wrap gap-2">
              {['IEC 60076', 'IEC 62271', 'NETA ATS'].map((std) => (
                <span key={std} className="spec-pill text-white/75">{std}</span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
