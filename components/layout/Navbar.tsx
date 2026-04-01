"use client";

import Container from "./Container";
import { useAttribution } from "@/components/AttributionProvider";

interface NavbarProps {
  ctaLink: string;
}

export default function Navbar({ ctaLink }: NavbarProps) {
  const { openLeadModal } = useAttribution();
  void ctaLink;

  return (
    <nav className="sticky top-0 z-40 bg-[#0A0A0A]/80 backdrop-blur-xl border-b border-white/[0.06]">
      <Container className="flex items-center justify-between h-14">
        <a href="/" className="font-display font-black text-lg text-white">
          SAFA
        </a>
        <button
          type="button"
          onClick={openLeadModal}
          className="bg-[var(--accent-bright)] text-[#0A0A0A] text-sm font-bold px-4 py-2 rounded-full"
        >
          Boshlash →
        </button>
      </Container>
    </nav>
  );
}
