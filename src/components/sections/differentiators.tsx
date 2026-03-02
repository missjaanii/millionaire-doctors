"use client";

import {
  Cpu,
  Layers,
  IndianRupee,
  Headphones,
  Brain,
  Handshake,
} from "lucide-react";
import Section from "@/components/ui/section";
import Container from "@/components/ui/container";
import ScrollAnimation from "@/components/shared/scroll-animation";

const differentiators = [
  {
    icon: Cpu,
    title: "AI-Powered Ads",
    description:
      "India's first agency using AI to create and optimize testimonial ads specifically for Medspas.",
  },
  {
    icon: Layers,
    title: "End-to-End System",
    description:
      "From ad creation to appointment booking — one integrated system, not piecemeal services.",
  },
  {
    icon: IndianRupee,
    title: "Serious Clinics Only",
    description:
      "Minimum Rs 1 lakh ad budget ensures we work with clinics ready to invest in real growth.",
  },
  {
    icon: Headphones,
    title: "Dedicated Lead Calling",
    description:
      "Your own calling team that contacts every lead within 5 minutes — no lead goes cold.",
  },
  {
    icon: Brain,
    title: "Sales Psychology Training",
    description:
      "We train your team to convert consultations using psychology — not pressure tactics.",
  },
  {
    icon: Handshake,
    title: "Results Partnership",
    description:
      "We succeed when you succeed. Our growth plans are built around your revenue goals.",
  },
];

export default function Differentiators() {
  return (
    <Section variant="white">
      <Container>
        <ScrollAnimation>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Clinics Choose Millionaire Doctors
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              We&apos;re not a generic marketing agency. We&apos;re a
              specialized growth partner built for the aesthetics industry.
            </p>
          </div>
        </ScrollAnimation>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {differentiators.map((item, index) => (
            <ScrollAnimation key={index} delay={index * 0.1}>
              <div className="flex gap-4">
                <div className="shrink-0">
                  <div className="w-12 h-12 rounded-lg bg-orange/10 flex items-center justify-center">
                    <item.icon className="text-orange" size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-900 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            </ScrollAnimation>
          ))}
        </div>
      </Container>
    </Section>
  );
}
