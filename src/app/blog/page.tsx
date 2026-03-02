import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Section from "@/components/ui/section";
import Container from "@/components/ui/container";
import Card from "@/components/ui/card";
import ScrollAnimation from "@/components/shared/scroll-animation";

export const metadata = {
  title: "Blog",
  description:
    "Insights, strategies, and tips to grow your medspa or aesthetic clinic. Learn about ad strategy, medspa marketing, sales training, and more.",
};

interface BlogPost {
  title: string;
  excerpt: string;
  category: string;
  date: string;
  slug: string;
}

const blogPosts: BlogPost[] = [
  {
    title: "5 AI-Powered Ad Strategies That Are Filling Medspa Calendars in 2025",
    excerpt:
      "Discover how leading aesthetic clinics in India are using AI-generated testimonial ads to attract high-value patients and fill their calendars weeks in advance.",
    category: "Ad Strategy",
    date: "Feb 15, 2025",
    slug: "ai-powered-ad-strategies-medspa",
  },
  {
    title: "Why Your Medspa Leads Aren't Converting (And How to Fix It)",
    excerpt:
      "Generating leads is only half the battle. Learn the proven follow-up framework that converts cold enquiries into booked appointments within 48 hours.",
    category: "Sales Tips",
    date: "Jan 28, 2025",
    slug: "medspa-leads-not-converting",
  },
  {
    title: "The Complete Guide to Instagram Marketing for Aesthetic Clinics",
    excerpt:
      "From before-and-after reels to story-driven testimonials, here's how top clinics are using Instagram to build trust and drive consistent patient enquiries.",
    category: "Medspa Marketing",
    date: "Jan 10, 2025",
    slug: "instagram-marketing-aesthetic-clinics",
  },
  {
    title: "How Dr. Patel Grew His Clinic Revenue by 4X in 6 Months",
    excerpt:
      "A detailed breakdown of the exact strategy we used to help a Bangalore-based aesthetic clinic go from struggling to fully booked in just six months.",
    category: "Medspa Marketing",
    date: "Dec 20, 2024",
    slug: "dr-patel-4x-revenue-case-study",
  },
];

const categories = ["All", "Medspa Marketing", "Ad Strategy", "Sales Tips"];

function getCategoryColor(category: string): string {
  switch (category) {
    case "Ad Strategy":
      return "bg-blue-100 text-blue-700";
    case "Sales Tips":
      return "bg-green-100 text-green-700";
    case "Medspa Marketing":
      return "bg-orange/10 text-orange-dark";
    default:
      return "bg-gray-100 text-gray-700";
  }
}

export default function BlogPage() {
  return (
    <>
      {/* Hero Section */}
      <Section variant="navy" className="pt-32 md:pt-40">
        <Container>
          <ScrollAnimation>
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Insights for Growing Your Aesthetic Clinic
              </h1>
              <p className="text-lg md:text-xl text-white/70 leading-relaxed">
                Actionable strategies, case studies, and expert tips to help
                your medspa attract more patients and increase revenue.
              </p>
            </div>
          </ScrollAnimation>
        </Container>
      </Section>

      {/* Category Filters + Blog Grid */}
      <Section variant="gray">
        <Container>
          {/* Category Filter Tags */}
          <ScrollAnimation>
            <div className="flex flex-wrap gap-3 mb-12">
              {categories.map((category, index) => (
                <button
                  key={category}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                    index === 0
                      ? "bg-navy text-white"
                      : "bg-white text-gray-600 border border-gray-200 hover:border-navy hover:text-navy"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </ScrollAnimation>

          {/* Blog Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <ScrollAnimation key={post.slug} delay={index * 0.1}>
                <Link href={`/blog/${post.slug}`} className="block h-full">
                  <Card className="h-full group flex flex-col">
                    {/* Category Tag */}
                    <div className="mb-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${getCategoryColor(
                          post.category
                        )}`}
                      >
                        {post.category}
                      </span>
                    </div>

                    {/* Title */}
                    <h2 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-orange transition-colors leading-snug">
                      {post.title}
                    </h2>

                    {/* Excerpt */}
                    <p className="text-gray-600 text-sm leading-relaxed flex-1">
                      {post.excerpt}
                    </p>

                    {/* Date + Read More */}
                    <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
                      <span className="text-xs text-gray-400">{post.date}</span>
                      <span className="flex items-center text-orange text-sm font-semibold group-hover:gap-2 transition-all">
                        Read More
                        <ArrowRight size={14} className="ml-1" />
                      </span>
                    </div>
                  </Card>
                </Link>
              </ScrollAnimation>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
