"use client";

import { Phone, FileText, Rocket, TrendingUp } from "lucide-react";
import Section from "@/components/ui/section";
import Container from "@/components/ui/container";
import ScrollAnimation from "@/components/shared/scroll-animation";

const steps = [
  {
    icon: Phone,
    number: "01",
    title: "Discovery Call",
    description:
      "We analyze your clinic, market, competition, and growth potential in a free 30-minute strategy call.",
  },
  {
    icon: FileText,
    number: "02",
    title: "Custom Strategy",
    description:
      "We build a tailored growth plan covering ads, content, lead management, and sales optimization.",
  },
  {
    icon: Rocket,
    number: "03",
    title: "Launch & Optimize",
    description:
      "We execute the strategy — running ads, creating content, calling leads, and training your team.",
  },
  {
    icon: TrendingUp,
    number: "04",
    title: "Scale Revenue",
    description:
      "We analyze results, optimize what works, cut what doesn't, and scale your revenue month after month.",
  },
];

export default function HowItWorks() {
  return (
    <Section variant="gray">
      <Container>
        <ScrollAnimation>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How We Grow Your Clinic in 4 Steps
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              A clear, structured process — no guesswork, no wasted budget.
            </p>
          </div>
        </ScrollAnimation>

        <div className="relative">
          {/* Connecting line — desktop only */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-gray-200" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <ScrollAnimation key={index} delay={index * 0.15}>
                <div className="text-center relative">
                  {/* Number circle */}
                  <div className="relative z-10 w-16 h-16 rounded-full bg-orange text-white flex items-center justify-center mx-auto mb-6 text-lg font-bold shadow-lg shadow-orange/25">
                    {step.number}
                  </div>

                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </ScrollAnimation>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
