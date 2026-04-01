---
id: task-002
created: 2026-03-31
priority: P2-medium
type: feature
attachments:
  - attachments/task-002/Screenshot 2026-03-31 at 21.35.25.png
  - attachments/task-002/Screenshot 2026-03-31 at 21.35.39.png
  - attachments/task-002/Screenshot 2026-03-31 at 21.37.19.png
  - attachments/task-002/Screenshot 2026-03-31 at 21.37.29.png
  - attachments/task-002/Screenshot 2026-03-31 at 21.37.37.png
  - attachments/task-002/Screenshot 2026-03-31 at 21.37.47.png
  - attachments/task-002/Screenshot 2026-03-31 at 21.38.04.png
  - attachments/task-002/Screenshot 2026-03-31 at 21.38.12.png
  - attachments/task-002/Screenshot 2026-03-31 at 21.38.17.png
---

redesign

# SAFA — Definitive Redesign PRD v3

## Design-Locked Implementation Document

**Context:** 9 screenshots of the current mobile build are provided alongside this PRD. Those screenshots ARE the design reference. This PRD documents the exact design system, identifies what works (keep), what's broken (fix), and what's missing (add). Claude Code receives BOTH this PRD and the screenshots.

**CRITICAL RULE:** The copywriting document (provided separately) is the ONLY source of truth for text. Screenshots show layout/design/color only. Where screenshot text differs from copywriting (e.g. pricing tiers), copywriting wins.

---

## TABLE OF CONTENTS

