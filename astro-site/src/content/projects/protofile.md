---
cardKicker: Product
cardTitle: DESIGN → CODE → TEST
cardSubtitle: ProtoFile, Trip.com internal tool
layout: large
vignette: "/protofile/logo-icon.svg"
cardLogoCenter: true
heroImage: "/protofile/hero.webp"
order: -1

title: ProtoFile
subtitle: >
  An internal workspace that turns a Figma reference into a playable, code-based
  prototype, runs unmoderated user tests, and shows the results, all in one place.
client: Trip.com Group, internal tool (Trip.com / Ctrip)
role: "UX Designer, Developer & Product Manager, POC"
year: "2026"
scope: "Internal platform, design system, prototyping, user testing & analytics"
tools:
  - Figma
  - Pencil
  - React
  - Node.js
  - Claude Code
context: >
  Figma prototypes are slow to vary and hard to test, and components get recopied
  on every screen. ProtoFile closes the loop: an AI agent turns a design reference
  into a playable React page, you assemble pages into journeys, test them remotely
  with screen and voice recording, and read the results in the same tool.
demand: >
  One loop, one workspace: design reference → AI brief → code prototype → flow →
  user test → analytics.
objectives:
  - Replace recopied components with a living, multi-brand library.
  - Turn design references into real, responsive, code-based prototypes via AI.
  - Make prototypes testable end to end, unmoderated, recorded and analyzed.
  - Keep design, prototype, test and analytics in a single workspace.

