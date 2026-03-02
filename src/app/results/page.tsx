import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import Section from "@/components/ui/section";
import Container from "@/components/ui/container";
import Card from "@/components/ui/card";
import Button from "@/components/ui/button";
import ScrollAnimation from "@/components/shared/scroll-animation";
import AnimatedCounter from "@/components/shared/animated-counter";
import { caseStudies } from "@/data/case-studies";
import { SITE_CONFIG } from "@/lib/constants";
import { getWhatsAppUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Results & Case Studies",
  description:
    "See how Millionaire Doctors has helped aesthetic clinics across India achieve 3X revenue growth, higher lead quality, and better appointment show-up rates.",
  openGraph: {
    title: "Results & Case Studies | Millionaire Doctors",
    description:
      "Proven results for medspas and aesthetic clinics across India. Real clinics, real numbers, real growth.",
  },
};

const aggregateStats = [
  { target: 50, suffix: "+", label: "Clinics Served" },
  { target: 10, prefix: "Rs ", suffix: "Cr+", label: "Revenue Generated" },
  { target: 8, suffix: "X", label: "Average ROI" },
  { target: 85, suffix: "%", label: "Show-up Rate" },
];

export default function ResultsPage() {
  return (
    <>
      {/* Hero */}
      <Section variant="navy" className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-orange/30" />
        </div>
        <Container className="relative z-10">
          <ScrollAnimation>
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Proven Results for{" "}
                <span className="text-orange">Aesthetic Clinics</span> Across
                India
              </h1>
              <p className="text-white/70 text-lg md:text-xl leading-relaxed">
                We don&apos;t just promise results &mdash; we deliver them.
                Explore how we&apos;ve helped clinics like yours achieve
                measurable, repeatable growth.
              </p>
            </div>
          </ScrollAnimation>
        </Container>
      </Section>

      {/* Aggregate Metrics Bar */}
      <Section variant="gray" className="py-12 md:py-16">
        <Container>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {aggregateStats.map((stat, index) => (
              <ScrollAnimation key={stat.label} delay={index * 0.1}>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-navy mb-2">
                    <AnimatedCounter
                      target={stat.target}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                    />
                  </div>
                  <p className="text-gray-600 text-sm md:text-base font-medium">
                    {stat.label}
                  </p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </Container>
      </Section>

      {/* Case Study Grid */}
      <Section variant="white">
        <Container>
          <ScrollAnimation>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Client Success Stories
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Every clinic is unique, but the results speak for themselves.
                Here&apos;s a look at what we&apos;ve achieved together.
              </p>
            </div>
          </ScrollAnimation>

          <div className="grid md:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <ScrollAnimation key={study.slug} delay={index * 0.1}>
                <Link href={`/results/${study.slug}`} className="block h-full">
                  <Card className="h-full group flex flex-col">
                    <div className="mb-4">
                      <span className="text-xs font-medium text-orange uppercase tracking-wide">
                        {study.city}
                      </span>
                      <h3 className="text-xl font-semibold text-gray-900 mt-1">
                        {study.clinicName}
                      </h3>
                    </div>

                    <p className="text-sm text-gray-500 mb-6 line-clamp-2">
                      {study.challenge}
                    </p>

                    <div className="space-y-3 mb-6 flex-1">
                      {study.results.slice(0, 3).map((result, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between border-b border-gray-100 pb-2"
                        >
                          <span className="text-sm text-gray-600">
                            {result.metric}
                          </span>
                          <span className="text-sm font-bold text-navy">
                            {result.value}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center text-orange text-sm font-medium group-hover:gap-2 transition-all mt-auto">
                      Read Full Case Study{" "}
                      <ArrowRight size={16} className="ml-1" />
                    </div>
                  </Card>
                </Link>
              </ScrollAnimation>
            ))}
          </div>
        </Container>
      </Section>

      {/* Final CTA */}
      <Section variant="navy" className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-orange/30" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-orange/20" />
        </div>
        <Container className="relative z-10">
          <ScrollAnimation>
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Want Results Like These?
              </h2>
              <p className="text-white/70 text-lg mb-8 leading-relaxed">
                Book a free strategy call and we&apos;ll show you exactly how we
                can replicate these results for your clinic. No obligations, no
                fluff &mdash; just a clear growth roadmap.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/contact">
                  <Button size="lg">Book Your Free Strategy Call</Button>
                </Link>
                <a
                  href={getWhatsAppUrl(
                    SITE_CONFIG.whatsappNumber,
                    SITE_CONFIG.whatsappMessage
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="whatsapp" size="lg">
                    <MessageCircle size={20} className="mr-2" />
                    Message Us on WhatsApp
                  </Button>
                </a>
              </div>
            </div>
          </ScrollAnimation>
        </Container>
      </Section>
    </>
  );
}
