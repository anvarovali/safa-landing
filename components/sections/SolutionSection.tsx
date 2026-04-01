"use client";

import Container from "@/components/layout/Container";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { highlightWords } from "@/lib/highlightText";
import type { SolutionContent } from "@/content/types";

interface SolutionSectionProps {
  solution: SolutionContent;
}

export default function SolutionSection({ solution }: SolutionSectionProps) {
  return (
    <section className="pt-8 pb-10">
      <Container>
        <ScrollReveal>
          <div className="bg-[var(--bg-card-elevated)] border border-[var(--border-subtle)] rounded-2xl p-5 sm:p-6">
            <div className="flex items-center gap-3">
              <SectionBadge>SAFA</SectionBadge>
              <span className="text-[var(--text-secondary)] text-sm">suniy intelekt dastur</span>
            </div>

            <div className="mt-4">
              <p className="text-[var(--text-secondary)] text-[15px] leading-relaxed">
                {solution.boldWords && solution.boldWords.length > 0
                  ? highlightWords(solution.steps, solution.boldWords, "text-white font-bold")
                  : solution.steps}
              </p>
            </div>

            <div className="mt-4 space-y-1.5">
              {solution.benefitLines.map((line, i) => (
                <p key={i} className="text-[var(--text-muted)] text-sm">
                  {line}
                </p>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
