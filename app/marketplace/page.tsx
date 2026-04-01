import type { Metadata } from "next";
import LandingPage from "@/components/landing/LandingPage";
import { marketplaceContent } from "@/content/marketplace";

export const metadata: Metadata = {
  title: marketplaceContent.metaTitle,
  description: marketplaceContent.metaDescription,
};

export default function MarketplacePage() {
  return <LandingPage content={marketplaceContent} />;
}
