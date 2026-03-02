import Link from "next/link";
import {
  Sparkles,
  Video,
  Target,
  PhoneCall,
  GraduationCap,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import Section from "@/components/ui/section";
import Container from "@/components/ui/container";
import Card from "@/components/ui/card";
import Button from "@/components/ui/button";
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

export const metadata = {
  title: "Our Services | Millionaire Doctors",
  description:
    "Explore our complete growth system for medspas and aesthetic clinics — AI testimonial ads, video editing, ad management, lead calling, and sales training.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <Section variant="navy" className="pt-32 md:pt-40">
        <Container>
          <ScrollAnimation>
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Our Services
              </h1>
              <p className="text-lg md:text-xl text-white/70 leading-relaxed">
                A complete, end-to-end growth system designed exclusively for
                medspas and aesthetic clinics. Every service works together to
                fill your calendar and maximize your revenue.
              </p>
            </div>
          </ScrollAnimation>
        </Container>
      </Section>

      {/* Services Grid */}
      <Section variant="gray">
        <Container>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = iconMap[service.icon] || Sparkles;
              return (
                <ScrollAnimation key={service.slug} delay={index * 0.1}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="block h-full"
                  >
                    <Card className="h-full group flex flex-col">
                      <div className="flex-1">
                        <div className="w-14 h-14 rounded-xl bg-orange/10 flex items-center justify-center mb-5">
                          <Icon size={28} className="text-orange" />
                        </div>
                        <h2 className="text-xl font-bold mb-3 group-hover:text-orange transition-colors">
                          {service.name}
                        </h2>
                        <p className="text-gray-600 text-sm leading-relaxed">
                          {service.shortDescription}
                        </p>
                      </div>
                      <div className="flex items-center text-orange text-sm font-semibold mt-6 group-hover:gap-2 transition-all">
                        Learn More{" "}
                        <ArrowRight size={16} className="ml-1" />
                      </div>
                    </Card>
                  </Link>
                </ScrollAnimation>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Final CTA Section */}
      <Section variant="navy">
        <Container>
          <ScrollAnimation>
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Not Sure Which Service Is Right for You?
              </h2>
              <p className="text-white/70 text-lg mb-8">
                Book a free strategy call and we&apos;ll analyze your clinic&apos;s
                growth potential. No pressure, no obligations.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href={SITE_CONFIG.calendlyUrl} target="_blank">
                  <Button variant="primary" size="lg">
                    Book a Free Strategy Call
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
