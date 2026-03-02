"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import Section from "@/components/ui/section";
import Container from "@/components/ui/container";
import Button from "@/components/ui/button";
import ScrollAnimation from "@/components/shared/scroll-animation";
import { SITE_CONFIG } from "@/lib/constants";
import { getWhatsAppUrl } from "@/lib/utils";

export default function FinalCTA() {
  return (
    <Section variant="navy" className="relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-orange/30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-orange/20" />
      </div>

      <Container className="relative z-10">
        <ScrollAnimation>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Ready to{" "}
              <span className="text-orange">3X Your Clinic&apos;s Revenue?</span>
            </h2>
            <p className="text-white/70 text-lg mb-8 leading-relaxed">
              Book a free 30-minute strategy call. We&apos;ll analyze your clinic
              and show you exactly how to grow. No obligations. No pushy sales.
              Just a clear growth plan.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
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

            <p className="text-white/40 text-sm">
              No credit card required. No long-term contracts. Cancel anytime.
            </p>
          </div>
        </ScrollAnimation>
      </Container>
    </Section>
  );
}
