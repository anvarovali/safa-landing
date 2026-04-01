"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAttribution } from "@/components/AttributionProvider";

interface StickyBottomCTAProps {
  text: string;
  href: string;
}

export default function StickyBottomCTA({ text, href }: StickyBottomCTAProps) {
  const [visible, setVisible] = useState(false);
  const { openLeadModal } = useAttribution();
  void href;

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(!entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ type: "spring", stiffness: 120, damping: 24 }}
          className="fixed bottom-0 left-0 right-0 z-50 bg-[#0A0A0A]/90 backdrop-blur-xl border-t border-white/[0.06] px-5 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]"
        >
          <button
            type="button"
            onClick={openLeadModal}
            className="block w-full bg-[var(--accent-bright)] text-[#0A0A0A] text-center text-base font-bold px-4 py-3.5 rounded-full"
          >
            {text}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