1. [Design System (Extracted from Screenshots)](#1-design-system)
2. [Section-by-Section Audit: Keep / Fix / Add](#2-section-audit)
3. [New Components to Build](#3-new-components)
4. [Content Architecture (Unchanged from v1)](#4-content-architecture)
5. [Animation Specifications](#5-animation-specifications)
6. [Spacing & Density Fixes](#6-spacing-fixes)
7. [Implementation Checklist](#7-implementation-checklist)

---

## 1. DESIGN SYSTEM

### Extracted from screenshots — these are THE rules. Do not deviate.

### 1.1 Color Palette

```css
:root {
  /* === BACKGROUNDS === */
  --bg-page: #0A0A0A;              /* Main page background — near-black */
  --bg-card: #141414;              /* Card surfaces — slightly lighter */
  --bg-card-hover: #1A1A1A;        /* Card hover state */
  --bg-card-elevated: #1C1C1C;     /* Solution card, elevated content */

  /* === GOLD ACCENT (the defining color) === */
  --accent: #D4A843;               /* Primary gold — badges, highlights, SAFA text in table */
  --accent-bright: #E5B94E;        /* CTA button fill, price highlights */
  --accent-muted: #C9A84C;         /* Badge borders, subtle gold */
  --accent-dim: rgba(212, 168, 67, 0.15); /* Gold glow for borders, shadows */
  --accent-text: #D4A843;          /* Gold text on dark backgrounds */

  /* === TEXT === */
  --text-primary: #FFFFFF;         /* Headlines, primary content */
  --text-secondary: #A3A3A3;       /* Body text, descriptions — zinc-400 equivalent */
  --text-muted: #666666;           /* Tertiary text, labels */
  --text-danger: #EF4444;          /* Negative highlight words (bloklaydi, pastga tushiradi) */

  /* === BORDERS === */
  --border-subtle: rgba(255, 255, 255, 0.06);  /* Default card borders */
  --border-gold: rgba(212, 168, 67, 0.3);      /* Gold-tinted borders (pricing cards, hero highlight) */
  --border-gold-strong: rgba(212, 168, 67, 0.6); /* Active/highlighted borders */

  /* === STRIKETHROUGH PRICE === */
  --text-strikethrough: #666666;   /* Old price text color */
}
```

### 1.2 Typography (from screenshots)

| Role | Style | Notes |
|------|-------|-------|
| **H1 (Hero headline)** | White, bold/black weight, ~24-28px mobile, tight leading (1.15) | Prices inside headline get gold bordered highlight boxes |
| **H2 (Section headings)** | White, bold, ~20-22px mobile | "Kursda nima o'rganasiz", "Ko'p beriladigan savollar" |
| **Pre-headline** | Muted gray (#A3A3A3), regular weight, ~14px | "Uzum, Yandex, Wildberries sotuvchilar uchun" |
| **Sub-headline** | Light gray (#A3A3A3), regular, ~15px | "Oddiy telefondan. Hech qanday texnik bilim shart emas." |
| **Body text** | Light gray (#A3A3A3), regular, ~15-16px, relaxed leading | Cost points, problem descriptions, solution text |
| **Bold inline** | White, bold within body text | Key numbers, keywords within paragraphs |
| **Badge text** | Gold (#D4A843), uppercase, ~11-12px, tracking-wide, semibold | "XARAJAT", "KURS", "TAKLIF", "FAQ", "FIKRLAR", "TAQQOSLASH" |
| **Price (large)** | Gold (#D4A843), black weight, ~36-42px, font-mono or display | "99,000 so'm" in pricing card |
| **Price (strikethrough)** | Muted gray, line-through, ~24px | "450,000 so'm" |
| **Table/Card labels** | White, semibold, ~14px, uppercase | "NARX", "VAQT", "INFOGRAFIKA" |
| **Table competitor text** | Gray (#A3A3A3), regular, ~14px | Left-aligned name, right-aligned value |
| **Table SAFA text** | Gold (#D4A843), bold, ~14-15px | Both name and value in gold |
| **CTA button text** | Dark/black (#0A0A0A), bold, ~16px | On bright gold background |
| **Closing/urgency text** | Gold (#D4A843), regular-medium, ~15px | "50 ta tovaringiz bor — hisoblab ko'ring." |

**Font Stack:** Keep `Satoshi` for display/headings and `Geist Sans` for body as specified in v1. These are already installed. For prices, use `Geist Mono` or `Satoshi` with tabular-nums.

### 1.3 Badge Component (appears throughout)

Seen in screenshots: "XARAJAT", "KURS", "TAKLIF", "FAQ", "FIKRLAR", "TAQQOSLASH", "HOZIR", "KEYINGI", "ASLIDA", "SAFA"

```
Structure: <span> with:
  - background: rgba(212, 168, 67, 0.1)  (very subtle gold tint)
  - border: 1px solid rgba(212, 168, 67, 0.3)
  - border-radius: 9999px (full pill)
  - padding: 4px 14px
  - font: uppercase, tracking-wide, 11-12px, semibold
  - color: #D4A843 (gold)
```

This badge appears at the TOP of each section, left-aligned, as a section label. It's a core design pattern — every section starts with one.

### 1.4 Card Surfaces

Two card styles visible in screenshots:

**Standard Card** (cost section, solution section, comparison cards):
```
  background: #141414
  border: 1px solid rgba(255, 255, 255, 0.06)
  border-radius: 16px (rounded-2xl)
  padding: 20px-24px
```

**Highlighted Card** (HOZIR pricing card, hero value prop card):
```
  background: #141414
  border: 1px solid rgba(212, 168, 67, 0.4)  (gold border)
  border-radius: 16px
  padding: 20px-24px
  Optional: subtle gold box-shadow: 0 0 30px rgba(212, 168, 67, 0.05)
```

### 1.5 Hero Highlight Boxes

In the hero (screenshot 1), price numbers like "300,000 so'm" and "500,000 so'm" have inline bordered boxes:
```
  display: inline
  border: 1px solid rgba(212, 168, 67, 0.3)
  border-radius: 8px
  padding: 2px 8px
```
This is a distinctive design detail — keep it.

### 1.6 CTA Button

**Primary (sticky + inline):**
```
  background: #E5B94E (bright gold)
  color: #0A0A0A (black text)
  border-radius: 9999px (full pill)
  padding: 16px 32px
  font-weight: bold
  font-size: 16px
  width: 100% on mobile
  text: "{ctaText} →"
```

**Sticky Bottom Bar:**
```
  position: fixed
  bottom: 0
  left: 0
  right: 0
  padding: 12px 20px
  padding-bottom: env(safe-area-inset-bottom, 12px)  /* iOS safe area */
  background: rgba(10, 10, 10, 0.9)
  backdrop-filter: blur(12px)
  border-top: 1px solid rgba(255, 255, 255, 0.06)
  z-index: 50
```
The sticky CTA is visible in screenshots 3-9 — it persists on every scroll position. This is CORRECT for a sales page. Keep it.

### 1.7 Separator Pattern

Between sections, there is either:
- No separator (dark bg flows into dark bg)
- A subtle horizontal line `border-t border-white/[0.06]`
- Extra vertical space

Keep this minimal. No colored dividers, no decorative elements.

---

## 2. SECTION-BY-SECTION AUDIT

### Reference: Screenshot → Section mapping
```
Screenshot 1  → Navbar + Hero
Screenshot 2  → Cost Intro + Problem (start)
Screenshot 3  → Problem (end) + Solution + CTA bar
Screenshot 4  → Comparison Cards (stacked)
Screenshot 5  → Curriculum + Testimonials (start)
Screenshot 6  → Offer checklist + Pricing tiers (variant 1)
Screenshot 7  → Offer checklist + Pricing tiers (variant 2 / scroll position)
Screenshot 8  → Urgency + CTA + FAQ (start)
Screenshot 9  → FAQ + Footer
```

---

### SECTION: Navbar

**Screenshot ref:** Top of Screenshot 1

**KEEP:**
- "SAFA" logo left, gold CTA button right
- Dark bg with slight transparency
- Compact height

**FIX:**
- Ensure `sticky top-0 z-40` with `backdrop-blur-xl`
- Add subtle border-bottom: `border-b border-white/[0.06]`
- Logo: `font-display font-black text-lg tracking-tight text-white`
- Button: Small gold pill "Boshlash →" (matches screenshot)

**Implementation:**
```html
<nav class="sticky top-0 z-40 backdrop-blur-xl bg-[#0A0A0A]/80 border-b border-white/[0.06]">
  <div class="px-5 max-w-[1200px] mx-auto h-14 flex items-center justify-between">
    <span class="font-display font-black text-lg text-white">SAFA</span>
    <a href={ctaLink} class="bg-[var(--accent-bright)] text-[#0A0A0A] text-sm font-bold px-4 py-2 rounded-full">
      Boshlash →
    </a>
  </div>
</nav>
```

---

### SECTION: Hero

**Screenshot ref:** Screenshot 1

**KEEP:**
- Dark background (page bg, no separate hero bg needed since entire page is dark)
- Pre-headline in muted gray, centered
- Main headline centered, white, bold — with gold-bordered inline highlight boxes around price numbers
- Value prop card below headline: bordered card with gold text for "99,000 so'mga" and "2 daqiqada"
- Sub-headline in gray below
- Platform logos in brand colors below sub-headline
- Flows directly into next section

**FIX:**
- Currently no before/after image — ADD one (see Section 3: New Components)
- Tighten vertical padding: `pt-8 pb-10` (after sticky nav, don't need huge top padding)
- Headline line-height: currently looks slightly too spaced — use `leading-[1.15]`

**ADD:**
- Before/After drag slider between sub-headline and platform logos
- Category selector for umumiy niche (below platform logos)

**Structure (top to bottom):**
```
1. Pre-headline           (gray, centered, text-sm)
2. Headline               (white bold, centered, with gold-bordered price highlights)
3. Value prop card        (bordered card: "99,000 so'mga hammasini o'zingiz 2 daqiqada qila olasiz")
4. Sub-headline           (gray, centered)
5. Before/After Slider    (NEW — see Section 3)
6. Platform Logos          (colored, row, centered)
7. [umumiy only] Category selector pills
```

**Headline highlight boxes:** The headline contains inline price numbers wrapped in subtle gold-bordered spans. Implementation:

```typescript
// In content, mark highlights with a delimiter like **300,000 so'm**
// Component parses and wraps in:
<span class="inline border border-[var(--border-gold)] rounded-lg px-2 py-0.5">
  300,000 so'm
</span>
```

The second part of headline ("99,000 so'mga hammasini o'zingiz 2 daqiqada qila olasiz") lives inside a separate bordered card:

```html
<div class="border border-[var(--border-gold)] rounded-2xl px-6 py-4 mt-6">
  <p class="font-display font-bold text-lg text-white text-center">
    <span class="text-[var(--accent)]">99,000 so'mga</span> hammasini o'zingiz
    <span class="text-[var(--accent)]">2 daqiqada</span> qila olasiz
  </p>
</div>
```

---

### SECTION: Cost Intro (Xarajat)

**Screenshot ref:** Screenshot 2 (top half)

**KEEP:**
- "XARAJAT" gold badge top-left
- Section heading white bold
- Cost points as individual paragraphs (NOT cards) — each with bold numbers in white, rest in gray
- Closing line in gold accent text

**FIX:**
- The points look good as flowing paragraphs, not boxed cards. Keep this style.
- Reduce spacing between points — currently has good density, maintain it
- Ensure bold keywords are truly `font-bold text-white` within `text-[var(--text-secondary)]` paragraphs

**Implementation per cost point:**
```html
<p class="text-[var(--text-secondary)] text-[15px] leading-relaxed">
  Fotografga bersangiz — <strong class="text-white font-bold">500,000 so'm</strong>, 
  faqat oddiy rasm, infografika yo'q.
</p>
```

**Closing line:**
```html
<p class="text-[var(--accent-text)] text-[15px] font-medium mt-4">
  50 ta tovaringiz bor — hisoblab ko'ring. Bu pul har oy ketadi.
</p>
```

**The entire Cost Intro section sits inside a card:**
```html
<div class="bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-2xl p-5 sm:p-6">
  <Badge>XARAJAT</Badge>
  <h2>...</h2>
  <div class="space-y-4 mt-4">
    {points...}
  </div>
  <p class="closing-line">...</p>
</div>
```

---

### SECTION: Problem (Muammo)

**Screenshot ref:** Screenshot 2 (bottom half) + Screenshot 3 (top)

**KEEP:**
- Heading white bold, left-aligned
- Problem points as paragraphs with red highlighted danger words
- Left border accent (visible in screenshot 2 — subtle left bar on the problem area)

**FIX:**
- Currently flows naturally from cost section — good, keep the flow
- Ensure danger words use `text-[var(--text-danger)]` (red, not gold)
- Slightly more top margin to separate from cost section: `mt-10`

**Danger word highlighting:**
```typescript
// In content, mark danger words: e.g., "marketplace {{bloklaydi}} yoki eng {{pastga tushiradi}}"
// Component parses {{word}} and wraps in:
<span class="text-[var(--text-danger)] font-bold">bloklaydi</span>
```

**Alternatively (simpler):** Add a `dangerWords` array to the content type, and the component does a find-replace at render time. Or just use inline JSX in the content file. Simplest: store problem points as arrays of segments:

```typescript
problem: {
  headline: "Shu xarajatlarni ko'rib ko'pchilik nima qiladi?",
  points: [
    {
      text: "Telefondan rasm oladi — marketplace bloklaydi yoki eng pastga tushiradi.",
      highlights: ["bloklaydi", "pastga tushiradi"]  // these render in red
    },
    // ...
  ]
}
```

---

### SECTION: Solution (Yechim)

**Screenshot ref:** Screenshot 3 (middle)

**KEEP:**
- Contained in an elevated card (`bg-[var(--bg-card-elevated)]`)
- "SAFA" badge + "suniy intelekt dastur" on same line as header
- Body paragraph with bold keywords in white
- Benefit lines below in gray

**FIX:**
- The card styling is good — slightly elevated feel against the dark bg
- Ensure bold keywords: "Telegramga", "2 daqiqada", "professional", "tayyor" — white bold
- Benefit lines should have subtle spacing

**Structure:**
```html
<div class="bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] rounded-2xl p-5 sm:p-6">
  <div class="flex items-center gap-2 mb-4">
    <Badge>SAFA</Badge>
    <span class="text-[var(--text-secondary)] text-sm">suniy intelekt dastur</span>
  </div>
  <p class="text-[var(--text-secondary)] text-[15px] leading-relaxed">
    <strong class="text-white">Telegramga</strong> mahsulot rasmini tashlang — ...
  </p>
  <div class="mt-4 space-y-1">
    <p class="text-[var(--text-muted)] text-sm">Oddiy telefondan ishlaydi. Ingliz tili kerak emas.</p>
    <p class="text-[var(--text-muted)] text-sm">Hech qanday texnik bilim shart emas.</p>
  </div>
</div>
```

---

### SECTION: Comparison (Taqqoslash)

**Screenshot ref:** Screenshot 4

**KEEP — THIS IS ALREADY CORRECT:**
- "TAQQOSLASH" badge
- Stacked dark cards, one per metric
- Each card: metric label as header (uppercase, bold, white), competitor rows below with gray text, SAFA row at bottom highlighted in gold
- SAFA row separated by a subtle gold top-border line
- Competitor row layout: name left, value right — `justify-between`

**FIX:**
- Ensure cards have consistent border-radius and padding
- Add left gold border accent to SAFA row for extra emphasis (visible in screenshot 4: the SAFA line seems slightly more prominent)

**Card structure (per metric):**
```html
<div class="bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-2xl overflow-hidden">
  <!-- Header -->
  <div class="px-5 py-3">
    <span class="font-display font-bold text-sm text-white uppercase tracking-wide">
      {row.label}
    </span>
  </div>

  <!-- Competitor rows -->
  <div class="px-5 space-y-2.5 pb-3">
    {competitors.map → (
      <div class="flex items-center justify-between">
        <span class="text-sm text-[var(--text-secondary)]">{name}</span>
        <span class="text-sm text-[var(--text-secondary)]">{value}</span>
      </div>
    )}
  </div>

  <!-- SAFA row — gold highlighted -->
  <div class="border-t border-[var(--border-gold)] px-5 py-3">
    <div class="flex items-center justify-between">
      <span class="text-sm font-bold text-[var(--accent)]">SAFA</span>
      <span class="text-sm font-bold text-[var(--accent)]">{safaValue}</span>
    </div>
  </div>
</div>
```

**Desktop (lg+):** Can optionally show as a proper table grid, but the stacked cards work fine for all viewports. DECISION: Keep stacked cards on ALL viewports since this is mobile-first and the cards look premium. On desktop, render them in a 2-column grid:

```html
<div class="space-y-3 lg:grid lg:grid-cols-2 lg:gap-4 lg:space-y-0">
  {rows.map → <ComparisonCard />}
</div>
```

---

### SECTION: Curriculum (Kurs)

**Screenshot ref:** Screenshot 5 (top)

**KEEP:**
- "KURS" badge
- "Kursda nima o'rganasiz" heading
- Checklist with gold/amber circle check icons
- Items as full-width text blocks with good reading rhythm

**FIX:**
- Check icons should be gold-filled circles with white checkmark (currently showing gold — good)
- Spacing between items looks right (~16-20px)
- Ensure icon uses Phosphor `CheckCircle` weight="fill" with `text-[var(--accent)]`

---

### SECTION: Testimonials (Fikrlar)

**Screenshot ref:** Screenshot 5 (bottom)

**KEEP:**
- "FIKRLAR" badge
- "Mijozlar fikri" heading, centered
- Horizontal scroll carousel of testimonial cards
- Each card: avatar initial circle (colored), name, role, quote text
- Cards peek from right edge (indicating scroll)

**FIX:**
- Cards should have dark bg with subtle border (matching other cards)
- Avatar circle: colored bg (different per person) with white initial letter
- Ensure horizontal scroll: `overflow-x-auto flex gap-4 snap-x snap-mandatory`
- Each card: `min-w-[280px] snap-start`
- Hide scrollbar: `scrollbar-hide` utility

**NOTE:** Testimonials content is currently empty in copywriting. The screenshot shows placeholder data. Keep the component ready but conditionally render only if `testimonials.items.length > 0`.

---

### SECTION: Offer (Taklif)

**Screenshot ref:** Screenshots 6 & 7

**KEEP:**
- "TAKLIF" badge
- Checklist of included modules (same style as curriculum — green/gold checks)
- Below checklist: pricing tier display

**THE PRICING TIER SYSTEM (from screenshots):**

This is a distinctive 3-tier vertical stack:

**Tier 1 — "HOZIR" (active/highlighted):**
```
- Badge: "HOZIR" in gold
- Subtext: "Dastlabki 50 ta a'zo uchun"
- Price: "99,000 so'm" in LARGE gold text
- Card: gold border, slightly elevated
```

**Tier 2 — "KEYINGI" (upcoming):**
```
- Badge: "KEYINGI" in muted
- Subtext: "100 ta a'zo uchun" (NOTE: copywriting says different — use copywriting)
- Price: "299,000 so'm" (NOTE: copywriting says 199,000 — use copywriting)
- Extra: "Tez kunda" with hourglass icon
- Card: standard dark, dimmer treatment
```

**Tier 3 — "ASLIDA" (original value):**
```
- Badge: "ASLIDA" in muted
- Subtext: "Kursning haqiqiy qiymati"
- Price: "450,000 so'm" with strikethrough
- Card: standard dark, most muted
```

**CRITICAL — COPYWRITING OVERRIDES:**
The screenshots show 99k / 299k / 450k. But the copywriting says:
- Current: 99,000 so'm
- Next: 199,000 so'm
- Original: 450,000 so'm

**USE COPYWRITING VALUES. The 3-tier visual layout stays, but with correct numbers.**

**Updated pricing tiers from copywriting:**
```typescript
pricingTiers: [
  {
    badge: "HOZIR",
    label: "Dastlabki 50 ta a'zo uchun",
    price: "99,000 so'm",
    variant: "highlighted",  // gold border
  },
  {
    badge: "KEYINGI",
    label: "Keyingi narx",
    price: "199,000 so'm",
    variant: "muted",
    note: "Tez kunda",
  },
  {
    badge: "ASLIDA",
    label: "Kursning haqiqiy qiymati",
    price: "450,000 so'm",
    variant: "strikethrough",
  },
]
```

**Add to NicheContent type:**
```typescript
offer: {
  // ...existing
  pricingTiers: Array<{
    badge: string;
    label: string;
    price: string;
    variant: "highlighted" | "muted" | "strikethrough";
    note?: string;
  }>;
}
```

---

### SECTION: Urgency + CTA

**Screenshot ref:** Screenshot 8 (top half)

**KEEP:**
- Urgency line in gold text: "Hozirgi narx 99,000 so'm — dastlabki 50 ta a'zo uchun"
- Large gold CTA button below: "Menejerga yozish →"
- Supporting text in gray below CTA

**FIX:**
- Reduce vertical spacing around this area (screenshot 8 shows too much empty space between pricing and this CTA)
- This should feel like the natural conclusion of the Offer section, not a separate section

**Implementation:** Merge urgency text + CTA button + subtext into the end of the OfferSection component. No need for separate UrgencyBanner and CTASection — they're visually one block.

```html
<!-- Inside OfferSection, after pricing tiers -->
<div class="mt-8 text-center">
  <p class="text-[var(--accent-text)] text-[15px] mb-6">
    Hozirgi narx 99,000 so'm — dastlabki 50 ta a'zo uchun
  </p>
  <Button variant="primary" size="lg" fullWidth>
    Menejerga yozish →
  </Button>
  <p class="text-[var(--text-muted)] text-sm mt-4">
    Savollaringiz bo'lsa — menejer javob beradi. To'lovdan keyin 5 daqiqada guruhga qo'shilasiz.
  </p>
</div>
```

---

### SECTION: FAQ

**Screenshot ref:** Screenshots 8 (bottom) & 9

**KEEP:**
- "FAQ" badge, centered
- "Ko'p beriladigan savollar" heading, centered
- Accordion items as rounded pill-shaped dark cards
- "+" icon on right side of each item
- Clean minimal style

**FIX:**
- Accordion items look good. Ensure:
  - Closed: `bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-2xl px-5 py-4`
  - Chevron/plus: `text-[var(--text-muted)]` that rotates 45deg to become "×" when open
  - Open state: answer text appears below question in `text-[var(--text-secondary)] text-sm` with Framer Motion height animation
- Spacing between items: `space-y-3`

---

### SECTION: Footer

**Screenshot ref:** Screenshot 9 (bottom)

**KEEP:**
- "SAFA" in gold/accent, centered
- "Telegram" link below
- Very minimal

**FIX:**
- Add subtle top border: `border-t border-white/[0.06]`
- Padding: `py-10`
- Add copyright line: `text-[var(--text-muted)] text-xs mt-2`

---

### SECTION: Sticky Bottom CTA Bar

**Screenshot ref:** Visible in screenshots 3-9

**KEEP — THIS IS CRITICAL:**
- Fixed to bottom of viewport
- Full-width gold button "Menejerga yozish →"
- Dark blurred background
- Always visible while scrolling

**FIX:**
- Add `pb-[80px]` to `<main>` element so the last section content doesn't hide behind the sticky bar
- Add iOS safe area support: `pb-[env(safe-area-inset-bottom)]`
- Should HIDE when user is in the hero (top of page) — show only after scrolling past hero. Use `IntersectionObserver` on hero section.

**Implementation:**
```typescript
"use client";
// StickyBottomCTA.tsx
export function StickyBottomCTA({ text, href }: { text: string; href: string }) {
  const [visible, setVisible] = useState(false);

  // Show after hero is scrolled out of view
  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: visible ? 0 : 100 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      class="fixed bottom-0 left-0 right-0 z-50 px-5 py-3 bg-[#0A0A0A]/90 backdrop-blur-xl border-t border-white/[0.06]"
      style={{ paddingBottom: "max(12px, env(safe-area-inset-bottom))" }}
    >
      <a href={href} class="block w-full bg-[var(--accent-bright)] text-[#0A0A0A] font-bold text-center py-4 rounded-full text-base">
        {text} →
      </a>
    </motion.div>
  );
}
```

---

## 3. NEW COMPONENTS TO BUILD

### 3.1 Before/After Drag Slider

**Where:** Hero section, between sub-headline and platform logos.

**Design (must match the dark/gold aesthetic):**
```
Container:
  - aspect-ratio: 4/5 on mobile (portrait product photo)
  - aspect-ratio: 3/4 on sm+
  - rounded-2xl
  - border: 1px solid rgba(255, 255, 255, 0.06)
  - overflow: hidden

Divider line:
  - 2px wide, gold (#D4A843) — matches accent, not white
  - Full height of container

Grab handle:
  - 40px circle (48px on touch)
  - bg: #D4A843 (gold)
  - Two small arrow icons (left/right) in dark color
  - Drop shadow: 0 4px 12px rgba(0,0,0,0.3)

Labels:
  - "Oldin" (top-left) and "Keyin" (top-right)
  - Style: bg-black/60 backdrop-blur-sm text-white text-xs px-3 py-1 rounded-full
  - Position: absolute, inset from corners

Default position: 50%
```

**Width:** Full container width on mobile (`w-full`). On desktop, max-width `400px` centered.

**Images per niche:**
```
marketplace: before = raw phone photo → after = SAFA marketplace listing with infographics
kiyim: before = clothes on flat surface → after = AI model wearing clothes
umumiy: before = amateur product shot → after = professional styled product
```

**Placeholder (until real images provided):** Solid color blocks:
- Before: `bg-zinc-700` with centered text "Oldin" in gray
- After: gradient from `var(--accent-dim)` to `var(--bg-card)` with centered text "Keyin" in gold

### 3.2 Platform Logos Component

**Already partially implemented.** Verify:
- Uses actual colored logo images from `/public/assets/`
- Logos include: Instagram, Telegram, Uzum Market, Yandex Market, Wildberries, Ozon
- Display: `flex flex-wrap items-center justify-center gap-4`
- Logo height: `h-6 sm:h-7 w-auto` — uniform height, natural width
- Slight opacity treatment: `opacity-80 hover:opacity-100 transition-opacity`

### 3.3 SectionBadge Component

Extracted from pattern seen in ALL sections:

```typescript
interface SectionBadgeProps {
  children: string;
  align?: "left" | "center";
}

export function SectionBadge({ children, align = "left" }: SectionBadgeProps) {
  return (
    <div class={align === "center" ? "flex justify-center" : ""}>
      <span class="inline-block text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--accent)] bg-[var(--accent)]/10 border border-[var(--border-gold)] rounded-full px-3.5 py-1">
        {children}
      </span>
    </div>
  );
}
```

### 3.4 HighlightText Utility

For rendering body text with inline bold and danger highlights:

```typescript
interface TextSegment {
  text: string;
  style?: "bold" | "danger" | "accent" | "normal";
}

// Content stores:
// "Telefondan rasm oladi — marketplace {{d:bloklaydi}} yoki eng {{d:pastga tushiradi}}."
// {{b:word}} = bold white, {{d:word}} = danger red, {{a:word}} = accent gold

// Parses to styled spans at render time
```

---

## 4. CONTENT ARCHITECTURE

### Updated NicheContent Type Changes

```typescript
// ADD to hero:
hero: {
  // ...existing
  beforeImage: string;
  afterImage: string;
  // headline is split into two parts:
  headlinePart1: string;    // "Dizaynerga 300,000 so'm, fotografga 500,000 so'm berish shart emas —"
  headlineHighlights: string[]; // ["300,000 so'm", "500,000 so'm"] — these get gold border boxes
  headlinePart2: string;    // "99,000 so'mga hammasini o'zingiz 2 daqiqada qila olasiz"
  headlinePart2Highlights: string[]; // ["99,000 so'mga", "2 daqiqada"] — gold text color
};

// ADD to offer:
offer: {
  // ...existing
  pricingTiers: Array<{
    badge: string;
    label: string;
    price: string;
    variant: "highlighted" | "muted" | "strikethrough";
    note?: string;
  }>;
};

// ADD to problem points:
problem: {
  headline: string;
  points: Array<{
    text: string;
    dangerWords?: string[];  // words to highlight in red
  }>;
};

// ADD bold keywords to solution:
solution: {
  headline: string;
  steps: string;
  boldWords?: string[];       // words to render in white bold within steps
  benefitLines: string[];
};
```

### Pricing Tiers per Niche (from copywriting)

All 3 niches use the same pricing:
```typescript
pricingTiers: [
  {
    badge: "HOZIR",
    label: "Dastlabki 50 ta a'zo uchun",
    price: "99,000 so'm",
    variant: "highlighted",
  },
  {
    badge: "KEYINGI",
    label: "Keyingi narx",
    price: "199,000 so'm",
    variant: "muted",
    note: "Tez kunda",
  },
  {
    badge: "ASLIDA",
    label: "Kursning haqiqiy qiymati",
    price: "450,000 so'm",
    variant: "strikethrough",
  },
]
```

---

## 5. ANIMATION SPECIFICATIONS

### Global Rules

- All entrance animations: `opacity 0→1` + `y 16→0` (subtle 16px lift, not 24)
- Spring physics: `type: "spring", stiffness: 120, damping: 24`
- Trigger: `whileInView` with `viewport={{ once: true, amount: 0.15 }}`
- Stagger: `0.06s` between siblings
- Hero animations: trigger on mount (`animate`), not on scroll
- Reduced motion: respect `prefers-reduced-motion` — skip all transforms, keep opacity

### Per-Section Animation Map

| Section | Elements | Animation |
|---------|----------|-----------|
| **Hero** | Pre-headline | fadeUp, delay 0.1 (on mount) |
| | Headline part 1 | fadeUp, delay 0.2 |
| | Value prop card | fadeUp + scaleIn (0.97→1), delay 0.3 |
| | Sub-headline | fadeUp, delay 0.35 |
| | Before/After slider | scaleIn (0.95→1) + fadeIn, delay 0.4 |
| | Platform logos | fadeUp, delay 0.45 |
| **Cost Intro** | Badge | fadeUp |
| | Heading | fadeUp, delay 0.05 |
| | Each cost point | stagger 0.06 each |
| | Closing line | fadeUp after last point |
| **Problem** | Heading | fadeUp |
| | Each point | stagger 0.08 each |
| **Solution** | Entire card | scaleIn (0.97→1) + fadeIn |
| **Comparison** | Badge + heading | fadeUp |
| | Each comparison card | stagger 0.08 each |
| **Curriculum** | Badge + heading | fadeUp |
| | Each check item | stagger 0.06 each |
| **Testimonials** | Badge + heading | fadeUp |
| | Card container | fadeIn (no per-card animation — they auto-scroll) |
| **Offer** | Badge + heading | fadeUp |
| | Each offer item | stagger 0.06 each |
| | Pricing tiers | stagger 0.1 each (slightly slower for impact) |
| | HOZIR card | extra scaleIn effect |
| **Urgency + CTA** | Urgency text | fadeUp |
| | CTA button | fadeUp + scaleIn, delay 0.1 |
| | Sub-text | fadeUp, delay 0.15 |
| **FAQ** | Badge + heading | fadeUp |
| | Accordion items | stagger 0.05 each |
| | Accordion open/close | AnimatePresence height + opacity |
| **Sticky CTA** | Entire bar | slideUp from bottom (spring) when hero exits viewport |

---

## 6. SPACING & DENSITY FIXES

### Section Vertical Rhythm

```
Navbar:          h-14, sticky
Hero:            pt-8 pb-10
                 ↓ no gap (same dark bg)
Cost Intro:      pt-6 pb-10   (tight top — flows from hero)
                 ↓ mt-8 inside
Problem:         (inside same section as cost intro, mt-10)
                 ↓ no gap
Solution:        pt-8 pb-10
                 ↓ no gap
Comparison:      pt-6 pb-10
                 ↓ no gap
Curriculum:      pt-8 pb-10
                 ↓ no gap
Testimonials:    pt-6 pb-10   (only if items exist)
                 ↓ no gap
Offer:           pt-8 pb-6
                 ↓ inline (urgency+CTA are part of offer)
Urgency+CTA:     pb-10
                 ↓ no gap
FAQ:             pt-8 pb-10
                 ↓
Footer:          pt-10 pb-24  (pb-24 to account for sticky CTA bar)
```

### KEY RULE: Since the ENTIRE page is dark (#0A0A0A), sections flow seamlessly. There are NO background color changes between sections. Separation comes from:
1. Section badges (gold pills)
2. Cards (slightly lighter dark bg)
3. Vertical spacing
4. Subtle `border-t border-white/[0.06]` where needed

### Container Padding (mobile-first)

```
px-5            (base — 20px sides on mobile)
sm:px-6         (24px on larger phones)
md:px-8         (32px on tablets)
lg:px-6         (24px on desktop — max-width constrains)
max-w-[1200px] mx-auto
```

### Bottom Safe Area

```html
<main class="pb-20">  <!-- 80px bottom padding for sticky CTA bar -->
  {/* all sections */}
</main>
```

---

## 7. IMPLEMENTATION CHECKLIST

### Phase 1: Design System Lock

- [ ] Update `globals.css` with the exact color variables from Section 1.1
- [ ] Ensure dark page background: `body { background: #0A0A0A; color: #FFFFFF; }`
- [ ] Create `SectionBadge` component (Section 3.3)
- [ ] Create `HighlightText` utility (Section 3.4)
- [ ] Update `Button` component: gold bg, dark text, pill shape
- [ ] Update `Badge` component → now `SectionBadge`
- [ ] Update `CheckItem`: gold check circle icon

### Phase 2: New Components

- [ ] Build `BeforeAfterSlider` (Section 3.1)
- [ ] Build/verify `PlatformLogos` (Section 3.2)
- [ ] Build `StickyBottomCTA` with IntersectionObserver show/hide
- [ ] Build `PricingTiers` sub-component (3-tier vertical stack)
- [ ] Update `AccordionItem` to pill-shaped dark card style

### Phase 3: Content Updates

- [ ] Update `content/types.ts` with new fields (Section 4)
- [ ] Update `marketplace.ts` — add pricingTiers, headline split, dangerWords, boldWords, beforeImage, afterImage
- [ ] Update `kiyim.ts` — same
- [ ] Update `umumiy.ts` — same + categorySelector

### Phase 4: Section Rewrites (match screenshots exactly)

- [ ] Navbar — sticky, dark blur, gold CTA
- [ ] HeroSection — centered layout, highlight boxes, before/after slider, platform logos
- [ ] ProblemSection (Cost Intro + Problem combined) — card with badge, paragraphs, closing line in gold, problem with red highlights
- [ ] SolutionSection — elevated card, SAFA badge + inline label, bold keywords
- [ ] ComparisonTable → ComparisonCards — stacked cards on all viewports, 2-col on lg+
- [ ] CurriculumSection — badge, heading, gold check items
- [ ] TestimonialsSection — horizontal scroll, dark cards, conditional render
- [ ] OfferSection — badge, checklist, 3-tier pricing, urgency text, CTA button, subtext (ALL in one section)
- [ ] FAQSection — badge, centered heading, pill accordion items
- [ ] Footer — minimal, SAFA in gold, Telegram link

### Phase 5: Merge Sections in LandingPage

**IMPORTANT:** The current PRD v1 has separate UrgencyBanner and CTASection components. Based on screenshots, these should be MERGED into the OfferSection. Update `LandingPage.tsx`:

```typescript
export function LandingPage({ content }: Props) {
  return (
    <>
      <Navbar ctaLink={content.cta.link} />
      <main class="pb-20">
        <HeroSection data={content.hero} categorySelector={content.categorySelector} />
        <ProblemSection costIntro={content.costIntro} problem={content.problem} />
        <SolutionSection data={content.solution} />
        <ComparisonCards data={content.comparisonTable} />
        <CurriculumSection data={content.curriculum} />
        {content.testimonials.items.length > 0 && (
          <TestimonialsSection data={content.testimonials} />
        )}
        <OfferSection
          offer={content.offer}
          urgency={content.urgency}
          cta={content.cta}
        />
        {/* UrgencyBanner and CTASection are REMOVED — merged into OfferSection */}
        <FAQSection data={content.faq} />
      </main>
      <Footer />
      <StickyBottomCTA text={content.cta.buttonText} href={content.cta.link} />
    </>
  );
}
```

### Phase 6: Animations

- [ ] Apply ScrollReveal wrappers per animation map (Section 5)
- [ ] Hero: mount-triggered animations (not scroll)
- [ ] Sticky CTA: spring slide-up on hero exit
- [ ] FAQ accordion: AnimatePresence
- [ ] Pricing HOZIR card: scaleIn emphasis
- [ ] Verify `prefers-reduced-motion` fallback

### Phase 7: QA

- [ ] Test at 375px (iPhone SE) — no horizontal scroll
- [ ] Test at 390px (iPhone 14)
- [ ] Test at 430px (iPhone 15 Pro Max)
- [ ] Test at 768px (iPad)
- [ ] Test at 1280px (desktop)
- [ ] Verify ALL gold accent colors match `#D4A843` / `#E5B94E`
- [ ] Verify NO emerald/green/violet colors remain
- [ ] Verify sticky CTA shows after hero, hides at hero
- [ ] Verify before/after slider drag works on touch
- [ ] Verify all 3 routes (/marketplace, /kiyim, /umumiy) render correctly with different content
- [ ] Verify platform logos load from `/public/assets/`
- [ ] Verify FAQ accordion opens/closes
- [ ] Verify all text matches copywriting document exactly

---

## APPENDIX: DELETED COMPONENTS

These components from PRD v1/v2 are NO LONGER NEEDED:

| Component | Reason |
|-----------|--------|
| `UrgencyBanner.tsx` | Merged into OfferSection |
| `CTASection.tsx` | Merged into OfferSection |
| `ComparisonTable.tsx` (table version) | Replaced by ComparisonCards (stacked always) |
| `PriceDisplay.tsx` | Replaced by PricingTiers sub-component |
| `SectionHeading.tsx` | Each section handles its own heading with SectionBadge + h2 directly |

---

## APPENDIX: FULL COLOR REFERENCE CARD

For Claude Code quick reference — copy these exact values:

```
Page bg:           #0A0A0A
Card bg:           #141414
Card elevated:     #1C1C1C
Gold accent:       #D4A843
Gold bright (CTA): #E5B94E
Gold dim glow:     rgba(212, 168, 67, 0.15)
Gold border:       rgba(212, 168, 67, 0.3)
Gold border strong: rgba(212, 168, 67, 0.6)
Gold text on dark: #D4A843
White text:        #FFFFFF
Gray text:         #A3A3A3
Muted text:        #666666
Danger red:        #EF4444
Border subtle:     rgba(255, 255, 255, 0.06)
```

---

*END OF PRD v3 — This supersedes PRD v1 and v2*

---

## Architect Analysis (Revised — Screenshot Color Fidelity Pass)

### Classification
- **Type**: bug (color mismatches between implementation and screenshot reference)
- **Complexity**: standard (targeted fixes across ~5 component files + docs)
- **DB changes needed**: no
- **UI changes needed**: yes — this IS the UI fix

### Context

The previous build implemented the full SAFA dark/gold redesign structurally, but several colors in the rendered output do NOT match the 9 reference screenshots. The user flagged: **"u didnt match the colors, which i gave in the screenshot. screenshot must be top priority."** This pass fixes every identified color mismatch. Screenshots override both the PRD text and patterns.md where they conflict.

### Specific Color Mismatches Found

| Location | Current Code | Screenshot Shows | Screenshot Ref | File |
|----------|-------------|-----------------|----------------|------|
| CheckItem icon (Curriculum, Offer) | `text-[var(--accent)]` = `#D4A843` (gold) | **Green** filled circle `~#22C55E` | Screenshots 5, 6, 7 | `CheckItem.tsx` |
| Comparison competitor names | `text-[var(--text-muted)]` = `#666666` | Lighter gray `~#A3A3A3` | Screenshot 4 | `ComparisonTable.tsx` |
| Navbar button text | `"Boshlash"` (no arrow) | `"Boshlash →"` with arrow | Screenshot 1 | `Navbar.tsx` |
| Sticky CTA button text size | `text-sm` | Larger, ~`text-base` | Screenshots 3-9 | `StickyBottomCTA.tsx` |

### Specialists Needed
- **UI Designer**: no — screenshots provide pixel-level reference; all mismatches identified with specific hex values
- **DB Architect**: no

### Questions
None — screenshots are unambiguous for these fixes.

### Implementation Steps

#### Step 1: Add green check CSS variable and update design system docs
- **Files**: `app/globals.css`, `.context/patterns.md`, `.context/architecture.md`
- **Depends on**: none
- **What**: Add `--check-green: #22C55E` to `:root` in globals.css. Update patterns.md CheckItem example to use `text-[var(--check-green)]` and document this as the ONE exception to the "no green" rule (per screenshot authority). Update architecture.md Design System section accordingly.

#### Step 2: Fix CheckItem icon color from gold to green
- **Files**: `components/ui/CheckItem.tsx`
- **Depends on**: step-1
- **Screenshot ref**: Screenshots 5 (Curriculum), 6-7 (Offer checklist)
- **What**: Change CheckCircle className from `text-[var(--accent)]` / `text-[#D4A843]` to `text-[var(--check-green)]`. This single change fixes both Curriculum and Offer sections.

#### Step 3: Fix ComparisonTable competitor name color
- **Files**: `components/sections/ComparisonTable.tsx`
- **Depends on**: none
- **Screenshot ref**: Screenshot 4
- **What**: Change competitor name spans from `text-[var(--text-muted)]` (#666666) to `text-[var(--text-secondary)]` (#A3A3A3). Screenshot 4 clearly shows competitor names are readable gray, not dim.

#### Step 4: Fix Navbar button text (add arrow)
- **Files**: `components/layout/Navbar.tsx`
- **Depends on**: none
- **Screenshot ref**: Screenshot 1
- **What**: Add arrow character to "Boshlash" → "Boshlash →"

#### Step 5: Fix StickyBottomCTA button text size
- **Files**: `components/ui/StickyBottomCTA.tsx`
- **Depends on**: none
- **Screenshot ref**: Screenshots 3-9
- **What**: Change button text from `text-sm` to `text-base` and padding from `py-3` to `py-3.5` to match screenshot proportions.

#### Step 6: Update changelog and known-issues
- **Files**: `.context/changelog.md`, `.context/known-issues.md`
- **Depends on**: step-2, step-3, step-4, step-5
- **What**: Add changelog entry for screenshot color fidelity fix. Document green check decision in known-issues.

### Team Plan

| Role | Count | Responsibilities |
|------|-------|-----------------|
| Frontend Engineer | 1 | Steps 1-5 — targeted color fixes across ~5 files |
| QA | 1 | Side-by-side screenshot comparison after fixes |
| Documenter | 1 | Step 6 — update .context/ docs |

**Execution**: Steps 1, 3, 4, 5 in parallel → Step 2 (depends on 1) → Step 6

### Risk Assessment

| Risk | Severity | Mitigation |
|------|----------|------------|
| Green check icon contradicts "no green" docs | MEDIUM | Update patterns.md and architecture.md BEFORE changing CheckItem |
| Platform logos still text pills (not matching screenshots) | LOW | Known issue requiring design assets; out of scope for this pass |
| Other subtle mismatches not yet caught | LOW | Post-fix side-by-side comparison of all 9 screenshots |
