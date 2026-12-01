import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { scrollToHash } from '../lib/scroll';

const links = [
  ['Services', '#services'],
  ['Process', '#process'],
  ['Projects', '#projects'],
  ['Contact', '#contact'],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const go = (e, h) => {
    e.preventDefault();
    setOpen(false);
    scrollToHash(h);
  };

  return (
    <header className="fixed inset-x-0 top-3 z-50 flex justify-center px-3 md:px-6">
      <div className="relative w-full max-w-6xl">
        <div className="flex items-center justify-between rounded-full border border-charcoal/10 bg-white/95 py-1.5 pl-3 pr-2 shadow-[0_8px_30px_rgba(0,0,0,0.25)] backdrop-blur md:pr-2.5">
          <a href="#top" onClick={(e) => go(e, '#top')} aria-label="Kohana Engineering — home">
            <img src="/assets/logo.png" alt="Kohana Engineering" className="h-9 w-auto md:h-10" />
          </a>
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {links.slice(0, 3).map(([l, h]) => (
              <motion.a key={h} href={h} onClick={(e) => go(e, h)} whileHover={{ y: -2 }} className="rounded-full px-4 py-2 text-sm font-medium text-charcoal/80 hover:text-signal">
                {l}
              </motion.a>
            ))}
            <motion.a href="#contact" onClick={(e) => go(e, '#contact')} whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }} className="ml-2 rounded-full bg-signal px-5 py-2.5 text-sm font-semibold text-white">
              Talk to our engineers
            </motion.a>
          </nav>
          <button className="mr-1 grid h-10 w-10 place-items-center rounded-full bg-charcoal md:hidden" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>
            <span className="relative block h-3 w-5">
              <span className={`absolute left-0 top-0 h-0.5 w-5 bg-white transition-transform ${open ? 'translate-y-[5px] rotate-45' : ''}`} />
              <span className={`absolute bottom-0 left-0 h-0.5 w-5 bg-white transition-transform ${open ? '-translate-y-[5px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12 }}
              className="absolute inset-x-0 top-full mt-2 rounded-3xl bg-charcoal p-4 shadow-2xl md:hidden"
              aria-label="Mobile"
            >
              {links.map(([l, h], i) => (
                <motion.a
                  key={h}
                  href={h}
                  onClick={(e) => go(e, h)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0, transition: { delay: 0.05 * i } }}
                  className="display block border-b border-white/10 py-3 text-2xl text-white last:border-0"
                >
                  {l}
                </motion.a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
