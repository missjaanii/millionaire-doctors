import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MessageCircle, Quote } from "lucide-react";
import Section from "@/components/ui/section";
import Container from "@/components/ui/container";
import Card from "@/components/ui/card";
import Button from "@/components/ui/button";
import ScrollAnimation from "@/components/shared/scroll-animation";
import { caseStudies } from "@/data/case-studies";
import { SITE_CONFIG } from "@/lib/constants";
import { getWhatsAppUrl } from "@/lib/utils";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return caseStudies.map((study) => ({
    slug: study.slug,
  }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((s) => s.slug === slug);

  if (!study) {
    return {
      title: "Case Study Not Found",
    };
  }

  return {
    title: `${study.clinicName} Case Study — ${study.city}`,
    description: `See how ${study.clinicName} in ${study.city} achieved incredible results with Millionaire Doctors. ${study.results[0]?.metric}: ${study.results[0]?.value}.`,
    openGraph: {
      title: `${study.clinicName} Case Study | Millionaire Doctors`,
      description: `${study.clinicName} in ${study.city}: ${study.results.map((r) => `${r.metric}: ${r.value}`).join(", ")}`,
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const study = caseStudies.find((s) => s.slug === slug);

  if (!study) {
    notFound();
  }

  return (
    <>
      {/* Back Link & Header */}
      <Section variant="navy" className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-orange/30" />
        </div>
        <Container className="relative z-10">
          <ScrollAnimation>
            <Link
              href="/results"
              className="inline-flex items-center text-white/60 hover:text-white transition-colors mb-8 text-sm"
            >
              <ArrowLeft size={16} className="mr-2" />
              Back to All Results
            </Link>

            <div className="max-w-3xl">
              <span className="text-orange text-sm font-medium uppercase tracking-wide">
                {study.city}
              </span>
              <h1 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
                {study.clinicName}
              </h1>
              <div className="flex flex-wrap gap-2">
                {study.serviceUsed.map((service) => (
                  <span
                    key={service}
                    className="bg-white/10 text-white/80 text-xs font-medium px-3 py-1 rounded-full"
                  >
                    {service.replace(/-/g, " ")}
                  </span>
                ))}
              </div>
            </div>
          </ScrollAnimation>
        </Container>
      </Section>

      {/* Challenge */}
      <Section variant="white">
        <Container>
          <div className="max-w-3xl mx-auto">
            <ScrollAnimation>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                The Challenge
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                {study.challenge}
              </p>
            </ScrollAnimation>
          </div>
        </Container>
      </Section>

      {/* Solution */}
      <Section variant="gray">
        <Container>
          <div className="max-w-3xl mx-auto">
            <ScrollAnimation>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                Our Solution
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                {study.solution}
              </p>
            </ScrollAnimation>
          </div>
        </Container>
      </Section>

      {/* Results Grid */}
      <Section variant="white">
        <Container>
          <ScrollAnimation>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-10 text-center">
              The Results
            </h2>
          </ScrollAnimation>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {study.results.map((result, index) => (
              <ScrollAnimation key={result.metric} delay={index * 0.1}>
                <Card variant="outlined" hover={false} className="text-center">
                  <p className="text-2xl md:text-3xl font-bold text-orange mb-2">
                    {result.value}
                  </p>
                  <p className="text-sm text-gray-600 font-medium">
                    {result.metric}
                  </p>
                </Card>
              </ScrollAnimation>
            ))}
          </div>
        </Container>
      </Section>

      {/* Testimonial */}
      {study.testimonial && (
        <Section variant="gray">
          <Container>
            <ScrollAnimation>
              <div className="max-w-3xl mx-auto text-center">
                <Quote
                  size={48}
                  className="text-orange/30 mx-auto mb-6"
                />
                <blockquote className="text-xl md:text-2xl text-gray-800 font-medium italic leading-relaxed mb-6">
                  &ldquo;{study.testimonial}&rdquo;
                </blockquote>
                <p className="text-gray-500 font-medium">
                  &mdash; {study.clinicName}, {study.city}
                </p>
              </div>
            </ScrollAnimation>
          </Container>
        </Section>
      )}

      {/* CTA */}
      <Section variant="navy" className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-orange/30" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-orange/20" />
        </div>
        <Container className="relative z-10">
          <ScrollAnimation>
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Achieve{" "}
                <span className="text-orange">Similar Results?</span>
              </h2>
              <p className="text-white/70 text-lg mb-8 leading-relaxed">
                Book a free strategy call and let us show you how we can drive
                the same kind of growth for your clinic.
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
