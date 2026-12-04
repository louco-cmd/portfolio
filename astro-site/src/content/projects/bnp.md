---
cardKicker: Mission
cardTitle: AGENDA REVAMP
cardSubtitle: BNP Paribas · Banker advisor
layout: secondary
vignette: "/image/bnp-p.png"
cardLogoPlate: true
order: 2.5

title: Banker Advisor — Agenda revamp
subtitle: >
  A research-led look at how BNP Paribas advisors schedule and run client video
  calls — the irritants, the needs, and where to take the agenda next.
client: BNP Paribas
role: Product designer · UX research
year: "2025"
scope: UX research, experience mapping, recommendations
tools:
  - Figma
  - User research
  - Experience mapping

heroImage: "/bnp/research/title.webp"

context: >
  The project was born from a simple goal — make it easier for advisors to
  schedule and run video calls with their clients. The advisor agenda, the tool
  every branch uses to book appointments, ran on aging technology with major
  ergonomic flaws, and video had been bolted on rather than designed in. Day to
  day it cost agencies time, drove frustration, and ate into advisor
  productivity.
objectives:
  - Understand how advisors really schedule and run client video calls.
  - Surface the irritants and needs across advisor segments.
  - Turn it into clear, prioritized recommendations.

sections:
  # ---------- 2 · RESEARCH: interviews + UX audit ----------
  - type: steps
    title: Research & UX audit
    intro: Four moves, from the field to a buildable backlog.
    steps:
      - label: Interviews
        text: Six advisors across segments — Grande Fortune, E-private, E-affinité and E-proximité — on how they really schedule and run client video calls.
      - label: Experience map
        text: The visio journey mapped end to end, with emotion and pain points at every step.
      - label: UX audit
        text: The existing tool reviewed against Bastien & Scapin's ergonomic criteria.
      - label: Prioritized backlog
        text: Findings turned into user stories, ranked by business value and effort across MVPs.

  - type: gallery
    variant: frame
    title: Experience map
    intro: >
      The visio journey end to end — advisor actions, emotion and pain points
      across seven stages, from deciding on a call to closing it out.
    items:
      - image: "/bnp/research/experience-map.webp"
        caption: Experience map built from the six interviews — actions, emotion curve and pain points per stage

  - type: gallery
    variant: carousel
    title: From the field
    intro: A few pages from the restitution — who we spoke to, what already worked, and the Grande Fortune outlier.
    items:
      - image: "/bnp/research/participants.webp"
        caption: Six advisors across Grande Fortune, E-private, E-affinité and E-proximité
      - image: "/bnp/research/positives.webp"
        caption: What already worked — screen sharing, a warmer relationship, time saved
      - image: "/bnp/research/gf-case.webp"
        caption: Grande Fortune, an outlier — a different IT stack meant far fewer pain points

  - type: postits
    title: Pain points
    intro: Ten surfaced across the journey; four flagged as priorities.
    postits:
      - title: Call not recorded
        text: A visio call leaves no trace — a compliance and legal risk. (Priority)
      - title: No in-call authentication
        text: Nothing re-authenticates the client mid-call — an opening for fraud. (Priority)
      - title: Agenda Spirit isn't built for visio
        text: Indispensable every day, yet never optimized for video. (Priority)
      - title: Scattered scheduling tools
        text: Booking a visio means juggling several tools — pure lost time. (Priority)
      - title: No reminders
        text: No reminder reaches the client or the advisor before the call.
      - title: Thin onboarding
        text: Little support for advisors, or clients, to get comfortable on video.

  - type: postits
    title: UX audit — Bastien & Scapin
    intro: The tool scored against the ergonomic criteria. Where it broke down.
    postits:
      - title: Consistency
        text: Scheduling is scattered across Agenda Spirit, Outlook, Teams and Contact — no single, consistent place to book a visio.
      - title: Guidance
        text: No reminders or cues before the call; the visio journey is left to each advisor to improvise.
      - title: Workload
        text: Duplicate invitations and manual notification toggles — needless steps at every booking.
      - title: Error management
        text: Secure messaging and Agenda Spirit break hyperlinks; no in-call authentication leaves room for fraud.
      - title: Compatibility
        text: The tool mirrors the bank's internal structure, not the advisor's real booking flow.
      - title: Explicit control
        text: Calls can't be recorded or controlled — advisors can't secure or steer the exchange.

  - type: gallery
    variant: frame
    title: A prioritized backlog
    intro: >
      Findings turned into user stories, mapped onto the journey and split into
      MVPs — each scored by business priority and technical effort, so the build
      team knows what ships first.
    items:
      - image: "/bnp/research/story-map.webp"
        caption: Story map — advisor & BNP stories across the visio journey, grouped into MVP 1–3

  # ---------- 3 · BEFORE / AFTER ----------
  - type: compare
    title: Before / after
    intro: Drag to reveal the redesign — a denser legacy agenda rebuilt into a calmer, clearer one.
    beforeLabel: Legacy agenda
    afterLabel: Redesign
    pages:
      - label: Agency agenda
        before: "/bnp/compare/global-before.webp"
        after: "/bnp/compare/global-after.webp"
        ratio: "1600 / 2211"
      - label: Booking a visio
        before: "/bnp/compare/creation-before.webp"
        after: "/bnp/compare/creation-after.webp"
        ratio: "1600 / 1292"
      - label: Multi-advisor view
        before: "/bnp/compare/multi-before.webp"
        after: "/bnp/compare/multi-after.webp"
        ratio: "1600 / 1850"

  # ---------- 4 · CONCLUSION ----------
  - type: text
    title: Conclusion
    body: >
      The research pointed to four clear directions — centralize booking around
      Agenda Spirit, stop stacking disconnected tools, secure the call with
      recording and strong authentication, and support advisors through the shift
      to video. I moved on before go-live, and the deeper finding outlasted the
      project: the underlying framework made the agenda hard to evolve despite a
      clear, proven need. My recommendation was to rebuild it from zero rather
      than keep patching an aging base.
---
