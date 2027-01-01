# Global Mobility Analyzer design plan

## Direction

Use a quiet, broadsheet-like HR workspace: cream paper, dark ink, restrained terracotta
actions, and fine rules. The interface is dense enough for repeated review, but not dashboard
decorative. The candidate evidence view is the signature moment: score components and resume or
policy passages sit in a linked, persistent reading layout.

The initial Phase 2 prototype was revised away from a dark agency/portfolio landing page,
oversized decorative 3D scene, project-card grid, and ornamental motion. It did not expose HR
tasks or evidence, and its visual hierarchy competed with review work. The revised plan prioritizes
list-to-detail workflows, persistent navigation, and source-linked evidence.

## Named colors

All hex values are fixed for implementation and review.

| Name | Light | Dark | Use |
| --- | --- | --- | --- |
| Paper | `#F4F0E6` | `#181713` | Page and major surfaces |
| Ink | `#211F1A` | `#F2EEE3` | Primary text |
| Terracotta | `#A84F38` | `#D17A60` | Primary actions and selected evidence |
| Moss | `#55705A` | `#91A98F` | Success and positive evidence |
| Rule | `#C9C1B2` | `#4A463E` | Hairlines and borders |
| Signal | `#B54724` | `#E58A6F` | Errors and critical attention |

No protected attribute is represented in the palette or as a scoring input. Dark-mode
Terracotta and Signal require focus and text-contrast checks before implementation.

## Typography

- Display: a readable serif with an editorial voice (for example, Source Serif 4), used only for
  page titles and the evidence passage.
- UI: a restrained humanist sans serif (for example, Source Sans 3), used for navigation,
  controls, tables, labels, and supporting text.
- Numeric: tabular numerals from the UI family.
- Type scale: 12, 14, 16, 20, 24, 32, 40px.
- UI copy should generally remain at 14–16px. Long reading columns should stay under 80
  characters.

## Spacing and geometry

- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64px.
- Radius scale: 0px (preferred), 2px (only controls), 4px (only status/badge containers).
- Borders replace cards where possible. Avoid identical rounded cards, soft shadows, gradients,
  and decorative containers.
- Use hairlines for section boundaries and restrained terracotta for active state, primary actions,
  and evidence marks.

## Layout and alignment

- Desktop: persistent left navigation, top utility bar, and a central work area.
- Dashboard: filters above the shortlist, a dense sortable table, and an optional 280–320px
  review rail.
- Candidate view: fixed/near-fixed score rail, central evidence document, and decision action
  footer. Evidence passage and score component alignment are more important than symmetrical
  columns.
- Mobile: navigation collapses to an accessible menu; tables become stacked records or a
  horizontally scrollable region with preserved headers; candidate evidence follows score summary
  rather than side-by-side columns.

## Dashboard ASCII wireframe

```text
+--------------------------------------------------------------------------+
| Brand / Workspace                 Search  Theme  Role / account          |
+-------------+------------------------------------------------------------+
| Navigation  | Shortlist: Germany > Senior Engineering Manager         |
| Overview    | [Country v] [Role v] [Level v] [Score v] [Save view]    |
| Shortlist   +------------------------------------------------------------+
| Applications| Candidate          Role fit  Experience  Retrieval  State |
| Policies    | A. Candidate 01        86          79          84      Review|
| Training    | B. Candidate 02        82          88          76      Review|
| Admin       | C. Candidate 03        79          81          91      New   |
|             +------------------------------------------------------------+
|             | Selection (2)  [Compare] [Approve] [Reject]               |
+-------------+------------------------------------------------------------+
```

## Candidate evidence ASCII wireframe

```text
+--------------------------------------------------------------------------+
| Candidate 01 / Role fit                                      Decision   |
+-------------+--------------------------------------+----------------------+
| Score rail  | Evidence document                    | Decision panel       |
| Skill 86    | Resume                               | Approve              |
| [bar]       | "Led a distributed team across       | Reject               |
|             | three European hubs..."   [linked]   | Override             |
| Experience 79|                                      | Reason is required   |
| [bar]       | Policy                               | [Reason text]        |
|             | "International assignment requires..."| [Confirm]            |
| Retrieval 84|                                      |                      |
| [bar]       | Explanation                           |                      |
|             | cited, grounded summary              |                      |
+-------------+--------------------------------------+----------------------+
```

## Interaction and motion

- One orchestrated page entrance may be used for the workspace shell, with no fade/slide cascade.
- Evidence expansion, selection, dialog/drawer opening, and confirmation may use short,
  user-triggered transitions.
- Respect `prefers-reduced-motion`. Do not animate every section.

## Accessibility and quality gates

- WCAG AA text and non-text contrast in both themes.
- Visible focus for every control and no keyboard trap.
- Name icon-only controls; expose filters and table sort state.
- Candidate evidence links must identify their source and remain operable by keyboard.
- Decision actions must preserve reason requirements and confirmation feedback.
- Target 320px viewport usability, with no page-level horizontal overflow.
- Gallery pages and both themes require axe checks and screenshots.
