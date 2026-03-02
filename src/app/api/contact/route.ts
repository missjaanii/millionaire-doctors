import { NextRequest, NextResponse } from "next/server";

const CITY_OPTIONS = [
  "Mumbai", "Delhi", "Bangalore", "Hyderabad", "Chennai",
  "Pune", "Ahmedabad", "Kolkata", "Jaipur", "Lucknow", "Other",
] as const;

const SERVICE_OPTIONS = [
  "AI Testimonial Ads", "Video Editing", "Ad Management",
  "Lead Calling & Booking", "Sales Training",
] as const;

const BUDGET_OPTIONS = [
  "Under Rs 50K", "Rs 50K - 1L", "Rs 1L - 3L",
  "Rs 3L - 5L", "Rs 5L+",
] as const;

function validateContactForm(data: Record<string, unknown>): { valid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!data.fullName || typeof data.fullName !== "string" || data.fullName.length < 2) {
    errors.push("Full name must be at least 2 characters");
  }
  if (!data.clinicName || typeof data.clinicName !== "string" || data.clinicName.length < 2) {
    errors.push("Clinic name must be at least 2 characters");
  }
  if (!data.city || !CITY_OPTIONS.includes(data.city as typeof CITY_OPTIONS[number])) {
    errors.push("Please select a valid city");
  }
  if (!data.phone || typeof data.phone !== "string" || !/^[0-9]{10,15}$/.test(data.phone)) {
    errors.push("Please enter a valid phone number (10-15 digits)");
  }
  if (!data.email || typeof data.email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.push("Please enter a valid email address");
  }
  if (!Array.isArray(data.servicesInterested) || data.servicesInterested.length === 0) {
    errors.push("Please select at least one service");
  } else {
    for (const service of data.servicesInterested) {
      if (!SERVICE_OPTIONS.includes(service as typeof SERVICE_OPTIONS[number])) {
        errors.push(`Invalid service: ${service}`);
      }
    }
  }
  if (data.budgetRange && !BUDGET_OPTIONS.includes(data.budgetRange as typeof BUDGET_OPTIONS[number])) {
    errors.push("Invalid budget range");
  }

  return { valid: errors.length === 0, errors };
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { valid, errors } = validateContactForm(body);

    if (!valid) {
      return NextResponse.json(
        { error: "Validation failed", details: errors },
        { status: 400 }
      );
    }

    // Log the submission (replace with actual email/CRM integration)
    console.log("=== NEW CONTACT FORM SUBMISSION ===");
    console.log("Name:", body.fullName);
    console.log("Clinic:", body.clinicName);
    console.log("City:", body.city);
    console.log("Phone: +91", body.phone);
    console.log("Email:", body.email);
    console.log("Services:", body.servicesInterested.join(", "));
    console.log("Budget:", body.budgetRange || "Not specified");
    console.log("Message:", body.message || "None");
    console.log("Submitted at:", new Date().toISOString());
    console.log("===================================");

    return NextResponse.json(
      {
        success: true,
        message: "Thank you for your enquiry! Our team will get back to you within 24 hours.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Failed to process submission" },
      { status: 500 }
    );
  }
}
