/**
 * Labels for SVG callouts. Desktop: positioned over the figure (viewBox coords).
 * Mobile: compact numbered legend below the figure.
 */
export default function Callouts({ vb = [900, 520], items }) {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 hidden md:block">
        {items.map((it) => (
          <div
            key={it.id}
            className="absolute"
            style={{
              left: `${(it.x / vb[0]) * 100}%`,
              top: `${(it.y / vb[1]) * 100}%`,
              transform: `translate(${it.align === 'right' ? '-100%' : '0'}, -50%)`,
            }}
          >
            <div className={`co-label w-[7.5rem] rounded-md bg-charcoal/70 px-2 py-1 text-[11px] leading-tight text-white backdrop-blur-sm ${it.align === 'right' ? 'text-right' : 'text-left'}`}>
              <b className="font-display block text-[12px] font-semibold tracking-tight">{it.title}</b>
              <span className="font-mono text-[10px] text-white/60">{it.sub}</span>
            </div>
          </div>
        ))}
      </div>
      <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-[11px] text-white md:hidden">
        {items.map((it, i) => (
          <li key={it.id} className="co-legend flex items-baseline gap-2">
            <span className="display text-signal">{i + 1}</span>
            <b className="display">{it.title}</b>
          </li>
        ))}
      </ul>
    </>
  );
}
