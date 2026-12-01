import { useRef } from 'react';
import { usePinnedScene, sceneWipe } from '../lib/useScene';
import SceneShell from '../components/SceneShell';
import Callouts from '../components/Callouts';

const items = [
  { id: 'bus', x: 142, y: 138, align: 'right', title: 'Busbar enclosure', sub: 'Sealed gas compartment' },
  { id: 'dis', x: 190, y: 340, align: 'right', title: 'Disconnector', sub: 'Isolation' },
  { id: 'cb', x: 524, y: 212, title: 'Breaker interrupter', sub: 'Contacts inside' },
  { id: 'cab', x: 530, y: 440, title: 'Cable termination', sub: 'Outgoing feeder' },
];

function Exterior() {
  return (
    <svg viewBox="0 0 900 520" className="gis-ext block h-auto w-full" role="img" aria-label="Line illustration of a gas-insulated switchgear bay, with an x-ray view of the internals">
      <g fill="rgba(20,22,23,0.72)" stroke="#E4E7EA" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        <path d="M130 490 H770" stroke="#8A9099" opacity=".5" fill="none" />
        <path d="M200 166 V490 M700 166 V490" stroke="#9aa0a8" fill="none" />
        <rect x="150" y="110" width="600" height="56" rx="28" />
        {[250, 450, 650].map((x) => (
          <rect key={x} x={x} y="102" width="10" height="72" rx="2" />
        ))}
        <rect x="260" y="166" width="60" height="64" />
        <rect x="210" y="230" width="190" height="60" rx="30" />
        <rect x="400" y="166" width="100" height="200" rx="14" />
        <rect x="392" y="166" width="116" height="10" rx="2" />
        <rect x="392" y="356" width="116" height="10" rx="2" />
        <rect x="410" y="366" width="80" height="64" rx="4" />
        <path d="M410 430 L390 470 H510 L490 430 Z" />
        <rect x="640" y="250" width="140" height="190" rx="6" />
        <rect x="654" y="266" width="112" height="70" rx="3" stroke="#9aa0a8" fill="none" />
        <circle cx="672" cy="372" r="6" fill="#EE2400" stroke="none" />
        <circle cx="694" cy="372" r="6" fill="#1B1D1F" stroke="#8A9099" />
        <path d="M660 404 H760" stroke="#9aa0a8" fill="none" />
      </g>
    </svg>
  );
}

function Interior() {
  const dash = '2 9';
  return (
    <svg viewBox="0 0 900 520" className="block h-auto w-full" aria-hidden="true">
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {/* gas-filled volume hint */}
        <g stroke="#8A9099" strokeOpacity=".6" strokeWidth="2" strokeDasharray={dash}>
          <path d="M175 122 H725 M175 154 H725 M440 190 V345 M470 190 V345 M225 244 H385 M225 276 H385" />
        </g>
        {/* conductors */}
        <g stroke="#EE2400" strokeWidth="8">
          <path d="M162 138 H738" />
          <path d="M290 138 V260" />
          <path d="M450 176 V430" />
        </g>
        {/* disconnector blade + contacts */}
        <g stroke="#EE2400" strokeWidth="5">
          <path d="M290 260 L350 260" />
          <path d="M378 260 H450" />
        </g>
        <path d="M350 260 L372 240" stroke="#fff" strokeWidth="4" />
        <circle cx="290" cy="260" r="6" fill="#fff" stroke="none" />
        {/* spacers (insulators) */}
        <g stroke="#fff" strokeWidth="3">
          {[255, 455, 655].map((x) => (
            <ellipse key={x} cx={x} cy="138" rx="8" ry="24" />
          ))}
          <ellipse cx="450" cy="190" rx="26" ry="7" />
          <ellipse cx="450" cy="342" rx="26" ry="7" />
        </g>
        {/* interrupter */}
        <g stroke="#fff" strokeWidth="3">
          <rect x="428" y="222" width="44" height="86" rx="8" />
          <path d="M436 268 H464" />
        </g>
        <g stroke="#EE2400" strokeWidth="5">
          <path d="M450 222 V262 M450 276 V308" />
        </g>
        {/* cable stress cone */}
        <path d="M426 396 H474 M434 410 H466" stroke="#fff" strokeWidth="3" />
      </g>
    </svg>
  );
}

export default function Gis() {
  const root = useRef();

  usePinnedScene(root, (tl, q, el, d) => {
    sceneWipe(tl, q, el);
    tl.fromTo(q('.scene-text > *'), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1, stagger: 0.15 }, 0.8)
      .fromTo(q('.gis-ext'), { opacity: 0, y: 40, scale: 0.9, transformOrigin: '50% 70%' }, { opacity: 1, y: 0, scale: 1, duration: 1.4 }, 1)
      // x-ray scan: mask wipes across and reveals internals
      .fromTo(q('.gis-scan'), { x: 0, opacity: 0 }, { x: () => q('.gis-fig')[0].offsetWidth - 3, opacity: 1, duration: 3 }, 2.6)
      .fromTo(q('.gis-int'), { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 3 }, 2.6)
      .to(q('.gis-ext'), { opacity: 0.4, duration: 3 }, 2.6)
      .to(q('.gis-scan'), { opacity: 0, duration: 0.3 }, 5.7)
      .fromTo(q('.co-line'), { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.6, stagger: 0.4 }, 5.6)
      .fromTo(q('.co-dot'), { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.3, stagger: 0.4 }, 5.6)
      .fromTo(q('.co-label, .co-legend'), { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.4 }, 5.9)
      .to({}, { duration: 1 });
  });

  return (
    <SceneShell
      ref={root}
      id="gis"
      photo="gis.jpg"
      index={2}
      kicker="GIS Switchgear"
      title="See through the steel."
      copy="Gas-insulated switchgear hides everything live inside sealed metal enclosures. Our x-ray view shows what we install, connect and test."
      specs={['66 kV – 220 kV GIS', 'SF6 Gas-Insulated', 'PD & Dew-Point Tested']}
    >
      <div className="relative mx-auto w-full max-w-[860px]">
        <div className="gis-fig relative">
          <Exterior />
          <div className="gis-int absolute inset-0">
            <Interior />
          </div>
          <div className="gis-scan pointer-events-none absolute inset-y-0 left-0 z-10 w-[3px] bg-signal opacity-0 shadow-[0_0_22px_6px_rgba(238,36,0,0.7)]" />
          <svg viewBox="0 0 900 520" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
            <g fill="none" stroke="#EE2400" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path className="co-line" d="M170 138 H146" />
              <path className="co-line" d="M250 290 V340 H196" />
              <path className="co-line" d="M472 262 L505 212 H518" />
              <path className="co-line" d="M470 408 L506 440 H524" />
              {[[170, 138], [250, 290], [472, 262], [470, 408]].map(([x, y]) => (
                <circle key={x} className="co-dot" cx={x} cy={y} r="5" fill="#EE2400" stroke="none" />
              ))}
            </g>
          </svg>
        </div>
        <Callouts items={items} />
      </div>
    </SceneShell>
  );
}
