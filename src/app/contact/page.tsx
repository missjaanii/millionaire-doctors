import Link from "next/link";
import {
  Mail,
  Phone,
  MessageCircle,
  Calendar,
  MapPin,
  Clock,
} from "lucide-react";
import Section from "@/components/ui/section";
import Container from "@/components/ui/container";
import Card from "@/components/ui/card";
import Button from "@/components/ui/button";
import ScrollAnimation from "@/components/shared/scroll-animation";
import ContactForm from "@/components/forms/contact-form";
import { SITE_CONFIG } from "@/lib/constants";
import { getWhatsAppUrl } from "@/lib/utils";

export const metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Millionaire Doctors. Let's discuss how we can help grow your medspa or aesthetic clinic's revenue with our proven marketing system.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero Section */}
      <Section variant="navy" className="pt-32 md:pt-40 pb-16 md:pb-20">
        <Container>
          <ScrollAnimation>
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Let&apos;s Grow Your Clinic Together
              </h1>
              <p className="text-lg md:text-xl text-white/70 leading-relaxed">
                Ready to 3X your clinic revenue? Fill out the form below or
                reach out directly. Our team typically responds within 24 hours.
              </p>
            </div>
          </ScrollAnimation>
        </Container>
      </Section>

      {/* Contact Form + Details Section */}
      <Section variant="gray">
        <Container>
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Left Side: Contact Form */}
            <div className="lg:col-span-3">
              <ScrollAnimation>
                <Card variant="default" hover={false} className="p-8 md:p-10">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    Send Us an Enquiry
                  </h2>
                  <p className="text-gray-600 mb-8">
                    Tell us about your clinic and goals. We&apos;ll craft a
                    custom growth plan for you.
                  </p>
                  <ContactForm />
                </Card>
              </ScrollAnimation>
            </div>

            {/* Right Side: Contact Details */}
            <div className="lg:col-span-2 space-y-8">
              <ScrollAnimation delay={0.1}>
                <Card variant="default" hover={false}>
                  <h3 className="text-lg font-bold text-gray-900 mb-6">
                    Get in Touch Directly
                  </h3>

                  <div className="space-y-5">
                    {/* Email */}
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="flex items-start gap-4 group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-navy/10 flex items-center justify-center shrink-0">
                        <Mail size={20} className="text-navy" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Email</p>
                        <p className="text-gray-900 font-medium group-hover:text-orange transition-colors">
                          {SITE_CONFIG.email}
                        </p>
                      </div>
                    </a>

                    {/* Phone */}
                    <a
                      href={`tel:${SITE_CONFIG.phone}`}
                      className="flex items-start gap-4 group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-navy/10 flex items-center justify-center shrink-0">
                        <Phone size={20} className="text-navy" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Phone</p>
                        <p className="text-gray-900 font-medium group-hover:text-orange transition-colors">
                          {SITE_CONFIG.phone}
                        </p>
                      </div>
                    </a>

                    {/* WhatsApp */}
                    <Link
                      href={getWhatsAppUrl(
                        SITE_CONFIG.whatsappNumber,
                        SITE_CONFIG.whatsappMessage
                      )}
                      target="_blank"
                      className="flex items-start gap-4 group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-whatsapp/10 flex items-center justify-center shrink-0">
                        <MessageCircle size={20} className="text-whatsapp" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">WhatsApp</p>
                        <p className="text-gray-900 font-medium group-hover:text-whatsapp transition-colors">
                          Chat with us instantly
                        </p>
                      </div>
                    </Link>

                    {/* Location */}
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-navy/10 flex items-center justify-center shrink-0">
                        <MapPin size={20} className="text-navy" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Location</p>
                        <p className="text-gray-900 font-medium">
                          Mumbai, India
                        </p>
                        <p className="text-sm text-gray-500">
                          Serving clinics across India
                        </p>
                      </div>
                    </div>

                    {/* Response Time */}
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-navy/10 flex items-center justify-center shrink-0">
                        <Clock size={20} className="text-navy" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Response Time</p>
                        <p className="text-gray-900 font-medium">
                          Within 24 hours
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              </ScrollAnimation>

              {/* Book Directly Card */}
              <ScrollAnimation delay={0.2}>
                <Card variant="navy" hover={false}>
                  <div className="flex items-center gap-3 mb-4">
                    <Calendar size={24} className="text-orange" />
                    <h3 className="text-lg font-bold">Or Book Directly</h3>
                  </div>
                  <p className="text-white/70 text-sm mb-6">
                    Skip the form and book a free strategy call directly on our
                    calendar. Pick a time that works for you.
                  </p>
                  <Link href={SITE_CONFIG.calendlyUrl} target="_blank">
                    <Button variant="primary" size="md" className="w-full">
                      Book a Free Strategy Call
                    </Button>
                  </Link>
                </Card>
              </ScrollAnimation>

              {/* WhatsApp CTA */}
              <ScrollAnimation delay={0.3}>
                <Link
                  href={getWhatsAppUrl(
                    SITE_CONFIG.whatsappNumber,
                    SITE_CONFIG.whatsappMessage
                  )}
                  target="_blank"
                >
                  <Button variant="whatsapp" size="lg" className="w-full">
                    <MessageCircle size={20} className="mr-2" />
                    WhatsApp Us Now
                  </Button>
                </Link>
              </ScrollAnimation>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
