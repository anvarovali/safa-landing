"use client";

import Container from "@/components/layout/Container";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { SectionBadge } from "@/components/ui/SectionBadge";
import type { TestimonialsContent } from "@/content/types";

const avatarColors = [
  "bg-amber-700",
  "bg-teal-700",
  "bg-violet-700",
  "bg-rose-700",
  "bg-sky-700",
];

interface TestimonialsSectionProps {
  testimonials: TestimonialsContent;
}

export default function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  if (testimonials.items.length === 0) {
    return null;
  }

  return (
    <section className="pt-6 pb-10">
      <Container>
        <ScrollReveal>
          <SectionBadge align="center">FIKRLAR</SectionBadge>
          <h2 className="text-white font-bold text-xl sm:text-2xl text-center mt-4 mb-8">
            {testimonials.headline}
          </h2>
        </ScrollReveal>

        <div className="overflow-x-auto scrollbar-hide -mx-5 sm:-mx-6 md:mx-0">
          <div className="flex gap-4 px-5 sm:px-6 md:px-0 min-w-min snap-x snap-mandatory">
            {testimonials.items.map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="w-[300px] flex-shrink-0 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-2xl p-5 snap-start">
                  <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-4">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    {item.avatar ? (
                      <img
                        src={item.avatar}
                        alt={item.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    ) : (
                      <div
                        className={`w-10 h-10 rounded-full ${avatarColors[i % avatarColors.length]} flex items-center justify-center text-white font-semibold text-sm`}
                      >
                        {item.name.charAt(0)}
                      </div>
                    )}
                    <div>
                      <p className="font-semibold text-white text-sm">{item.name}</p>
                      <p className="text-xs text-[var(--text-muted)]">{item.role}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
