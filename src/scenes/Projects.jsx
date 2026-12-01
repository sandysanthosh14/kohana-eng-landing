import { useRef } from 'react';
import { motion } from 'motion/react';
import { gsap, useGSAP, MQ } from '../lib/gsap';
import PhotoBg from '../components/PhotoBg';

const TILES = [
  ['HV Transformer', 'md:col-span-2 md:row-span-2'],
  ['Switchgear', ''],
  ['GIS Switchgear', ''],
  ['LV Switchboard', 'md:col-span-2'],
  ['Site work', ''],
];

function Placeholder({ label, photo }) {
  return (
    <div className="relative h-full w-full bg-charcoal">
      <PhotoBg name={photo} opacity={1} />
      <svg className="absolute inset-0 h-full w-full opacity-60" aria-hidden="true">
        <defs>
          <pattern id="pj-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M32 0 H0 V32" fill="none" stroke="#ffffff" strokeOpacity=".07" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#pj-grid)" />
        <line x1="0" y1="78%" x2="100%" y2="78%" stroke="#EE2400" strokeWidth="2" />
      </svg>
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
      <div className="absolute bottom-0 left-0 p-5 text-white">
        <p className="kicker text-signal">{label}</p>
        <p className="placeholder-tag mt-2 inline-block text-steel">[CONFIRM: project name · location · scope]</p>
        <p className="mt-2 text-[11px] text-steel">Photo placeholder</p>
      </div>
    </div>
  );
}

export default function Projects() {
  const root = useRef();
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop + ', ' + MQ.mobile, () => {
        gsap.utils.selector(root)('.pj-tile').forEach((t) => {
          gsap.fromTo(t, { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1, ease: 'power3.inOut', scrollTrigger: { trigger: t, start: 'top 85%', toggleActions: 'play none none reverse' } });        });
      });
    },
    { scope: root }
  );
  return (
    <section id="projects" ref={root} className="bg-white px-5 py-24 pl-9 md:px-20 md:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="kicker mb-3 text-signal">Projects</p>
        <h2 data-reveal className="display max-w-3xl text-[clamp(2.2rem,5vw,4.5rem)] text-charcoal">Work we have switched on.</h2>
        <div className="mt-12 grid auto-rows-[220px] gap-4 md:grid-cols-4 md:auto-rows-[200px]">
          {TILES.map(([l, span], i) => (
            <div key={l} className={`pj-tile overflow-hidden rounded-2xl ${span}`}>
              <motion.div className="h-full w-full" whileHover={{ scale: 1.06 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
                <Placeholder label={l} photo={`project-${i + 1}.jpg`} />
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
