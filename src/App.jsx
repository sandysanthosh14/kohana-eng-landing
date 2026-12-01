import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, SplitText, useGSAP, MQ } from './lib/gsap';
import Cursor from './components/Cursor';
import Marquee from './components/Marquee';
import { lenisRef } from './lib/scroll';
import Preloader from './components/Preloader';
import Header from './components/Header';
import PowerLine from './components/PowerLine';
import SideProgress from './components/SideProgress';
import Hero from './scenes/Hero';
import PowerJourney from './scenes/PowerJourney';
import Transformer from './scenes/Transformer';
import Switchgear from './scenes/Switchgear';
import Gis from './scenes/Gis';
import LvBoard from './scenes/LvBoard';
import Services from './scenes/Services';
import Process from './scenes/Process';
import Safety from './scenes/Safety';
import Projects from './scenes/Projects';
import Contact from './scenes/Contact';

export default function App() {
  const [ready, setReady] = useState(false);
  const lenis = useRef(null);

  // Smooth scroll — Lenis driven by the GSAP ticker, synced with ScrollTrigger.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const l = new Lenis({ lerp: 0.09 });
    lenis.current = l;
    lenisRef.current = l;
    l.stop();
    l.on('scroll', ScrollTrigger.update);
    const tick = (t) => l.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      l.destroy();
      lenis.current = lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (ready) lenis.current?.start();
  }, [ready]);

  // Masked line reveal for every [data-reveal] heading.
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MQ.desktop + ', ' + MQ.mobile, () => {
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, { yPercent: 110, duration: 1.1, stagger: 0.12, ease: 'power4.out', scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none reverse' } }),
        });
      });
    });
  });

  // Re-measure after fonts and images load.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);
    return () => window.removeEventListener('load', refresh);
  }, []);

  return (
    <>
      <Preloader onDone={() => setReady(true)} />
      <Header />
      <PowerLine />
      <Cursor />
      <SideProgress />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <PowerJourney />
        <div id="scenes">
          <Transformer />
          <Switchgear />
          <Gis />
          <LvBoard />
        </div>
        <Services />
        <Process />
        <Safety />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
