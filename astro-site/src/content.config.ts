import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/* A case-study section. Each section has a `type` that maps to a component
   in CaseStudy.astro. Add a new type there + here to extend the system. */
const section = z.discriminatedUnion('type', [
  // Intro "design steps" row with numbered cards
  z.object({
    type: z.literal('steps'),
    title: z.string(),
    intro: z.string().optional(),
    image: z.string().optional(),
    tone: z.enum(['light', 'dark']).default('light'),
    steps: z.array(
      z.object({
        label: z.string(),
        text: z.string(),
        href: z.string().optional(),
      })
    ),
  }),
  // Dark section with an image + a wall of post-it notes
  z.object({
    type: z.literal('postits'),
    title: z.string(),
    intro: z.string().optional(),
    image: z.string().optional(),
    postits: z.array(z.object({ title: z.string(), text: z.string() })),
  }),
  // Two-up (or more) image gallery with captions.
  // variant 'carousel' = horizontal scroll row with prev/next buttons.
  z.object({
    type: z.literal('gallery'),
    title: z.string().optional(),
    intro: z.string().optional(),
    tone: z.enum(['light', 'dark']).default('dark'),
    variant: z.enum(['grid', 'carousel', 'devices', 'frame', 'marquee']).default('grid'),
    align: z.enum(['start', 'center']).default('start'), // devices: center when the row fits
    wide: z.boolean().default(false), // devices: larger items (for landscape cards/laptops)

    items: z.array(z.object({ caption: z.string().optional(), image: z.string() })),
    // optional auto-scrolling marquee strip rendered under the gallery (e.g. a component library)
    strip: z.array(z.object({ image: z.string() })).optional(),
    // optional "what we shipped" feature list rendered under the screens
    features: z.array(z.object({ label: z.string(), text: z.string().optional() })).optional(),
  }),
  // Plain text block
  z.object({
    type: z.literal('text'),
    title: z.string().optional(),
    body: z.string(),
    image: z.string().optional(),
    imageCaption: z.string().optional(),
    tone: z.enum(['light', 'dark']).default('light'),
  }),
  // App-store / download row: QR tiles with platform labels
  z.object({
    type: z.literal('stores'),
    title: z.string().optional(),
    intro: z.string().optional(),
    items: z.array(
      z.object({
        image: z.string(),
        label: z.string(),
        sub: z.string().optional(),
        href: z.string().optional(),
      })
    ),
  }),
  // Composite "research" band: one numbered section holding several sub-blocks
  // (artefact galleries + card lists), so a whole phase reads as a single section.
  z.object({
    type: z.literal('research'),
    title: z.string(),
    intro: z.string().optional(),
    blocks: z.array(
      z.discriminatedUnion('kind', [
        z.object({
          kind: z.literal('gallery'),
          heading: z.string().optional(),
          intro: z.string().optional(),
          variant: z.enum(['grid', 'carousel', 'frame']).default('grid'),
          items: z.array(z.object({ image: z.string(), caption: z.string().optional() })),
        }),
        z.object({
          kind: z.literal('cards'),
          heading: z.string().optional(),
          intro: z.string().optional(),
          items: z.array(z.object({ title: z.string(), text: z.string() })),
        }),
      ])
    ),
  }),
  // Figma / iframe embed
  z.object({
    type: z.literal('embed'),
    title: z.string().optional(),
    intro: z.string().optional(),
    src: z.string(),
    height: z.number().default(700),
  }),
  // Before / after image comparison slider — one or more pages, arrows/swipe to switch
  z.object({
    type: z.literal('compare'),
    title: z.string().optional(),
    intro: z.string().optional(),
    beforeLabel: z.string().default('Before'),
    afterLabel: z.string().default('After'),
    tall: z.boolean().default(false), // full-page compare: grip follows the viewport, page scrolls through
    pages: z
      .array(
        z.object({
          label: z.string(),
          before: z.string(),
          after: z.string(),
          ratio: z.string().default('1400 / 900'), // CSS aspect-ratio of this page's frame
        })
      )
      .min(1),
    // optional "what we shipped" feature list rendered under the compare slider
    features: z.array(z.object({ label: z.string(), text: z.string().optional() })).optional(),
  }),
]);

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    // --- Home card ---
    cardKicker: z.string().default('Mission'), // the little pill
    cardTitle: z.string(), // e.g. "WEBSITE REVAMP"
    cardSubtitle: z.string(), // e.g. "Fencing club"
    layout: z.enum(['large', 'small', 'secondary']).default('secondary'),
    cover: z.string().optional(), // background image (large cards)
    vignette: z.string().optional(), // floating image (small cards)
    cardMascot: z.boolean().default(false), // render the vignette full-color, resting on the card border
    cardLogoPlate: z.boolean().default(false), // render the vignette as a legible brand logo on a light plate
    cardLogoCenter: z.boolean().default(false), // render the vignette as a centered logo tile
    order: z.number().default(99),
    draft: z.boolean().default(false),

    // --- Case study hero ---
    title: z.string(), // big display title
    subtitle: z.string().optional(),
    context: z.string().optional(),
    objectives: z.array(z.string()).default([]),
    demand: z.string().optional(),
    stats: z.array(z.object({ value: z.string(), label: z.string() })).default([]), // key figures shown in the overview context
    heroImage: z.string().optional(),
    heroPerched: z.boolean().default(false), // hero image perched on the meta divider instead of a full figure
    heroScroll: z.array(z.union([
      z.string(),
      z.object({ src: z.string(), glue: z.boolean().default(false) }), // glue: butt against the previous frame, squared adjoining corners (App Store cross-image unity)
    ])).optional(), // hero: a full-bleed horizontal scroll of framed mockups (laptop + phones)
    endMascot: z.string().optional(), // decorative mascot resting on the footer edge at the end of the page

    // --- Meta block (editorial header) ---
    client: z.string().optional(),
    role: z.string().optional(),
    year: z.string().optional(),
    scope: z.string().optional(),
    tools: z.array(z.string()).default([]),

    // --- Body ---
    sections: z.array(section).default([]),
  }),
});

export const collections = { projects };
