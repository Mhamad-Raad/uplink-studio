# Design: what the site looks like

The owner approved this design in the canvas at https://claude.ai/artifact/NhERouqTR2KngSBXJFPPbY. It has three screens: Desktop 1440, Tablet 768 and Phone 390.

`docs/design/home.dc.html` is the exact design file, for reference.

- It uses the canvas tool's own template syntax (`{{holes}}`, `<sc-for>`, `<sc-if>`, a `DCLogic` class).
- **Do not copy it as code.** Read it for exact colors, sizes, spacing, copy, keyframes and structure, then rebuild it properly in React + Tailwind following `docs/PLAN.md`.
- The Tablet and Phone screens are the same file at other widths. Its `@media` rules (1080 px and 600 px) show the responsive behaviour.

Where the design and `docs/PLAN.md` disagree, the plan wins. The plan was reviewed after the design and changed four things:
1. **Intro curtain:** desktop, first visit only.
2. **Animation:** CSS first.
3. **Pause button:** added.
4. **Locale codes:** `ckb` instead of `ku`.

## Brand tokens

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#0B0A10` | Page background (near-black) |
| `--surface` | `#17151F` | Cards, panels |
| `--surface-2` | `#221F2C` | Chips, rows inside cards |
| `--line` | `#2A2733` | Borders, dividers |
| `--line-strong` | `#3A3646` | Outlined buttons, dashed placeholders |
| `--text` | `#F2F0EA` | Main text (off-white) |
| `--text-2` | `#C9CAD1` | Body text |
| `--text-3` | `#A9ABB3` | Secondary text |
| `--text-4` | `#8E8A99` | Labels, numbers |
| `--accent` | `#A78BFA` | Light violet: highlights, buttons, accent words |
| `--accent-deep` | `#5B21B6` | Deep purple: the restaurant card, logo |
| `--purple` | `#6D28D9` | Logo squares, grid floor lines |
| `--purple-dark` | `#3B1A8F` / `#2A1660` | Logo blink low state, stripes |
| `--live` | `#4ADE80` | "Live" dots, NEW status |
| `--warn` | `#FBBF24` | COOKING status |

**Fonts:**
- **Space Grotesk** (400/500/700): headings and body, Latin.
- **JetBrains Mono** (400/500): labels, numbers, tickers.
- **Vazirmatn:** Kurdish and Arabic text (not in the canvas, which is English only).

**Type scale (desktop):**
- Hero `clamp(40px, 6.6vw, 100px)`, weight 700, letter-spacing −0.04em, line-height 0.95.
- Section headings `clamp(40px, 5.6vw, 84px)`.
- Body 17–22px.
- Mono labels 13–16px with 2–3px letter spacing.

**Shape:**
- Radius: cards 28px, panels 32px, chips 14px, pills 999px.
- Square corners on the logo squares.

**Logo mark:** a 3×3 grid. Pattern, row by row, with D = purple `#6D28D9` and L = off-white:
```
D D L
D L D
L D D
```

## Layout

- Content max-width 1280px.
- Side padding `clamp(20px, 5vw, 64px)`.
- About 120–140px between sections on desktop.

## Sections, top to bottom

### Intro (desktop, first visit only)
The logo squares pop in one by one (stagger 0.08s). Then "UPLINK STUDIO" appears in mono with wide letter spacing, and the curtain slides up. It must not hide the hero for more than 1.2–1.5s.

### Navbar
A floating glass pill, sticky 14px from the top: background `rgba(23,21,31,0.72)`, blur 16px, 1px border `#2E2A3A`, radius 28px. It contains:
- **Left:** logo mark (its centre square blinks), "Uplink", and a small mono "STUDIO" (hidden on phones).
- **Centre:** numbered links: `01 Solutions`, `02 Process`, `03 Work`, `04 Services`.
- **Right:**
  - a language switch pill: کوردی, عربي, EN, with the current one highlighted
  - an accent "Let's talk" button with a dark round WhatsApp icon
