import { forwardRef } from 'react';
import PhotoBg from './PhotoBg';

const SceneShell = forwardRef(function SceneShell({ id, index, kicker, title, copy, specs = [], children, extra, photo }, ref) {
  return (
    <section ref={ref} id={id} data-scene={index} className="relative h-[100svh] min-h-[600px] overflow-hidden bg-charcoal text-white">
      <div className="scene-wipe absolute inset-x-0 top-0 z-20 h-[3px] bg-signal shadow-[0_0_16px_3px_rgba(238,36,0,0.7)]" />
      <div className="scene-stage relative grid h-full grid-rows-[auto_1fr] items-center gap-3 px-5 pb-6 pl-9 pt-20 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:grid-rows-1 md:gap-8 md:px-20 md:pb-10 md:pt-24">
        {photo && (
          <div className="scene-photo absolute inset-0">
            <PhotoBg name={photo} opacity={0.62} className="grayscale-[.35] contrast-125 saturate-75" />
            <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-charcoal/25" />
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/90 via-transparent to-charcoal/60" />
        <div className="pointer-events-none absolute inset-0 bg-signal/10 mix-blend-multiply" />
        <span className="outline-num pointer-events-none absolute -bottom-4 right-3 text-[clamp(7rem,24vw,22rem)]" aria-hidden="true">0{index + 1}</span>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal/90 via-transparent to-charcoal/60" />
        <div className="pointer-events-none absolute inset-0 bg-signal/10 mix-blend-multiply" />
        <span className="outline-num pointer-events-none absolute -bottom-4 right-3 text-[clamp(7rem,24vw,22rem)]" aria-hidden="true">0{index + 1}</span>
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_60%_50%,black,transparent_75%)]" />
        <div className="scene-text relative z-10">
          <p className="kicker mb-2 text-signal md:mb-4">
            0{index + 1} / 04 — {kicker}
          </p>
          <h2 className="display text-[clamp(2.2rem,6vw,5.6rem)]">{title}</h2>
          <p className="scene-copy mt-3 max-w-md text-sm leading-relaxed text-white/70 md:mt-5 md:text-base">{copy}</p>
          {specs.length > 0 && (
            <ul className="mt-3 hidden flex-wrap gap-2 md:mt-6 md:flex">
              {specs.map((s) => (
                <li key={s} className="placeholder-tag text-steel">
                  {s}
                </li>
              ))}
            </ul>
          )}
          {extra}
        </div>
        <div className="scene-fig relative z-10 min-h-0 ">{children}</div>
      </div>
    </section>
  );
});

export default SceneShell;
