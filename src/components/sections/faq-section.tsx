"use client";

import Section from "@/components/ui/section";
import Container from "@/components/ui/container";
import Accordion from "@/components/ui/accordion";
import ScrollAnimation from "@/components/shared/scroll-animation";
import { homepageFaqs } from "@/data/faqs";

export default function FaqSection() {
  return (
    <Section variant="gray">
      <Container>
        <ScrollAnimation>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Everything you need to know before getting started.
            </p>
          </div>
        </ScrollAnimation>

        <ScrollAnimation>
          <div className="max-w-3xl mx-auto">
            <Accordion items={homepageFaqs} />
          </div>
        </ScrollAnimation>
      </Container>
    </Section>
  );
}
