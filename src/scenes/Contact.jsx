import { useRef, useState } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap';
import Magnetic from '../components/Magnetic';

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT; // e.g. Formspree / Web3Forms / your own API

const field =
  'w-full rounded-xl border border-charcoal/15 bg-mist px-4 py-3 text-charcoal placeholder:text-charcoal/40 focus:border-signal focus:outline-none';

export default function Contact() {
  const root = useRef();
  const [status, setStatus] = useState('idle'); // idle | sending | sent | demo | error

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop + ', ' + MQ.mobile, () => {
        // All the lights turn on as the power line arrives.
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'top 5%', scrub: 1 },
        });
        tl.fromTo(q('.ct-veil'), { opacity: 0.82 }, { opacity: 0, duration: 1.6 }, 0)
          .fromTo(q('.ct-lamp'), { fill: '#555a60' }, { fill: '#FFF3D6', duration: 0.4, stagger: 0.12 }, 0)
          .fromTo(q('.ct-lamp-glow'), { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.12 }, 0)
          .fromTo(q('.ct-glow'), { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 1.5 }, 0)
          .fromTo(q('.ct-wire'), { scaleX: 0 }, { scaleX: 1, duration: 1.2, transformOrigin: '0% 50%' }, 0.8)
          .fromTo(q('.ct-btn-ring'), { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.4 }, 2);
      });
    },
    { scope: root }
  );

  async function onSubmit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    if (!ENDPOINT) {
      console.info('Enquiry (demo mode, no backend connected):', data);
      setStatus('demo');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error(res.statusText);
      setStatus('sent');
      e.target.reset();
    } catch {
      setStatus('error');
    }
  }

  return (
    <section id="contact" ref={root} className="relative overflow-hidden bg-white px-5 pb-12 pl-9 pt-24 text-charcoal md:px-20 md:pt-32">
      <div className="ct-veil pointer-events-none absolute inset-0 z-20 bg-charcoal" aria-hidden="true" />
      <div className="ct-glow pointer-events-none absolute left-1/2 top-0 h-[70%] w-[120%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(238,36,0,0.07),transparent_65%)]" />
      <div className="absolute inset-x-0 top-0 h-6 bg-charcoal" />
      <svg className="absolute inset-x-0 top-0 h-6 w-full" viewBox="0 0 800 24" preserveAspectRatio="none" aria-hidden="true">
        {Array.from({ length: 8 }, (_, i) => (
          <g key={i}>
            <rect className="ct-lamp-glow" x={30 + i * 98} y="2" width="76" height="20" rx="10" fill="#FFF3D6" opacity=".25" />
            <rect className="ct-lamp" x={36 + i * 98} y="6" width="64" height="8" rx="4" fill="#FFF3D6" />
          </g>
        ))}
      </svg>

      <div className="relative mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
        <div>
          <p className="ct-lit kicker mb-3 text-signal">Contact</p>
          <h2 className="ct-lit display text-[clamp(2.4rem,6vw,5.5rem)]">Let's switch it on.</h2>
          <p className="ct-lit mt-5 max-w-md text-charcoal/70">Tell us about your site, equipment and timeline. An engineer will get back to you.</p>
          <dl className="ct-lit mt-10 grid gap-5 text-sm">
            {[
              ['Phone', '[CONFIRM: phone]'],
              ['Email', '[CONFIRM: email]'],
              ['Address', '[CONFIRM: registered / site office address]'],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="kicker text-steel">{k}</dt>
                <dd className="mt-1 text-charcoal">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <form id="enquiry" onSubmit={onSubmit} className="ct-lit grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-xs text-steel">
              Name
              <input required name="name" autoComplete="name" className={field} placeholder="Your name" />
            </label>
            <label className="grid gap-1.5 text-xs text-steel">
              Company
              <input name="company" autoComplete="organization" className={field} placeholder="Company" />
            </label>
            <label className="grid gap-1.5 text-xs text-steel">
              Phone
              <input name="phone" type="tel" autoComplete="tel" className={field} placeholder="+__ ____ ______" />
            </label>
            <label className="grid gap-1.5 text-xs text-steel">
              Email
              <input required name="email" type="email" autoComplete="email" className={field} placeholder="you@company.com" />
            </label>
          </div>
          <label className="grid gap-1.5 text-xs text-steel">
            Equipment / project
            <select name="equipment" className={field} defaultValue="">
              <option value="" disabled className="text-black">Select…</option>
              {['HV transformer', 'Switchgear', 'GIS switchgear', 'LV switchboard', 'Testing only', 'Other'].map((o) => (
                <option key={o} className="text-black">{o}</option>
              ))}
            </select>
          </label>
          <label className="grid gap-1.5 text-xs text-steel">
            Message
            <textarea name="message" rows="4" className={field} placeholder="Site location, voltage level, timeline…" />
          </label>
          <p role="status" className="min-h-5 text-sm text-charcoal/80">
            {status === 'sending' && 'Sending…'}
            {status === 'sent' && 'Thank you — we will be in touch.'}
            {status === 'demo' && 'Demo mode: the form is not connected to a backend yet, so nothing was sent.'}
            {status === 'error' && 'Something went wrong. Please call or email us instead.'}
          </p>
        </form>
      </div>

      {/* the power line ends at the CTA */}
      <div className="relative mx-auto mt-6 flex max-w-6xl items-center md:mt-10">
        <div className="ct-wire h-[3px] flex-1 bg-signal shadow-[0_0_14px_2px_rgba(238,36,0,0.6)]" />
        <Magnetic>
          <button form="enquiry" type="submit" className="ct-lit relative rounded-full bg-signal px-8 py-4 text-sm font-semibold text-white">
            <span className="ct-btn-ring absolute -inset-2 rounded-full border-2 border-signal/60" aria-hidden="true" />
            Send enquiry
          </button>
        </Magnetic>
      </div>

      <footer className="relative mx-auto mt-16 flex max-w-6xl flex-col items-start justify-between gap-4 border-t border-charcoal/10 pt-6 text-xs text-steel md:flex-row md:items-center">
        <img src="/assets/logo.png" alt="Kohana Engineering" className="h-10 w-auto" />
        <div><p>© {new Date().getFullYear()} Kohana Engineering Private Limited</p><p className="mt-1 text-[10px] opacity-70">Placeholder photos: Wikimedia Commons — PtiBzh (CC0), Wdwd and Wtshymanski (CC BY-SA 3.0).</p></div>
      </footer>
    </section>
  );
}
