import { useRef } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap';

// Content honesty: nothing here is a claim. Every fact is a placeholder until the client confirms it.
const CARDS = [
  ['Safety record', '[CONFIRM: incident rate / safe working hours]'],
  ['Certifications', '[CONFIRM: ISO and other certifications held]'],
  ['Voltage range', '[CONFIRM: voltage classes handled]'],
  ['Experience', '[CONFIRM: years in operation / team size]'],
];

export default function Safety() {
  const root = useRef();
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop + ', ' + MQ.mobile, () => {
        gsap.from(gsap.utils.selector(root)('.sf-card'), {
          y: 50,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: root.current, start: 'top 70%', toggleActions: 'play none none reverse' },
        });
      });
    },
    { scope: root }
  );
  return (
    <section id="safety" ref={root} className="bg-mist px-5 py-24 pl-9 md:px-20 md:py-32">
      <div className="mx-auto max-w-6xl">
        <p className="kicker mb-3 text-signal">Safety and quality</p>
        <h2 data-reveal className="display max-w-3xl text-[clamp(2.2rem,5vw,4.5rem)] text-charcoal">Live equipment leaves no room for shortcuts.</h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map(([t, d]) => (
            <div key={t} className="sf-card rounded-2xl border border-charcoal/10 bg-white p-6">
              <div className="mb-6 h-[3px] w-10 bg-signal" />
              <h3 className="display text-xl text-charcoal">{t}</h3>
              <p className="placeholder-tag mt-4 inline-block text-steel">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
