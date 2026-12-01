import { useRef, useState } from 'react';
import { gsap, useGSAP, MQ } from '../lib/gsap';

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT;

const field =
  'w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 transition-colors focus:border-signal focus:bg-white/[0.06] focus:outline-none';

export default function Contact() {
  const root = useRef();
  const [status, setStatus] = useState('idle');

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop + ', ' + MQ.mobile, () => {
        gsap.from(gsap.utils.selector(root)('.ct-item'), {
          y: 28,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: root.current, start: 'top 75%', toggleActions: 'play none none reverse' },
        });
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
    <section id="contact" ref={root} className="relative overflow-hidden border-t border-white/10 bg-charcoal px-6 pb-12 pt-24 text-white md:px-10 md:pt-32">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[55%] w-[110%] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(225,45,25,0.12),transparent_65%)]" />

      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.15fr]">
        <div className="ct-item">
          <p className="kicker mb-3 text-signal">Start a Project</p>
          <h2 data-reveal className="display text-[clamp(2.4rem,5.2vw,4.6rem)]">Let's switch it on.</h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/65 md:text-base">
            Share your site location, voltage class, equipment scope, and target timeline. An engineering lead will respond promptly.
          </p>
          <dl className="mt-10 grid gap-6 text-sm">
            {[
              ['Engineering Desk', 'Direct site & tender enquiries'],
              ['Email', 'enquiry@kohanaengineering.com'],
              ['Operations', 'Pan-India HV & LV substation sites'],
            ].map(([k, v]) => (
              <div key={k} className="border-l-2 border-signal/60 pl-4">
                <dt className="kicker text-steel">{k}</dt>
                <dd className="mt-1 font-medium text-white/90">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <form id="enquiry" onSubmit={onSubmit} className="ct-item grid gap-4 rounded-3xl border border-white/10 bg-ink/80 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-md md:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="grid gap-1.5 text-xs text-steel">
              Name
              <input required name="name" autoComplete="name" className={field} placeholder="Your name" />
            </label>
            <label className="grid gap-1.5 text-xs text-steel">
              Company
              <input name="company" autoComplete="organization" className={field} placeholder="Company name" />
            </label>
            <label className="grid gap-1.5 text-xs text-steel">
              Phone
              <input name="phone" type="tel" autoComplete="tel" className={field} placeholder="+91 ____ ______" />
            </label>
            <label className="grid gap-1.5 text-xs text-steel">
              Email
              <input required name="email" type="email" autoComplete="email" className={field} placeholder="you@company.com" />
            </label>
          </div>
          <label className="grid gap-1.5 text-xs text-steel">
            Equipment / Scope
            <select name="equipment" className={field} defaultValue="">
              <option value="" disabled className="text-black">Select equipment or service…</option>
              {['HV Power Transformer', 'AIS Switchgear', 'GIS Switchgear', 'LV Switchboard / PCC', 'Testing & Commissioning Only', 'Other'].map((o) => (
                <option key={o} className="text-black">{o}</option>
              ))}
            </select>
          </label>
          <label className="grid gap-1.5 text-xs text-steel">
            Project Details
            <textarea name="message" rows="4" className={field} placeholder="Site location, voltage level, MVA/rating, and schedule…" />
          </label>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
            <p role="status" className="text-xs text-white/75">
              {status === 'sending' && 'Sending enquiry…'}
              {status === 'sent' && 'Thank you — our engineering team will be in touch.'}
              {status === 'demo' && 'Demo mode: form endpoint not connected yet.'}
              {status === 'error' && 'Something went wrong. Please email us directly.'}
            </p>
            <button type="submit" className="rounded-full bg-signal px-8 py-3.5 text-sm font-medium text-white shadow-[0_10px_32px_rgba(225,45,25,0.35)] transition-colors hover:bg-ember">
              Send Enquiry →
            </button>
          </div>
        </form>
      </div>

      <footer className="relative mx-auto mt-20 flex max-w-7xl flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-steel md:flex-row md:items-center">
        <img src="/assets/logo.png" alt="Kohana Engineering" className="h-8 w-auto rounded-md bg-white px-2.5 py-0.5" />
        <p>© {new Date().getFullYear()} Kohana Engineering Private Limited. All rights reserved.</p>
      </footer>
    </section>
  );
}
