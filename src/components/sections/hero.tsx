"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Button from "@/components/ui/button";
import Container from "@/components/ui/container";
import AnimatedCounter from "@/components/shared/animated-counter";

const stats = [
  { target: 50, suffix: "+", label: "Clinics Served" },
  { target: 10, prefix: "Rs ", suffix: "Cr+", label: "Revenue Generated" },
  { target: 8, suffix: "X", label: "Average ROI" },
];

export default function Hero() {
  return (
    <section className="relative bg-navy text-white min-h-[90vh] flex items-center overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }} />
      </div>

      <Container className="relative z-10 py-20 md:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block bg-orange/10 border border-orange/30 rounded-full px-4 py-1.5 mb-6">
              <span className="text-orange text-sm font-medium">
                India&apos;s #1 Medspa Growth Agency
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight mb-6">
              We Help Medspas & Aesthetic Clinics{" "}
              <span className="text-orange">3X Their Revenue</span>
            </h1>

            <p className="text-lg md:text-xl text-white/70 leading-relaxed mb-8 max-w-lg">
              AI-powered ads. Dedicated lead calling. Psychology-based sales
              training. Everything your clinic needs to grow — in one system.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link href="/contact">
                <Button size="lg">Book a Free Strategy Call</Button>
              </Link>
              <Link href="/results">
                <Button variant="secondary" size="lg">
                  See Our Results
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl md:text-3xl font-bold text-orange">
                    <AnimatedCounter
                      target={stat.target}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                    />
                  </div>
                  <div className="text-sm text-white/50 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:flex items-center justify-center"
          >
            <div className="relative w-full max-w-md aspect-square">
              {/* Decorative circles */}
              <div className="absolute inset-0 rounded-full border-2 border-orange/20 animate-pulse" />
              <div className="absolute inset-8 rounded-full border-2 border-orange/15" />
              <div className="absolute inset-16 rounded-full bg-orange/10 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl font-bold text-orange">3X</div>
                  <div className="text-white/70 mt-2">Revenue Growth</div>
                  <div className="text-white/50 text-sm mt-1">
                    Average across our clients
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
