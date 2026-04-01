# Changelog

> Permanent record of all changes. Newest at top. Never delete entries.

---

## 2026-03-31 — Screenshot Color Fidelity Fix (task-002 revision)

### task-002: Color fidelity pass
- **Type**: bug fix
- **What**: Fixed 4 color mismatches between implementation and reference screenshots. CheckItem icons changed from gold (#D4A843) to green (#22C55E). ComparisonTable competitor names changed from dim gray (#666666) to readable gray (#A3A3A3). Navbar "Boshlash" button now includes arrow. StickyBottomCTA button text enlarged from text-sm to text-base.
- **Why**: User flagged that implementation colors did not match the 9 reference screenshots. Screenshots are the single source of truth.
- **Files changed**: app/globals.css, components/ui/CheckItem.tsx, components/sections/ComparisonTable.tsx, components/layout/Navbar.tsx, components/ui/StickyBottomCTA.tsx, .context/patterns.md, .context/architecture.md
- **Key decisions**: Green check icons (#22C55E) are now the sole exception to the "gold-only accent" rule, per screenshot authority.
- **DB changes**: None
- **Follow-up needed**: Platform logos still render as text pills (requires design assets)

---

## 2026-03-31 — Dark/Gold Redesign (task-002)

- Complete visual redesign: light/emerald → dark (#0A0A0A) / gold (#D4A843)
- New components: SectionBadge, BeforeAfterSlider, StickyBottomCTA, highlightText
- Deleted: Badge, PriceDisplay, ComparisonCell, SectionHeading, UrgencyBanner, CTASection
- Merged UrgencyBanner + CTASection into OfferSection with 3-tier pricing
- Comparison: table → stacked cards per metric
- Content types: added headline splits, dangerWords, boldWords, pricingTiers
- All emerald/green colors replaced with gold palette

---

## 2026-03-31 — Initial Build

- Created SAFA multi-niche landing page (task-001)
- 3 routes: /umumiy, /kiyim, /marketplace
- 27 files: 10 sections, 8 UI primitives, 3 layout, 3 content, 3 routes
- Tech: Next.js 15, React 19, Tailwind v4, Framer Motion 12
- All UI copy in Uzbek. Build passes cleanly.
