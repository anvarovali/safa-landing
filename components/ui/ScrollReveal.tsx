"use client";

import { motion } from "framer-motion";
import { fadeUp, springTransition } from "@/lib/animations";
import type { ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  className?: string;
}

const directionVariants = {
  up: { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0, transition: springTransition } },
  down: { hidden: { opacity: 0, y: -16 }, visible: { opacity: 1, y: 0, transition: springTransition } },
  left: { hidden: { opacity: 0, x: 16 }, visible: { opacity: 1, x: 0, transition: springTransition } },
  right: { hidden: { opacity: 0, x: -16 }, visible: { opacity: 1, x: 0, transition: springTransition } },
};

export default function ScrollReveal({
  children,
  delay = 0,
  direction = "up",
  className,
}: ScrollRevealProps) {
  const variants = direction ? directionVariants[direction] : fadeUp;

  return (
    <motion.div
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
