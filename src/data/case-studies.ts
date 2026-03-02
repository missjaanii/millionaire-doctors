import { CaseStudy } from "@/types";

export const caseStudies: CaseStudy[] = [
  {
    slug: "glow-aesthetics-mumbai-4x-revenue",
    clinicName: "Glow Aesthetics",
    city: "Mumbai",
    serviceUsed: ["ai-testimonial-ads", "ad-management", "lead-calling"],
    challenge:
      "Glow Aesthetics was spending Rs 50,000/month on ads with inconsistent lead quality and only 20 leads per month. Their front desk was overwhelmed and leads were going cold.",
    solution:
      "We overhauled their ad strategy with AI testimonial ads, increased their budget to Rs 2 lakh with precise targeting, and deployed our lead calling team for instant follow-up.",
    results: [
      { metric: "Monthly Leads", value: "20 → 150+" },
      { metric: "Revenue Growth", value: "4X in 6 months" },
      { metric: "Cost Per Lead", value: "Dropped 45%" },
      { metric: "Appointment Show-up Rate", value: "85%" },
    ],
    testimonial:
      "Millionaire Doctors transformed our clinic's marketing. We went from 20 leads a month to over 150 — and the quality is incredible.",
  },
  {
    slug: "skinlux-delhi-lead-recovery",
    clinicName: "SkinLux Medspa",
    city: "Delhi",
    serviceUsed: ["lead-calling", "ad-management"],
    challenge:
      "SkinLux was generating decent leads but losing 70% due to slow follow-up. Their in-house team couldn't keep up with the call volume.",
    solution:
      "We deployed our lead calling team with 5-minute response times and optimized their ad targeting to attract higher-intent leads.",
    results: [
      { metric: "Lead Response Time", value: "24hrs → 5 min" },
      { metric: "Appointment Bookings", value: "3X increase" },
      { metric: "Lead-to-Appointment Rate", value: "18% → 52%" },
      { metric: "Monthly Revenue", value: "Rs 8L → Rs 22L" },
    ],
    testimonial:
      "The lead calling team is a game-changer. Every lead gets a call within minutes, and our appointment bookings have tripled.",
  },
  {
    slug: "radiance-hyderabad-sales-transformation",
    clinicName: "Radiance Skin Clinic",
    city: "Hyderabad",
    serviceUsed: ["sales-training", "ad-management"],
    challenge:
      "Radiance had a steady flow of consultations but only 25% converted to treatments. The team felt uncomfortable discussing pricing for high-ticket procedures.",
    solution:
      "We implemented our psychology-based sales training program and restructured the patient consultation journey from inquiry to treatment.",
    results: [
      { metric: "Consultation Conversion", value: "25% → 55%" },
      { metric: "Average Treatment Value", value: "Up 35%" },
      { metric: "Patient Satisfaction", value: "4.2 → 4.8 stars" },
      { metric: "Monthly Revenue", value: "Up 120%" },
    ],
    testimonial:
      "The sales training completely changed how our team handles consultations. Patients actually thank us now.",
  },
];
