import type { Metadata } from "next";
import Link from "next/link";
import {
  Target,
  Eye,
  Stethoscope,
  Handshake,
  MessageCircle,
} from "lucide-react";
import Section from "@/components/ui/section";
import Container from "@/components/ui/container";
import Card from "@/components/ui/card";
import Button from "@/components/ui/button";
import ScrollAnimation from "@/components/shared/scroll-animation";
import { team } from "@/data/team";
import { SITE_CONFIG } from "@/lib/constants";
import { getWhatsAppUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Millionaire Doctors — India's leading growth agency for medspas and aesthetic clinics. Our mission, values, and the team behind your clinic's growth.",
  openGraph: {
    title: "About Millionaire Doctors",
    description:
      "Meet the team behind India's leading growth agency for medspas and aesthetic clinics.",
  },
};

const values = [
  {
    icon: Target,
    title: "Results-Driven",
    description:
      "We measure everything. Every rupee spent on ads, every lead generated, every appointment booked. If it doesn't move the needle, we don't do it.",
  },
  {
    icon: Eye,
    title: "Transparent",
    description:
      "No vanity metrics, no hidden fees, no long-term lock-ins. You see exactly where your money goes and what results it produces. Full visibility, always.",
  },
  {
    icon: Stethoscope,
    title: "Specialized",
    description:
      "We work exclusively with medspas and aesthetic clinics. This specialization means we understand your patients, your market, and the regulations you face.",
  },
  {
    icon: Handshake,
    title: "Collaborative",
    description:
      "We don't work for you — we work with you. Your clinic's growth is a partnership, and we treat it that way with regular calls, reports, and strategy sessions.",
  },
];

export default function AboutPage() {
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
                About{" "}
                <span className="text-orange">Millionaire Doctors</span>
              </h1>
              <p className="text-white/70 text-lg md:text-xl leading-relaxed">
                India&apos;s leading growth agency built exclusively for medspas
                and aesthetic clinics. We combine marketing expertise with deep
                industry knowledge to help you grow.
              </p>
            </div>
          </ScrollAnimation>
        </Container>
      </Section>

      {/* Mission */}
      <Section variant="white">
        <Container>
          <div className="max-w-3xl mx-auto">
            <ScrollAnimation>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-center">
                Our Mission
              </h2>
            </ScrollAnimation>
            <ScrollAnimation delay={0.1}>
              <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
                <p>
                  India&apos;s aesthetic and medspa industry is booming &mdash;
                  but most clinic owners are incredible at medicine, not
                  marketing. They pour their energy into delivering excellent
                  treatments, yet struggle to consistently attract and convert
                  new patients.
                </p>
                <p>
                  That&apos;s exactly why Millionaire Doctors was founded. We
                  saw a gap between clinical excellence and business growth, and
                  we built an agency to bridge it. Our mission is simple:{" "}
                  <span className="text-navy font-semibold">
                    help every medspa and aesthetic clinic in India unlock its
                    full revenue potential
                  </span>{" "}
                  &mdash; without compromising on patient care or resorting to
                  gimmicky marketing.
                </p>
                <p>
                  We do this by combining AI-powered advertising, professional
                  video content, dedicated lead management, and psychology-based
                  sales training into one cohesive growth system. The result?
                  Clinics that don&apos;t just survive &mdash; they thrive.
                </p>
              </div>
            </ScrollAnimation>
          </div>
        </Container>
      </Section>

      {/* Values */}
      <Section variant="gray">
        <Container>
          <ScrollAnimation>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                What We Stand For
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Our values guide every decision we make and every campaign we
                run.
              </p>
            </div>
          </ScrollAnimation>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <ScrollAnimation key={value.title} delay={index * 0.1}>
                <Card className="h-full text-center">
                  <div className="w-14 h-14 bg-orange/10 rounded-xl flex items-center justify-center mx-auto mb-5">
                    <value.icon size={28} className="text-orange" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </Card>
              </ScrollAnimation>
            ))}
          </div>
        </Container>
      </Section>

      {/* Team */}
      <Section variant="white">
        <Container>
          <ScrollAnimation>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Meet the Team
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                A dedicated team of marketing specialists who live and breathe
                medspa growth.
              </p>
            </div>
          </ScrollAnimation>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, index) => (
              <ScrollAnimation key={member.name} delay={index * 0.1}>
                <Card className="h-full text-center">
                  <div className="w-20 h-20 bg-navy/10 rounded-full flex items-center justify-center mx-auto mb-5">
                    <span className="text-2xl font-bold text-navy">
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-orange text-sm font-medium mb-4">
                    {member.role}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </Card>
              </ScrollAnimation>
            ))}
          </div>
        </Container>
      </Section>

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
                Ready to{" "}
                <span className="text-orange">Partner With Us?</span>
              </h2>
              <p className="text-white/70 text-lg mb-8 leading-relaxed">
                Let&apos;s talk about your clinic&apos;s growth. Book a free
                strategy call and discover how we can help you attract more
                patients and grow your revenue.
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
