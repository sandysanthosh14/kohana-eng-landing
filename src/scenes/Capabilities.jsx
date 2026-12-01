import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import PhotoBg from '../components/PhotoBg';

const EQUIPMENT = [
  {
    id: 'transformer',
    num: '01',
    name: 'HV Power Transformers',
    tag: '11 kV – 220 kV · Step-Down & Auto',
    photo: 'transformer.jpg',
    summary: 'Rigging, placement, oil filtration, bushing assembly, and full pre-commissioning diagnostics for utility and industrial substations.',
    deliverables: [
      'Unloading, jacking & plinth alignment',
      'Vacuum oil filtration & Buchholz / OTI / WTI checks',
      'Turns ratio, winding resistance & tan-delta testing',
      'Insulation resistance & polarization index (IR / PI)',
    ],
  },
  {
    id: 'switchgear',
    num: '02',
    name: 'AIS Switchgear Bays',
    tag: '11 kV – 33 kV · VCB & SF6 Panels',
    photo: 'switchgear.jpg',
    summary: 'Indoor and outdoor air-insulated switchgear erection, busbar torqueing, secondary wiring, and numerical relay protection testing.',
    deliverables: [
      'Panel alignment, busbar assembly & torque verification',
      'HV cable termination & hi-pot withstand testing',
      'Breaker timing, contact resistance (CRM) & vacuum checks',
      'Secondary injection & protection interlock verification',
    ],
  },
  {
    id: 'gis',
    num: '03',
    name: 'GIS Switchgear Systems',
    tag: '66 kV – 220 kV · SF6 Gas-Insulated',
    photo: 'gis.jpg',
    summary: 'Clean-room bay assembly, SF6 gas handling, leak detection, and partial discharge verification for compact high-voltage installations.',
    deliverables: [
      'Precision bay coupling in controlled dust-free conditions',
      'SF6 vacuuming, filling, dew-point & purity analysis',
      'UHF partial discharge (PD) & AC high-voltage testing',
      'Local control cubicle (LCC) & SCADA interlock checks',
    ],
  },
  {
    id: 'lv',
    num: '04',
    name: 'LV Switchboards & PCC',
    tag: '415 V – 690 V · Up to 6300 A',
    photo: 'lv-board.jpg',
    summary: 'Main power control centres, motor control centres, and busduct integration built for continuous industrial load distribution.',
    deliverables: [
      'PCC, MCC & APFC panel installation and busbar coupling',
      'ACB / MCCB primary injection & trip-unit calibration',
      'Earth continuity, loop impedance & phase sequence checks',
      'Load-bank functional verification & handover dossier',
    ],
  },
];

export default function Capabilities() {
  const [active, setActive] = useState(0);
  const item = EQUIPMENT[active];

  return (
    <section id="capabilities" className="relative border-t border-white/10 bg-charcoal px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="kicker mb-3 text-signal">Core Equipment</p>
            <h2 data-reveal className="display max-w-2xl text-[clamp(2.2rem,4.5vw,3.8rem)] text-white">
              Engineered for every voltage class.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/60">
            Select a discipline to inspect our on-site erection scope, diagnostic testing protocols, and commissioning deliverables.
          </p>
        </div>

        {/* Selector Tabs */}
        <div className="mt-10 grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-3" role="tablist" aria-label="Equipment categories">
          {EQUIPMENT.map((eq, i) => {
            const isSel = i === active;
            return (
              <button
                key={eq.id}
                role="tab"
                aria-selected={isSel}
                onClick={() => setActive(i)}
                className={`group relative rounded-2xl border p-4 text-left transition-all duration-300 md:p-5 ${
                  isSel
                    ? 'border-signal/60 bg-slate-surface shadow-[0_12px_36px_rgba(225,45,25,0.12)]'
                    : 'border-white/10 bg-ink/70 hover:border-white/20 hover:bg-slate-surface/60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-mono text-xs ${isSel ? 'text-signal' : 'text-steel'}`}>{eq.num}</span>
                  <span className={`h-1.5 w-1.5 rounded-full transition-colors ${isSel ? 'bg-signal' : 'bg-white/15'}`} />
                </div>
                <p className={`mt-3 font-display text-base font-semibold tracking-tight md:text-lg ${isSel ? 'text-white' : 'text-white/75 group-hover:text-white'}`}>
                  {eq.name}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Equipment Showcase Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 grid overflow-hidden rounded-3xl border border-white/10 bg-ink shadow-[0_24px_80px_rgba(0,0,0,0.45)] lg:grid-cols-[1.15fr_1fr]"
          >
            {/* High-Res Photo Side */}
            <div className="relative min-h-[280px] overflow-hidden bg-slate-surface lg:min-h-[460px]">
              <PhotoBg name={item.photo} opacity={0.92} className="transition-transform duration-700 hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-ink" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-center justify-between gap-2 lg:bottom-6 lg:left-6">
                <span className="spec-pill text-white/90">{item.tag}</span>
              </div>
            </div>

            {/* Technical Scope Side */}
            <div className="flex flex-col justify-between p-7 md:p-10">
              <div>
                <div className="flex items-center gap-3">
                  <span className="kicker text-signal">Discipline {item.num}</span>
                  <span className="h-px flex-1 bg-white/10" />
                </div>
                <h3 className="display mt-4 text-3xl text-white md:text-4xl">{item.name}</h3>
                <p className="mt-4 text-sm leading-relaxed text-white/65 md:text-base">{item.summary}</p>

                <ul className="mt-7 grid gap-3 border-t border-white/10 pt-6">
                  {item.deliverables.map((d) => (
                    <li key={d} className="flex items-start gap-3 text-sm text-white/85">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-signal" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