sections:
  - type: text
    title: Where it started
    body: >
      My manager wanted the team to get better at prototyping. I was the one who
      had gone furthest into high-fidelity Figma work, so the obvious move was to
      have me train everyone. She asked for the opposite: don't train them, find a
      quick solution.


      That reframed the problem. Teaching a team to prototype takes months, and
      the skill leaves the day someone does. So instead of raising everyone's
      Figma level, I built something that makes it beside the point, ProtoFile
      turns a design reference into a real, testable prototype through an AI agent.
      The skill moves out of the person and into the workflow.

  - type: postits
    title: The problem
    intro: Three walls slowed every design-to-decision cycle.
    postits:
      - title: Slow to vary
        text: Figma prototypes are tedious to branch, iterating means rebuilding frames by hand.
      - title: Hard to test
        text: Static mockups have no real data, no real responsiveness, no reliable way to watch a user.
      - title: Recopied components
        text: Components are duplicated on every screen, so library and screens drift apart.

  - type: steps
    title: "The loop: design to user proof"
    intro: One tool, from a design reference all the way to analyzed tests, then back around.
    steps:
      - label: Design reference
        text: Start from a Figma or Pencil reference, surfaced through MCP.
      - label: AI brief
        text: The app writes a tightly constrained brief for a code agent.
      - label: Code prototype
        text: An agent returns a real React page, responsive, with real data, reusing components.
      - label: Flow
        text: Compose multi-page journeys with overlays, carried data and sharing.
      - label: User test
        text: Run it unmoderated, with screen and voice recording and a closing questionnaire.
      - label: Analytics
        text: Read hit/scroll maps, KPIs and per-tester reports, then iterate.

  - type: steps
    title: One living library, two brands
    intro: Switch Trip / Ctrip in the header; each brand keeps its own tokens, components and pages, fully isolated.
    steps:
      - label: Component gallery
        text: Atoms, cells and organisms, filtered by platform and page, with variants and live previews.
      - label: Immutable default pages
        text: Frozen, versioned production templates, editable metadata written back to the repo.
      - label: Design → code pipeline
        text: Every new prototype, page or component asks for a design link and a prompt, then produces a ready-to-run AI brief.

  - type: gallery
    variant: frame
    title: The component gallery
    intro: Atoms, cells and organisms, filtered by brand, platform and page of use.
    items:
      - image: "/protofile/component-gallery.webp"

  - type: gallery
    variant: frame
    title: Components, up close
    intro: Every component carries its own spec, states and variants.
    items:
      - image: "/protofile/comp-1.webp"
      - image: "/protofile/comp-2.webp"
      - image: "/protofile/comp-3.webp"
      - image: "/protofile/comp-4.webp"
      - image: "/protofile/comp-5.webp"

  - type: steps
    title: Prototypes, flows & questionnaires
    intro: Real code, assembled into testable journeys.
    steps:
      - label: Code prototypes
        text: An auto-discovered registry, a 393×852 phone or desktop player, a build report, versions on their own branch.
      - label: Flows
        text: Pages, overlays and exits stitched into mobile or desktop journeys, with carried data and sharing.
      - label: End-of-flow questionnaire
        text: Five question types, a full-screen run, a thank-you page and XLS export.

  - type: gallery
    title: Player & flows
    items:
      - image: "/protofile/player-flows.webp"
        caption: Code prototypes play in a 393×852 phone frame and assemble into testable, shareable flows.

  - type: steps
    title: Unmoderated testing
    intro: A standalone test link with no ProtoFile chrome, built so a remote tester can run it alone.
    steps:
      - label: Guided briefing
        text: A researcher message plus recording instructions, locked until recording is on.
      - label: Smart exit gate
        text: The way out appears only once every page is seen and every key interaction tried.
      - label: Browser capture
        text: Desktop records screen and mic in-browser and attaches the file; phone uses the system recorder.

  - type: gallery
    variant: devices
    title: The standalone test
    intro: The /test link a remote tester opens, no ProtoFile chrome, start to finish.
    items:
      - image: "/protofile/test-1.webp"
        caption: Briefing
      - image: "/protofile/test-2.webp"
        caption: Screen & voice recording
      - image: "/protofile/test-3.webp"
        caption: Exit gate
      - image: "/protofile/test-4.webp"
        caption: Questionnaire
      - image: "/protofile/test-5.webp"
        caption: Recording attached

  - type: steps
    title: Analytics
    intro: Results read in the same tool, for one prototype or a whole flow.
    steps:
      - label: Prototype analytics
        text: Heat and scroll maps painted on the screen, on a neomorphic rail.
      - label: Flow analytics
        text: KPIs, a Sankey path of clicks, and an aggregated or per-tester view with voice note and AI summary.
      - label: Reports & export
        text: A questionnaire summary and XLS export, opened from a side drawer.

  - type: gallery
    variant: frame
    title: Reading the results
    intro: Per-tester sessions with voice notes, AI summaries and the questions they answered.
    items:
      - image: "/protofile/analytics-1.webp"

  - type: gallery
    variant: frame
    items:
      - image: "/protofile/analytics-2.webp"
      - image: "/protofile/analytics-3.webp"

  - type: steps
    title: Craft & engineering
    intro: A POC, but held to a product bar.
    steps:
      - label: UI craft
        text: Brand violet #9800eb, squircles, mobile-first, with careful transitions.
      - label: Engineering
        text: An npm-workspaces monorepo (React 19 / Vite 7 + Express 5) with a local API and tested session logic.
      - label: PWA & deploy
        text: Installable PWA; GitLab CI builds and Pages serves a static demo, the server runs locally.

  - type: postits
    title: Key numbers (as of Nov 2026)
    intro: A working POC, already covering two design systems end to end.
    postits:
      - title: 2 brands
        text: Trip and Ctrip, fully isolated.
      - title: 144 components
        text: 98 Trip, 46 Ctrip, across atoms, cells and organisms.
      - title: 16 default pages
        text: Frozen, versioned production templates.
      - title: 15 prototypes
        text: Code-based, in an auto-discovered registry.
      - title: 6 flows
        text: Multi-page journeys, one of them desktop.
      - title: 5 question types
        text: Single, multiple, Likert, ranking and star rating.

  - type: postits
    title: Honest limits
    intro: What the POC deliberately does, and doesn't, do yet.
    postits:
      - title: Demo data
        text: Analytics and testers are seeded demo data; real answers stay on the device.
      - title: Local account
        text: No real auth, the account and AI key are stored locally.
      - title: Static public demo
        text: Server functions run only locally; the public build is static.
      - title: Agent-driven generation
        text: Generation relies on a code agent reading the design via MCP, not an in-browser converter.
---
