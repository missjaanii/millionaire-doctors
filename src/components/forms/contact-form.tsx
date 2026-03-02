"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send, CheckCircle, Loader2 } from "lucide-react";
import Button from "@/components/ui/button";
import { cn } from "@/lib/utils";

const CITY_OPTIONS = [
  "Mumbai",
  "Delhi",
  "Bangalore",
  "Hyderabad",
  "Chennai",
  "Pune",
  "Ahmedabad",
  "Kolkata",
  "Jaipur",
  "Lucknow",
  "Other",
] as const;

const SERVICE_OPTIONS = [
  "AI Testimonial Ads",
  "Video Editing",
  "Ad Management",
  "Lead Calling & Booking",
  "Sales Training",
] as const;

const BUDGET_OPTIONS = [
  "Under Rs 50K",
  "Rs 50K - 1L",
  "Rs 1L - 3L",
  "Rs 3L - 5L",
  "Rs 5L+",
] as const;

const contactFormSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  clinicName: z.string().min(2, "Clinic name must be at least 2 characters"),
  city: z.enum(CITY_OPTIONS, { message: "Please select a city" }),
  phone: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .regex(/^[0-9]{10,15}$/, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email address"),
  servicesInterested: z
    .array(z.enum(SERVICE_OPTIONS))
    .min(1, "Please select at least one service"),
  budgetRange: z.enum(BUDGET_OPTIONS).optional(),
  message: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactFormSchema>;

export default function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      clinicName: "",
      phone: "",
      email: "",
      servicesInterested: [],
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setSubmitError(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Something went wrong");
      }

      setIsSubmitted(true);
      reset();
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Failed to submit form"
      );
    }
  };

  if (isSubmitted) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={32} className="text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-3">
          Thank You for Reaching Out!
        </h3>
        <p className="text-gray-600 max-w-md mx-auto">
          We&apos;ve received your enquiry and our team will get back to you
          within 24 hours. Keep an eye on your inbox!
        </p>
        <button
          onClick={() => setIsSubmitted(false)}
          className="mt-6 text-orange font-semibold underline underline-offset-4 hover:text-orange-dark transition-colors"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Full Name */}
      <div>
        <label
          htmlFor="fullName"
          className="block text-sm font-medium text-gray-700 mb-1.5"
        >
          Full Name <span className="text-red-500">*</span>
        </label>
        <input
          id="fullName"
          type="text"
          placeholder="Dr. Priya Sharma"
          {...register("fullName")}
          className={cn(
            "w-full px-4 py-3 rounded-lg border bg-white text-gray-900 placeholder-gray-400 transition-all duration-200",
            "focus:outline-none focus:ring-2 focus:ring-navy/50 focus:border-navy",
            errors.fullName ? "border-red-400" : "border-gray-300"
          )}
        />
        {errors.fullName && (
          <p className="mt-1.5 text-sm text-red-500">
            {errors.fullName.message}
          </p>
        )}
      </div>

      {/* Clinic Name */}
      <div>
        <label
          htmlFor="clinicName"
          className="block text-sm font-medium text-gray-700 mb-1.5"
        >
          Clinic Name <span className="text-red-500">*</span>
        </label>
        <input
          id="clinicName"
          type="text"
          placeholder="Glow Aesthetics Clinic"
          {...register("clinicName")}
          className={cn(
            "w-full px-4 py-3 rounded-lg border bg-white text-gray-900 placeholder-gray-400 transition-all duration-200",
            "focus:outline-none focus:ring-2 focus:ring-navy/50 focus:border-navy",
            errors.clinicName ? "border-red-400" : "border-gray-300"
          )}
        />
        {errors.clinicName && (
          <p className="mt-1.5 text-sm text-red-500">
            {errors.clinicName.message}
          </p>
        )}
      </div>

      {/* City */}
      <div>
        <label
          htmlFor="city"
          className="block text-sm font-medium text-gray-700 mb-1.5"
        >
          City <span className="text-red-500">*</span>
        </label>
        <select
          id="city"
          {...register("city")}
          className={cn(
            "w-full px-4 py-3 rounded-lg border bg-white text-gray-900 transition-all duration-200",
            "focus:outline-none focus:ring-2 focus:ring-navy/50 focus:border-navy",
            errors.city ? "border-red-400" : "border-gray-300"
          )}
        >
          <option value="">Select your city</option>
          {CITY_OPTIONS.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
        {errors.city && (
          <p className="mt-1.5 text-sm text-red-500">{errors.city.message}</p>
        )}
      </div>

      {/* Phone */}
      <div>
        <label
          htmlFor="phone"
          className="block text-sm font-medium text-gray-700 mb-1.5"
        >
          Phone Number <span className="text-red-500">*</span>
        </label>
        <div className="flex">
          <span className="inline-flex items-center px-4 rounded-l-lg border border-r-0 border-gray-300 bg-gray-50 text-gray-600 text-sm font-medium">
            +91
          </span>
          <input
            id="phone"
            type="text"
            placeholder="9876543210"
            {...register("phone")}
            className={cn(
              "flex-1 px-4 py-3 rounded-r-lg border bg-white text-gray-900 placeholder-gray-400 transition-all duration-200",
              "focus:outline-none focus:ring-2 focus:ring-navy/50 focus:border-navy",
              errors.phone ? "border-red-400" : "border-gray-300"
            )}
          />
        </div>
        {errors.phone && (
          <p className="mt-1.5 text-sm text-red-500">{errors.phone.message}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-gray-700 mb-1.5"
        >
          Email Address <span className="text-red-500">*</span>
        </label>
        <input
          id="email"
          type="email"
          placeholder="priya@glowclinic.com"
          {...register("email")}
          className={cn(
            "w-full px-4 py-3 rounded-lg border bg-white text-gray-900 placeholder-gray-400 transition-all duration-200",
            "focus:outline-none focus:ring-2 focus:ring-navy/50 focus:border-navy",
            errors.email ? "border-red-400" : "border-gray-300"
          )}
        />
        {errors.email && (
          <p className="mt-1.5 text-sm text-red-500">{errors.email.message}</p>
        )}
      </div>

      {/* Services Interested */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Services Interested In <span className="text-red-500">*</span>
        </label>
        <div className="space-y-3">
          {SERVICE_OPTIONS.map((service) => (
            <label
              key={service}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <input
                type="checkbox"
                value={service}
                {...register("servicesInterested")}
                className="w-4.5 h-4.5 rounded border-gray-300 text-navy focus:ring-navy/50 cursor-pointer"
              />
              <span className="text-gray-700 text-sm group-hover:text-gray-900 transition-colors">
                {service}
              </span>
            </label>
          ))}
        </div>
        {errors.servicesInterested && (
          <p className="mt-1.5 text-sm text-red-500">
            {errors.servicesInterested.message}
          </p>
        )}
      </div>

      {/* Budget Range */}
      <div>
        <label
          htmlFor="budgetRange"
          className="block text-sm font-medium text-gray-700 mb-1.5"
        >
          Monthly Budget Range{" "}
          <span className="text-gray-400 font-normal">(optional)</span>
        </label>
        <select
          id="budgetRange"
          {...register("budgetRange")}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-900 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-navy/50 focus:border-navy"
        >
          <option value="">Select your budget range</option>
          {BUDGET_OPTIONS.map((budget) => (
            <option key={budget} value={budget}>
              {budget}
            </option>
          ))}
        </select>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-gray-700 mb-1.5"
        >
          Additional Message{" "}
          <span className="text-gray-400 font-normal">(optional)</span>
        </label>
        <textarea
          id="message"
          rows={4}
          placeholder="Tell us about your clinic and what growth goals you have..."
          {...register("message")}
          className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-900 placeholder-gray-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-navy/50 focus:border-navy resize-none"
        />
      </div>

      {/* Submit Error */}
      {submitError && (
        <div className="p-4 rounded-lg bg-red-50 border border-red-200">
          <p className="text-sm text-red-600">{submitError}</p>
        </div>
      )}

      {/* Submit Button */}
      <Button
        type="submit"
        variant="primary"
        size="lg"
        className="w-full"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <>
            <Loader2 size={20} className="mr-2 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <Send size={20} className="mr-2" />
            Send Enquiry
          </>
        )}
      </Button>
    </form>
  );
}
