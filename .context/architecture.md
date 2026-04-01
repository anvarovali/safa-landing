# Architecture

> Source of truth for system structure. Every agent reads this first.

## Overview

SAFA is a multi-niche AI course landing page targeting Uzbek marketplace sellers. It serves three audience segments (general, clothing, marketplace) via separate routes, each powered by a dedicated content file. There is no backend — all content is static TypeScript objects injected via props.

## Design System

- **Theme**: Dark / Gold (as of task-002 redesign on 2026-03-31)
- **Background**: `#0A0A0A` (near-black)
- **Accent / Highlight**: `#D4A843` (gold)
- **Check green**: `--check-green: #22C55E` — sole exception to the gold-only accent rule; used for CheckCircle icons per screenshot reference.
- **Previous theme (removed)**: Light background / emerald green — all emerald/green tokens have been replaced with the gold palette.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Database**: None — static content files in `content/`
- **API**: None
- **State management**: None — content injected via props at the page level

## Directory Structure

```
app/                   # Next.js App Router routes
  layout.tsx           # Root layout (font, metadata)
  page.tsx             # Root redirect or home
  globals.css          # Tailwind v4 @theme tokens + global styles
  umumiy/page.tsx      # General niche route
  kiyim/page.tsx       # Clothing niche route
  marketplace/page.tsx # Marketplace niche route

components/
  layout/              # Navbar, Footer, Container
  sections/            # Full-page sections (Hero, Problem, Solution, etc.)
                       #   OfferSection now handles urgency + CTA (merged from
                       #   UrgencyBanner + CTASection) with 3-tier pricing
  ui/                  # Primitive UI pieces: Button, CheckItem, AccordionItem,
                       #   SectionBadge, BeforeAfterSlider, StickyBottomCTA,
                       #   ScrollReveal
                       #   REMOVED: Badge, PriceDisplay, ComparisonCell,
                       #   SectionHeading, UrgencyBanner, CTASection
  landing/             # LandingPage.tsx — orchestrates all sections for a niche

content/
  types.ts             # NicheContent interface + all sub-interfaces
  umumiy.ts            # General audience content object
  kiyim.ts             # Clothing seller content object
  marketplace.ts       # Marketplace seller content object

lib/
  utils.ts             # cn() helper (clsx + tailwind-merge), highlightWords utility
  animations.ts        # Shared Framer Motion variants
```

## Database

Not applicable — no database. All data lives in `content/*.ts` files as typed TypeScript objects conforming to `NicheContent`.

## External Services

- **Telegram**: CTA and enrolment buttons link to Telegram. All links are currently `"#"` placeholders — real links not yet assigned.
