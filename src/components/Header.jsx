import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { scrollToHash } from '../lib/scroll';

const links = [
  ['Capabilities', '#capabilities'],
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
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4 md:px-8">
      <div className="relative w-full max-w-7xl">
        <div className="flex items-center justify-between rounded-full border border-white/10 bg-ink/80 py-2 pl-4 pr-2 shadow-[0_16px_48px_rgba(0,0,0,0.45)] backdrop-blur-xl md:pl-5 md:pr-2.5">
          <a href="#top" onClick={(e) => go(e, '#top')} aria-label="Kohana Engineering — home" className="flex items-center">
            <img src="/assets/logo.png" alt="Kohana Engineering" className="h-8 w-auto rounded-md bg-white px-2.5 py-0.5 md:h-9" />
          </a>
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {links.slice(0, 4).map(([l, h]) => (
              <a
                key={h}
                href={h}
                onClick={(e) => go(e, h)}
                className="rounded-full px-4 py-2 text-[13px] font-medium tracking-tight text-white/70 transition-colors hover:bg-white/[0.06] hover:text-white"
              >
                {l}
              </a>
            ))}
            <motion.a
              href="#contact"
              onClick={(e) => go(e, '#contact')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="ml-2 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13px] font-semibold text-charcoal transition-colors hover:bg-signal hover:text-white"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
              Request Consultation
            </motion.a>
          </nav>
          <button
            className="mr-1 grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.06] md:hidden"
            aria-expanded={open}
            aria-label="Menu"
            onClick={() => setOpen(!open)}
          >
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
              className="absolute inset-x-0 top-full mt-2 rounded-3xl border border-white/10 bg-ink/95 p-5 shadow-2xl backdrop-blur-xl md:hidden"
              aria-label="Mobile"
            >
              {links.map(([l, h], i) => (
                <motion.a
                  key={h}
                  href={h}
                  onClick={(e) => go(e, h)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0, transition: { delay: 0.04 * i } }}
                  className="display block border-b border-white/10 py-3.5 text-2xl text-white last:border-0"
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