- **Bottom edge:** a 2px scroll-progress line.
- **Under 1080px:** the links and language pill hide, and a round ☰ button opens a full-width panel inside the pill. The panel holds large numbered links (26px bold) and the language switch.
- **No clock** (the owner removed it).

### Hero
- **Eyebrow** (mono, accent): pulsing green dot + "TAILORED SOFTWARE & NETWORKS".
- **H1, two lines:** "WE BUILD IT." / "WE **CONNECT** IT.", with CONNECT in the accent color. Each line slides up.
- **Paragraph:** "No templates. No copy-paste. We study how **your** business works, then build the software, network and cameras around it."
- **Buttons:** an accent "Tell us your problem →" (WhatsApp, glow ring pulse) and an outlined "See what we can build".
- **Right side: the CSS 3D cube.**
  - A 240px cube with six faces, each a 3×3 logo grid. Some squares blink, and one square per face is accent.
  - Spin: `rotateX(-24deg) rotateY(0→360deg)`, 22s, linear.
  - Tilts toward the mouse.
  - Three small squares orbit it (radius 215px).
  - A purple radial glow sits behind it.
- **Background:** a moving 3D grid floor (purple lines, 64px grid, `rotateX(74deg)`, fading upward).
- **Desktop only:** a floating "LIVE SYSTEM" card overlapping the bottom-left of the cube, cycling restaurant orders (NEW green, COOKING amber, READY violet).
- **Tablet and phone:**
  - The cube sits under the text, scaled to 0.82 on phones.
  - The live card is hidden.
  - Four small floating pills sit at the corners: "Factory", "Restaurant", "CCTV", "Your idea".
  - The owner likes the look, but **the pill words need fixing**: `[PLACEHOLDER: better pill labels, ask the owner]`.

### Tickers
Two mono rows moving in opposite directions, between top and bottom borders on `#120F1A`:
- **Row 1** (`#C9CAD1`): FACTORY SYSTEMS ✦ RESTAURANT SYSTEMS ✦ CLINIC SYSTEMS ✦ SHOP & STOCK ✦ SCHOOL SYSTEMS ✦ MOBILE APPS ✦ WEBSITES ✦
- **Row 2** (accent): NETWORKING ✦ WI-FI ✦ CCTV ✦ 360° VIRTUAL TOURS ✦ DESKTOP APPS ✦ CUSTOM DASHBOARDS ✦ SUPPORT ✦

### Kinetic text
A giant outlined line (`-webkit-text-stroke: 2px #3A3646`): "TAILORED · **NOT TEMPLATED** · TAILORED · NOT TEMPLATED". "NOT TEMPLATED" is filled with the accent color. It slides sideways with scroll.

### Solutions (id `solutions`)
- **H2:** "Every business is different. *Your software should be too.*" (second sentence italic, accent), with a 180px logo grid beside it whose squares light up in sequence.
- **Line:** "Pick your type of business and see what we can build for you."
- **The picker panel** (`#17151F`, radius 32):
  - Pill tabs; the selected one is filled with the accent color.
  - Below the tabs: "THE PROBLEM" with a 26–38px statement and a proof chip on the left; "WHAT WE BUILD FOR YOU" with four tiles on the right.
- **Tab content:**

| Tab | Problem | We build | Proof chip |
| --- | --- | --- | --- |
| Factory | Stock, production and sales live on paper and in Excel. | Stock & warehouse · Production records · Sales & invoices · Delivery tracking | ✓ Built for Jiyan Water Factory |
| Restaurant & café | Orders get lost between waiter, kitchen and cashier. | Live kitchen orders · Tables & bills · Menu & prices · Daily sales report | ✓ Running in 2 restaurants |
| Clinic & pharmacy | Appointments in notebooks. Patients waiting too long. | Online booking · Patient records · Pharmacy stock · WhatsApp reminders | Your business could be next → |
| Shop & market | You don't know what sells best or what's running out. | Point of sale · Low-stock alerts · Customer list · Online store | Your business could be next → |
| School & center | Students, fees and grades are spread everywhere. | Student records · Fees & payments · Grades & attendance · App for parents | Your business could be next → |
| Real estate & hotel | Customers can't see the place before they visit. | 360° virtual tours · Listings website · Booking system · Client follow-up | Your business could be next → |
| Something else | Tell us how you work today. We'll build around it. | We visit you · We map your work · We build exactly that · We stay to support it | Your business could be next → |

