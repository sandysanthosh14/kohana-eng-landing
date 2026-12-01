import { useEffect, useRef } from 'react';
import { gsap, useGSAP, SplitText, MQ } from '../lib/gsap';
import PhotoBg from '../components/PhotoBg';
import { scrollToHash } from '../lib/scroll';

const METRICS = [
  ['Voltage Spectrum', '415 V – 220 kV'],
  ['Compliance', 'IEC · IEEE · IS'],
  ['Delivery Model', 'Survey to Energisation'],
];

export default function Hero({ ready }) {
  const root = useRef();
  const intro = useRef();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop + ', ' + MQ.mobile, () => {
        const split = SplitText.create('.hero-h', { type: 'words,lines', mask: 'lines' });
        gsap.set(split.lines, { yPercent: 110, opacity: 0 });
        gsap.set('.hero-fade', { autoAlpha: 0, y: 20 });

        const tl = gsap.timeline({ paused: true, defaults: { ease: 'power4.out' } });
        tl.from('.hero-bg', { scale: 1.08, opacity: 0, duration: 1.5, ease: 'power2.out' }, 0)
          .to(split.lines, { yPercent: 0, opacity: 1, duration: 1.05, stagger: 0.1 }, 0.15)
          .to('.hero-fade', { autoAlpha: 1, y: 0, duration: 0.85, stagger: 0.1 }, 0.45);
        intro.current = tl;

        gsap.to('.hero-bg', {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
        });

        return () => split.revert();
      });
    },
    { scope: root }
  );

  useEffect(() => {
    if (ready && intro.current) intro.current.play();
  }, [ready]);

  return (
    <section id="top" ref={root} className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-charcoal text-white">
      {/* Full-bleed substation backdrop */}
      <div className="hero-bg pointer-events-none absolute inset-0">
        <PhotoBg name="hero.jpg" opacity={0.55} className="contrast-110 saturate-[0.7]" />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/85 via-charcoal/55 to-charcoal" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/70 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(225,45,25,0.14),transparent_55%)]" />
      </div>

      {/* Subtle architectural grid */}
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_60%_40%,black,transparent_75%)]" />

      {/* Main content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pt-32 pb-12 md:px-10 md:pt-36">
        <div className="hero-fade mb-7 inline-flex w-fit items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-signal shadow-[0_0_8px_#e12d19]" aria-hidden="true" />
          <span className="kicker text-white/85">Kohana Engineering Private Limited</span>
        </div>

        <h1 className="hero-h display max-w-5xl text-[clamp(2.75rem,7.2vw,6.4rem)] text-white">
          Precision Power<br />Infrastructure.
        </h1>

        <p className="hero-fade mt-6 max-w-xl text-base leading-relaxed text-white/65 md:text-lg">
          End-to-end installation, testing, and commissioning for high-voltage power transformers, switchgear, GIS bays, and LV distribution systems.
        </p>

        <div className="hero-fade mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToHash('#contact');
            }}
            className="inline-flex items-center gap-3 rounded-full bg-signal px-7 py-3.5 text-sm font-medium text-white shadow-[0_12px_36px_rgba(225,45,25,0.35)] transition-all hover:bg-ember"
          >
            Request Consultation <span aria-hidden="true">→</span>
          </a>
          <a
            href="#capabilities"
            onClick={(e) => {
              e.preventDefault();
              scrollToHash('#capabilities');
            }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-white/85 backdrop-blur-sm transition-colors hover:border-white/30 hover:bg-white/[0.08]"
          >
            Explore Capabilities
          </a>
        </div>
      </div>

      {/* Bottom architectural specification bar */}
      <div className="hero-fade relative z-10 border-t border-white/10 bg-ink/60 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl divide-y divide-white/10 px-6 md:grid-cols-3 md:divide-x md:divide-y-0 md:px-10">
          {METRICS.map(([label, value]) => (
            <div key={label} className="flex items-center justify-between py-4 md:px-6 md:first:pl-0 md:last:pr-0">
              <span className="kicker text-steel">{label}</span>
              <span className="font-mono text-sm font-medium text-white/90">{value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
