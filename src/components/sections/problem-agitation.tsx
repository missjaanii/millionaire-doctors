"use client";

import { AlertTriangle, TrendingDown, UserX, ShieldAlert } from "lucide-react";
import Section from "@/components/ui/section";
import Container from "@/components/ui/container";
import Card from "@/components/ui/card";
import ScrollAnimation from "@/components/shared/scroll-animation";

const painPoints = [
  {
    icon: TrendingDown,
    title: "Spending on ads but not getting quality leads?",
    description:
      "You're pouring money into Facebook and Google ads, but the leads are cold, unqualified, or just price shoppers.",
  },
  {
    icon: UserX,
    title: "Leads are coming but not converting to appointments?",
    description:
      "Your phone rings, but by the time you call back, they've already booked with a competitor.",
  },
  {
    icon: AlertTriangle,
    title: "Your team struggles to close high-ticket treatments?",
    description:
      "Patients come for consultations but leave without booking. Your team feels uncomfortable discussing pricing.",
  },
  {
    icon: ShieldAlert,
    title: "Competitors are growing faster with better marketing?",
    description:
      "You see other clinics in your city exploding on social media while your growth has plateaued.",
  },
];

export default function ProblemAgitation() {
  return (
    <Section variant="gray">
      <Container>
        <ScrollAnimation>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Is Your Clinic Facing These Challenges?
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              You&apos;re not alone. Most aesthetic clinics in India face these
              exact challenges.
            </p>
          </div>
        </ScrollAnimation>

        <div className="grid md:grid-cols-2 gap-6">
          {painPoints.map((point, index) => (
            <ScrollAnimation key={index} delay={index * 0.1}>
              <Card variant="outlined" hover>
                <div className="flex gap-4">
                  <div className="shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-red-50 flex items-center justify-center">
                      <point.icon className="text-red-500" size={24} />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900 mb-2">
                      {point.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>
              </Card>
            </ScrollAnimation>
          ))}
        </div>
      </Container>
    </Section>
  );
}
