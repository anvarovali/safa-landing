import type { Metadata } from "next";
import LandingPage from "@/components/landing/LandingPage";
import { kiyimContent } from "@/content/kiyim";

export const metadata: Metadata = {
  title: kiyimContent.metaTitle,
  description: kiyimContent.metaDescription,
};

export default function KiyimPage() {
  return <LandingPage content={kiyimContent} />;
}
