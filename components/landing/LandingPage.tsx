import type { NicheContent } from "@/content/types";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import ProblemSection from "@/components/sections/ProblemSection";
import SolutionSection from "@/components/sections/SolutionSection";
import ComparisonTable from "@/components/sections/ComparisonTable";
import CurriculumSection from "@/components/sections/CurriculumSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import OfferSection from "@/components/sections/OfferSection";
import { defaultStudentResults } from "@/content/studentResults";
import FAQSection from "@/components/sections/FAQSection";
import StickyBottomCTA from "@/components/ui/StickyBottomCTA";
import StudentResultsPlacement from "@/components/landing/StudentResultsPlacement";

interface LandingPageProps {
  content: NicheContent;
}

export default function LandingPage({ content }: LandingPageProps) {
  const studentResults = content.studentResults ?? defaultStudentResults;

  return (
    <>
      <Navbar ctaLink={content.cta.link} />
      <main className="pb-20">
        <HeroSection
          hero={content.hero}
          categorySelector={content.categorySelector}
        />
        <StudentResultsPlacement slot="A" studentResults={studentResults} />
        <ProblemSection
          costIntro={content.costIntro}
          problem={content.problem}
        />
        <SolutionSection solution={content.solution} />
        <ComparisonTable comparisonTable={content.comparisonTable} />
        <CurriculumSection curriculum={content.curriculum} />
        {content.testimonials.items.length > 0 && (
          <TestimonialsSection testimonials={content.testimonials} />
        )}
        <StudentResultsPlacement slot="B" studentResults={studentResults} />
        <OfferSection offer={content.offer} urgency={content.urgency} cta={content.cta} />
        <FAQSection faq={content.faq} />
      </main>
      <Footer />
      <StickyBottomCTA text={content.cta.buttonText} href={content.cta.link} />
    </>
  );
}
