import { useRef } from 'react';
import { gsap } from '../lib/gsap';
import { usePinnedScene, sceneWipe } from '../lib/useScene';
import SceneShell from '../components/SceneShell';
import Callouts from '../components/Callouts';

const items = [
  { id: 'cons', x: 136, y: 112, align: 'right', title: 'Conservator', sub: 'Oil expansion' },
  { id: 'bush', x: 656, y: 36, title: 'HV bushings', sub: 'Line terminals' },
  { id: 'tank', x: 136, y: 400, align: 'right', title: 'Tank & active part', sub: 'Core and windings' },
  { id: 'rad', x: 796, y: 340, title: 'Cooling radiators', sub: 'Heat dissipation' },
];

const Bushing = ({ x, top = 70, base = 240 }) => {
  const skirts = [];
  for (let y = base - 14; y > top + 24; y -= 20) skirts.push(<path key={y} d={`M${x - 24} ${y} L${x + 24} ${y} L${x + 16} ${y - 12} L${x - 16} ${y - 12} Z`} />);
  return (
    <g>
      <rect x={x - 9} y={top} width="18" height={base - top} />
      {skirts}
      <circle cx={x} cy={top - 6} r="9" />
      <rect x={x - 14} y={base - 14} width="28" height="14" />
    </g>
  );
};

function TransformerArt() {
  return (
    <svg viewBox="0 0 900 520" className="block h-auto w-full" role="img" aria-label="Line illustration of a high-voltage power transformer with bushings, conservator, tank and cooling radiators">
      <g className="xf-art" fill="rgba(20,22,23,0.72)" stroke="#E4E7EA" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        <g transform="translate(40 0)">
          <path d="M30 470 H740" stroke="#8A9099" opacity=".5" fill="none" />
          <rect x="150" y="440" width="560" height="16" rx="3" />
          {[190, 300, 450, 640].map((x) => (
            <rect key={x} x={x} y="456" width="26" height="14" rx="2" />
          ))}
          {/* tank */}
          <rect x="170" y="250" width="380" height="190" rx="14" />
          <rect x="160" y="238" width="400" height="14" rx="4" />
          <g stroke="#9aa0a8" fill="none">
            {Array.from({ length: 8 }, (_, i) => (
              <path key={i} d={`M${208 + i * 44} 264 V428`} />
            ))}
          </g>
          <rect x="190" y="330" width="62" height="42" rx="3" fill="none" stroke="#8A9099" />
          <path d="M198 342 h46 M198 352 h46 M198 362 h30" stroke="#8A9099" fill="none" />
          {/* conservator + pipe */}
          <rect x="150" y="150" width="130" height="44" rx="22" />
          <path d="M215 194 V238" fill="none" />
          <circle cx="215" cy="216" r="12" />
          {/* HV bushings */}
          <Bushing x={360} />
          <Bushing x={435} />
          <Bushing x={510} />
          {/* radiators */}
          <path d="M550 300 H565 M550 408 H565" fill="none" />
          <rect x="565" y="290" width="125" height="9" rx="3" />
          <rect x="565" y="410" width="125" height="9" rx="3" />
          {[575, 603, 631, 659].map((x) => (
            <rect key={x} x={x} y="299" width="20" height="111" rx="6" />
          ))}
        </g>
      </g>

      <g className="xf-callouts" fill="none" stroke="#EE2400" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path className="co-line" d="M205 150 L172 112 H138" />
        <path className="co-line" d="M559 60 L600 36 H650" />
        <path className="co-line" d="M250 400 H138" />
        <path className="co-line" d="M730 340 H790" />
        {[[205, 150], [559, 60], [250, 400], [730, 340]].map(([x, y]) => (
          <circle key={x} className="co-dot" cx={x} cy={y} r="5" fill="#EE2400" stroke="none" />
        ))}
      </g>
    </svg>
  );
}

export default function Transformer() {
  const root = useRef();

  usePinnedScene(root, (tl, q, el) => {
    sceneWipe(tl, q, el);
    tl.fromTo(q('.scene-text > *'), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1, stagger: 0.15 }, 0.8)
      // scales in from depth
      .fromTo(q('.xf-art'), { scale: 0.45, y: 60, opacity: 0, transformOrigin: '50% 85%' }, { scale: 1, y: 0, opacity: 1, duration: 2.6 }, 1)
      // callouts draw to the parts
      .fromTo(q('.co-line'), { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.9, stagger: 0.6 }, 3.6)
      .fromTo(q('.co-dot'), { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.3, stagger: 0.6 }, 3.6)
      .fromTo(q('.co-label, .co-legend'), { opacity: 0, x: (i, t) => (t.classList.contains('text-right') ? 14 : -14) }, { opacity: 1, x: 0, duration: 0.6, stagger: 0.6 }, 4.1)
      .to({}, { duration: 1 }); // hold
  });

  return (
    <SceneShell
      ref={root}
      id="transformer"
      photo="transformer.jpg"
      index={0}
      kicker="HV Transformer"
      title="Heavy iron. Zero guesswork."
      copy="We install and test high-voltage power transformers — from positioning and oil handling to final checks before energising."
      specs={['11 kV – 220 kV Class', 'Oil & Dry-Type MVA', 'IEC 60076 Tested']}
    >
      <div className="relative mx-auto w-full max-w-[860px]">
        <TransformerArt />
        <Callouts items={items} />
      </div>
    </SceneShell>
  );
}
