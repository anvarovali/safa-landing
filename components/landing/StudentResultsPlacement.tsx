"use client";

import { useEffect, useState } from "react";
import StudentResultsSection from "@/components/sections/StudentResultsSection";
import type { StudentResultsContent } from "@/content/types";

type PlacementVariant = "A" | "B";

interface StudentResultsPlacementProps {
  slot: PlacementVariant;
  studentResults: StudentResultsContent;
}

const STORAGE_KEY = "student-results-placement-v1";

function chooseVariant(): PlacementVariant {
  return Math.random() < 0.5 ? "A" : "B";
}

export default function StudentResultsPlacement({
  slot,
  studentResults,
}: StudentResultsPlacementProps) {
  const [variant, setVariant] = useState<PlacementVariant | null>(null);

  useEffect(() => {
    const path = window.location.pathname;
    const params = new URLSearchParams(window.location.search);
    const forced = params.get("ab");
    if (forced === "A" || forced === "B") {
      setVariant(forced);
      console.info(`[AB] StudentResults placement opened: ${forced} (${path}, forced by query)`);
      return;
    }

    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "A" || saved === "B") {
      setVariant(saved);
      console.info(`[AB] StudentResults placement opened: ${saved} (${path}, from storage)`);
      return;
    }

    const selected = chooseVariant();
    window.localStorage.setItem(STORAGE_KEY, selected);
    setVariant(selected);
    console.info(`[AB] StudentResults placement opened: ${selected} (${path}, new assignment)`);
  }, []);

  if (variant !== slot) {
    return null;
  }

  return <StudentResultsSection studentResults={studentResults} />;
}
