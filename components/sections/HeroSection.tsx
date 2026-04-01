"use client";

import { motion } from "framer-motion";
import Container from "@/components/layout/Container";
import Image from "next/image";
import { springTransition } from "@/lib/animations";
import { highlightWords } from "@/lib/highlightText";
import type { HeroContent, CategorySelector } from "@/content/types";

interface HeroSectionProps {
  hero: HeroContent;
  categorySelector?: CategorySelector;
}

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { ...springTransition, delay },
});

export default function HeroSection({ hero, categorySelector }: HeroSectionProps) {
  return (
    <section id="hero" className="pt-8 pb-10">
      <Container className="text-center">
        {/* Pre-headline */}
        <motion.p
          {...fadeUp(0.1)}
          className="text-[var(--text-secondary)] text-sm"
        >
          {hero.preHeadline}
        </motion.p>

        {/* Headline part 1 */}
        <motion.h1
          {...fadeUp(0.2)}
          className="font-display font-bold text-2xl sm:text-3xl leading-[1.15] text-white mt-4"
        >
          {highlightWords(
            hero.headlinePart1,
            hero.headlineHighlights,
            "inline border border-[var(--border-gold)] rounded-lg px-2 py-0.5"
          )}
        </motion.h1>

        {/* Value prop card */}
        <motion.div
          {...fadeUp(0.3)}
          className="border border-[var(--border-gold)] rounded-2xl px-6 py-4 mt-6"
        >
          <p className="font-display font-bold text-xl sm:text-2xl leading-[1.2] text-white">
            {highlightWords(
              hero.headlinePart2,
              hero.headlinePart2Highlights,
              "text-[var(--accent)]"
            )}
          </p>
        </motion.div>

        {/* Sub-headline */}
        <motion.p
          {...fadeUp(0.35)}
          className="text-[var(--text-secondary)] text-[15px] mt-4"
        >
          {hero.subHeadline}
        </motion.p>

        {/* Platform logos */}
        {hero.platformLogos && hero.platformLogos.length > 0 && (
          <motion.div
            {...fadeUp(0.4)}
            className="mt-8 flex flex-wrap items-center justify-center gap-6"
          >
            {hero.platformLogos.map((logo) => (
              <Image
                key={logo.name}
                src={logo.src}
                alt={logo.name}
                width={logo.width ?? 120}
                height={logo.height ?? 32}
                className="h-7 sm:h-8 w-auto opacity-80"
              />
            ))}
          </motion.div>
        )}

        {/* Category selector for umumiy */}
        {categorySelector && (
          <motion.div
            {...fadeUp(0.45)}
            className="mt-10 text-center"
          >
            <p className="text-[var(--text-secondary)] text-sm mb-4 font-medium">
              {categorySelector.question}
            </p>
            <div className="flex flex-wrap justify-center gap-3 max-w-2xl mx-auto">
              {categorySelector.categories.map((cat) => (
                <span
                  key={cat}
                  className="px-4 py-2 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-full text-sm text-[var(--text-secondary)] hover:border-[var(--border-gold)] hover:text-[var(--accent)] transition-colors cursor-default"
                >
                  {cat}
                </span>
              ))}
            </div>
            <p className="mt-4 text-[var(--accent)] font-medium text-sm">
              {categorySelector.closingLine}
            </p>
          </motion.div>
        )}
      </Container>
    </section>
  );
}
