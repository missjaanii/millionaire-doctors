"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Section from "@/components/ui/section";
import Container from "@/components/ui/container";
import Card from "@/components/ui/card";
import Button from "@/components/ui/button";
import ScrollAnimation from "@/components/shared/scroll-animation";
import { caseStudies } from "@/data/case-studies";

export default function ResultsShowcase() {
  return (
    <Section variant="white">
      <Container>
        <ScrollAnimation>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Real Results. Real Clinics. Real Revenue.
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Don&apos;t take our word for it — see the numbers our clients are
              achieving.
            </p>
          </div>
        </ScrollAnimation>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {caseStudies.map((study, index) => (
            <ScrollAnimation key={study.slug} delay={index * 0.1}>
              <Link href={`/results/${study.slug}`}>
                <Card className="h-full group">
                  <div className="mb-4">
                    <span className="text-xs font-medium text-orange uppercase tracking-wide">
                      {study.city}
                    </span>
                    <h3 className="text-xl font-semibold text-gray-900 mt-1">
                      {study.clinicName}
                    </h3>
                  </div>

                  <div className="space-y-3 mb-6">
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

                  {study.testimonial && (
                    <p className="text-sm text-gray-500 italic mb-4 line-clamp-2">
                      &ldquo;{study.testimonial}&rdquo;
                    </p>
                  )}

                  <div className="flex items-center text-orange text-sm font-medium group-hover:gap-2 transition-all">
                    Read Full Case Study{" "}
                    <ArrowRight size={16} className="ml-1" />
                  </div>
                </Card>
              </Link>
            </ScrollAnimation>
          ))}
        </div>

        <div className="text-center">
          <Link href="/results">
            <Button>View All Results</Button>
          </Link>
        </div>
      </Container>
    </Section>
  );
}
