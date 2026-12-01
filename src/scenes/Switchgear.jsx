import { useRef } from 'react';
import { usePinnedScene, sceneWipe } from '../lib/useScene';
import SceneShell from '../components/SceneShell';
import Callouts from '../components/Callouts';

const items = [
  { id: 'bus', x: 782, y: 82, title: 'Busbar chamber', sub: 'Power in / out' },
  { id: 'cb', x: 782, y: 249, title: 'Breaker compartment', sub: 'Withdrawable truck' },
  { id: 'cab', x: 782, y: 424, title: 'Cable compartment', sub: 'Terminations' },
];

const PANELS = [0, 1, 2, 3, 4];
const X0 = 150;
const GAP = 126;
const Y0 = 50;

function Panel({ i }) {
  const c = i === 2;
  return (
    <g transform={`translate(${X0 + i * GAP} ${Y0})`}>
      <g className="sg-panel">
        <g className="sg-top">
          <rect width="96" height="64" rx="4" />
          <path d="M10 20 H86 M10 32 H86 M10 44 H86" strokeWidth="4" stroke="#8A9099" />
        </g>
        <g className="sg-mid" transform="translate(0 124)">
          <rect width="96" height="150" rx="4" />
          <rect x="12" y="14" width="72" height="46" rx="3" stroke="#9aa0a8" />
          <g className={c ? 'sg-truck' : ''}>
            <rect x="24" y="24" width="48" height="26" rx="2" stroke={c ? '#EE2400' : '#8A9099'} />
            <path d="M34 24 V50 M62 24 V50" stroke={c ? '#EE2400' : '#9aa0a8'} />
          </g>
          <circle cx="30" cy="92" r="11" stroke="#8A9099" />
          <path d="M30 92 L36 85" stroke="#8A9099" />
          <rect x="58" y="84" width="24" height="16" rx="2" stroke="#8A9099" />
          <circle cx="22" cy="130" r="5" fill="#EE2400" stroke="none" />
          <circle cx="40" cy="130" r="5" fill="#1B1D1F" stroke="#8A9099" />
        </g>
        <g transform="translate(0 334)">
          <g className="sg-bot">
            <rect width="96" height="80" rx="4" />
            {[28, 48, 68].map((x) => (
              <g key={x}>
                <path d={`M${x} 8 V58`} strokeWidth="4" stroke="#8A9099" />
                <circle cx={x} cy="64" r="5" />
              </g>
            ))}
          </g>
        </g>
      </g>
    </g>
  );
}

function SwitchgearArt() {
  return (
    <svg viewBox="0 0 900 520" className="block h-auto w-full" role="img" aria-label="Exploded line illustration of five switchgear panels showing busbar, breaker and cable compartments">
      <g fill="rgba(20,22,23,0.72)" stroke="#E4E7EA" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        <path d="M110 490 H790" stroke="#8A9099" opacity=".5" fill="none" />
        {PANELS.map((i) => (
          <Panel key={i} i={i} />
        ))}
      </g>
      <g className="xf-callouts" fill="none" stroke="#EE2400" strokeWidth="2" strokeLinecap="round">
        <path className="co-line" d="M715 82 H776" />
        <path className="co-line" d="M715 249 H776" />
        <path className="co-line" d="M715 424 H776" />
        {[82, 249, 424].map((y) => (
          <circle key={y} className="co-dot" cx="715" cy={y} r="5" fill="#EE2400" stroke="none" />
        ))}
      </g>
    </svg>
  );
}

export default function Switchgear() {
  const root = useRef();

  usePinnedScene(root, (tl, q, el) => {
    sceneWipe(tl, q, el);
    tl.fromTo(q('.scene-text > *'), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1, stagger: 0.15 }, 0.8);
    // panels start tight together, then slide apart
    tl.fromTo(q('.sg-panel'), { x: (i) => 60 - 28 * i }, { x: 0, duration: 2, ease: 'power2.inOut' }, 1.6)
      .fromTo(q('.sg-top'), { y: 60 }, { y: 0, duration: 2, ease: 'power2.inOut' }, 2.4)
      .fromTo(q('.sg-bot'), { y: -60 }, { y: 0, duration: 2, ease: 'power2.inOut' }, 2.4)
      .to(q('.sg-truck'), { y: -42, duration: 1.2, ease: 'power2.out' }, 4.6)
      .fromTo(q('.co-line'), { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.7, stagger: 0.5 }, 4.4)
      .fromTo(q('.co-dot'), { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.3, stagger: 0.5 }, 4.4)
      .fromTo(q('.co-label, .co-legend'), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.6, stagger: 0.5 }, 4.8)
      .to({}, { duration: 1 });
  });

  return (
    <SceneShell
      ref={root}
      id="switchgear"
      photo="switchgear.jpg"
      index={1}
      kicker="Switchgear"
      title="Every panel, laid bare."
      copy="Metal-clad switchgear is built from compartments that must be installed, aligned and tested one by one. Here is what is inside each panel."
      specs={['11 kV – 33 kV AIS', 'VCB & SF6 Bays', 'Protection Interlocks']}
    >
      <div className="relative mx-auto w-full max-w-[860px]">
        <SwitchgearArt />
        <Callouts items={items} />
      </div>
    </SceneShell>
  );
}
