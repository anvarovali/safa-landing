"use client";

import Container from "@/components/layout/Container";
import ScrollReveal from "@/components/ui/ScrollReveal";
import type { ComparisonTableContent } from "@/content/types";

interface ComparisonTableProps {
  comparisonTable: ComparisonTableContent;
}

export default function ComparisonTable({ comparisonTable }: ComparisonTableProps) {
  const lastColIndex = comparisonTable.columns.length - 1;

  return (
    <section className="pt-6 pb-10">
      <Container>
        <ScrollReveal>
          <h2 className="text-white font-bold text-xl sm:text-2xl text-center mb-6">
            Taqqoslash
          </h2>
        </ScrollReveal>

        <div className="space-y-3 lg:grid lg:grid-cols-2 lg:gap-4 lg:space-y-0">
          {comparisonTable.rows.map((row, rowIndex) => (
            <ScrollReveal key={row.label} delay={rowIndex * 0.06}>
              <div className="bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-2xl overflow-hidden">
                {/* Row label header */}
                <div className="px-5 py-3">
                  <span className="text-white font-bold text-sm uppercase">
                    {row.label}
                  </span>
                </div>

                {/* Competitor rows */}
                <div className="px-5 space-y-2.5 pb-3">
                  {row.cells.slice(0, lastColIndex).map((cell, cellIndex) => (
                    <div key={cellIndex} className="flex justify-between items-center">
                      <span className="text-[var(--text-secondary)] text-sm">
                        {comparisonTable.columns[cellIndex]}
                      </span>
                      <span className="text-[var(--text-secondary)] text-sm">
                        {cell.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* SAFA row */}
                <div className="border-t border-[var(--border-gold)] px-5 py-3 flex justify-between items-center">
                  <span className="text-[var(--accent)] font-bold text-sm">
                    {comparisonTable.columns[lastColIndex]}
                  </span>
                  <span className="text-[var(--accent)] font-bold text-sm">
                    {row.cells[lastColIndex].value}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
