"use client";

import Container from "@/components/layout/Container";
import ScrollReveal from "@/components/ui/ScrollReveal";
import AccordionItem from "@/components/ui/AccordionItem";
import { SectionBadge } from "@/components/ui/SectionBadge";
import type { FAQContent } from "@/content/types";

interface FAQSectionProps {
  faq: FAQContent;
}

export default function FAQSection({ faq }: FAQSectionProps) {
  return (
    <section className="pt-8 pb-10">
      <Container>
        <ScrollReveal>
          <SectionBadge align="center">FAQ</SectionBadge>
          <h2 className="text-white font-bold text-xl sm:text-2xl text-center mt-4 mb-8">
            {faq.headline}
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="max-w-[720px] mx-auto space-y-3">
            {faq.items.map((item, i) => (
              <AccordionItem
                key={i}
                id={`faq-${i}`}
                question={item.question}
                answer={item.answer}
              />
            ))}
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
