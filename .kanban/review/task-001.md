---
id: task-001
created: 2026-03-31
priority: P2-medium
type: feature
---

safa ai course landing

# SAFA — Multi-Niche Landing Page PRD

## Implementation-Ready Product Requirements Document

**Product:** SAFA — AI-powered product photography course landing page
**Architecture:** Single Next.js app, 3 content-driven routes
**Design Authority:** taste-skill by Leonxlnx (SKILL.md v8/6/4 baseline, adjusted below)
**Language:** All UI copy in Uzbek (Latin script). No English UI text.

---

## TABLE OF CONTENTS

1. [Design System Configuration](#1-design-system-configuration)
2. [Technical Stack & Setup](#2-technical-stack--setup)
3. [Folder Structure](#3-folder-structure)
4. [Content Injection System](#4-content-injection-system)
5. [Routing System](#5-routing-system)
6. [Component System](#6-component-system)
7. [Section-by-Section Implementation](#7-section-by-section-implementation)
8. [Animation System](#8-animation-system)
9. [Copy Decomposition (All 3 Niches)](#9-copy-decomposition)
10. [SEO, Performance & Accessibility](#10-seo-performance--accessibility)
11. [Scalability Contract](#11-scalability-contract)

---

## 1. DESIGN SYSTEM CONFIGURATION

### Taste-Skill Overrides for This Project

```
DESIGN_VARIANCE: 6  (Offset — not centered hero, asymmetric grids, but not wild)
MOTION_INTENSITY: 6  (Fluid — smooth scroll reveals, spring hover states, staggered loads)
VISUAL_DENSITY: 4    (Normal — landing page needs breathing room, not cockpit mode)
```

**Rationale:** This is a sales landing page for Uzbek marketplace sellers. It needs to feel premium and trustworthy, not experimental. DESIGN_VARIANCE=6 gives us split-hero and offset layouts without being disorienting. MOTION_INTENSITY=6 enables scroll reveals and magnetic buttons. VISUAL_DENSITY=4 gives comfortable spacing for long-form sales copy.

### Typography

Per taste-skill Rule 1 (Anti-Slop):

| Role | Font | Tailwind Class |
|------|------|----------------|
| Display / H1 | `Satoshi` (700, 900) | `font-display text-4xl md:text-6xl tracking-tighter leading-none` |
| H2 / Section Headers | `Satoshi` (700) | `font-display text-2xl md:text-4xl tracking-tight leading-tight` |
| H3 / Card Headers | `Satoshi` (600) | `font-display text-xl md:text-2xl tracking-tight` |
| Body | `Geist Sans` (400, 500) | `font-body text-base text-zinc-600 leading-relaxed max-w-[65ch]` |
| Microcopy / Labels | `Geist Sans` (500) | `font-body text-sm text-zinc-500 uppercase tracking-wide` |
| Price / Numbers | `Geist Mono` (700) | `font-mono text-2xl` |

**Font Loading:** Use `next/font/google` for Satoshi (via Fontshare) and Geist (via `geist` npm package). Define in `app/layout.tsx` as CSS variables `--font-display`, `--font-body`, `--font-mono`.

### Color Palette

Per taste-skill Rule 2 (Lila Ban, single accent, no purple/neon):

```css
:root {
  /* Neutrals — Zinc scale, never pure black */
  --bg-primary: #fafafa;        /* Page background */
  --bg-card: #ffffff;            /* Card surfaces */
  --bg-dark: #18181b;           /* Dark sections (comparison table, CTA) */
  --text-primary: #18181b;       /* zinc-900, headings */
  --text-body: #52525b;          /* zinc-600, body text */
  --text-muted: #a1a1aa;         /* zinc-400, secondary info */
  --border: #e4e4e7;             /* zinc-200, card borders */
  --border-subtle: #f4f4f5;      /* zinc-100 */

  /* Accent — Emerald (trust, money, success) */
  --accent: #059669;             /* emerald-600, primary CTA */
  --accent-hover: #047857;       /* emerald-700 */
  --accent-light: #d1fae5;       /* emerald-100, badges */
  --accent-glow: rgba(5, 150, 105, 0.15); /* subtle shadow tint */

  /* Danger — for strikethrough prices */
  --danger: #dc2626;             /* red-600 */
  --danger-light: #fef2f2;       /* red-50 */
}
```

### Spacing System

Per taste-skill VISUAL_DENSITY=4:

| Context | Value |
|---------|-------|
| Section vertical padding | `py-20 md:py-28` |
| Section gap (between sections) | `gap-0` (sections self-contained) |
| Card internal padding | `p-6 md:p-8` |
| Container max-width | `max-w-[1200px] mx-auto px-4 md:px-6` |
| Component gap (vertical) | `gap-6 md:gap-8` |

### Shadows & Surfaces

Per taste-skill Rule 4 (Anti-Card Overuse):

```css
/* Diffusion shadow for elevated cards */
.shadow-card {
  box-shadow: 0 20px 40px -15px rgba(0, 0, 0, 0.05);
}
/* Comparison table */
.shadow-table {
  box-shadow: 0 4px 24px -4px rgba(0, 0, 0, 0.08);
}
```

Card borders: `border border-zinc-200/50 rounded-2xl` (taste-skill uses `rounded-[2.5rem]` for major containers — we use `rounded-2xl` for cards, `rounded-3xl` for hero).

---

## 2. TECHNICAL STACK & SETUP

### Dependencies

```json
{
  "dependencies": {
    "next": "^15",
    "react": "^19",
    "react-dom": "^19",
    "framer-motion": "^12",
    "geist": "^1"
  },
  "devDependencies": {
    "tailwindcss": "^4",
    "@tailwindcss/postcss": "^4",
    "typescript": "^5",
    "@types/react": "^19",
    "@types/node": "^22"
  }
}
```

**CRITICAL (taste-skill Section 2):**
- Tailwind v4: Use `@tailwindcss/postcss` in `postcss.config.js`, NOT `tailwindcss` plugin.
- Verify `framer-motion` is in `package.json` before using.
- Use `@phosphor-icons/react` for icons. Install before using.

### PostCSS Config

```js
// postcss.config.mjs
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
```

### Tailwind CSS Config

```css
/* app/globals.css */
@import "tailwindcss";

@theme {
  --font-display: var(--font-satoshi);
  --font-body: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);

  --color-accent: #059669;
  --color-accent-hover: #047857;
  --color-accent-light: #d1fae5;
  --color-danger: #dc2626;
}
```

---

## 3. FOLDER STRUCTURE

```
safa/
├── app/
│   ├── layout.tsx                  # Root layout — fonts, metadata, global styles
│   ├── page.tsx                    # Redirect to /umumiy (or marketing homepage)
│   ├── globals.css                 # Tailwind imports, CSS vars, custom utilities
│   ├── umumiy/
│   │   └── page.tsx                # imports LandingPage + umumiyContent
│   ├── kiyim/
│   │   └── page.tsx                # imports LandingPage + kiyimContent
│   └── marketplace/
│       └── page.tsx                # imports LandingPage + marketplaceContent
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx              # Sticky top nav (logo + CTA)
│   │   ├── Footer.tsx              # Minimal footer
│   │   └── Container.tsx           # max-w-[1200px] wrapper
│   │
│   ├── sections/
│   │   ├── HeroSection.tsx         # Hero with video-ready bg
│   │   ├── ProblemSection.tsx      # Pain point callout
│   │   ├── SolutionSection.tsx     # SAFA introduction
│   │   ├── ComparisonTable.tsx     # Detailed comparison grid
│   │   ├── CurriculumSection.tsx   # What you learn (checkmark list)
│   │   ├── TestimonialsSection.tsx # Social proof (placeholder-ready)
│   │   ├── OfferSection.tsx        # Package + pricing breakdown
│   │   ├── UrgencyBanner.tsx       # Scarcity + countdown
│   │   ├── CTASection.tsx          # Final call-to-action
│   │   └── FAQSection.tsx          # Accordion FAQ
│   │
│   ├── ui/
│   │   ├── Button.tsx              # Primary/secondary variants
│   │   ├── Badge.tsx               # Labels, tags
│   │   ├── PriceDisplay.tsx        # Strikethrough + actual price
│   │   ├── CheckItem.tsx           # Checkmark list item
│   │   ├── AccordionItem.tsx       # FAQ expand/collapse
│   │   ├── ComparisonCell.tsx      # Table cell with status variants
│   │   ├── SectionHeading.tsx      # H2 with optional subtitle
│   │   └── ScrollReveal.tsx        # Framer Motion scroll-triggered wrapper
│   │
│   └── landing/
│       └── LandingPage.tsx         # Master page assembler — receives content, renders all sections
│
├── content/
│   ├── types.ts                    # TypeScript interface for NicheContent
│   ├── umumiy.ts                   # Content object for /umumiy
│   ├── kiyim.ts                    # Content object for /kiyim
│   └── marketplace.ts             # Content object for /marketplace
│
├── lib/
│   ├── animations.ts               # Shared Framer Motion variants
│   └── utils.ts                    # cn() helper, formatPrice(), etc.
│
└── public/
    ├── videos/                     # Future video assets (empty for now)
    ├── images/                     # Logos, testimonial photos
    └── fonts/                      # Self-hosted Satoshi if needed
```

---

## 4. CONTENT INJECTION SYSTEM

### Type Definition (`content/types.ts`)

```typescript
export interface NicheContent {
  // Meta
  niche: "umumiy" | "kiyim" | "marketplace";
  slug: string;
  metaTitle: string;
  metaDescription: string;

  // Hero
  hero: {
    preHeadline: string;       // Small text above H1
    headline: string;          // H1 — main value prop
    subHeadline: string;       // Below H1
    ctaText: string;           // Button label
    ctaLink: string;           // Telegram/manager link
    platformLogos?: string[];  // Optional platform icons (umumiy only)
  };

  // Category selector (umumiy only — optional)
  categorySelector?: {
    question: string;
    categories: string[];
    closingLine: string;
  };

  // Cost comparison intro
  costIntro: {
    headline: string;
    points: Array<{
      label: string;           // "Fotografga bersangiz"
      detail: string;          // "500,000 so'm, faqat oddiy rasm..."
    }>;
    closingLine: string;       // "50 ta tovaringiz bor — hisoblab ko'ring..."
  };

  // Problem
  problem: {
    headline: string;
    points: Array<{
      text: string;
    }>;
  };

  // Solution
  solution: {
    headline: string;          // "SAFA suniy intellekt dasturi"
    steps: string;             // Main description paragraph
    benefitLines: string[];    // "Oddiy telefondan ishlaydi." etc.
  };

  // Comparison Table
  comparisonTable: {
    columns: string[];         // ["Fotograf", "Dizayner", ... "SAFA"]
    rows: Array<{
      label: string;           // "Narx", "Vaqt", etc.
      cells: Array<{
        value: string;
        isHighlighted?: boolean;  // true for SAFA column
        sentiment?: "positive" | "negative" | "neutral";
      }>;
    }>;
  };

  // Curriculum
  curriculum: {
    headline: string;
    items: string[];           // Each starts with checkmark content
  };

  // Testimonials
  testimonials: {
    headline: string;
    items: Array<{
      name: string;
      role: string;
      quote: string;
      avatar?: string;
    }>;
  };

  // Offer
  offer: {
    headline: string;
    items: string[];           // Each module/benefit line
    originalPrice: string;     // "450,000 so'm"
    discountPercent: string;   // "80%"
    finalPrice: string;        // "99,000 so'm"
  };

  // Urgency
  urgency: {
    currentPrice: string;
    spotsLeft: string;         // "Dastlabki 50 ta a'zo uchun"
    nextPrice: string;         // "199,000 so'm"
  };

  // CTA
  cta: {
    buttonText: string;
    subText: string;           // "Savollaringiz bo'lsa..."
    link: string;
  };

  // FAQ
  faq: {
    headline: string;
    items: Array<{
      question: string;
      answer: string;
    }>;
  };
}
```

### Content File Example (`content/marketplace.ts`)

```typescript
import { NicheContent } from "./types";

export const marketplaceContent: NicheContent = {
  niche: "marketplace",
  slug: "marketplace",
  metaTitle: "SAFA — Marketplace sotuvchilar uchun AI rasm tayyorlash kursi",
  metaDescription:
    "Uzum, Yandex, Wildberries uchun professional mahsulot rasmlari va infografika — 99,000 so'mga, 2 daqiqada.",

  hero: {
    preHeadline: "Uzum, Yandex, Wildberries sotuvchilar uchun",
    headline:
      "Dizaynerga 300,000 so'm, fotografga 500,000 so'm berish shart emas — 99,000 so'mga hammasini o'zingiz 2 daqiqada qila olasiz",
    subHeadline: "Oddiy telefondan. Hech qanday texnik bilim shart emas.",
    ctaText: "Menejerga yozish",
    ctaLink: "#", // Replace with actual Telegram link
  },

  costIntro: {
    headline:
      "Har bir tovar uchun professional rasm tayyorlash qanchaga tushadi?",
    points: [
      {
        label: "Fotografga bersangiz",
        detail: "500,000 so'm, faqat oddiy rasm, infografika yo'q.",
      },
      {
        label: "Dizaynerga bersangiz",
        detail: "50,000 dan 300,000 so'mgacha, 1-2 kun kutish.",
      },
      {
        label: "Canvada o'zingiz qilsangiz",
        detail:
          "bitta rasmga yarim soat, 50 ta tovar uchun butun hafta.",
      },
      {
        label: "SMM chiga bersangiz",
        detail: "oyiga 300-500 dollar.",
      },
    ],
    closingLine:
      "50 ta tovaringiz bor — hisoblab ko'ring. Bu pul har oy ketadi.",
  },

  problem: {
    headline: "Shu xarajatlarni ko'rib ko'pchilik nima qiladi?",
    points: [
      {
        text: "Telefondan rasm oladi — marketplace bloklaydi yoki eng pastga tushiradi.",
      },
      {
        text: "Canva shablonini ishlatadi — o'sha shablon minglab boshqa sotuvchida ham bor, xaridor farqlamaydi, infografika yo'q.",
      },
    ],
  },

  solution: {
    headline: "SAFA — suniy intellekt dastur",
    steps:
      "Telegramga mahsulot rasmini tashlang — 2 daqiqada oq fon qo'yiladi, marketplace o'lchamlari yoziladi, professional infografika chiqadi. Hech narsa o'zgartirishingiz shart emas. To'g'ridan to'g'ri marketplace ga yuklash uchun tayyor!",
    benefitLines: [
      "Oddiy telefondan ishlaydi.",
      "Ingliz tili kerak emas.",
      "Hech qanday texnik bilim shart emas.",
    ],
  },

  comparisonTable: {
    columns: ["Fotograf", "Dizayner", "Canva", "SMM chi", "SAFA"],
    rows: [
      {
        label: "Narx",
        cells: [
          { value: "500,000 so'm", sentiment: "negative" },
          { value: "50–300k so'm", sentiment: "negative" },
          { value: "Bepul (vaqt)", sentiment: "neutral" },
          { value: "300–500$/oy", sentiment: "negative" },
          {
            value: "99,000 so'm — bir marta",
            isHighlighted: true,
            sentiment: "positive",
          },
        ],
      },
      {
        label: "Vaqt",
        cells: [
          { value: "1 kun", sentiment: "negative" },
          { value: "1–2 kun", sentiment: "negative" },
          { value: "30–60 daqiqa", sentiment: "neutral" },
          { value: "Kutish", sentiment: "negative" },
          { value: "2 daqiqa", isHighlighted: true, sentiment: "positive" },
        ],
      },
      {
        label: "Infografika",
        cells: [
          { value: "Yo'q", sentiment: "negative" },
          { value: "Ba'zan", sentiment: "neutral" },
          { value: "Yaxshi emas", sentiment: "negative" },
          { value: "Har xil", sentiment: "neutral" },
          {
            value: "Har doim ideal tayyor",
            isHighlighted: true,
            sentiment: "positive",
          },
        ],
      },
      {
        label: "50 ta tovar",
        cells: [
          { value: "25 mln so'm", sentiment: "negative" },
          { value: "2.5–15 mln", sentiment: "negative" },
          { value: "25–50 soat", sentiment: "negative" },
          { value: "Har oy 300$+", sentiment: "negative" },
          {
            value: "3,000 so'm har bir rasm",
            isHighlighted: true,
            sentiment: "positive",
          },
        ],
      },
    ],
  },

  curriculum: {
    headline: "Kursda nima o'rganasiz",
    items: [
      "Marketplace standarti uchun professional rasm — Uzum, Yandex, Wildberries, Ozon",
      "Infografika — o'lchamlar, xususiyatlar, material, brend rangi",
      "50 ta tovar uchun rasmni 1 kunda tayyorlash",
      "Har yangi tovar kelganda 2 daqiqada tayyor",
      "Bepul usullar ham o'rgatiladi — xarajatsiz boshlash mumkin",
    ],
  },

  testimonials: {
    headline: "Mijozlar fikri",
    items: [], // Placeholder — will be populated later
  },

  offer: {
    headline: "Sizga nima kiradi",
    items: [
      "Marketplace rasmlari moduli — Uzum, Yandex, Wildberries, Ozon",
      "Infografika moduli — o'lchamlar, xususiyatlar, brend rangi",
      "Tayyor promptlar paketi — hech narsa yozmasdan ishlaydi",
      "Yopiq guruh — savol-javob, yangi darslar",
      "Bir marta to'lov — muddatsiz kirish",
    ],
    originalPrice: "450,000 so'm",
    discountPercent: "80%",
    finalPrice: "99,000 so'm",
  },

  urgency: {
    currentPrice: "99,000 so'm",
    spotsLeft: "Dastlabki 50 ta a'zo uchun",
    nextPrice: "199,000 so'm",
  },

  cta: {
    buttonText: "Menejerga yozish",
    subText:
      "Savollaringiz bo'lsa — menejer javob beradi. To'lovdan keyin 5 daqiqada guruhga qo'shilasiz.",
    link: "#", // Replace with Telegram link
  },

  faq: {
    headline: "Ko'p beriladigan savollar",
    items: [
      {
        question: "Bu obunami yoki bir martalik to'lov?",
        answer:
          "Bir martalik. 99,000 so'm to'laysiz — guruhga cheksiz muddat dostup olasiz!",
      },
      {
        question: "Buni qilish qiyinmi?",
        answer:
          "Yo'q. Telegram'da rasm yuborishni bilsangiz — kifoya.",
      },
      {
        question: "Platformalar pullikmi?",
        answer:
          "Ha, ba'zilari. Lekin 1 ta rasm atigi 3,000 so'mga chiqadi. Bepul usullar ham o'rgatiladi.",
      },
      {
        question: "Natija qachon ko'rinadi?",
        answer:
          "2–3 ta dars ko'rib, o'sha kunni o'zida ishlay boshlaysiz.",
      },
      {
        question: "Faqat Uzum uchunmi?",
        answer:
          "Yo'q. Yandex, Wildberries, Ozon, Instagram — hammasi uchun.",
      },
    ],
  },
};
```

### Remaining Content Files

`content/kiyim.ts` and `content/umumiy.ts` follow the exact same `NicheContent` interface. All copy is taken verbatim from the provided copywriting document (see Section 9 for full decomposition). The only structural difference:

- **umumiy.ts** includes the optional `categorySelector` field and `platformLogos`.
- **kiyim.ts** has different comparison table columns (Model, Fotograf, SMM chi, Canva, SAFA) and different row labels (includes "1 soatda", "Izchillik", "Oylik xarajat").
- **marketplace.ts** shown in full above.

---

## 5. ROUTING SYSTEM

### Root Layout (`app/layout.tsx`)

```typescript
import { Geist, Geist_Mono } from "geist/font";
// Satoshi via @next/font or self-hosted
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SAFA — AI bilan professional rasm tayyorlash",
  description: "Suniy intellekt yordamida 2 daqiqada professional mahsulot rasmlari",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uz" className={`${geistSans.variable} ${geistMono.variable} ${satoshi.variable}`}>
      <body className="bg-[var(--bg-primary)] text-[var(--text-primary)] antialiased">
        {children}
      </body>
    </html>
  );
}
```

### Route Pattern (identical for all 3)

**`app/marketplace/page.tsx`**
```typescript
import { LandingPage } from "@/components/landing/LandingPage";
import { marketplaceContent } from "@/content/marketplace";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: marketplaceContent.metaTitle,
  description: marketplaceContent.metaDescription,
};

export default function MarketplacePage() {
  return <LandingPage content={marketplaceContent} />;
}
```

**`app/kiyim/page.tsx`**
```typescript
import { LandingPage } from "@/components/landing/LandingPage";
import { kiyimContent } from "@/content/kiyim";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: kiyimContent.metaTitle,
  description: kiyimContent.metaDescription,
};

export default function KiyimPage() {
  return <LandingPage content={kiyimContent} />;
}
```

**`app/umumiy/page.tsx`** — same pattern with `umumiyContent`.

**`app/page.tsx`** — Redirect:
```typescript
import { redirect } from "next/navigation";
export default function Home() {
  redirect("/umumiy");
}
```

---

## 6. COMPONENT SYSTEM

### Master Page Assembler (`components/landing/LandingPage.tsx`)

This is a **Server Component** that orchestrates all sections. It receives `NicheContent` and passes relevant slices to each section.

```typescript
// Server Component — no "use client"
import { NicheContent } from "@/content/types";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { SolutionSection } from "@/components/sections/SolutionSection";
import { ComparisonTable } from "@/components/sections/ComparisonTable";
import { CurriculumSection } from "@/components/sections/CurriculumSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { OfferSection } from "@/components/sections/OfferSection";
import { UrgencyBanner } from "@/components/sections/UrgencyBanner";
import { CTASection } from "@/components/sections/CTASection";
import { FAQSection } from "@/components/sections/FAQSection";

interface Props {
  content: NicheContent;
}

export function LandingPage({ content }: Props) {
  return (
    <>
      <Navbar ctaLink={content.cta.link} ctaText={content.cta.buttonText} />
      <main>
        <HeroSection data={content.hero} categorySelector={content.categorySelector} />
        <ProblemSection costIntro={content.costIntro} problem={content.problem} />
        <SolutionSection data={content.solution} />
        <ComparisonTable data={content.comparisonTable} />
        <CurriculumSection data={content.curriculum} />
        {content.testimonials.items.length > 0 && (
          <TestimonialsSection data={content.testimonials} />
        )}
        <OfferSection data={content.offer} />
        <UrgencyBanner data={content.urgency} />
        <CTASection data={content.cta} />
        <FAQSection data={content.faq} />
      </main>
      <Footer />
    </>
  );
}
```

### Layout Components

#### `Navbar.tsx`
- **Position:** `sticky top-0 z-40` with `backdrop-blur-xl bg-white/80 border-b border-zinc-100`
- **Content:** SAFA logo (left), CTA button (right)
- **Height:** `h-16`
- **Container:** `max-w-[1200px] mx-auto px-4 flex items-center justify-between`
- **Behavior:** Logo is text-based "SAFA" in `font-display font-black text-xl tracking-tight`. CTA button uses `Button` component, `size="sm"`, emerald accent.
- **This is a Client Component** (uses scroll state for subtle shadow on scroll)

#### `Footer.tsx`
- Minimal. Dark background `bg-zinc-950 text-zinc-400`.
- Content: "SAFA" logo, copyright, Telegram link.
- `py-12`, centered layout.
- Server Component.

#### `Container.tsx`
- Simple wrapper: `max-w-[1200px] mx-auto px-4 md:px-6`
- Accept `className` prop for overrides.
- Server Component.

### UI Primitives

#### `Button.tsx` — Client Component
```
Props: variant ("primary" | "secondary" | "ghost"), size ("sm" | "md" | "lg"), href, children
```
- **Primary:** `bg-accent text-white rounded-xl px-6 py-3 font-body font-semibold`
  - Hover: `scale-[1.02]` with spring transition, slight shadow lift
  - Active: `scale-[0.98] translate-y-[1px]` (taste-skill Rule 5 tactile feedback)
  - Shadow: `shadow-[0_4px_20px_var(--accent-glow)]`
- **Secondary:** `bg-zinc-100 text-zinc-900 border border-zinc-200`
- **Size sm:** `text-sm px-4 py-2`, **md:** `text-base px-6 py-3`, **lg:** `text-lg px-8 py-4`
- **Magnetic effect:** MOTION_INTENSITY=6 qualifies. Use `useMotionValue` + `useTransform` for subtle cursor pull (NOT useState — per taste-skill Section 4 CRITICAL rule).

#### `PriceDisplay.tsx`
```
Props: originalPrice, finalPrice, discountPercent
```
- Original price: `line-through text-zinc-400 text-lg`
- Final price: `font-mono text-4xl md:text-5xl font-black text-accent`
- Discount badge: `bg-danger text-white rounded-full px-3 py-1 text-sm font-bold`

#### `CheckItem.tsx`
```
Props: text
```
- Green circle with check icon (Phosphor `CheckCircle` weight="fill") + text.
- `flex items-start gap-3 text-zinc-700`

#### `AccordionItem.tsx` — Client Component
```
Props: question, answer, isOpen, onToggle
```
- Uses Framer Motion `AnimatePresence` + `motion.div` for expand/collapse.
- Chevron rotates on open.
- Border bottom separator. No card wrapping (taste-skill anti-card rule for simple lists).

#### `SectionHeading.tsx`
```
Props: title, subtitle?, alignment ("left" | "center")
```
- `title`: H2 with display font, `text-2xl md:text-4xl tracking-tight font-bold`
- `subtitle`: optional `text-zinc-500 text-base md:text-lg mt-2 max-w-[55ch]`

#### `ScrollReveal.tsx` — Client Component
```
Props: children, delay?, direction? ("up" | "left" | "right")
```
- Wraps content in `motion.div` with `whileInView` animation.
- Default: fade-up 20px with opacity 0→1.
- Uses `viewport={{ once: true, margin: "-80px" }}` for trigger offset.
- Spring physics: `type: "spring", stiffness: 100, damping: 20` (taste-skill Section 4).

#### `ComparisonCell.tsx`
```
Props: value, isHighlighted?, sentiment?
```
- **positive:** `text-accent font-semibold bg-accent-light/30`
- **negative:** `text-zinc-500`
- **isHighlighted:** entire column gets `bg-accent/5 border-accent/20` treatment

---

## 7. SECTION-BY-SECTION IMPLEMENTATION

### Section 1: HeroSection

**Purpose:** Immediately communicate value prop and create urgency to scroll.

**Layout (DESIGN_VARIANCE=6, Anti-Center Bias):**
- Split layout: left text (60%), right visual placeholder (40%)
- On mobile: stacked, full-width, text first
- Use CSS Grid: `grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-center`
  - Text: `col-span-3`, Visual: `col-span-2`

**Structure:**
```
<section class="min-h-[100dvh] flex items-center relative overflow-hidden">
  <!-- Video Background Container (future) -->
  <div class="absolute inset-0 z-0">
    <!-- VIDEO CONTAINER: Ready for future background video -->
    <!-- Fallback: subtle gradient mesh or static dark overlay -->
    <div class="absolute inset-0 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950" />
    <!-- When video is added:
      <video autoplay muted loop playsinline class="w-full h-full object-cover opacity-30">
        <source src="/videos/hero-{niche}.mp4" type="video/mp4" />
      </video>
      <div class="absolute inset-0 bg-zinc-950/60" />  ← readability overlay
    -->
    <!-- Mobile: video disabled via `hidden md:block` on the video element -->
  </div>

  <Container class="relative z-10">
    <div class="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center">
      <!-- Text Column -->
      <div class="col-span-3 text-white">
        <ScrollReveal>
          <p class="font-body text-sm uppercase tracking-wide text-emerald-400 mb-4">
            {preHeadline}
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h1 class="font-display text-3xl md:text-5xl lg:text-6xl tracking-tighter leading-[1.05] font-black">
            {headline}
          </h1>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <p class="font-body text-lg text-zinc-300 mt-6 max-w-[50ch] leading-relaxed">
            {subHeadline}
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.3}>
          <Button variant="primary" size="lg" href={ctaLink} class="mt-8">
            {ctaText} →
          </Button>
        </ScrollReveal>
        <!-- Platform logos for umumiy niche (if categorySelector exists) -->
      </div>

      <!-- Visual Column (placeholder for now — can be product mockup, animation, or video) -->
      <div class="col-span-2 hidden lg:flex items-center justify-center">
        <!-- Future: product image, animated mockup, or looping demo -->
        <div class="w-full aspect-square rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm flex items-center justify-center">
          <span class="text-zinc-500 font-body text-sm">Visual asset</span>
        </div>
      </div>
    </div>
  </Container>
</section>
```

**Video Support Contract:**
- Container: `absolute inset-0 z-0` wrapper
- `<video>` element: `autoPlay muted loop playsInline className="w-full h-full object-cover opacity-30"`
- Overlay: `absolute inset-0 bg-zinc-950/60` for text readability
- Mobile: video gets `className="hidden md:block"`, fallback gradient always visible underneath
- Fallback: dark gradient mesh (`bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950`)

**Animation:**
- Staggered scroll reveal on text elements (delay 0, 0.1, 0.2, 0.3)
- Spring physics on all reveals

**Category Selector (umumiy only):**
- If `categorySelector` exists in content, render a row of pill-shaped badges below the subtitle.
- Each category: `bg-white/10 text-white/80 rounded-full px-4 py-2 text-sm border border-white/10`
- Closing line below pills: `text-zinc-400 text-sm`

---

### Section 2: ProblemSection (Cost Intro + Problem)

**Purpose:** Agitate pain. Make the reader feel the cost of their current approach.

**Layout:**
- Two sub-blocks stacked vertically within one section.
- Light background: `bg-white`
- Sub-block 1 (costIntro): Left-aligned heading + list of cost points.
- Sub-block 2 (problem): Dark card with pain points.

**Structure:**
```
<section class="py-20 md:py-28 bg-white">
  <Container>
    <!-- Cost Intro -->
    <ScrollReveal>
      <SectionHeading title={costIntro.headline} alignment="left" />
    </ScrollReveal>

    <div class="mt-8 space-y-4">
      {costIntro.points.map → (
        <ScrollReveal key={i} delay={i * 0.08}>
          <div class="flex items-start gap-4 p-4 rounded-xl bg-zinc-50 border border-zinc-100">
            <span class="font-display font-bold text-zinc-900 whitespace-nowrap min-w-[180px]">
              {point.label}
            </span>
            <span class="font-body text-zinc-600">{point.detail}</span>
          </div>
        </ScrollReveal>
      )}
    </div>

    <ScrollReveal delay={0.3}>
      <p class="mt-6 font-display text-lg md:text-xl font-bold text-zinc-900">
        {costIntro.closingLine}
      </p>
    </ScrollReveal>

    <!-- Problem callout -->
    <ScrollReveal delay={0.1}>
      <div class="mt-16 bg-zinc-950 rounded-2xl p-8 md:p-12 text-white">
        <h3 class="font-display text-xl md:text-2xl font-bold mb-6">
          {problem.headline}
        </h3>
        <div class="space-y-4">
          {problem.points.map → (
            <p class="font-body text-zinc-300 leading-relaxed pl-4 border-l-2 border-zinc-700">
              {point.text}
            </p>
          )}
        </div>
      </div>
    </ScrollReveal>
  </Container>
</section>
```

**Animation:** Staggered fade-up on cost items. Problem card: single fade-up.

---

### Section 3: SolutionSection

**Purpose:** Present SAFA as the answer. Clear, confident, simple.

**Layout:**
- Centered or left-aligned (DESIGN_VARIANCE=6 → left-aligned with asymmetric whitespace).
- Accent-tinted background: `bg-emerald-50/50`
- Headline is large and bold.
- Steps paragraph: readable body text.
- Benefit lines: 3 horizontal pills on desktop, stacked on mobile.

**Structure:**
```
<section class="py-20 md:py-28 bg-gradient-to-b from-emerald-50/50 to-white">
  <Container>
    <ScrollReveal>
      <h2 class="font-display text-3xl md:text-5xl font-black tracking-tighter text-zinc-900">
        {solution.headline}
      </h2>
    </ScrollReveal>

    <ScrollReveal delay={0.1}>
      <p class="mt-6 font-body text-lg text-zinc-600 leading-relaxed max-w-[65ch]">
        {solution.steps}
      </p>
    </ScrollReveal>

    <div class="mt-8 flex flex-wrap gap-3">
      {solution.benefitLines.map → (
        <ScrollReveal key={i} delay={0.2 + i * 0.08}>
          <span class="inline-flex items-center gap-2 bg-white border border-emerald-200 rounded-full px-4 py-2 text-sm font-body font-medium text-emerald-800">
            <CheckCircle size={16} weight="fill" class="text-emerald-500" />
            {line}
          </span>
        </ScrollReveal>
      )}
    </div>
  </Container>
</section>
```

---

### Section 4: ComparisonTable

**Purpose:** Visual proof that SAFA wins on every metric.

**Layout:**
- Dark background: `bg-zinc-950`
- Horizontal scrollable table on mobile.
- SAFA column visually highlighted (accent border, light accent bg).
- Use `<table>` for semantic HTML; styled with Tailwind.

**Structure:**
- Table header: competitor names + SAFA (last column, highlighted)
- Rows: each metric. SAFA cell uses `ComparisonCell` with `isHighlighted=true`.
- No card wrapping the table — just the raw data on dark surface (taste-skill anti-card at high density).

**Desktop:** Full table, `grid grid-cols-6` (label + 5 columns).
**Mobile:** Horizontal scroll with `overflow-x-auto`, min column widths.

**Animation:** Entire table fades in. No per-cell animation (too noisy for a data table).

---

### Section 5: CurriculumSection

**Purpose:** Show what the buyer gets knowledge-wise.

**Layout:**
- Light bg: `bg-white`
- Two-column grid on desktop: heading left, checklist right.
- Grid: `grid grid-cols-1 lg:grid-cols-2 gap-12 items-start`

**Structure:**
```
Left: <SectionHeading title={curriculum.headline} />
Right: <div class="space-y-4">
  {items.map → <CheckItem text={item} />}
</div>
```

**Animation:** Staggered CheckItems, each with 0.08s delay.

---

### Section 6: TestimonialsSection

**Purpose:** Social proof. Currently placeholder-ready.

**Layout:**
- If `items.length === 0`: Render nothing (conditional in LandingPage).
- When populated: horizontal scroll carousel of testimonial cards.
- Card: `bg-white rounded-2xl p-6 border border-zinc-100 shadow-card min-w-[300px]`
- Contains: quote, name, role, optional avatar.

**Animation:** Infinite slow horizontal auto-scroll (taste-skill "Wide Data Stream" archetype) or manual scroll.

---

### Section 7: OfferSection

**Purpose:** Stack the value and anchor the price.

**Layout:**
- Light accent background: `bg-zinc-50`
- Left: checklist of included modules.
- Right: price card with strikethrough + final price + CTA button.
- Grid: `grid grid-cols-1 lg:grid-cols-5 gap-12`
  - Checklist: `col-span-3`
  - Price card: `col-span-2`

**Price Card:**
- `bg-white rounded-3xl p-8 border border-zinc-200 shadow-card sticky top-24` (sticks while scrolling on desktop)
- Contains `PriceDisplay` component.
- Below price: `Button` full-width, primary, size lg.
- Below button: `urgency.spotsLeft` text in small muted text.

**Animation:** Price card scales in with spring. Checklist items stagger.

---

### Section 8: UrgencyBanner

**Purpose:** Create FOMO / scarcity.

**Layout:**
- Full-width dark banner: `bg-zinc-900 text-white py-6`
- Centered content: current price, spots info, next price.
- Single line on desktop, stacked on mobile.

**Structure:**
```
<div class="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8">
  <span class="font-display font-bold text-xl">Hozirgi narx — {currentPrice}</span>
  <span class="text-zinc-400">|</span>
  <span class="text-emerald-400 font-body">{spotsLeft}</span>
  <span class="text-zinc-400">|</span>
  <span class="text-zinc-400 font-body">Keyingi narx: <span class="text-white font-semibold">{nextPrice}</span></span>
</div>
```

**Animation:** Subtle pulse on the current price text (infinite, very slow).

---

### Section 9: CTASection

**Purpose:** Final conversion push.

**Layout:**
- Emerald gradient background: `bg-gradient-to-br from-emerald-600 to-emerald-700`
- Centered: large CTA button + supporting text.
- `py-20 md:py-28`, `text-center text-white`

**Structure:**
```
<SectionHeading title="Hoziroq boshlang" alignment="center" class="text-white" />
<Button variant="primary" size="lg" class="mt-8 bg-white text-emerald-700 hover:bg-zinc-100">
  {cta.buttonText} →
</Button>
<p class="mt-4 text-emerald-100 text-sm max-w-[45ch] mx-auto">
  {cta.subText}
</p>
```

**Animation:** Button magnetic hover. Text fade-up.

---

### Section 10: FAQSection

**Purpose:** Overcome final objections.

**Layout:**
- Light bg: `bg-white`
- Max-width constrained: `max-w-[720px] mx-auto`
- Accordion list, no cards — just border-b separators (taste-skill anti-card).

**Structure:**
```
<SectionHeading title={faq.headline} alignment="center" />
<div class="mt-12 divide-y divide-zinc-200">
  {faq.items.map → <AccordionItem question={item.question} answer={item.answer} />}
</div>
```

**Animation:** Accordion expand uses Framer Motion `AnimatePresence` with height animation.

---

## 8. ANIMATION SYSTEM

### Shared Variants (`lib/animations.ts`)

```typescript
import { Variants, Transition } from "framer-motion";

export const springTransition: Transition = {
  type: "spring",
  stiffness: 100,
  damping: 20,
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: springTransition,
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: springTransition,
  },
};

// Button hover — used with whileHover/whileTap
export const buttonHover = {
  scale: 1.02,
  transition: springTransition,
};

export const buttonTap = {
  scale: 0.98,
  y: 1,
};
```

### Animation Rules (aligned to taste-skill MOTION_INTENSITY=6)

| Element | Animation | Trigger |
|---------|-----------|---------|
| Section headings | `fadeUp` | `whileInView`, once |
| Body text blocks | `fadeUp` with 0.1s delay | `whileInView`, once |
| List items | `staggerContainer` + `fadeUp` children | `whileInView`, once |
| Cards | `scaleIn` | `whileInView`, once |
| Buttons | Magnetic pull + `buttonHover`/`buttonTap` | Hover/Active |
| Comparison table | Single `fadeIn` | `whileInView`, once |
| FAQ accordion | Height + opacity via `AnimatePresence` | Toggle |
| Urgency price | Infinite subtle pulse (`opacity: [1, 0.7, 1]`, 2s loop) | Always |
| Navbar shadow | Conditional `boxShadow` on scroll > 10px | Scroll listener |

### Performance Rules (taste-skill Section 5)

- All motion via `transform` and `opacity` only. Never animate `top`, `left`, `width`, `height`.
- `will-change: transform` only on actively animating elements.
- Magnetic button: uses `useMotionValue` + `useTransform` exclusively (no `useState`).
- `viewport={{ once: true, margin: "-80px" }}` on all scroll reveals to prevent re-triggering.
- Infinite animations (urgency pulse) isolated in own Client Component, wrapped in `React.memo`.

---

## 9. COPY DECOMPOSITION

### Marketplace (`/marketplace`)

| Section | Content Key | Hierarchy | Source Text (verbatim from copywriting) |
|---------|------------|-----------|----------------------------------------|
| Hero preHeadline | `hero.preHeadline` | Label | "Uzum, Yandex, Wildberries sotuvchilar uchun" |
| Hero headline | `hero.headline` | H1 | "Dizaynerga 300,000 so'm, fotografga 500,000 so'm berish shart emas — 99,000 so'mga hammasini o'zingiz 2 daqiqada qila olasiz" |
| Hero subHeadline | `hero.subHeadline` | Body | "Oddiy telefondan. Hech qanday texnik bilim shart emas." |
| CostIntro headline | `costIntro.headline` | H2 | "Har bir tovar uchun professional rasm tayyorlash qanchaga tushadi?" |
| CostIntro point 1 | `costIntro.points[0]` | Body | label: "Fotografga bersangiz" / detail: "500,000 so'm, faqat oddiy rasm, infografika yo'q." |
| CostIntro point 2 | `costIntro.points[1]` | Body | label: "Dizaynerga bersangiz" / detail: "50,000 dan 300,000 so'mgacha, 1-2 kun kutish." |
| CostIntro point 3 | `costIntro.points[2]` | Body | label: "Canvada o'zingiz qilsangiz" / detail: "bitta rasmga yarim soat, 50 ta tovar uchun butun hafta." |
| CostIntro point 4 | `costIntro.points[3]` | Body | label: "SMM chiga bersangiz" / detail: "oyiga 300-500 dollar." |
| CostIntro closing | `costIntro.closingLine` | H3/Bold | "50 ta tovaringiz bor — hisoblab ko'ring. Bu pul har oy ketadi." |
| Problem headline | `problem.headline` | H3 | "Shu xarajatlarni ko'rib ko'pchilik nima qiladi?" |
| Problem point 1 | `problem.points[0]` | Body | "Telefondan rasm oladi — marketplace bloklaydi yoki eng pastga tushiradi." |
| Problem point 2 | `problem.points[1]` | Body | "Canva shablonini ishlatadi — o'sha shablon minglab boshqa sotuvchida ham bor, xaridor farqlamaydi, infografika yo'q." |
| Solution headline | `solution.headline` | H2 | "SAFA — suniy intellekt dastur" |
| Solution steps | `solution.steps` | Body | "Telegramga mahsulot rasmini tashlang — 2 daqiqada oq fon qo'yiladi, marketplace o'lchamlari yoziladi, professional infografika chiqadi. Hech narsa o'zgartirishingiz shart emas. To'g'ridan to'g'ri marketplace ga yuklash uchun tayyor!" |
| Solution benefits | `solution.benefitLines` | Micro | ["Oddiy telefondan ishlaydi.", "Ingliz tili kerak emas.", "Hech qanday texnik bilim shart emas."] |
| Table columns | `comparisonTable.columns` | Header | ["Fotograf", "Dizayner", "Canva", "SMM chi", "SAFA"] |
| Table rows | `comparisonTable.rows` | Data | (see full content file above) |
| Curriculum headline | `curriculum.headline` | H2 | "Kursda nima o'rganasiz" |
| Curriculum items | `curriculum.items` | Check list | 5 items (see content file) |
| Offer items | `offer.items` | Check list | 5 items (see content file) |
| Offer prices | `offer.*Price` | Price | original: "450,000 so'm", final: "99,000 so'm" |
| FAQ items | `faq.items` | Q&A | 5 items (see content file) |

### Kiyim (`/kiyim`)

Same structure. Key differences in content:

| Field | Value |
|-------|-------|
| `hero.preHeadline` | "Kiyim-kechak sotyapsizmi? Instagram va Telegram orqali!" |
| `hero.headline` | "Modelga 500,000 so'm, fotografga 300,000 so'm, SMM chiga 3,000,000 so'm berish shart emas — 99,000 so'mga hammasini o'zingiz 5 daqiqada qila olasiz" |
| `hero.subHeadline` | "Oddiy telefondan. Hech qanday texnik bilim shart emas." |
| `costIntro.headline` | "Har bir yangi kiyim uchun professional rasm tayyorlash qanchaga tushadi?" |
| `costIntro.points` | 4 items: Model (100,000-500,000), Fotograf (alohida pul), SMM chi (3,000,000/oy), Canva (yarim soat) |
| `costIntro.closingLine` | "10 ta yangi kiyim keldi — hisoblab ko'ring. Bu pul har hafta ketadi." |
| `problem.headline` | "Shu xarajatlarni ko'rib ko'pchilik nima qiladi?" |
| `problem.points` | 4 items (oddiy sotuvchi model, ilgichga osib, yuzini yashiradi, natija — sahifa tartibsiz) |
| `solution.headline` | "SAFA suniy intellekt dasturi" |
| `solution.steps` | "Kiyim rasmini telegramga tashlang. 5 daqiqada AI model kiyimni kiyib oladi, professional fon qo'yiladi, Instagram o'lchamida tayyor chiqadi. Model yollamaysiz. Fotograf kerak emas. Har safar bir xil model — sahifangiz premium ko'rinadi." |
| `comparisonTable.columns` | ["Model", "Fotograf", "SMM chi", "Canva", "SAFA"] |
| `comparisonTable.rows` | 6 rows: Narx, Vaqt, 1 soatda, Izchillik, Oylik xarajat (see copywriting) |
| `curriculum.items` | 6 items: AI model, Instagram katalog, Sahifa izchilligi, Reels, 1 soatda kolleksiya, Bepul usullar |
| `offer.items` | 5 items: AI model moduli, Instagram katalog, Tayyor promptlar, Yopiq guruh, Bir marta to'lov |
| `faq.items` | 5 items: obuna/bir martalik, model haqiqiy?, platformalar pullik?, natija qachon?, faqat kiyim? |

### Umumiy (`/umumiy`)

Same structure. Key differences:

| Field | Value |
|-------|-------|
| `hero.preHeadline` | "Onlineda mahsulot sotyapsizmi?" |
| `hero.headline` | "Dizaynerga, fotografga, SMM chiga qimmat pul berish shart emas — 99,000 so'mga hammasini o'zingiz 2 daqiqada qila olasiz" |
| `hero.platformLogos` | ["Instagram", "Telegram", "Uzum", "Yandex Market", "Wildberries"] |
| `categorySelector.question` | "Nima mahsulot sotasiz?" |
| `categorySelector.categories` | ["Aksesuar", "Elektronika", "Kosmetika", "Uy jihozlari", "Kiyim", "Oziq-ovqat", "Bolalar tovarlari", "Boshqa"] |
| `categorySelector.closingLine` | "Hammasi uchun ishlaydi." |
| `costIntro.headline` | "Har kuni professional kontent tayyorlash qanchaga tushadi?" |
| `costIntro.points` | 3 items: Fotograf, Dizayner, SMM chi |
| `costIntro.closingLine` | "Kuniga 3 ta post kerak — hisoblab ko'ring. Bu vaqt va pul har kuni ketadi." |
| `problem.points` | 3 items: telefondan rasm, Canva shablon, ba'zi kunlari post qilmaydi |
| `solution.steps` | "Mahsulot rasmini telegramga tashlang. 2 daqiqada professional fon qo'yiladi, infografika chiqadi, Instagram, Telegram, Uzum, Yandex, Wildberries o'lchamida tayyor bo'ladi." |
| `comparisonTable.columns` | ["Fotograf", "Dizayner", "SMM chi", "Canva", "SAFA"] |
| `comparisonTable.rows` | 5 rows: Narx, Vaqt, 1 ta rasm narxi, Sahifa izchilligi, Oylik xarajat |
| `curriculum.items` | 5 items (all categories, infografika, platform sizes, 10 rasm/20 daqiqa, bepul usullar) |
| `offer.items` | 6 items (mahsulot rasmlari, infografika, platform formatlar, promptlar, guruh, bir marta to'lov) |
| `faq.items` | 5 items (obuna?, qiyinmi?, platformalar?, natija?, bitta tovar turi?) |

---

## 10. SEO, PERFORMANCE & ACCESSIBILITY

### SEO

- Each route has unique `<title>` and `<meta name="description">` via Next.js `Metadata` export.
- Semantic HTML: `<main>`, `<section>`, `<article>`, `<nav>`, `<footer>`.
- H1 appears exactly once (in HeroSection).
- All subsequent section headings are H2. Sub-headings within sections are H3.
- `lang="uz"` on `<html>` element.
- Open Graph tags: `og:title`, `og:description`, `og:image` (placeholder for now).

### Performance

- **Fonts:** `next/font` with `display: "swap"`. Subset for Latin characters only.
- **Images:** Use `next/image` with `loading="lazy"` for below-fold content.
- **Video:** `preload="none"` on hero video. Only load when in viewport. `playsinline` attribute for iOS.
- **Framer Motion:** Use `LazyMotion` with `domAnimation` features to reduce bundle size:
  ```tsx
  import { LazyMotion, domAnimation } from "framer-motion";
  // Wrap in layout.tsx or LandingPage.tsx
  <LazyMotion features={domAnimation}>{children}</LazyMotion>
  ```
- **Code splitting:** Each section is a separate component — Next.js tree-shakes automatically.
- **CSS:** Tailwind v4 with JIT — no unused CSS in production.

### Accessibility

- Color contrast: all text passes WCAG AA (zinc-600 on white = 5.74:1, white on emerald-600 = 4.6:1).
- Buttons: `<a>` or `<button>` with visible focus rings (`focus-visible:ring-2 ring-accent ring-offset-2`).
- FAQ accordion: `aria-expanded`, `aria-controls`, `role="button"` on triggers.
- Skip-to-content link (hidden, keyboard-focusable).
- All icons: `aria-hidden="true"` (decorative) or proper `aria-label`.
- No `tabindex` manipulation.

---

## 11. SCALABILITY CONTRACT

### Adding a New Niche

To add a new niche (e.g., `/elektronika`):

1. **Create content file:** `content/elektronika.ts` — export `elektronikaContent: NicheContent`
2. **Create route:** `app/elektronika/page.tsx` — 7 lines of code:
   ```tsx
   import { LandingPage } from "@/components/landing/LandingPage";
   import { elektronikaContent } from "@/content/elektronika";
   export const metadata = { title: elektronikaContent.metaTitle, description: elektronikaContent.metaDescription };
   export default function ElektronikaPage() {
     return <LandingPage content={elektronikaContent} />;
   }
   ```
3. **Done.** Zero component changes. Zero layout changes.

### What NEVER needs to change when adding niches:

- `components/` — all reusable, content-agnostic
- `lib/` — animation variants, utilities
- `app/layout.tsx` — root layout
- Tailwind config, CSS variables

### What MAY change (optional, not required):

- `content/types.ts` — only if the new niche introduces a genuinely new section type (e.g., a video gallery). Use optional fields on `NicheContent` interface so existing niches don't break.
- `LandingPage.tsx` — only if a new optional section is added and needs conditional rendering.

---

## APPENDIX: TASTE-SKILL COMPLIANCE CHECKLIST

Before shipping, verify:

- [ ] No `Inter`, `Roboto`, `Open Sans` fonts used
- [ ] No emojis in code or markup (use Phosphor icons)
- [ ] No `h-screen` — using `min-h-[100dvh]`
- [ ] No flexbox percentage math — using CSS Grid
- [ ] No pure black `#000000` — using zinc-900/zinc-950
- [ ] No purple/neon accents — using emerald
- [ ] No 3-equal-cards layout — using asymmetric grids
- [ ] No `useState` for magnetic hover — using `useMotionValue`
- [ ] Spring physics on all interactive elements (`stiffness: 100, damping: 20`)
- [ ] Mobile fallback to single column for all layouts above `md:`
- [ ] Containers use `max-w-[1200px] mx-auto` (within taste-skill's 1400px max)
- [ ] Cards only when elevation communicates hierarchy
- [ ] `AnimatePresence` wraps dynamic lists
- [ ] No broken Unsplash links — using `picsum.photos/seed/` or SVG placeholders
- [ ] All 3rd party packages verified in `package.json` before import
- [ ] `@tailwindcss/postcss` in postcss config (not `tailwindcss` plugin)

---

*END OF PRD*

---

## Architect Analysis

### Classification
- **Type**: feature
- **Complexity**: complex (greenfield ~35 files, multi-route Next.js app with animation system)
- **DB changes needed**: no
- **UI changes needed**: yes (but PRD is exhaustive — no UI Designer specialist needed)

### Specialists Needed
- **UI Designer**: no — PRD provides exact Tailwind classes, colors, spacing, typography, layout grids, and section-by-section HTML structure
- **DB Architect**: no — no database, all content is static TypeScript files

### Questions

1. **Satoshi font files**: PRD says "via Fontshare". Satoshi is NOT in Google Fonts, so `next/font/google` won't work. **Proceeding with self-hosted approach** via `next/font/local` with woff2 files in `public/fonts/`.

2. **`geist` package import path**: PRD shows `import { Geist, Geist_Mono } from "geist/font"` but actual package exports from `geist/font/sans` and `geist/font/mono`. **Will use correct import paths.**

3. **Placeholder testimonials**: marketplace.ts has `items: []`. **All niches will have empty testimonial arrays** (section conditionally hidden per LandingPage logic).

> None of these block implementation — proceeding with stated assumptions.

### Implementation Steps

#### Step 1: Project scaffolding and configuration
- **Files**: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `public/fonts/`
- **What**: Initialize Next.js 15 with correct dependencies (next@^15, react@^19, framer-motion@^12, geist@^1, @phosphor-icons/react, clsx, tailwind-merge). Tailwind v4 with `@tailwindcss/postcss`. Delete any `tailwind.config.js`. Download Satoshi woff2 fonts to `public/fonts/`.

#### Step 2: Global styles and CSS variables
- **Files**: `app/globals.css`
- **Depends on**: step-1
- **What**: Tailwind v4 `@import "tailwindcss"`, `@theme` directive with font families, accent/danger colors. Custom `.shadow-card`/`.shadow-table` utilities. `:root` CSS variables for neutrals.

#### Step 3: Root layout with fonts
- **Files**: `app/layout.tsx`
- **Depends on**: step-2
- **What**: Register Satoshi via `next/font/local`, Geist via `geist/font/sans` and `geist/font/mono`. Apply CSS variables to `<html>`, set `lang="uz"`.

#### Step 4: Shared utilities and animation system
- **Files**: `lib/utils.ts`, `lib/animations.ts`
- **Depends on**: step-1
- **What**: `cn()` helper (clsx + twMerge), `formatPrice()`. Framer Motion variants: fadeUp, fadeIn, staggerContainer, scaleIn, buttonHover, buttonTap with spring physics (stiffness: 100, damping: 20).

#### Step 5: Content type system and content files
- **Files**: `content/types.ts`, `content/marketplace.ts`, `content/kiyim.ts`, `content/umumiy.ts`
- **Depends on**: step-1
- **What**: `NicheContent` interface. Full marketplace content (verbatim from PRD). Construct kiyim and umumiy from PRD Section 9 decomposition tables. Umumiy includes `categorySelector` and `platformLogos`.

#### Step 6: UI primitive components
- **Files**: `components/ui/` — SectionHeading, Badge, CheckItem, ComparisonCell, PriceDisplay, ScrollReveal, Button, AccordionItem
- **Depends on**: step-4
- **What**: 8 UI components. Key client components: ScrollReveal (whileInView), Button (magnetic hover via useMotionValue, NOT useState), AccordionItem (AnimatePresence expand/collapse). Server components: SectionHeading, Badge, CheckItem, ComparisonCell, PriceDisplay.

#### Step 7: Layout components
- **Files**: `components/layout/` — Container, Navbar, Footer
- **Depends on**: step-6
- **What**: Container (max-w wrapper), Navbar (client, sticky with scroll shadow detection), Footer (server, dark bg).

#### Step 8: Section components — above the fold
- **Files**: `components/sections/` — HeroSection, ProblemSection, SolutionSection
- **Depends on**: step-6, step-7
- **What**: Hero (dark, split layout, video-ready, category selector for umumiy), Problem (cost breakdown + dark callout), Solution (emerald gradient, benefit pills).

#### Step 9: Section components — comparison and curriculum
- **Files**: `components/sections/` — ComparisonTable, CurriculumSection, TestimonialsSection
- **Depends on**: step-6
- **What**: Comparison (dark bg, horizontal scroll mobile, SAFA column highlighted), Curriculum (two-column grid), Testimonials (placeholder-ready carousel).

#### Step 10: Section components — conversion sections
- **Files**: `components/sections/` — OfferSection, UrgencyBanner, CTASection, FAQSection
- **Depends on**: step-6
- **What**: Offer (sticky price card), Urgency (infinite pulse animation, React.memo), CTA (emerald gradient, inverted button), FAQ (accordion).

#### Step 11: Landing page assembler and routes
- **Files**: `components/landing/LandingPage.tsx`, `components/providers/MotionProvider.tsx`, `app/page.tsx`, `app/umumiy/page.tsx`, `app/kiyim/page.tsx`, `app/marketplace/page.tsx`
- **Depends on**: step-8, step-9, step-10, step-5
- **What**: LandingPage (server component, orchestrates all sections), LazyMotion provider (client), root redirect to /umumiy, 3 route pages (~7 lines each).

#### Step 12: Polish, responsive testing, and accessibility
- **Depends on**: step-11
- **What**: Test all 3 routes at 375px/768px/1280px/1440px. Verify: scroll animations, sticky price card, comparison table mobile scroll, keyboard navigation, focus rings, aria attributes. Add skip-to-content link. `npm run build` must pass.

### Team Plan

| Role | Count | Responsibilities |
|------|-------|-----------------|
| Frontend Engineer | 1 | All 12 steps — Next.js, React, Tailwind, Framer Motion |
| QA | 1 | Responsive testing, accessibility, animation verification |
| Documenter | 1 | Update .context/ files after build |

**Execution order**: Sequential (single domain, all frontend)
- Phase 1: Engineer executes steps 1-12
- Phase 2: QA verifies
- Phase 3: Documenter updates context

### Risk Assessment

| Risk | Severity | Mitigation |
|------|----------|------------|
| Satoshi font loading failure | HIGH | Verify in browser Network tab immediately after step-3 |
| Tailwind v4 config mistakes | MEDIUM | Explicitly delete any generated tailwind.config, use only @theme |
| Framer Motion + Server Components boundary | MEDIUM | Only client components import motion; sections use ScrollReveal wrapper |
| kiyim/umumiy content incompleteness | MEDIUM | TypeScript compilation catches missing/mismatched fields |
| Magnetic button complexity | LOW | Cap offset to 4px, use useSpring smoothing, mouseLeave resets |
| Bundle size | LOW | LazyMotion + domAnimation + `m` components |
