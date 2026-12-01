import { forwardRef } from 'react';
import PhotoBg from './PhotoBg';

const SceneShell = forwardRef(function SceneShell({ id, index, kicker, title, copy, specs = [], children, extra, photo }, ref) {
  return (
    <section ref={ref} id={id} data-scene={index} className="relative h-[100svh] min-h-[600px] overflow-hidden border-t border-white/[0.06] bg-charcoal text-white">
      <div className="scene-wipe absolute inset-x-0 top-0 z-20 h-[2px] bg-signal shadow-[0_0_16px_2px_rgba(225,45,25,0.65)]" />
      <div className="scene-stage relative grid h-full grid-rows-[auto_1fr] items-center gap-3 px-5 pb-6 pl-9 pt-20 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:grid-rows-1 md:gap-10 md:px-20 md:pb-10 md:pt-24">
        {photo && (
          <div className="scene-photo absolute inset-0">
            <PhotoBg name={photo} opacity={0.45} className="grayscale-[.45] contrast-110 saturate-75" />
            <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/85 to-charcoal/35" />
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-charcoal/60" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(225,45,25,0.06),transparent_60%)]" />
        <span className="outline-num pointer-events-none absolute -bottom-4 right-4 text-[clamp(7rem,22vw,20rem)]" aria-hidden="true">0{index + 1}</span>
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_60%_50%,black,transparent_75%)]" />
        <div className="scene-text relative z-10">
          <p className="kicker mb-2 text-signal md:mb-4">
            0{index + 1} / 04 — {kicker}
          </p>
          <h2 className="display text-[clamp(2.2rem,5.4vw,4.8rem)]">{title}</h2>
          <p className="scene-copy mt-3 max-w-md text-sm leading-relaxed text-white/70 md:mt-5 md:text-base">{copy}</p>
          {specs.length > 0 && (
            <ul className="mt-4 hidden flex-wrap gap-2 md:mt-6 md:flex">
              {specs.map((s) => (
                <li key={s} className="spec-pill text-white/80">
                  {s}
                </li>
              ))}
            </ul>
          )}
          {extra}
        </div>
        <div className="scene-fig relative z-10 min-h-0">{children}</div>
      </div>
    </section>
  );
});

export default SceneShell;
