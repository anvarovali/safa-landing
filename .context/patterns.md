# Patterns & Conventions

> How we write code. Every agent follows these.

## Naming

- Components: PascalCase (e.g., `SectionHeading`, `CheckItem`)
- Hooks: camelCase + `use` prefix (none yet — not needed for this static project)
- Utils: camelCase (e.g., `cn`)
- Types / Interfaces: PascalCase (e.g., `NicheContent`, `HeroContent`)
- Constants: UPPER_SNAKE_CASE
- Route folders: lowercase kebab matching the Uzbek slug (e.g., `umumiy`, `kiyim`, `marketplace`)

## Component Pattern

Small UI primitives follow this shape — typed props interface, `cn()` for class merging, default export. All icon and accent colors use the gold palette (`text-[#D4A843]` or the `--color-gold` CSS token) — **never** emerald or green. Check circle icons use green (`--check-green: #22C55E`) per the screenshot reference. This is the sole exception to the gold-only accent rule.

```typescript
// components/ui/CheckItem.tsx
import { CheckCircle } from "@phosphor-icons/react/dist/ssr/CheckCircle";
import { cn } from "@/lib/utils";

interface CheckItemProps {
  children: React.ReactNode;
  className?: string;
}

export default function CheckItem({ children, className }: CheckItemProps) {
  return (
    <li className={cn("flex items-start gap-3", className)}>
      <CheckCircle
        weight="fill"
        className="w-5 h-5 text-[var(--check-green)] mt-0.5 shrink-0"
      />
      <span className="text-[var(--text-body)]">{children}</span>
    </li>
  );
}
```

## SectionBadge Pattern

Every section opens with a `SectionBadge` — a small pill label that names the section. This creates visual consistency across the page and anchors the gold accent at the top of each block:

```typescript
// components/ui/SectionBadge.tsx
import { cn } from "@/lib/utils";

interface SectionBadgeProps {
  label: string;
  className?: string;
}

export default function SectionBadge({ label, className }: SectionBadgeProps) {
  return (
    <span
      className={cn(
        "inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest",
        "bg-[#D4A843]/10 text-[#D4A843] border border-[#D4A843]/30",
        className
      )}
    >
      {label}
    </span>
  );
}
```

Usage: place `<SectionBadge label="Muammo" />` as the first child inside every section's heading block.

## highlightWords Utility

`highlightWords(text, words)` in `lib/utils.ts` wraps specified words in a `<span>` with the gold highlight style. Use it to call out key terms in headings and body copy:

```typescript
// lib/utils.ts (excerpt)
export function highlightWords(text: string, words: string[]): React.ReactNode {
  // splits text by the given words and wraps matches in a gold <span>
}

// Usage in a section component
import { highlightWords } from "@/lib/utils";
<h2>{highlightWords(content.headline, content.boldWords)}</h2>
```

Content types that feed this utility: `headline` (string), `boldWords` (string[]), `dangerWords` (string[]).

Section components receive the relevant slice of `NicheContent` as a typed prop:

```typescript
// components/sections/HeroSection.tsx  (pattern — not full source)
interface HeroSectionProps {
  content: HeroContent;
}
export default function HeroSection({ content }: HeroSectionProps) { ... }
```

## Content Pattern

Each niche exports a single object conforming to `NicheContent` from `content/types.ts`. The top-level `LandingPage` component receives the full object and distributes slices to each section:

```typescript
// content/types.ts (excerpt)
export interface NicheContent {
  niche: string;
  slug: string;
  metaTitle: string;
  metaDescription: string;
  hero: HeroContent;
  problem: ProblemContent;
  solution: SolutionContent;
  comparisonTable: ComparisonTableContent;
  curriculum: CurriculumContent;
  testimonials: TestimonialsContent;   // items: [] until populated
  offer: OfferContent;
  urgency: UrgencyContent;
  cta: CTAContent;                     // link: "#" until Telegram links are set
  faq: FAQContent;
}

// content/umumiy.ts (pattern)
import { NicheContent } from "./types";
export const umumiyContent: NicheContent = { niche: "Umumiy", slug: "umumiy", ... };

// app/umumiy/page.tsx (pattern)
import { umumiyContent } from "@/content/umumiy";
import LandingPage from "@/components/landing/LandingPage";
export default function UmumiyPage() {
  return <LandingPage content={umumiyContent} />;
}
```

## Styling Rules

- Tailwind v4 — configuration is done via `@theme` blocks inside `app/globals.css`. There is **no** `tailwind.config.js`.
- CSS variables (e.g., `var(--text-body)`, `var(--bg-surface)`) are defined in `globals.css` and used in component class strings.
- Colour tokens must be declared under `@theme` before use.
- Icons come from `@phosphor-icons/react/dist/ssr/*` (SSR-safe named imports).

## Animation Pattern

Shared Framer Motion variants live in `lib/animations.ts`. Scroll-triggered reveals use the `ScrollReveal` wrapper component (`components/ui/ScrollReveal.tsx`). Do **not** store motion values in `useState` — use Framer Motion's own `useMotionValue` / `useTransform` if needed.

## Things We DON'T Do

- No pure black (`#000000`) — use `#0A0A0A` or the defined CSS token for the page background.
- No emerald or green colors anywhere — except CheckItem icons which use `--check-green: #22C55E` per screenshot reference. The accent is gold (`#D4A843`) everywhere else.
- No light backgrounds inside components — all surfaces sit on the dark base; use subtle `white/5` or `white/10` overlays for card surfaces.
- No HTML `<table>` elements for comparison — use stacked cards per metric instead.
- No emojis in UI copy or code.
- No `useState` to hold Framer Motion values.
- No `tailwind.config.js` — Tailwind v4 uses `@theme` in CSS.
- No API routes — this is a fully static site.
- No client-side data fetching — content is imported at build time.
- No testing files yet — add when the project grows beyond static content.
