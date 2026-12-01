import { useEffect, useRef } from 'react';
import { gsap, useGSAP, SplitText, MQ } from '../lib/gsap';
import Magnetic from '../components/Magnetic';
import PhotoBg from '../components/PhotoBg';
import { scrollToHash } from '../lib/scroll';

const Tower = ({ x, y, s, c }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={c} fill="none" strokeWidth="3" strokeLinejoin="round">
    <path d="M-62 420 L-8 0 L8 0 L62 420" />
    <path d="M-34 230 H34 M-48 320 H48 M-20 120 H20" />
    <path d="M-34 230 L48 320 M34 230 L-48 320 M-20 120 L34 230 M20 120 L-34 230" />
    <path d="M-130 56 H130 M-96 100 H96 M-8 0 L-130 56 M8 0 L130 56" />
  </g>
);

function FarLayer() {
  const c = '#2d3136';
  return (
    <svg className="hero-art absolute inset-0 h-full w-full" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <radialGradient id="horizon" cx="50%" cy="100%" r="70%">
          <stop offset="0" stopColor="#EE2400" stopOpacity="0.22" />
          <stop offset="0.55" stopColor="#EE2400" stopOpacity="0.04" />
          <stop offset="1" stopColor="#EE2400" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#horizon)" />
      <Tower x={300} y={330} s={0.8} c={c} />
      <Tower x={760} y={360} s={0.72} c={c} />
      <Tower x={1180} y={340} s={0.78} c={c} />
      <Tower x={1560} y={370} s={0.7} c={c} />
      <g stroke={c} strokeWidth="2" fill="none">
        <path d="M200 386 Q 530 450 656 410 M200 420 Q 530 470 664 438" />
        <path d="M864 416 Q 1020 470 1084 392 M868 440 Q 1020 490 1088 420" />
        <path d="M1284 394 Q 1420 450 1470 418" />
      </g>
    </svg>
  );
}

function MidLayer() {
  const f = '#202327';
  return (
    <svg className="hero-art absolute inset-0 h-full w-full" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {/* gantry */}
      <g stroke="#2a2e33" strokeWidth="6" fill="none">
        <path d="M120 900 V560 M520 900 V560 M900 900 V560 M1300 900 V560" />
        <path d="M100 560 H1320 M120 620 H520 M900 620 H1300" strokeWidth="5" />
      </g>
      <g stroke="#2a2e33" strokeWidth="3" fill="#2a2e33">
        {[200, 260, 320, 380, 440, 960, 1020, 1080, 1140, 1200].map((x) => (
          <g key={x}>
            <path d={`M${x} 560 V610`} />
            <rect x={x - 6} y="612" width="12" height="8" rx="2" />
          </g>
        ))}
      </g>
      {/* mid transformers */}
      <g fill={f} stroke="#2a2e33" strokeWidth="2">
        <rect x="560" y="700" width="240" height="140" rx="8" />
        <rect x="540" y="690" width="280" height="16" rx="3" />
        {[610, 680, 750].map((x) => (
          <g key={x}>
            <rect x={x - 7} y="600" width="14" height="92" />
            <path d={`M${x - 22} 650 h44 M${x - 20} 630 h40 M${x - 18} 612 h36`} strokeWidth="6" />
          </g>
        ))}
        <rect x="820" y="720" width="60" height="120" />
      </g>
    </svg>
  );
}

function NearLayer() {
  return (
    <svg className="hero-art absolute inset-0 h-full w-full" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <g fill="#131516">
        <path d="M0 900 V820 H1600 V900 Z" />
        {/* foreground transformer, right */}
        <rect x="1030" y="610" width="360" height="230" rx="14" />
        <rect x="1012" y="596" width="396" height="20" rx="5" />
        <rect x="1030" y="560" width="150" height="46" rx="23" />
        {[1210, 1280, 1350].map((x) => (
          <g key={x}>
            <rect x={x - 11} y="430" width="22" height="170" />
            {[580, 556, 532, 508, 484, 460].map((y) => (
              <path key={y} d={`M${x - 30} ${y} h60 l-12 -14 h-36 Z`} />
            ))}
          </g>
        ))}
        {[1410, 1436, 1462, 1488].map((x) => (
          <rect key={x} x={x} y="640" width="18" height="190" rx="5" />
        ))}
        <rect x="1400" y="632" width="100" height="10" />
        <rect x="1400" y="826" width="100" height="10" />
      </g>
      {/* fence */}
      <g stroke="#181a1c" strokeWidth="3">
        {Array.from({ length: 26 }, (_, i) => (
          <path key={i} d={`M${i * 64} 900 V800`} />
        ))}
        <path d="M0 800 H1600 M0 840 H1600" />
      </g>
    </svg>
  );
}

