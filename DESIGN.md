# Design Brief

## Direction

Premium Tech Career Guidance — modern AI-powered platform for discovering personalized career paths with confidence and clarity.

## Tone

Minimalist with purpose. Tech-forward but human-centered, ambitious without being intimidating. High-contrast, data-driven clarity with warm interactions.

## Differentiation

Animated career match cards with live progress rings, AI-generated insight badges, and visible momentum through assessment phases. Data visualization hierarchy emphasizes human interpretation over raw numbers.

## Color Palette

| Token      | OKLCH         | Role                          |
| ---------- | ------------- | ----------------------------- |
| background | 0.99 0.005 260 | Light theme base              |
| foreground | 0.15 0.01 260 | Text on light backgrounds     |
| card       | 1.0 0.0 0     | Elevated card surfaces        |
| primary    | 0.58 0.22 300 | Light: buttons, accents       |
| accent     | 0.68 0.2 200  | Light: cyan highlights, data  |
| success    | 0.65 0.18 145 | Green validation, progress    |
| warning    | 0.7 0.15 85   | Amber for caution, phase 3+   |
| muted      | 0.95 0.01 260 | Light: disabled, subtle text  |

## Typography

- Display: Space Grotesk — geometric, tech-forward headings and hero text
- Body: DM Sans — friendly, highly readable paragraphs and UI labels
- Mono: JetBrains Mono — code snippets, interview prep
- Scale: hero `text-6xl md:text-7xl font-bold`, section `text-3xl font-bold`, label `text-sm uppercase tracking-widest`

## Elevation & Depth

Four-tier shadow system: subtle (hover states), card (standard elevation), elevated (modals/popovers), none (flat backgrounds). Depth through layering and transparency, not color shifts.

## Structural Zones

| Zone    | Background      | Border                  | Notes                          |
| ------- | --------------- | ----------------------- | ------------------------------ |
| Header  | `bg-card` white | `border-b border-border` | Sticky, minimal shadow         |
| Content | `bg-background` | —                       | Alternating section backgrounds |
| Footer  | `bg-card` white | `border-t border-border` | Minimal, centered text         |

## Spacing & Rhythm

Section gaps `gap-8 md:gap-12`, card padding `p-6`, micro-spacing `space-y-2`. Content grid uses 2–3 columns on desktop, 1 on mobile. Generous whitespace creates breathing room around data. Progress indicators use `h-2` or circular stroke width `2`.

## Component Patterns

- Buttons: `bg-primary` rounded `md` with `hover:shadow-hover transition-smooth`, primary CTA uses `font-semibold`
- Cards: `bg-card border border-border rounded-md shadow-card transition-smooth hover:shadow-hover`
- Badges: `bg-success/10 text-success px-2 py-1 rounded-sm text-xs uppercase tracking-widest`
- Progress: circular `stroke-primary animate-ring-progress` or linear `bg-primary h-2 rounded-full w-full`

## Motion

- Entrance: `fade-in 0.3s` on page load, stagger cards via `animate-fade-in-up` with `animation-delay`
- Hover: button opacity/shadow shift 200ms via `transition-smooth`, card lifts via `shadow-hover`
- Progress: ring strokes animate `800ms ease-out`, subtle pulse on AI badges via `animate-pulse-subtle`
- Decorative: none (clean aesthetic, no frivolous animation)

## Constraints

- No gradients on backgrounds (use solid OKLCH colors only)
- All text must meet WCAG AA+ contrast (L diff >= 0.7)
- Chart colors use semantic roles (teal=top match, purple=alt career, green=success, amber=warning)
- Dark mode via `.dark` class with inverted lightness; test contrast ratios in both modes

## Signature Detail

Career match percentage rings animate on reveal in 800ms ease-out, filling with arc stroke. Creates momentum and celebration without distraction. Assessment phase transitions use fade-in-up for individual cards, staggered 100ms apart for visual flow.
