"use client";

import Container from "@/components/layout/Container";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { SectionBadge } from "@/components/ui/SectionBadge";
import { highlightWords } from "@/lib/highlightText";
import type { CostIntroContent, ProblemContent } from "@/content/types";

interface ProblemSectionProps {
  costIntro: CostIntroContent;
  problem: ProblemContent;
}

export default function ProblemSection({ costIntro, problem }: ProblemSectionProps) {
  return (
    <section className="pt-6 pb-10">
      <Container>
        {/* Cost intro card */}
        <ScrollReveal>
          <div className="bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-2xl p-5 sm:p-6">
            <SectionBadge>XARAJAT</SectionBadge>

            <h2 className="text-white font-bold text-xl sm:text-2xl mt-4">
              {costIntro.headline}
            </h2>

            <div className="mt-4 space-y-3">
              {costIntro.points.map((point, i) => (
                <p key={i} className="text-[var(--text-secondary)] text-[15px] leading-relaxed">
                  <strong className="text-white font-bold">{point.label}</strong> — {point.detail}
                </p>
              ))}
            </div>

            <p className="text-[var(--accent-text)] text-[15px] font-medium mt-4">
              {costIntro.closingLine}
            </p>
          </div>
        </ScrollReveal>

        {/* Problem section */}
        <div className="mt-10">
          <ScrollReveal>
            <h3 className="text-white font-bold text-xl sm:text-2xl mb-4">
              {problem.headline}
            </h3>
          </ScrollReveal>

          <div className="space-y-3">
            {problem.points.map((point, i) => (
              <ScrollReveal key={i} delay={i * 0.06}>
                <p className="text-[var(--text-secondary)] text-[15px] leading-relaxed">
                  {point.dangerWords && point.dangerWords.length > 0
                    ? highlightWords(point.text, point.dangerWords, "text-[var(--text-danger)] font-bold")
                    : point.text}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
