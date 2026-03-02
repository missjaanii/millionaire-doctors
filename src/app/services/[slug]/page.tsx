import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  Sparkles,
  Video,
  Target,
  PhoneCall,
  GraduationCap,
  ArrowRight,
  Check,
  MessageCircle,
  ArrowLeft,
} from "lucide-react";
import Section from "@/components/ui/section";
import Container from "@/components/ui/container";
import Card from "@/components/ui/card";
import Button from "@/components/ui/button";
import Accordion from "@/components/ui/accordion";
import ScrollAnimation from "@/components/shared/scroll-animation";
import { services } from "@/data/services";
import { SITE_CONFIG } from "@/lib/constants";
import { getWhatsAppUrl } from "@/lib/utils";

const iconMap: Record<
  string,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  Sparkles,
  Video,
  Target,
  PhoneCall,
  GraduationCap,
};

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return {
      title: "Service Not Found | Millionaire Doctors",
    };
  }

  return {
    title: `${service.name} | Millionaire Doctors`,
    description: service.heroDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const Icon = iconMap[service.icon] || Sparkles;

  return (
    <>
      {/* Hero Section */}
      <Section variant="navy" className="pt-32 md:pt-40">
        <Container>
          <ScrollAnimation>
            <Link
              href="/services"
              className="inline-flex items-center text-white/60 hover:text-white text-sm mb-8 transition-colors"
            >
              <ArrowLeft size={16} className="mr-2" />
              Back to Services
            </Link>
            <div className="max-w-3xl">
              <div className="w-16 h-16 rounded-xl bg-orange/10 flex items-center justify-center mb-6">
                <Icon size={32} className="text-orange" />
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                {service.name}
              </h1>
              <p className="text-lg md:text-xl text-white/70 leading-relaxed mb-8">
                {service.heroDescription}
              </p>
              <Link href={SITE_CONFIG.calendlyUrl} target="_blank">
                <Button variant="primary" size="lg">
                  Book a Free Strategy Call
                  <ArrowRight size={20} className="ml-2" />
                </Button>
              </Link>
            </div>
          </ScrollAnimation>
        </Container>
      </Section>

      {/* Pain Points Section */}
      <Section variant="white">
        <Container>
          <ScrollAnimation>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Sound Familiar?
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                These are the challenges we hear from clinic owners every day.
              </p>
            </div>
          </ScrollAnimation>
          <div className="grid md:grid-cols-3 gap-6">
            {service.painPoints.map((point, index) => (
              <ScrollAnimation key={index} delay={index * 0.1}>
                <Card variant="outlined" hover={false} className="h-full">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-orange/10 flex items-center justify-center shrink-0 mt-1">
                      <span className="text-orange font-bold text-sm">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <p className="text-gray-700 leading-relaxed">{point}</p>
                  </div>
                </Card>
              </ScrollAnimation>
            ))}
          </div>
        </Container>
      </Section>

      {/* How It Works Section */}
      <Section variant="gray">
        <Container>
          <ScrollAnimation>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                How It Works
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Our proven process delivers results — every time.
              </p>
            </div>
          </ScrollAnimation>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {service.steps.map((step, index) => (
              <ScrollAnimation key={index} delay={index * 0.1}>
                <Card className="h-full text-center">
                  <div className="text-4xl font-bold text-orange/20 mb-4">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </Card>
              </ScrollAnimation>
            ))}
          </div>
        </Container>
      </Section>

      {/* Deliverables Section */}
      <Section variant="white">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollAnimation>
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  What You Get
                </h2>
                <p className="text-gray-600 text-lg mb-8">
                  Everything included when you work with us on{" "}
                  {service.name.toLowerCase()}.
                </p>
                <ul className="space-y-4">
                  {service.deliverables.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-orange/10 flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={14} className="text-orange" />
                      </div>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollAnimation>

            {/* Ideal For Card */}
            <ScrollAnimation delay={0.2}>
              <Card variant="navy" hover={false} className="h-fit">
                <h3 className="text-xl font-bold mb-6">Ideal For</h3>
                <ul className="space-y-4">
                  {service.idealFor.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-orange/20 flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={14} className="text-orange" />
                      </div>
                      <span className="text-white/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </ScrollAnimation>
          </div>
        </Container>
      </Section>

      {/* FAQ Section */}
      <Section variant="gray">
        <Container>
          <ScrollAnimation>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Got questions about {service.name.toLowerCase()}? We&apos;ve got
                answers.
              </p>
            </div>
          </ScrollAnimation>
          <ScrollAnimation delay={0.1}>
            <div className="max-w-3xl mx-auto">
              <Accordion items={service.faqs} />
            </div>
          </ScrollAnimation>
        </Container>
      </Section>

      {/* CTA Section */}
      <Section variant="navy">
        <Container>
          <ScrollAnimation>
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Get Started with {service.name}?
              </h2>
              <p className="text-white/70 text-lg mb-8">
                Book a free strategy call to discuss how {service.name.toLowerCase()}{" "}
                can transform your clinic&apos;s growth. Or reach out on WhatsApp
                for a quick chat.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href={SITE_CONFIG.calendlyUrl} target="_blank">
                  <Button variant="primary" size="lg">
                    Book a Free Strategy Call
                    <ArrowRight size={20} className="ml-2" />
                  </Button>
                </Link>
                <Link
                  href={getWhatsAppUrl(
                    SITE_CONFIG.whatsappNumber,
                    SITE_CONFIG.whatsappMessage
                  )}
                  target="_blank"
                >
                  <Button variant="whatsapp" size="lg">
                    <MessageCircle size={20} className="mr-2" />
                    WhatsApp Us
                  </Button>
                </Link>
              </div>
            </div>
          </ScrollAnimation>
        </Container>
      </Section>
    </>
  );
}
