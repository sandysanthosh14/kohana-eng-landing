Use these skills before writing code: `cinematic-scroll-site`, `frontend-design`, and the GSAP skills (`gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-react`, `gsap-performance`). If any skill is missing, tell me first.

# Project
Build a premium, fully animated, scroll-driven website for **Kohana Engineering Private Limited**, an electrical engineering company. Services: installation and testing of high-voltage transformers, switchgear, GIS switchgear and LV switchboards.

# Brand
- Use the attached logo file as it is. Do not redraw or distort it.
- Colours: charcoal #1B1D1F, signal red #EE2400, white #FFFFFF, steel grey #8A9099. Match them to the logo file.
- Fonts: a wide bold italic display font for headings (e.g. Exo 2), Inter for body text.
- Signature motif: the logo's three red speed lines become a "power line" that travels down the whole page and connects every section.
- Feel: precise, powerful, industrial. Dark cinematic product scenes, light content sections. No generic template look, no random particles.

# Stack
React + Vite, Tailwind CSS, GSAP (ScrollTrigger, SplitText, DrawSVG), @gsap/react, Lenis, Motion for UI micro-interactions only. React Three Fiber + drei only if real GLB models are provided.

# Storyboard
1. **Preloader (max 2s):** three red lines streak in from the left, then the logo is revealed with a clip-path wipe.
2. **Hero:** dark substation scene. Headline "Powering What Matters" (draft, client to approve) rises letter by letter with SplitText. The red power line starts here. Slow parallax on 3 layers. CTA: "Talk to our engineers".
3. **Power journey:** an SVG single-line diagram draws on scroll (DrawSVG): incoming HV → transformer → switchgear → LV switchboard. Each node lights up as the line reaches it.
4. **Product scenes (the main wow part):** each is a pinned full-screen scene with scrub.
   - **HV Transformer:** equipment scales in from depth; callout lines draw to bushings, tank and cooling radiators.
   - **Switchgear:** panels slide apart into an exploded view with labels.
   - **GIS Switchgear:** an x-ray style mask wipes across, showing the enclosed internals.
   - **LV Switchboard:** cabinets assemble one by one, doors open, indicator lamps switch on in sequence.
   Between scenes use clip-path wipes led by the red line. A side progress indicator shows 01–04.
5. **Services:** "Installation" and "Testing" as a horizontal scroll section on desktop, stacked cards on mobile. The testing card has an animated waveform.
6. **Process:** Site survey → Installation → Testing → Commissioning → Handover, on a timeline that fills on scroll. [CONFIRM with client]
7. **Safety and quality:** only client-confirmed facts. Use [CONFIRM] placeholders.
8. **Projects:** image reveal grid with hover zoom. Placeholders until real photos arrive.
9. **Contact:** all lights turn on, the power line ends at the CTA button. Magnetic button, enquiry form, phone, email, address placeholders. Tell me what backend the form needs.

# Assets
Look for product photos, layered PNG cutouts, GLB models or image sequences in `/public/assets`. Exploded, x-ray and door-opening effects need layered artwork or 3D models. If missing, build clean SVG line illustrations as labelled placeholders and give me a list of what to ask the client. Do not use unlicensed images.

# How to work
First give me the storyboard and file structure and wait for my approval. Then build the hero and the transformer scene only, so I can review the quality. After approval, build the rest. Follow all rules in the `cinematic-scroll-site` skill, including mobile, reduced motion, performance and content honesty.
