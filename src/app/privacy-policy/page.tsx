import { Metadata } from "next";
import Section from "@/components/ui/section";
import Container from "@/components/ui/container";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_CONFIG.name}. Learn how we collect, use, and protect your personal information.`,
};

export default function PrivacyPolicy() {
  return (
    <>
      <Section variant="navy" className="py-12 md:py-16">
        <Container>
          <h1 className="text-3xl md:text-4xl font-bold">Privacy Policy</h1>
          <p className="text-white/70 mt-2">
            Last updated: March 2026
          </p>
        </Container>
      </Section>

      <Section variant="white">
        <Container>
          <div className="max-w-3xl mx-auto prose prose-gray">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              1. Information We Collect
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              When you interact with {SITE_CONFIG.name}, we may collect the
              following information:
            </p>
            <ul className="list-disc pl-6 text-gray-600 mb-6 space-y-2">
              <li>
                <strong>Personal Information:</strong> Name, email address,
                phone number, clinic name, and city when you fill out our
                contact forms or book a strategy call.
              </li>
              <li>
                <strong>Usage Data:</strong> Information about how you interact
                with our website, including pages visited, time spent, and
                referral sources.
              </li>
              <li>
                <strong>Communication Data:</strong> Records of communications
                with us via email, phone, or WhatsApp.
              </li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              2. How We Use Your Information
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              We use collected information to:
            </p>
            <ul className="list-disc pl-6 text-gray-600 mb-6 space-y-2">
              <li>Respond to your inquiries and provide our services</li>
              <li>Schedule and conduct strategy calls</li>
              <li>Send relevant marketing communications (with your consent)</li>
              <li>Improve our website and services</li>
              <li>Comply with legal obligations</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              3. Data Sharing
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              We do not sell your personal information. We may share data with
              trusted service providers (analytics platforms, email services,
              CRM tools) that help us operate our business. All third parties
              are bound by data protection agreements.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              4. Cookies and Analytics
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              We use cookies and analytics tools (Google Analytics, Meta Pixel)
              to understand website usage patterns and improve our services. You
              can control cookie preferences through your browser settings.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              5. Data Security
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              We implement appropriate technical and organizational measures to
              protect your personal information against unauthorized access,
              alteration, disclosure, or destruction.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              6. Your Rights
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Under applicable Indian data protection laws, you have the right
              to:
            </p>
            <ul className="list-disc pl-6 text-gray-600 mb-6 space-y-2">
              <li>Access your personal data</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Withdraw consent for marketing communications</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              7. Contact Us
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              For privacy-related inquiries, contact us at{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-orange hover:underline"
              >
                {SITE_CONFIG.email}
              </a>
              .
            </p>
          </div>
        </Container>
      </Section>
    </>
  );
}
