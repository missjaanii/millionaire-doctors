import Hero from "@/components/sections/hero";
import LogoCloud from "@/components/sections/logo-cloud";
import ProblemAgitation from "@/components/sections/problem-agitation";
import ServicesOverview from "@/components/sections/services-overview";
import ResultsShowcase from "@/components/sections/results-showcase";
import HowItWorks from "@/components/sections/how-it-works";
import Testimonials from "@/components/sections/testimonials";
import Differentiators from "@/components/sections/differentiators";
import FaqSection from "@/components/sections/faq-section";
import FinalCTA from "@/components/sections/final-cta";

export default function Home() {
  return (
    <>
      <Hero />
      <LogoCloud />
      <ProblemAgitation />
      <ServicesOverview />
      <ResultsShowcase />
      <HowItWorks />
      <Testimonials />
      <Differentiators />
      <FaqSection />
      <FinalCTA />
    </>
  );
}
