import { Metadata } from "next";
import Section from "@/components/ui/section";
import Container from "@/components/ui/container";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${SITE_CONFIG.name}. Read our terms and conditions for using our services.`,
};

export default function Terms() {
  return (
    <>
      <Section variant="navy" className="py-12 md:py-16">
        <Container>
          <h1 className="text-3xl md:text-4xl font-bold">Terms of Service</h1>
          <p className="text-white/70 mt-2">
            Last updated: March 2026
          </p>
        </Container>
      </Section>

      <Section variant="white">
        <Container>
          <div className="max-w-3xl mx-auto prose prose-gray">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              1. Services
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              {SITE_CONFIG.name} provides digital marketing, advertising
              management, lead calling, video editing, and sales training
              services for Medspas and aesthetic clinics. The specific scope of
              services will be outlined in individual service agreements.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              2. Minimum Ad Budget
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Our ad management services require a minimum monthly advertising
              budget of Rs 1,00,000 (One Lakh INR). This amount is separate
              from our management fees and is paid directly to advertising
              platforms (Meta, Google).
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              3. Results Disclaimer
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              While we strive to deliver the best possible results, we cannot
              guarantee specific outcomes. Results mentioned in case studies and
              testimonials are based on real client experiences but individual
              results may vary based on market conditions, clinic operations,
              and other factors.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              4. Medical Advertising Compliance
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              All advertising materials created by us comply with the National
              Medical Commission (NMC) guidelines for medical advertising in
              India. Clients are responsible for ensuring the accuracy of
              claims made about their treatments and services.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              5. Intellectual Property
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              All creative materials, ad copies, video content, and strategies
              developed by {SITE_CONFIG.name} during the engagement remain our
              intellectual property until the service agreement is completed
              and all payments are settled, at which point ownership transfers
              to the client.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              6. Payment Terms
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Payment terms will be specified in individual service agreements.
              Late payments may result in suspension of services. Ad spend
              budgets must be funded in advance of campaign launches.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              7. Termination
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Either party may terminate the service agreement with 30 days
              written notice. Upon termination, all outstanding payments
              become due and all campaign data and assets will be transferred
              to the client.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              8. Limitation of Liability
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              {SITE_CONFIG.name}&apos;s liability is limited to the fees paid
              for the specific service in question. We are not liable for
              indirect, consequential, or incidental damages arising from the
              use of our services.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              9. Contact
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              For questions about these terms, contact us at{" "}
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
