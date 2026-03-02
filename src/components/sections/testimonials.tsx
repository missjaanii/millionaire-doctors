"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import Section from "@/components/ui/section";
import Container from "@/components/ui/container";
import Card from "@/components/ui/card";
import ScrollAnimation from "@/components/shared/scroll-animation";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () =>
    setActiveIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () =>
    setActiveIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1));

  return (
    <Section variant="white">
      <Container>
        <ScrollAnimation>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Clinic Owners Say About Us
            </h2>
            <p className="text-gray-600 text-lg">
              Hear from the doctors and clinic owners we&apos;ve helped grow.
            </p>
          </div>
        </ScrollAnimation>

        {/* Desktop: show 3 cards */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 mb-8">
          {testimonials.slice(0, 3).map((t, i) => (
            <ScrollAnimation key={i} delay={i * 0.1}>
              <Card className="h-full">
                <Quote className="text-orange/30 mb-4" size={32} />
                <p className="text-gray-700 italic leading-relaxed mb-6 text-sm">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star
                      key={j}
                      size={16}
                      className="text-orange fill-orange"
                    />
                  ))}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{t.name}</div>
                  <div className="text-sm text-gray-500">
                    {t.title}, {t.clinic}
                  </div>
                  <div className="text-xs text-gray-400">{t.city}</div>
                </div>
              </Card>
            </ScrollAnimation>
          ))}
        </div>

        {/* Mobile: carousel */}
        <div className="md:hidden">
          <Card className="mb-6">
            <Quote className="text-orange/30 mb-4" size={32} />
            <p className="text-gray-700 italic leading-relaxed mb-6">
              &ldquo;{testimonials[activeIndex].quote}&rdquo;
            </p>
            <div className="flex items-center gap-1 mb-3">
              {Array.from({ length: testimonials[activeIndex].rating }).map(
                (_, j) => (
                  <Star
                    key={j}
                    size={16}
                    className="text-orange fill-orange"
                  />
                )
              )}
            </div>
            <div>
              <div className="font-semibold text-gray-900">
                {testimonials[activeIndex].name}
              </div>
              <div className="text-sm text-gray-500">
                {testimonials[activeIndex].title},{" "}
                {testimonials[activeIndex].clinic}
              </div>
              <div className="text-xs text-gray-400">
                {testimonials[activeIndex].city}
              </div>
            </div>
          </Card>

          <div className="flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    i === activeIndex ? "bg-orange" : "bg-gray-300"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
