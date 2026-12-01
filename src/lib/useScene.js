import { gsap, useGSAP, MQ } from './gsap';

/**
 * Pinned, scrubbed scene. One timeline, ScrollTrigger on the timeline.
 * Final state lives in the DOM; animations use fromTo so reduced-motion
 * users (no pin, no tweens) see the finished scene.
 */
export function usePinnedScene(ref, build) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ d: MQ.desktop, m: MQ.mobile }, (ctx) => {
        const { d } = ctx.conditions;
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: ref.current,
            start: 'top top',
            end: d ? '+=260%' : '+=160%',
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
        build(tl, gsap.utils.selector(ref.current), ref.current, d);
      });
    },
    { scope: ref }
  );
}

/** Shared wipe-in at the start of every scene (red line leads a clip-path). */
export function sceneWipe(tl, q, root) {
  tl.fromTo(q('.scene-stage'), { clipPath: 'inset(0% 0% 100% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1 }, 0)
    .fromTo(q('.scene-wipe'), { y: 0, opacity: 1 }, { y: () => root.offsetHeight - 3, duration: 1 }, 0)
    .to(q('.scene-wipe'), { opacity: 0, duration: 0.15 }, 0.95)
    .fromTo(q('.scene-photo'), { scale: 1.18 }, { scale: 1, duration: 9 }, 0);
}
