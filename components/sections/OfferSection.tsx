"use client";

import Container from "@/components/layout/Container";
import ScrollReveal from "@/components/ui/ScrollReveal";
import CheckItem from "@/components/ui/CheckItem";
import Button from "@/components/ui/Button";
import { SectionBadge } from "@/components/ui/SectionBadge";
import type { OfferContent, UrgencyContent, CTAContent } from "@/content/types";
import { cn } from "@/lib/utils";
import { useAttribution } from "@/components/AttributionProvider";

interface OfferSectionProps {
  offer: OfferContent;
  urgency: UrgencyContent;
  cta: CTAContent;
}

export default function OfferSection({ offer, urgency, cta }: OfferSectionProps) {
  const { openLeadModal } = useAttribution();

  return (
    <section className="pt-8 pb-10">
      <Container>
        <ScrollReveal>
          <SectionBadge>TAKLIF</SectionBadge>
          <h2 className="text-white font-bold text-xl sm:text-2xl mt-4 mb-6">
            {offer.headline}
          </h2>
        </ScrollReveal>

        {/* Checklist */}
        <ScrollReveal delay={0.1}>
          <ul className="space-y-4">
            {offer.items.map((item, i) => (
              <CheckItem key={i}>{item}</CheckItem>
            ))}
          </ul>
        </ScrollReveal>

        {/* Pricing Tiers */}
        <div className="space-y-4 mt-8">
          {offer.pricingTiers.map((tier, i) => (
            <ScrollReveal key={i} delay={0.15 + i * 0.06}>
              <div
                className={cn(
                  "bg-[var(--bg-card)] rounded-2xl p-5",
                  tier.variant === "highlighted" && "border border-[var(--border-gold-strong)] shadow-[0_0_30px_var(--accent-dim)]",
                  tier.variant === "muted" && "border border-[var(--border-subtle)]",
                  tier.variant === "strikethrough" && "border border-[var(--border-subtle)]"
                )}
              >
                <SectionBadge>{tier.badge}</SectionBadge>
                <p className="text-[var(--text-secondary)] text-sm mt-3">{tier.label}</p>
                <p
                  className={cn(
                    "mt-1",
                    tier.variant === "highlighted" && "text-[var(--accent)] text-4xl font-bold font-display",
                    tier.variant === "muted" && "text-white text-3xl font-bold font-display",
                    tier.variant === "strikethrough" && "text-[var(--text-strikethrough)] line-through text-2xl italic"
                  )}
                >
                  {tier.price}
                </p>
                {tier.note && (
                  <p className="text-[var(--text-muted)] text-sm mt-1">{tier.note}</p>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Urgency */}
        <ScrollReveal delay={0.3}>
          <p className="text-[var(--accent-text)] text-[15px] mt-8 mb-6 text-center">
            {urgency.spotsLeft} — hozirgi narx {urgency.currentPrice}, keyingi narx {urgency.nextPrice}
          </p>
        </ScrollReveal>

        {/* CTA */}
        <ScrollReveal delay={0.35}>
          <Button onClick={openLeadModal} size="lg" variant="primary" fullWidth>
            {cta.buttonText}
          </Button>
          <p className="text-[var(--text-muted)] text-sm text-center mt-4">
            {cta.subText}
          </p>
        </ScrollReveal>
      </Container>
    </section>
  );
}
