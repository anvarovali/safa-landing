export interface PlatformLogo {
  name: string;
  src: string;
  width?: number;
  height?: number;
}

export interface HeroContent {
  preHeadline: string;
  headline: string;
  headlinePart1: string;
  headlineHighlights: string[];
  headlinePart2: string;
  headlinePart2Highlights: string[];
  subHeadline: string;
  ctaText: string;
  ctaLink: string;
  platformLogos?: PlatformLogo[];
}

export interface CategorySelector {
  question: string;
  categories: string[];
  closingLine: string;
}

export interface CostPoint {
  label: string;
  detail: string;
}

export interface CostIntroContent {
  headline: string;
  points: CostPoint[];
  closingLine: string;
}

export interface ProblemPoint {
  text: string;
  dangerWords?: string[];
}

export interface ProblemContent {
  headline: string;
  points: ProblemPoint[];
}

export interface SolutionContent {
  headline: string;
  steps: string;
  boldWords?: string[];
  benefitLines: string[];
}

export interface ComparisonCell {
  value: string;
  sentiment: "positive" | "negative" | "neutral";
  isHighlighted?: boolean;
}

export interface ComparisonRow {
  label: string;
  cells: ComparisonCell[];
}

export interface ComparisonTableContent {
  columns: string[];
  rows: ComparisonRow[];
}

export interface CurriculumContent {
  headline: string;
  items: string[];
}

export interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
  avatar?: string;
}

export interface TestimonialsContent {
  headline: string;
  items: TestimonialItem[];
}

export interface StudentResultItem {
  src: string;
  alt: string;
}

export interface StudentResultsContent {
  headline: string;
  caption: string;
  items: StudentResultItem[];
}

export interface PricingTier {
  badge: string;
  label: string;
  price: string;
  variant: "highlighted" | "muted" | "strikethrough";
  note?: string;
}

export interface OfferContent {
  headline: string;
  items: string[];
  originalPrice: string;
  discountPercent: string;
  finalPrice: string;
  pricingTiers: PricingTier[];
}

export interface UrgencyContent {
  currentPrice: string;
  spotsLeft: string;
  nextPrice: string;
}

export interface CTAContent {
  buttonText: string;
  subText: string;
  link: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQContent {
  headline: string;
  items: FAQItem[];
}

export interface NicheContent {
  niche: string;
  slug: string;
  metaTitle: string;
  metaDescription: string;
  hero: HeroContent;
  categorySelector?: CategorySelector;
  costIntro: CostIntroContent;
  problem: ProblemContent;
  solution: SolutionContent;
  comparisonTable: ComparisonTableContent;
  curriculum: CurriculumContent;
  testimonials: TestimonialsContent;
  /** Defaults to shared `defaultStudentResults` in LandingPage when omitted */
  studentResults?: StudentResultsContent;
  offer: OfferContent;
  urgency: UrgencyContent;
  cta: CTAContent;
  faq: FAQContent;
}
