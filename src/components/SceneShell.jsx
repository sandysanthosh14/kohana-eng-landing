import { forwardRef } from 'react';
import PhotoBg from './PhotoBg';

const SceneShell = forwardRef(function SceneShell({ id, index, kicker, title, copy, specs = [], children, extra, photo }, ref) {
  return (
    <section ref={ref} id={id} data-scene={index} className="relative h-[100svh] min-h-[600px] overflow-hidden bg-white text-charcoal">
      <div className="scene-wipe absolute inset-x-0 top-0 z-20 h-[3px] bg-signal shadow-[0_0_16px_3px_rgba(238,36,0,0.7)]" />
      <div className="scene-stage relative grid h-full grid-rows-[auto_1fr] items-center gap-3 px-5 pb-6 pl-9 pt-20 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:grid-rows-1 md:gap-8 md:px-20 md:pb-10 md:pt-24">
        {photo && (
          <div className="scene-photo absolute inset-0">
            <PhotoBg name={photo} opacity={0.4} className="grayscale contrast-110" />
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-white/30" />
          </div>
        )}
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_60%_50%,black,transparent_75%)]" />
        <div className="scene-text relative z-10">
          <p className="kicker mb-2 text-signal md:mb-4">
            0{index + 1} / 04 — {kicker}
          </p>
          <h2 className="display text-[clamp(2rem,5.2vw,4.6rem)]">{title}</h2>
          <p className="scene-copy mt-3 max-w-md text-sm leading-relaxed text-charcoal/70 md:mt-5 md:text-base">{copy}</p>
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
        <div className="scene-fig relative z-10 min-h-0 md:rounded-3xl md:border md:border-charcoal/10 md:bg-white/80 md:p-6 md:shadow-[0_30px_80px_rgba(27,29,31,0.12)]">{children}</div>
      </div>
    </section>
  );
});

export default SceneShell;
