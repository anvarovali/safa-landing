"use client";

import Container from "@/components/layout/Container";
import ScrollReveal from "@/components/ui/ScrollReveal";
import CheckItem from "@/components/ui/CheckItem";
import { SectionBadge } from "@/components/ui/SectionBadge";
import type { CurriculumContent } from "@/content/types";

interface CurriculumSectionProps {
  curriculum: CurriculumContent;
}

export default function CurriculumSection({ curriculum }: CurriculumSectionProps) {
  const mid = Math.ceil(curriculum.items.length / 2);
  const col1 = curriculum.items.slice(0, mid);
  const col2 = curriculum.items.slice(mid);

  return (
    <section className="pt-8 pb-10">
      <Container>
        <ScrollReveal>
          <SectionBadge>KURS</SectionBadge>
          <h2 className="text-white font-bold text-xl sm:text-2xl mt-4 mb-8">
            {curriculum.headline}
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 max-w-3xl mx-auto">
          <ul className="space-y-4">
            {col1.map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.06}>
                <CheckItem>{item}</CheckItem>
              </ScrollReveal>
            ))}
          </ul>
          <ul className="space-y-4">
            {col2.map((item, i) => (
              <ScrollReveal key={i} delay={(i + mid) * 0.06}>
                <CheckItem>{item}</CheckItem>
              </ScrollReveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
