import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap';

const wavePoints = Array.from({ length: 161 }, (_, i) => {
  const x = -120 + i * 4;
  const a = (x / 120) * Math.PI * 2;
  return `${x},${(60 + Math.sin(a) * 28 + Math.sin(a * 3) * 9).toFixed(1)}`;
}).join(' ');

function Waveform() {
  return (
    <svg viewBox="0 0 400 120" className="w-full overflow-hidden rounded-xl bg-charcoal" role="img" aria-label="Animated test waveform">
      <g stroke="#ffffff" strokeOpacity=".08">
        {[20, 60, 100].map((y) => (
          <path key={y} d={`M0 ${y} H400`} />
        ))}
        {[80, 160, 240, 320].map((x) => (
          <path key={x} d={`M${x} 0 V120`} />
        ))}
      </g>
      <g className="wave">
        <polyline points={wavePoints} fill="none" stroke="#EE2400" strokeWidth="2.5" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

const INSTALL = ['HV power transformers', 'Switchgear panels', 'GIS switchgear', 'LV switchboards'];
const TEST = ['Insulation and dielectric checks', 'Ratio and winding resistance', 'Protection relay and interlock checks', 'Pre-commissioning functional tests'];

export default function Services() {
  const root = useRef();

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop, () => {
        const track = q('.svc-track')[0];
        const dist = () => track.scrollWidth - window.innerWidth;
        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: root.current, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true },
          })
          .to(track, { x: () => -dist() });
      });
      mm.add(MQ.desktop + ', ' + MQ.mobile, () => {
        gsap.to(q('.wave'), { x: -120, duration: 1.5, ease: 'none', repeat: -1 });
        gsap.from(q('.svc-card'), {
          y: 40,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: root.current, start: 'top 70%', toggleActions: 'play none none reverse' },
        });
      });
    },
    { scope: root }
  );

  return (
    <section id="services" ref={root} className="relative overflow-hidden bg-mist md:h-[100svh]">
      <div className="svc-track flex flex-col gap-6 px-5 pb-16 pl-9 pt-24 md:h-full md:w-max md:flex-row md:items-center md:gap-10 md:px-20 md:py-0 md:pt-8">
        <div className="svc-card shrink-0 md:w-[34vw]">
          <p className="kicker mb-3 text-signal">What we do</p>
          <h2 data-reveal className="display text-[clamp(2.2rem,5.4vw,5rem)] text-charcoal">Two jobs. Done properly.</h2>
          <p className="mt-5 max-w-sm text-charcoal/70">Every installation ends with testing. Every test starts with a clean installation.</p>
          <p className="mt-6 hidden text-xs uppercase tracking-[0.3em] text-steel md:block">Keep scrolling →</p>
        </div>

        <article className="svc-card shrink-0 rounded-3xl bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.08)] md:h-[68svh] md:w-[44vw] md:p-10">
          <p className="display text-6xl text-signal/90">01</p>
          <h3 className="display mt-4 text-3xl text-charcoal md:text-5xl">Installation</h3>
          <p className="mt-3 text-charcoal/70">Positioning, assembly, cabling and termination on site.</p>
          <ul className="mt-6 grid gap-3">
            {INSTALL.map((t) => (
              <li key={t} className="flex items-center gap-3 border-t border-charcoal/10 pt-3 font-medium text-charcoal">
                <span className="h-[3px] w-6 bg-signal" /> {t}
              </li>
            ))}
          </ul>
        </article>

        <article className="svc-card shrink-0 rounded-3xl bg-charcoal p-6 text-white shadow-[0_20px_60px_rgba(0,0,0,0.2)] md:h-[68svh] md:w-[44vw] md:p-10">
          <p className="display text-6xl text-signal">02</p>
          <h3 className="display mt-4 text-3xl md:text-5xl">Testing</h3>
          <div className="mt-5">
            <Waveform />
          </div>
          <ul className="mt-5 grid gap-2 text-sm text-white/80">
            {TEST.map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="h-[3px] w-6 bg-signal" /> {t}
              </li>
            ))}
          </ul>
          <p className="placeholder-tag mt-4 inline-block text-steel">[CONFIRM: exact test scope and standards]</p>
        </article>

        <div className="svc-card shrink-0 md:w-[22vw]" aria-hidden="true">
          <div className="h-[3px] w-24 bg-signal md:w-full" />
        </div>
      </div>
    </section>
  );
}
