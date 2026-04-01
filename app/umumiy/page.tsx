import type { Metadata } from "next";
import LandingPage from "@/components/landing/LandingPage";
import { umumiyContent } from "@/content/umumiy";

export const metadata: Metadata = {
  title: umumiyContent.metaTitle,
  description: umumiyContent.metaDescription,
};

export default function UmumiyPage() {
  return <LandingPage content={umumiyContent} />;
}
