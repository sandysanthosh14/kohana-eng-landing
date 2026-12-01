import { useRef } from 'react';
import { gsap } from '../lib/gsap';
import { usePinnedScene, sceneWipe } from '../lib/useScene';
import SceneShell from '../components/SceneShell';

const G = '#32D074';
const A = '#FFB020';
const R = '#EE2400';
const LAMPS = [
  [G, G, A],
  [G, A, G],
  [G, G, G],
  [G, R, A],
];

function Cabinet({ i }) {
  return (
    <g transform={`translate(${80 + i * 190} 90)`}>
      <g className="lv-cab">
        <rect width="170" height="350" rx="4" fill="rgba(31,34,37,0.9)" stroke="#E4E7EA" strokeWidth="2" />
        {/* header: meter + lamps */}
        <rect x="12" y="10" width="58" height="32" rx="3" fill="none" stroke="#8A9099" strokeWidth="2" />
        <path d="M20 34 L30 22 L40 30 L52 16 L62 26" fill="none" stroke="#8A9099" strokeWidth="2" strokeLinejoin="round" />
        {LAMPS[i].map((c, k) => (
          <g key={k} transform={`translate(${96 + k * 24} 26)`}>
            <circle className="lv-glow" r="15" fill={c} opacity=".35" />
            <circle className="lv-lamp" r="7" fill={c} data-color={c} stroke="#0d0e0f" strokeWidth="1.5" />
          </g>
        ))}
        {/* interior, visible once the door is open */}
        <rect x="8" y="58" width="154" height="282" fill="#121415" stroke="#3a3f45" strokeWidth="2" />
        <path d="M22 70 V328" stroke="#8A9099" strokeWidth="7" strokeLinecap="round" />
        {[72, 154, 236].map((y) => (
          <g key={y}>
            <rect x="42" y={y} width="108" height="66" rx="3" fill="#1b1e21" stroke="#5b616a" strokeWidth="2" />
            <path d="M42 100 H22" stroke="#8A9099" strokeWidth="3" />
            <rect x="60" y={y + 18} width="26" height="30" rx="2" fill="none" stroke="#8A9099" strokeWidth="2" />
            <rect x="112" y={y + 12} width="22" height="8" rx="2" fill={R} />
            <path d={`M100 ${y + 40} H140`} stroke="#9aa0a8" strokeWidth="2" />
          </g>
        ))}
        {/* door — hinged at the left edge */}
        <g className="lv-door">
          <rect x="0" y="52" width="170" height="298" rx="3" fill="#2b2f33" stroke="#E4E7EA" strokeWidth="2" />
          <rect x="18" y="72" width="92" height="26" rx="2" fill="none" stroke="#8A9099" strokeWidth="2" />
          <path d="M26 85 H100" stroke="#8A9099" strokeWidth="2" />
          <rect x="132" y="170" width="14" height="56" rx="4" fill="#8A9099" />
          {[260, 272, 284, 296, 308].map((y) => (
            <path key={y} d={`M24 ${y} H146`} stroke="#C9CED4" strokeWidth="3" />
          ))}
        </g>
      </g>
    </g>
  );
}

const STEPS = ['Cabinets assemble', 'Doors open', 'Lamps energise'];

export default function LvBoard() {
  const root = useRef();

  usePinnedScene(root, (tl, q, el) => {
    sceneWipe(tl, q, el);
    const step = (n, at) => tl.fromTo(q('.lv-step')[n], { opacity: 0.3 }, { opacity: 1, duration: 0.4 }, at);

    tl.fromTo(q('.scene-text > *:not(.lv-steps)'), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1, stagger: 0.15 }, 0.8);
    q('.lv-step').forEach((s) => gsap.set(s, { opacity: 0.3 }));

    // 1 — cabinets assemble one by one
    step(0, 1.2);
    tl.fromTo(q('.lv-cab'), { x: (i) => (i % 2 ? 220 : -220), y: 50, opacity: 0, scale: 0.94, transformOrigin: '50% 100%' }, { x: 0, y: 0, opacity: 1, scale: 1, duration: 1.2, stagger: 0.8, ease: 'power2.out' }, 1.2);
    // 2 — doors swing open
    step(1, 5.2);
    tl.to(q('.lv-door'), { scaleX: 0.16, transformOrigin: '0% 50%', duration: 1.2, stagger: 0.35, ease: 'power2.inOut' }, 5.2);
    // 3 — indicator lamps switch on in sequence
    step(2, 7.5);
    tl.fromTo(q('.lv-lamp'), { fill: '#2a2d31' }, { fill: (i, t) => t.dataset.color, duration: 0.3, stagger: 0.18 }, 7.5)
      .fromTo(q('.lv-glow'), { opacity: 0 }, { opacity: 0.35, duration: 0.4, stagger: 0.18 }, 7.5)
      .to({}, { duration: 1 });
  });

  return (
    <SceneShell
      ref={root}
      id="lv-board"
      photo="lv-board.jpg"
      index={3}
      kicker="LV Switchboard"
      title="Where the power goes to work."
      copy="Cabinet by cabinet, we assemble, wire, test and energise low-voltage switchboards — ending with every indicator lamp lit."
      specs={['415 V – 690 V LV', 'Up to 6300 A Busbar', 'Form 4b Separation']}
      extra={
        <ol className="lv-steps mt-4 hidden gap-4 text-xs md:mt-8 md:flex md:flex-col">
          {STEPS.map((s, i) => (
            <li key={s} className="lv-step flex items-center gap-3">
              <span className="display text-signal">0{i + 1}</span>
              <span className="kicker text-white">{s}</span>
            </li>
          ))}
        </ol>
      }
    >
      <svg viewBox="0 0 900 520" className="mx-auto block h-auto w-full max-w-[860px]" role="img" aria-label="Line illustration of four LV switchboard cabinets with doors open and indicator lamps lit">
        <path d="M50 450 H850" stroke="#8A9099" opacity=".5" />
        {[0, 1, 2, 3].map((i) => (
          <Cabinet key={i} i={i} />
        ))}
      </svg>
    </SceneShell>
  );
}
