# Design Brief — Arians Hotels and Suites

## Direction
AriansMuse — Luxury 5-star hotel website inspired by Mandarin Oriental and The Ritz; champagne gold on deep charcoal with cinematic transitions.

## Tone
Refined, elegant, aspirational — zero digital noise, every detail intentional, cinema-grade fluidity without sacrifice to performance or accessibility.

## Differentiation
Golden lion logo as anchor; WhatsApp integration woven throughout CTAs as booking shortcut; parallax hero with ethereal fade-in typography.

## Color Palette

| Token                | OKLCH          | Role                      |
| -------------------- | -------------- | ------------------------- |
| background           | 0.14 0.015 280 | Deep charcoal night       |
| foreground           | 0.92 0.01 60   | Cream elegance            |
| card                 | 0.18 0.018 280 | Elevated surface          |
| primary (gold)       | 0.72 0.16 75   | Champagne accent, CTAs    |
| accent (amber)       | 0.62 0.15 50   | Warm highlight, hover     |
| muted                | 0.22 0.02 280  | Secondary surface         |
| border               | 0.26 0.018 280 | Subtle dividers           |
| destructive          | 0.65 0.19 22   | Error, caution            |

## Typography

- Display: Instrument Serif — elegant upscale headlines, hero text, section titles
- Body: Satoshi — clean modern UI labels, paragraphs, bookings form
- Scale: hero `text-5xl md:text-7xl font-bold tracking-tight`, h2 `text-4xl font-bold`, label `text-sm uppercase tracking-widest`, body `text-base leading-relaxed`

## Elevation & Depth

Soft elevated shadows with warm gold undertone on hover; card backgrounds slightly raised from page; no harsh blacks or flat surfaces—every zone has intentional depth.

## Structural Zones

| Zone       | Background           | Border               | Notes                           |
| ---------- | -------------------- | -------------------- | ------------------------------- |
| Header     | card (0.18 0.018 280) | gold border-b        | Sticky, logo left, nav center   |
| Hero       | background + gradient| —                    | Parallax effect, fade-in text   |
| Rooms Grid | background           | —                    | Card elevation, gold CTAs       |
| Gallery    | muted (0.22)         | border-y             | Lightbox modal, fade transitions |
| Testimonials| background           | —                    | Auto-rotate carousel            |
| Contact    | card                 | —                    | WhatsApp CTA, hotel details     |
| Footer     | card                 | border-t gold        | Links, legal, contact shortcut  |

## Spacing & Rhythm

Section gaps 80–120px desktop, 60–80px tablet; card padding 24–32px; micro-spacing 4–8–12–16px grid; consistent breathing room prevents crowding.

## Component Patterns

- Buttons: `.btn-luxury` (gold bg, cream text, semibold, 6px radius, hover scale 1.05); `.btn-luxury-outline` (transparent, gold border, hover fill)
- Cards: rounded 6px, card bg, soft shadow, cream text, hover lift and gold glow
- Badges: uppercase label text, transparent bg with gold border

## Motion

- Entrance: `.fade-in` keyframe (0–0.8s, translate-y 20px → 0, opacity 0 → 1) on scroll; elements stagger 100ms
- Hover: buttons scale 1.05 with shadow, cards lift 4px shadow-hover
- Decorative: parallax scroll on hero 0.5x speed, carousel auto-rotate 5s per slide
- GPU: all transforms/opacity, no layout triggers, 60fps target even on budget devices

## Constraints

- Never use raw blacks or harsh whites—maintain color harmony throughout
- All animations GPU-accelerated (transform, opacity only); zero `height`/`width` animations
- Mobile-first: 1-col rooms grid `sm:`, 2-col `md:`, 3-col `lg:`
- WCAG AA+ contrast: foreground-on-background 0.78 L difference, foreground-on-primary 0.58 L difference
- WhatsApp links integrate as pre-filled booking messages, not external redirects
- Images lazy-loaded with `loading="lazy"` and responsive `srcset`
- No external fonts or CDN imports—only bundled fonts; `font-display: swap`

## Signature Detail

Golden lion logo (top-left navbar) paired with subtle gold-underline text hover effects; every CTA button whispers luxury through color, scale, and shadow—no aggressive animations, just refined restraint.
