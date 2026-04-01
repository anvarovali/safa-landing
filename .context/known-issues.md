# Known Issues & Tech Debt

> Check before starting work. Remove when resolved.

## Active Issues

### FONT — Satoshi not integrated
- **Status**: Inter is used as a placeholder via `next/font/google`.
- **Fix**: Download Satoshi woff2 files from [Fontshare](https://www.fontshare.com/fonts/satoshi), place in `public/fonts/`, and switch to `next/font/local` in `app/layout.tsx`.
- **Impact**: Typography will look noticeably different once fixed; test all headings after switching.

### TESTIMONIALS — Empty arrays on all 3 niches
- **Status**: `testimonials.items` is `[]` in `umumiy.ts`, `kiyim.ts`, and `marketplace.ts`.
- **Fix**: Add real testimonial objects (`name`, `role`, `quote`, optional `avatar`).
- **Impact**: `TestimonialsSection` is conditionally hidden when the array is empty — no visual bug, but the social-proof section is missing from all live routes.

### CTA — Telegram links are placeholder `"#"`
- **Status**: `hero.ctaLink`, `cta.link`, and any other Telegram entry points are set to `"#"` in all three content files.
- **Fix**: Replace `"#"` with real Telegram group or bot links once they are created.
- **Impact**: Enrolment buttons do nothing on click. Critical before launch.

## Workarounds

- Testimonials section is guarded by `items.length > 0` so the empty state does not render broken UI.

## Tech Debt

- No analytics or tracking added yet. Will need UTM parameters per niche once Telegram links are live.
- No Open Graph images — `metaTitle` / `metaDescription` are set but `og:image` is absent.

---

## Issues Added — 2026-03-31 (task-002)

### PLATFORM LOGOS — Rendered as text pills
- **Status**: Platform names (e.g., Uzum, Wildberries, Ozon) are displayed as styled text pills because no logo assets exist yet.
- **Fix**: Add actual SVG or PNG logo files to `public/assets/` and update the relevant component to render `<Image>` tags instead of text.
- **Impact**: Visual quality is reduced; text pills are functional but not polished.

### Green Check Icon Exception
CheckItem icons use green (#22C55E) instead of the gold accent (#D4A843). This is intentional — the 9 reference screenshots clearly show green check circles in the Curriculum and Offer sections. This contradicts the original "no green" design rule but screenshots take priority. See `--check-green` variable in globals.css.

### BEFORE/AFTER SLIDER — Placeholder color blocks
- **Status**: `BeforeAfterSlider` uses solid color blocks as stand-ins for before/after product images.
- **Fix**: Source real before/after product images for each niche and place them in `public/assets/`. Update the component's `src` props in each niche content file.
- **Impact**: The slider interaction works correctly but communicates nothing meaningful until real images are provided.
