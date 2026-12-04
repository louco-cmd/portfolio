---
cardKicker: Mission
cardTitle: DASHBOARD CONCEPTION
cardSubtitle: For bank task management
layout: secondary
vignette: "/image/bnp-p.png"
cardLogoPlate: true
order: 8

title: GEDEO, Manager Dashboard
subtitle: >
  A manager dashboard view for a process-management tool.
client: BNP Paribas
role: "UX Lead, research & design"
year: "2024"
scope: Dashboard conception
tools:
  - Figma
  - User research
heroImage: "/Pilotage manager images/Hero image pilotage manager.webp"
heroScroll:
  - "/Pilotage manager images/hero/hero-01.webp"
  - "/Pilotage manager images/hero/hero-02.webp"
  - "/Pilotage manager images/hero/hero-03.webp"
  - "/Pilotage manager images/hero/hero-04.webp"
  - "/Pilotage manager images/hero/hero-05.webp"
  - "/Pilotage manager images/hero/hero-06.webp"
  - "/Pilotage manager images/hero/hero-07.webp"
  - "/Pilotage manager images/hero/hero-08.webp"
context: >
  Within BNP Paribas' corporate division, the management team asked for a manager
  dashboard, a big-picture view to follow how work was progressing across their
  teams. GEDEO, the tool that turns every client request into a trackable ticket,
  already held the data; leadership just couldn't read it clearly. The interviews
  reframed the problem: the blind spot started one level down. The people doing the
  work had no clear read on their own workload or on what was left to do, so the
  status rolling up to managers was unreliable in the first place. The engagement
  split in two: redesign the executive workspace where the work actually happens,
  then build the manager view on top of it.
demand: >
  As UX lead, I ran the manager interviews, audited the existing GEDEO screens, and
  designed both the redesigned executive workspace and the manager view built on top
  of it.
objectives:
  - Give each handler a clear read on their own workload and what to act on next.
  - Give managers a faithful big-picture view, built on reliable ground-level status.
  - Surface progress through the interface itself, not through a wall of statistics.

sections:
  - type: steps
    title: Design steps
    intro: >
      A lead-UX engagement, from manager interviews to a designed dashboard, each
      stage feeding the next.
    steps:
      - label: Ergonomic audit
        text: >
          Audited the existing GEDEO executive screens against the classic ergonomic
          criteria to pin down where the tool slowed handlers down.
        href: "#section-02"
      - label: Manager interviews
        text: >
          Ran one-on-one interviews with team leads, then mapped every pain point to
          the need behind it on an affinity board.
        href: "#section-03"
      - label: Prioritisation
        text: >
          Turned those needs into user stories and sorted them on a MoSCoW matrix,
          weighing impact against build cost with the product owner.
        href: "#section-04"
      - label: Dashboard design
        text: >
          Redesigned the executive workspace handlers live in day to day, then built
          the manager big-picture view on top of it.
        href: "#section-05"

  - type: postits
    title: Ergonomic audit
    intro: >
      Before redesigning, I audited the executive screens handlers use all day
      against the classic ergonomic criteria. A dense, control-heavy interface kept
      tripping them on the same few fundamentals.
    image: "/Pilotage manager images/audit ergo pilotage.webp"
    postits:
      - title: Lack of guidance
        text: On a packed screen, nothing steers the user to the next action, the task that matters competes with dozens of secondary controls.
      - title: Inconsistency
        text: The same kind of action takes different shapes across the screen, outline, filled, icon-only, so patterns never become habits.
      - title: Weak prompting
        text: Fields and controls rarely signal what's expected or what state they're in, so users are left guessing.
      - title: Information overload
        text: Everything is shown at once, with little hierarchy to separate what a manager acts on from the rest.

  - type: gallery
    title: What the interviews surfaced
    intro: >
      Each manager's pain point mapped to the need behind it: leads were stuck with
      fragmented data and slow, outdated reports, and wanted a clear read on
      workload rather than another wall of statistics.
    items:
      - image: "/Pilotage manager images/research pilotage.webp"

  - type: gallery
    title: From needs to a backlog
    intro: >
      Guided by the Product Owner's strategic vision, we used the MoSCoW matrix to
      identify must-haves, should-haves, could-haves and won't-haves, balancing
      product strategy with user needs for an impactful, user-centric dashboard.
    items:
      - image: "/Pilotage manager images/priorization.webp"

  - type: compare
    title: Redesigning the executive workspace
    intro: >
      The core of the project: the screens a handler lives in all day. The task list
      and the request detail, before and after. The redesign cuts the noise, pulls
      status to the surface, and makes each screen say what to do next. Drag the
      handle to reveal; use the arrows to switch screen.
    beforeLabel: Existing GEDEO
    afterLabel: Redesign
    tall: true
    pages:
      - label: Task list
        before: "/Pilotage manager images/compare/list-before.webp"
        after: "/Pilotage manager images/compare/list-after.webp"
        ratio: "1400 / 1723"
      - label: Request detail
        before: "/Pilotage manager images/compare/detail-before.webp"
        after: "/Pilotage manager images/compare/detail-after.webp"
        ratio: "1400 / 1489"
    features:
      - label: Smart notifications
        text: Alerts surface the requests that need action, so nothing waits unseen.
      - label: Auto-filtered priorities
        text: Important, time-sensitive tasks float to the top of the list on their own.
      - label: Back to top
        text: A persistent control to jump back up long lists and detail pages.
      - label: Reorganised content
        text: The request page regrouped around what a handler actually reads and does.
      - label: Live request tracking
        text: Follow a request's progress in real time, from inside the tool.

  - type: gallery
    title: The manager dashboard
    wide: true
    intro: >
      The second deliverable, and the brief's original ask: the big-picture view.
      Built on top of the redesigned executive workspace, it reads workload across
      the team at a glance, then lets a lead route work from the same place. Click
      any screen to open it.
    items:
      - image: "/Pilotage manager images/mosaic/dashboard.webp"
        caption: Dashboard — workload across the team at a glance
      - image: "/Pilotage manager images/mosaic/affectation.webp"
        caption: Assignment — unassigned requests ready to route
      - image: "/Pilotage manager images/mosaic/affectation-multiple.webp"
        caption: Bulk assignment — select several requests at once
      - image: "/Pilotage manager images/mosaic/affectation-modal.webp"
        caption: Route the whole selection to one handler
    features:
      - label: Task assignment
        text: Route a request to the right handler in a click, straight from the list.
      - label: Assignment baskets
        text: Gather several requests into a basket and assign them in one go.
      - label: Collaborator teams
        text: Group collaborators into teams to route work to the right pool.
      - label: Risk & overdue alerts
        text: Notifications flag risks and anything left unfinished before it slips.

  - type: text
    title: Outcome & learnings
    body: >
      The build was postponed and still hadn't started when I left the company, so
      there are no production results to report. The real lesson was upstream of the
      pixels: the brief asked for a manager dashboard, but the interviews showed the
      problem started a level down, with handlers who couldn't read their own
      workload. Designing the executive workspace first, then the manager view on top
      of it, treated the cause rather than the symptom.


      Both concepts stand as a validated direction for whenever the tool is picked
      back up.
---