### Process (id `process`)
- **H2:** "How we tailor it".
- A gradient line (purple → accent → off-white) that grows with scroll.
- **Four steps** (mono number in accent):

| Step | Text |
| --- | --- |
| 01 We listen | We visit your business and see how you really work. |
| 02 We design | We plan the screens with you, before any code. |
| 03 We build | You see progress every week. No surprises. |
| 04 We connect | We set up the network and devices, and train your team. |

### Work (id `work`)
- **H2:** "Built for them. *Next, for you.*"
- **Side text:** "Each of these started as one business with one problem. Each got its own system."
- **Four cards** in a 2-column grid. They lift and tilt on hover.
  1. **01 / 04 · FACTORY · TAILORED:** big number "×2", title "Jiyan Water Factory", text "Two systems built around how the factory runs every day: [PLACEHOLDER: what they do]", screenshot placeholder.
  2. **02 / 04 · RESTAURANTS · REAL-TIME:** deep purple card, big word "Live", title "Restaurant order system", text "Orders, kitchen and tables update the second anything changes. Running in two restaurants.", plus a live list of four orders.
  3. **03 / 04 · OUR OWN APPS:** [PLACEHOLDER: app name], "Apps we design, build and run ourselves.", screenshot placeholder.
  4. **04 / 04 · NETWORKS & CAMERAS:** [PLACEHOLDER: client], "Wi-Fi, network and CCTV planned for the building and set up.", photo placeholder.

### Facts
Three large accent numbers:
- **3** Languages: Kurdish · Arabic · English
- **2** Cities: Slemani · Erbil
- **1** Team for everything: Software · Network · Cameras

### Services (id `services`)
- **H2:** "Everything, one team". Two columns.
- **WE BUILD IT:**
  - 01 Custom business systems
  - 02 Websites
  - 03 Mobile & desktop apps
  - 04 360° virtual tours
- **WE CONNECT IT:**
  - 05 Networking & Wi-Fi
  - 06 CCTV & security
  - 07 Support: `[PLACEHOLDER: owner to confirm the support offer]`
- Each item has a one-line description (see the design file).

### Big wordmark
"UPLINK" at `clamp(80px, 24vw, 360px)`, filled with moving diagonal stripes (`#6D28D9`, `#A78BFA`, `#3B1A8F`, `#F2F0EA`). Later these letters can be filled with project screenshots.

### Contact (id `contact`)
- **H2:** "Got a problem? *We'll build the fix.*"
- **Text:** "Tell us how your business works today. We'll show you what it could look like."
- A large accent "Message us on WhatsApp" button with a glow ring.
- Contacts in mono: [PLACEHOLDER: phone] · [PLACEHOLDER: email] · Slemani · Erbil.
- **Added by the plan:**
  - a call button beside WhatsApp
  - the contact form (fields in `docs/PLAN.md` §7)

### Footer
Rounded panel (owner request, 2026-12-17): large logo, tagline and cities; links to every section, the projects and contact details; logo squares breaking apart in the top corner. Bottom row: "© 2026 Uplink Studio", privacy, back to top.

## Motion summary

Exact keyframes are in the design file (`ulFloat`, `ulTicker`, `ulPulse`, `ulRise`, `ulFade`, `ulBlink`, `ulSpin`, `ulOrbit`, `ulFloor`, `ulPop`, `ulIntroOut`, `ulRing`, `ulSlide`, `ulShift`, `ulGrow`).

What to use for each is in `docs/PLAN.md` §6:
- CSS first.
- No animation library: the picker, reveals and the live card are CSS animations triggered by small React components. Every effect in the design stays.
- A pause button, and support for reduced motion.

## Copy note

All text above is the English draft from the design. The final copy is written **Kurdish first** by native writers (see `docs/PLAN.md` §5). The giant headlines get their own line breaks per language.
