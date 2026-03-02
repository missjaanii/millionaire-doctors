"use client";

import Link from "next/link";
import {
  Sparkles,
  Video,
  Target,
  PhoneCall,
  GraduationCap,
  ArrowRight,
} from "lucide-react";
import Section from "@/components/ui/section";
import Container from "@/components/ui/container";
import Card from "@/components/ui/card";
import ScrollAnimation from "@/components/shared/scroll-animation";
import { services } from "@/data/services";

const iconMap: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  Sparkles,
  Video,
  Target,
  PhoneCall,
  GraduationCap,
};

export default function ServicesOverview() {
  return (
    <Section variant="navy">
      <Container>
        <ScrollAnimation>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Growth System for Aesthetic Clinics
            </h2>
            <p className="text-white/70 text-lg max-w-2xl mx-auto">
              A complete, end-to-end system — not just another marketing agency.
              Every piece works together to maximize your revenue.
            </p>
          </div>
        </ScrollAnimation>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] || Sparkles;
            return (
              <ScrollAnimation key={service.slug} delay={index * 0.1}>
                <Link href={`/services/${service.slug}`}>
                  <Card
                    variant="navy"
                    className="border border-white/10 hover:border-orange/50 h-full group"
                  >
                    <div className="mb-4">
                      <div className="w-12 h-12 rounded-lg bg-orange/10 flex items-center justify-center mb-4">
                        <Icon size={24} className="text-orange" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">
                        {service.name}
                      </h3>
                      <p className="text-white/60 text-sm leading-relaxed">
                        {service.shortDescription}
                      </p>
                    </div>
                    <div className="flex items-center text-orange text-sm font-medium group-hover:gap-2 transition-all">
                      Learn More <ArrowRight size={16} className="ml-1" />
                    </div>
                  </Card>
                </Link>
              </ScrollAnimation>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