export default function Hero({ ready }) {
  const root = useRef();
  const intro = useRef();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop + ', ' + MQ.mobile, () => {
        const split = SplitText.create('.hero-h', { type: 'words,chars' });
        gsap.set(split.chars, { yPercent: 120, opacity: 0, rotate: 8 });
        gsap.set('.hero-fade', { autoAlpha: 0, y: 28 });
        gsap.set('.hero-wire path', { drawSVG: '0%' });

        const tl = gsap.timeline({ paused: true, defaults: { ease: 'power4.out' } });
        tl.from('.hero-art', { opacity: 0, scale: 1.08, duration: 1.6, stagger: 0.15, ease: 'power2.out' }, 0)
          .to(split.chars, { yPercent: 0, opacity: 1, rotate: 0, duration: 1, stagger: 0.035 }, 0.1)
          .to('.hero-fade', { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.12 }, 0.7)
          .to('.hero-wire path', { drawSVG: '100%', duration: 2.4, ease: 'power2.inOut' }, 0.3);
        intro.current = tl;

        // parallax on 3 layers + content drift
        gsap
          .timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 1 } })
          .to('.hero-l1', { yPercent: 6 }, 0)
          .to('.hero-l2', { yPercent: 14 }, 0)
          .to('.hero-l3', { yPercent: 26 }, 0)
          .to('.hero-content', { yPercent: -14, opacity: 0.1 }, 0);

        gsap.to('.hero-cue i', { scaleY: 0.2, transformOrigin: 'top', repeat: -1, yoyo: true, duration: 0.9, ease: 'sine.inOut' });
        return () => split.revert();
      });
    },
    { scope: root }
  );

  useEffect(() => {
    if (ready && intro.current) intro.current.play();
  }, [ready]);

  return (
    <section id="top" ref={root} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-charcoal text-white">
      <div className="hero-l1 absolute inset-0"><PhotoBg name="hero.jpg" opacity={0.7} className="grayscale-[.35] contrast-125 saturate-75" /><div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/30 to-charcoal/90" /><FarLayer /></div>
      <div className="hero-l2 absolute inset-0"><MidLayer /></div>

      {/* the red power line starts here */}
      <svg className="hero-wire pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <path d="M1650 250 C1300 250 1120 640 760 690 S 200 880 14 900" fill="none" stroke="#EE2400" strokeOpacity="0.22" strokeWidth="14" />
        <path d="M1650 250 C1300 250 1120 640 760 690 S 200 880 14 900" fill="none" stroke="#EE2400" strokeWidth="3" strokeLinecap="round" />
      </svg>

      <div className="hero-l3 absolute inset-0"><NearLayer /></div>
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/60 to-charcoal/0" /><div className="pointer-events-none absolute inset-0 bg-signal/10 mix-blend-multiply" />

      <div className="hero-content relative z-10 flex h-full flex-col justify-center px-6 pl-10 pt-16 md:px-20">
        <p className="hero-fade kicker mb-5 text-signal">Kohana Engineering Private Limited</p>
        {/* Headline is a draft — client to approve */}
        <h1 className="hero-h display max-w-5xl text-[clamp(2.1rem,9vw,8.2rem)]">
          Powering<br />What Matters
        </h1>
        <p className="hero-fade mt-6 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
          Installation and testing of high-voltage transformers, switchgear, GIS switchgear and LV switchboards.
        </p>
        <div className="hero-fade mt-8">
          <Magnetic>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToHash('#contact');
              }}
              className="inline-flex items-center gap-3 rounded-full bg-signal px-7 py-4 text-sm font-semibold text-white shadow-[0_10px_40px_rgba(238,36,0,0.4)]"
            >
              Talk to our engineers <span aria-hidden="true">→</span>
            </a>
          </Magnetic>
        </div>
      </div>

      <div className="hero-cue absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/60 md:flex" aria-hidden="true">
        Scroll
        <i className="block h-10 w-px bg-signal" />
      </div>
    </section>
  );
}
