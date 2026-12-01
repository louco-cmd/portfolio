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
  An internal workspace that connects a design system, production pages and
  live prototypes, so a team can go from a Figma reference to a playable,
  code-based prototype, run unmoderated user tests, and read the results in
  one place.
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
  Figma prototypes are slow to vary, hard to test precisely, and design-system
  components get recopied on every screen. ProtoFile closes the loop between
  design and user proof: start from a Figma or Pencil reference, let an AI agent
  turn it into a playable React page, compose multi-page journeys, have them
  tested remotely, with screen and voice recording, and read the results in
  the same tool. The goal: get from design to user proof without going through
  frozen mockups.
demand: >
  Build a living library, components and immutable reference pages, plus
  prototypes in real code (responsive, with real data), flows, an unmoderated
  testing module and analytics. The target loop: design reference → AI brief →
  code prototype → flow → user test → analytics → iteration.
objectives:
  - Replace recopied components with a living, multi-brand design-system library.
  - Turn design references into real, responsive, code-based prototypes via AI.
  - Make prototypes testable end-to-end, unmoderated, recorded, and analyzed.
  - Keep design, prototype, journey, test and analytics in a single workspace.

sections:
  - type: text
    title: Where it started
    body: >
      My manager wanted the team to level up at prototyping. I was the one who
      had pushed furthest into high-fidelity, interactive Figma work, so the
      obvious answer was to put me in front of a room and train everyone. She
      asked for the opposite: don't train them, just find a quick solution.


      That constraint reframed the whole problem. Teaching a team to prototype
      well takes months, and the skill walks out the door the day someone
      leaves. So instead of raising everyone's Figma level, I built something
      that makes it beside the point: ProtoFile turns a design reference into a
      real, testable prototype through an AI agent, so a designer ships a
      playable, user-tested result without mastering the craft behind it. The
      skill moves out of the person and into the workflow.

  - type: postits
    title: The problem
    intro: >
      Three walls slow every design-to-decision cycle. ProtoFile was built to
      break all three.
    postits:
      - title: Slow to vary
        text: >
          Figma prototypes are tedious to branch and re-test, iterating on a
          flow means rebuilding frames by hand.
      - title: Hard to test
        text: >
          Static mockups can't be tested finely, no real data, no real
          responsiveness, no reliable way to watch a user actually use them.
      - title: Recopied components
        text: >
          Design-system components are duplicated on every screen, so the
          library and the screens drift apart over time.

  - type: steps
    title: "The loop: design to user proof"
    intro: >
      ProtoFile chains the whole cycle into one tool, from a design reference all
      the way to analyzed user tests, and back around for the next iteration.
    steps:
      - label: Design reference
        text: >
          Start from a Figma or Pencil (Ctrip's internal design tool) reference,
          surfaced through MCP integrations.
      - label: AI brief
        text: >
          The app generates a tightly constrained markdown brief, files to
          produce, component-reuse policy, checks, for a code agent.
      - label: Code prototype
        text: >
          A code agent (Claude Code, Codex…) returns a real React page:
          responsive, with real data, reusing design-system components.
      - label: Flow
        text: >
          Compose multi-page journeys with overlays, data carried between steps,
          a navigation rail and sharing.
      - label: User test
        text: >
          Run it as an unmoderated test with screen + voice recording and a
          closing questionnaire.
      - label: Analytics
        text: >
          Read hit/scroll maps, KPIs, path analysis and per-tester reports, then
          iterate.

  - type: steps
    title: One living library, two brands
    intro: >
      A multi-brand workspace, switch Trip / Ctrip in the header; each brand
      keeps its own tokens, atoms, components, pages and prototypes, with no
      cross-import.
    steps:
      - label: Component gallery
        text: >
          Atom / cell / organism levels, mobile or desktop, filters by page of
          use, showcases and variants, including forks born from a prototype,
          with their base and a live preview.
      - label: Immutable default pages
        text: >
          Frozen, versioned production templates; metadata editable from the list
          or header and written back into the repo registry, with default data
          and JSON import.
      - label: Design → code pipeline
        text: >
          "New prototype", "New default page" and "Add component" each ask for a
          design link and a prompt, then produce a ready-to-run AI brief, each
          request tracked by id until the prototype ships.

  - type: gallery
    title: The component gallery
    intro: >
      Atoms, cells and organisms per brand, filtered by platform and page of
      use, with showcases, variants and prototype-born forks.
    items:
      - image: "/protofile/component-gallery.webp"
        caption: The component gallery — atoms, cells and organisms, filtered by brand, platform and page of use.

  - type: steps
    title: Prototypes, flows & questionnaires
    intro: >
      Prototypes are generated as real code and assembled into testable journeys.
    steps:
      - label: Code prototypes
        text: >
          Auto-discovered registry, a player with a 393×852 phone frame or full
          desktop, a build report (components created / reused / modified) and
          independent versions on their own git branch.
      - label: Flows
        text: >
          A manifest of pages, exits and links; overlay sheets that return to the
          page that opened them; data carried between steps; mobile and desktop
          flows, a nav rail and sharing.
      - label: End-of-flow questionnaire
        text: >
          A builder with five question types, single choice, multiple choice,
          Likert scale, ranking, star rating, full-screen run, a thank-you page
          and XLS export.

  - type: gallery
    title: Player & flows
    intro: >
      A code prototype playing in the 393×852 phone frame, and the flow builder
      stitching pages, overlays and exits into a journey.
    items:
      - image: "/protofile/player-flows.webp"
        caption: Code prototypes play in a 393×852 phone frame and assemble into testable, shareable multi-page flows.

  - type: steps
    title: Unmoderated testing
    intro: >
      A standalone test link (/test/&lt;flow&gt;) with no ProtoFile chrome and no
      access to the rest of the site, built so a remote tester can run it alone.
    steps:
      - label: Guided briefing
        text: >
          A two-step briefing, a customizable researcher message plus illustrated
          recording instructions, with the start locked until recording is
          confirmed.
      - label: Smart exit gate
        text: >
          The way out only appears once every page has been seen and every key
          interaction tried, never hidden behind a prototype button.
      - label: Browser capture
        text: >
          On desktop the test records screen and mic in-browser (getDisplayMedia +
          getUserMedia + MediaRecorder), with a REC dot, auto-stop at the gate and
          the file attached automatically; on phone, system-recorder instructions
          and upload. Videos live in IndexedDB, answers in local storage.

  - type: gallery
    title: The standalone test
    intro: >
      The /test link a remote tester opens, no ProtoFile chrome, a guided
      briefing, and the exit gate that only appears once everything's been tried.
    items:
      - image: "/protofile/unmoderated-test.webp"
        caption: The standalone /test a remote tester opens — guided briefing, recording, the exit gate, questionnaire and attached screen recording.

  - type: steps
    title: Analytics
    intro: >
      Results are read in the same tool, for a single prototype or a whole flow.
    steps:
      - label: Prototype analytics
        text: >
          Heat map and scroll map painted on the screen, with deterministic
          demo figures that stay stable on reload, on a neomorphic rail.
      - label: Flow analytics
        text: >
          KPIs (sessions, completion, average time, clicks), a Google-Analytics-
          style path analysis as a Sankey of clicks (back-steps are nodes),
          hit/scroll maps, and an aggregated or per-tester view (voice note,
          screen recording, AI summary, steps reached).
      - label: Reports & export
        text: >
          A questionnaire summary and XLS export; on desktop flows the Analytics
          and Data tags sit in the rail next to "Back" and the report opens in a
          left drawer.

  - type: gallery
    title: Reading the results
    intro: >
      Prototype heat/scroll maps, and flow analytics with KPIs and a
      Google-Analytics-style Sankey path of clicks.
    items:
      - image: "/protofile/analytics.webp"
        caption: Flow analytics in the same tool — heat and scroll maps on the screen, per-tester voice notes, AI summaries and session KPIs.

  - type: steps
    title: Craft & engineering
    intro: >
      The build is a POC, but the interface and the plumbing are held to a
      product bar.
    steps:
      - label: UI craft
        text: >
          Brand violet #9800eb, squircles (superellipse via corner-shape with a
          fallback for unsupported browsers), mobile-first, WebKit-specific fixes,
          and careful transitions and animations.
      - label: Engineering
        text: >
          An npm-workspaces monorepo (React 19 / Vite 7 client + Express 5
          server), a local API that writes into the repo, and node:test coverage
          on the demo-session logic, run by CI before each build.
      - label: PWA & deploy
        text: >
          Installable PWA (manifest, service worker, offline cache, auto-update);
          GitLab CI verifies and builds, and GitLab Pages serves a static demo
          mode (hash routing, relative base), the Express server runs only
          locally.

  - type: postits
    title: Key numbers (as of Nov 2026)
    intro: >
      A working POC, already covering two design systems end to end.
    postits:
      - title: 2 brands
        text: Two design systems, Trip and Ctrip, fully isolated.
      - title: 144 components
        text: 98 Trip, 46 Ctrip, atoms, cells and organisms.
      - title: 16 default pages
        text: 12 Trip, 4 Ctrip, frozen, versioned production templates.
      - title: 15 prototypes
        text: Code-based prototypes in an auto-discovered registry.
      - title: 6 flows
        text: Multi-page journeys, one of them desktop.
      - title: 5 question types
        text: Single, multiple, Likert, ranking and star rating.

  - type: postits
    title: Honest limits
    intro: >
      What the POC deliberately does, and doesn't, do yet.
    postits:
      - title: Demo data
        text: >
          Flow analytics and testers are seeded demo data; real answers and
          videos stay on the device, there's no collection backend yet.
      - title: Local account
        text: >
          No real authentication, the "account" and the AI key are stored
          locally.
      - title: Static public demo
        text: >
          The public deployment is a static demo; server functions (variants,
          deletion, metadata) run only locally.
      - title: Agent-driven generation
        text: >
          Prototype generation relies on a code agent reading the design via MCP,
          not a standalone in-browser converter.
---
