"use client";

import Image from "next/image";
import Container from "@/components/layout/Container";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { SectionBadge } from "@/components/ui/SectionBadge";
import type { StudentResultsContent } from "@/content/types";

interface StudentResultsSectionProps {
  studentResults: StudentResultsContent;
}

export default function StudentResultsSection({ studentResults }: StudentResultsSectionProps) {
  if (!studentResults.items.length) {
    return null;
  }

  const rows = [0, 1, 2].map((rowIndex) =>
    studentResults.items.filter((_, itemIndex) => itemIndex % 3 === rowIndex)
  );

  return (
    <section className="pt-6 pb-10">
      <Container>
        <ScrollReveal>
          <SectionBadge align="left">NATIJALAR</SectionBadge>
          <h2 className="text-white font-bold text-xl sm:text-2xl mt-4 mb-8 text-left max-w-3xl leading-snug">
            {studentResults.headline}
          </h2>
        </ScrollReveal>

        <div className="space-y-4">
          {rows.map((rowItems, rowIndex) => {
            if (!rowItems.length) return null;

            const repeated = [...rowItems, ...rowItems];
            const directionClass = rowIndex % 2 === 1 ? "student-marquee-reverse" : "";

            return (
              <div key={rowIndex} className="student-marquee-row">
                <div className={`student-marquee-track ${directionClass}`}>
                  {repeated.map((item, i) => (
                    <article
                      key={`${item.src}-${i}`}
                      className="student-result-card relative aspect-[1117/1350] w-[68vw] max-w-[300px] min-w-[220px] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-[0_8px_30px_-12px_rgba(0,0,0,0.55)]"
                    >
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        className="object-cover object-top"
                        sizes="(max-width: 640px) 68vw, (max-width: 1024px) 40vw, 280px"
                      />
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
