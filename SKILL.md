---
name: cinematic-scroll-site
description: Use when building or editing a scroll-driven, animated company website with pinned product reveals, GSAP ScrollTrigger, Lenis, SVG line drawing or 3D/image-sequence scenes.
---

# Cinematic Scroll Site

## Goal
Scrolling tells one story. Every animation must explain the product or guide the eye.

## Work order
1. Read the brief and list the available assets. Report missing ones.
2. Write a storyboard: for each scene, what enters, what moves, what leaves, scroll length.
3. Build static, responsive layouts first.
4. Add smooth scroll, then one scene at a time. Check each before the next.
5. Run the QA checklist.

## Animation rules
- GSAP owns all scroll animation. Motion (Framer Motion) only for hover, menu and form states.
- Never let both libraries animate the same element.
- Register plugins once. In React use `useGSAP` with a scoped ref for cleanup.
- One timeline per pinned scene, with `scrub: 1`. Put ScrollTrigger on the timeline, not on child tweens.
- Use `ease: "none"` for scroll-mapped movement.
- Animate `transform` and `opacity`. Avoid width, height, top and left. Use heavy blur or filters sparingly.
- Sync Lenis with ScrollTrigger: call `ScrollTrigger.update` on Lenis scroll and drive `lenis.raf` from `gsap.ticker`.
- Call `ScrollTrigger.refresh()` after fonts and images load.
- Remove debug `markers` before delivery.

## Responsive and accessibility
- Use `gsap.matchMedia()`. Mobile gets shorter pins, simple reveals and no heavy 3D.
- With `prefers-reduced-motion`, show all content without pinning or smooth scroll.
- Text must be real HTML, readable with good contrast, and never hidden if scripts fail.

## Performance
- Lazy-load 3D and image sequences. Show a static poster first.
- Images in WebP/AVIF. GLB models compressed, target under 3 MB each.
- Preload image-sequence frames progressively and draw them on a canvas.
- Targets: LCP under 2.5s, CLS under 0.1, smooth scrolling on a mid-range phone.

## Content honesty
Never invent clients, project counts, years, certifications, voltage ratings or testimonials.
Use clearly marked placeholders such as [CONFIRM: voltage range].

## QA checklist
- Scroll down, scroll up, fast scroll, refresh mid-page
- 360px, 768px, 1440px widths
- Reduced motion on
- No console errors, no overlapping pins, no horizontal overflow
