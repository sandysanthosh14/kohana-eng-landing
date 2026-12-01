import { useState } from 'react';
import { motion } from 'motion/react';
import { useGSAP, ScrollTrigger } from '../lib/gsap';

const names = ['Transformer', 'Switchgear', 'GIS', 'LV board'];

export default function SideProgress() {
  const [s, setS] = useState({ visible: false, active: 0 });
  useGSAP(() => {
    const wrap = document.getElementById('scenes');
    if (!wrap) return;
    ScrollTrigger.create({
      trigger: wrap,
      start: 'top center',
      end: 'bottom center',
      onUpdate: (self) => {
        const active = Math.min(names.length - 1, Math.floor(self.progress * names.length));
        setS((p) => (p.active === active ? p : { ...p, active }));
      },
      onToggle: (self) => setS((p) => ({ ...p, visible: self.isActive })),
    });
  });
  return (
    <motion.nav
      aria-label="Product scenes"
      initial={false}
      animate={{ opacity: s.visible ? 1 : 0, x: s.visible ? 0 : 12 }}
      className="pointer-events-none fixed right-2 top-1/2 z-40 -translate-y-1/2 md:right-6"
    >
      <ol className="flex flex-col items-end gap-3">
        {names.map((n, i) => (
          <li key={n} className={`flex items-center gap-3 transition-opacity duration-300 ${i === s.active ? 'opacity-100' : 'opacity-40'}`}>
            <span className="kicker hidden text-[10px] text-charcoal md:block">{i === s.active ? n : ''}</span>
            <span className="display text-sm text-charcoal">0{i + 1}</span>
            <span className={`h-[3px] transition-all duration-300 ${i === s.active ? 'w-8 bg-signal' : 'w-3 bg-charcoal/40'}`} />
          </li>
        ))}
      </ol>
    </motion.nav>
  );
}
