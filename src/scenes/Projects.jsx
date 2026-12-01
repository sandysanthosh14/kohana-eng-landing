import { useRef } from 'react';
import { motion } from 'motion/react';
import { gsap, useGSAP, MQ } from '../lib/gsap';
import PhotoBg from '../components/PhotoBg';

const TILES = [
  ['HV Transformer', '220 kV Power Transformer · Erection & Oil Filtration', 'md:col-span-2 md:row-span-2'],
  ['Switchgear', '33 kV AIS Bays · Relay & Breaker Testing', ''],
  ['GIS Switchgear', '132 kV GIS · SF6 Handling & PD Test', ''],
  ['LV Switchboard', '415 V PCC / MCC · Busbar & Interlocks', 'md:col-span-2'],
  ['Site Commissioning', 'Substation Energisation & Handover', ''],
];

function ProjectTile({ label, detail, photo }) {
  return (
    <div className="group relative h-full w-full bg-slate-surface">
      <PhotoBg name={photo} opacity={0.92} className="transition-transform duration-700 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5 text-white md:p-6">
        <span className="spec-pill inline-block text-white/90">{label}</span>
        <p className="mt-3 font-display text-sm font-medium tracking-tight text-white md:text-base">{detail}</p>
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
          gsap.fromTo(
            t,
            { clipPath: 'inset(0 0 100% 0)' },
            { clipPath: 'inset(0 0 0% 0)', duration: 0.9, ease: 'power3.inOut', scrollTrigger: { trigger: t, start: 'top 85%', toggleActions: 'play none none reverse' } }
          );
        });
      });
    },
    { scope: root }
  );
  return (
    <section id="projects" ref={root} className="border-t border-white/10 bg-ink px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="kicker mb-3 text-signal">Field Portfolio</p>
            <h2 data-reveal className="display max-w-2xl text-[clamp(2.2rem,4.5vw,3.8rem)] text-white">
              Work we have switched on.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/60">
            Representative installations spanning industrial substations, GIS bays, and low-voltage distribution centres.
          </p>
        </div>

        <div className="mt-12 grid auto-rows-[230px] gap-4 md:grid-cols-4 md:auto-rows-[220px]">
          {TILES.map(([l, detail, span], i) => (
            <div key={l} className={`pj-tile overflow-hidden rounded-2xl border border-white/10 ${span}`}>
              <motion.div className="h-full w-full" whileHover={{ scale: 1.02 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                <ProjectTile label={l} detail={detail} photo={`project-${i + 1}.jpg`} />
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
