# InfiniCity Labs website: DESIGN.md

Status: draft for approval, 15 Dec 2026. Supersedes the visual sections (§2) of `docs/website-redesign-plan.md`.

## 1. Who it is for, and what the site must do

Readers are DOT pavement and asset engineers, municipal public-works and traffic engineers, MPO planners and engineering-firm project managers. They arrive with a network, a corridor or a study in mind and judge us on method and evidence.

In ten seconds a visitor should know that we collect roadway and traffic data, rate it with computer vision, check it with engineers and deliver engineering answers. The next action is **Request a proposal**. The second is **Schedule a platform demo**.

The site is services-led. The four service lines, in this order:

1. Roadway data collection and engineering services (pavement condition, asset extraction, RoadLogger mobile collection)
2. Traffic data collection
3. Traffic intelligence assessment and analysis
4. Traffic management solutions

AdAMS, TMC and RoadLogger appear as the platforms behind the services. Digital twins and agriculture are not on the home page.

## 2. Color

A white site in white shades. The redesign's dark blue carries type, the photo hero, the platform band and the footer. Orange marks what you can act on and what is live, and nothing else.

| Token | Hex | Use | Contrast |
| --- | --- | --- | --- |
| `ink` | #12151b | Headings, body on white, dark bands | 18.3:1 on white |
| `ink-2` | #3f4857 | Secondary text | 9.2:1 on white |
| `ink-3` | #5d6879 | Captions, labels | 5.6:1 on white, 5.3:1 on `paper-2` |
| `paper` | #ffffff | Page ground | |
| `paper-2` | #f6f8fa | Alternate bands, panels | |
| `paper-3` | #eceff4 | Diagram roads, wells | |
| `rule` | #dfe3ea | Hairlines (decorative, never the only signal) | |
| `orange` | #f25c05 | Button fill, progress, live dots, lane line | 5.5:1 with `ink` text on it |
| `orange-text` | #c2410c | Orange used as text on white | 5.2:1 on white |
| `orange-on-dark` | #ff7a2e | Orange text on `ink` | 7.0:1 on #12151b |
| Dark band text | #f2f4f7 / #b9c1cd / #8d9aad | On #12151b | 16.6 / 10.1 / 6.4:1 |

Rules: orange covers under 5% of any viewport. Buttons are orange with `ink` text, never white text (3.3:1 fails). Data colors (PCI bands) are a separate scale and never reuse the brand orange for meaning. No gradients as decoration; the only gradients are photo shades for legibility.

## 3. Type

Kept from the redesign: **Schibsted Grotesk** for headings, **Instrument Sans** for text, **Geist Mono** only for real measurements (PCI, MUTCD codes, counts, coordinates).

| Role | Size (fluid) | Weight / line height / tracking |
| --- | --- | --- |
| Display (hero) | 42 → 92 px | 600 / 1.0 / −0.04em |
| H1 | 40 → 76 px | 600 / 1.05 / −0.035em |
| H2 | 36 → 58 px | 600 / 1.08 / −0.03em |
| H3 | 22 → 28 px | 600 / 1.2 / −0.025em |
| Lead | 17 → 21 px | 400 / 1.6 |
| Body | 16–17 px | 400 / 1.6, max 68ch |
| Caption | 13 px | 400–500 / 1.5 |

Headings use `text-wrap: balance`. One heading color. No single highlighted word in a headline. Labels are sentence case, 13 px, used only where they name something (a service, a platform, a figure's source). No tracked ALL-CAPS eyebrows.

## 4. Grid and geometry

- 12-column grid, max width 1344 px, gutters 20 / 32 / 48 px at mobile / tablet / desktop.
- Square corners on surfaces and photos. Round only for dots, progress rings and step markers.
- Hairline rules (1 px `rule`) separate content; no drop shadows except the floating diagram cards, which use one soft shadow.
- Spacing scale 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 px. Section padding 80 px mobile, 128 px desktop.

### Asymmetry and rhythm

Sections alternate density and alignment so no two neighbours share a layout:

| Section | Layout | Ground |
| --- | --- | --- |
| Hero | Full-bleed video, headline bottom left, service tab panel below | Dark video, white panel |
| About | 4 / 8 split: small heading left, one large statement right, facts row | White |
| Services | Four rows, photo 7 columns with a floating diagram, text 5 columns, sides alternate | White |
| Approach | Four steps on one lane line, horizontal | `paper-2` |
| Platforms | One large product view, tabs for AdAMS, TMC and RoadLogger (no 3-up cards) | Dark blue |
| Case study | Fargo map full width, figures below | `paper-2` |
| Clients | 5 / 7 split, ruled list | White |
| Partners | Logo strip | White |
| FAQ | 4 / 8 split accordion | White |
| Closing CTA | Video behind a dark shade, two actions | Dark blue |

## 5. Imagery

1. Our own material first: the Fargo survey drive, AdAMS, TMC, Turnflow and RoadLogger screenshots, the Fargo asset and IRI maps.
2. Licensed stock only where we have nothing, and only of real roadwork, intersections and engineers at work. No AI-generated images, no abstract tech art, no city-at-night clichés as filler.
3. Product screenshots are cropped to the part that proves the point, never a whole dashboard at thumbnail size. Remove personal names from crops.
4. Every number shown inside a diagram comes from a real screenshot or dataset, with its source in a caption.

## 6. Motion

One orchestrated entrance (the hero), then motion that explains something. Built with `motion` (Framer Motion), no GSAP.

| Moment | Behaviour | Timing |
| --- | --- | --- |
| Hero entrance | Video fades in from 1.06 scale; headline lines rise from a mask; copy and buttons follow | 1.1 s lines, 120 ms stagger, ease (0.22, 1, 0.36, 1) |
| Hero tabs | Progress ring fills over 8 s, panel text slides 18 px; pauses on hover and focus | 550 ms in, 250 ms out |
| Service diagrams | Draw once when 50% in view: PCI marker settles, movement arrows draw, conflict points appear by type | 0.9–2.2 s |
| Approach | Orange lane line paints across the steps with scroll | Spring-smoothed to scroll |
| Photos | Slow parallax, 8% max travel | Scroll-linked |
| Hover | Underline draws in, arrow moves 4 px, photo scales 1.03 | 180–300 ms |

Rules: exits are faster than entrances. Only transform and opacity animate. No fade-up on every block; text blocks appear with at most one short rise. Under `prefers-reduced-motion` the video does not autoplay, the tabs do not advance and every diagram renders in its final state. Every moving element has a pause control or stops on its own.

## 7. Copy

Plain engineering language, the supervisor's copy as the base. Name the method (ASTM D6433, MUTCD, FHWA 13 classes, TTC and PET) where it is true. Sentence-case headings. No em dashes. Banned words: revolutionize, elevate, seamless, unlock, empower, cutting-edge, next-generation, game-changing, delivers excellence, world-class, transforming. No "Why choose us". Every figure, quote and logo is in `src/content/evidence.ts` with a source and a `verified` flag.

## 8. Banned patterns

- Tracked ALL-CAPS eyebrows above headings
- Rows of three or six equal icon cards, "benefit grids"
- Purple, indigo or blue gradient blobs, glows, glassmorphism, nested cards
- Gradient or multicolor headline text, one highlighted word in a headline
- Fake dashboards, invented metrics, random tickers, unverified badges or user counts
- Stock "AI" imagery (brains, circuits, robots, holograms)
- Emoji as icons; icons that only decorate
- Auto-advancing content without a pause control
- Meta strings joined with middle dots, arrows appended to every link

## 9. Accessibility and quality floor

WCAG 2.2 AA. Landmarks (`header`, `nav`, `main`, `footer`), one `h1` per page and no skipped levels. Visible 2 px focus ring in `ink` on white and orange on dark, never hidden by the sticky header (`scroll-padding-top` set to the header height). Touch targets 44 px. Tabs use the ARIA tab pattern. Video carries `aria-hidden`, a pause button and no sound. No horizontal overflow at 390 px. Checked at 1440, 768 and 390 px before each review.
