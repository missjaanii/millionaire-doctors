import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, User, Tag } from "lucide-react";
import Section from "@/components/ui/section";
import Container from "@/components/ui/container";
import Button from "@/components/ui/button";

interface BlogPostData {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  readTime: string;
  content: string[];
}

const blogPosts: BlogPostData[] = [
  {
    slug: "ai-powered-ad-strategies-medspa",
    title: "5 AI-Powered Ad Strategies That Are Filling Medspa Calendars in 2025",
    excerpt:
      "Discover how leading aesthetic clinics in India are using AI-generated testimonial ads to attract high-value patients.",
    category: "Ad Strategy",
    date: "Feb 15, 2025",
    author: "Millionaire Doctors Team",
    readTime: "7 min read",
    content: [
      "The medspa industry in India is booming, but with increased competition comes the need for smarter marketing strategies. AI-powered advertising is no longer a futuristic concept — it's the present, and clinics that adopt it early are seeing remarkable results.",
      "The first strategy involves using AI to enhance authentic patient testimonials. Instead of spending hours in post-production, AI tools can automatically improve video quality, add dynamic captions, and create multiple variations for A/B testing. This means you can test more creative angles faster and find what resonates with your target audience.",
      "The second approach focuses on AI-driven audience targeting. By analyzing your existing patient database and identifying patterns, AI can create highly targeted lookalike audiences on platforms like Meta and Google. This reduces wasted ad spend and ensures your ads reach people most likely to book a consultation.",
      "Third, predictive analytics powered by AI can tell you which treatments are trending in your area before your competitors catch on. This allows you to create ad campaigns around high-demand services at exactly the right time.",
      "The fourth strategy uses AI for real-time ad optimization. Instead of manually adjusting bids and budgets, AI algorithms continuously optimize your campaigns 24/7, making thousands of micro-adjustments that a human simply can't manage.",
      "Finally, AI-powered chatbots and automated follow-up sequences ensure that no lead falls through the cracks. When a potential patient clicks your ad, they're immediately engaged with personalized messaging that guides them toward booking an appointment.",
      "Clinics implementing these five strategies are seeing an average 3-5X improvement in their return on ad spend. The key is starting with authentic content and letting AI amplify its reach and impact.",
    ],
  },
  {
    slug: "medspa-leads-not-converting",
    title: "Why Your Medspa Leads Aren't Converting (And How to Fix It)",
    excerpt:
      "Generating leads is only half the battle. Learn the proven follow-up framework that converts cold enquiries into booked appointments.",
    category: "Sales Tips",
    date: "Jan 28, 2025",
    author: "Millionaire Doctors Team",
    readTime: "6 min read",
    content: [
      "If you're spending money on ads and generating leads but not seeing them convert into appointments, you're not alone. This is the most common challenge we hear from medspa owners across India.",
      "The number one reason leads don't convert is response time. Studies show that contacting a lead within 5 minutes of their enquiry makes you 21 times more likely to qualify them compared to waiting 30 minutes. Yet most clinics take hours — sometimes days — to follow up.",
      "The second issue is the follow-up process itself. A single call or message is rarely enough. Our data shows that it takes an average of 5-7 touchpoints before a medspa lead books an appointment. Most clinics give up after one or two attempts.",
      "Third, your team may not be equipped to handle objections effectively. Common objections like 'it's too expensive,' 'I need to think about it,' or 'I'll come next month' require specific response frameworks rooted in sales psychology — not improvisation.",
      "The solution is a systematic approach: rapid response (under 5 minutes), a structured follow-up sequence over 7-14 days combining calls and WhatsApp messages, and psychology-based objection handling scripts that feel natural rather than pushy.",
      "We've seen clinics improve their lead-to-appointment conversion rate from 15% to over 50% simply by implementing these three changes. The leads aren't the problem — the follow-up system is.",
    ],
  },
  {
    slug: "instagram-marketing-aesthetic-clinics",
    title: "The Complete Guide to Instagram Marketing for Aesthetic Clinics",
    excerpt:
      "From before-and-after reels to story-driven testimonials, here's how top clinics are using Instagram effectively.",
    category: "Medspa Marketing",
    date: "Jan 10, 2025",
    author: "Millionaire Doctors Team",
    readTime: "8 min read",
    content: [
      "Instagram remains the most powerful social media platform for aesthetic clinics in India. With over 300 million Indian users, it's where your potential patients spend their time researching treatments, comparing clinics, and making decisions.",
      "The most effective content type for medspas is the before-and-after transformation reel. These short videos create instant credibility and demonstrate results better than any ad copy ever could. The key is consistency — posting at least 3-4 transformation reels per week.",
      "Patient testimonial stories are another powerful format. When a real patient shares their experience on camera, it builds trust with cold audiences who don't know your clinic yet. These can be repurposed as ads, making them doubly valuable.",
      "Educational content positions you as an authority. Short explainer videos about treatments, skincare tips, and myth-busting posts attract organic followers who eventually become patients. This content builds the top of your funnel without any ad spend.",
      "The posting schedule matters more than most clinics realize. Our data shows that aesthetic clinic content performs best when posted between 8-10 AM and 7-9 PM IST. Consistency is more important than frequency — it's better to post 4 high-quality pieces per week than 10 mediocre ones.",
      "Finally, don't neglect Instagram Stories and DMs. Stories keep you top-of-mind with existing followers, and a well-optimized DM strategy can convert casual followers into booked patients. Auto-reply setups for common queries like pricing and availability can capture leads 24/7.",
    ],
  },
  {
    slug: "dr-patel-4x-revenue-case-study",
    title: "How Dr. Patel Grew His Clinic Revenue by 4X in 6 Months",
    excerpt:
      "A detailed breakdown of the exact strategy we used to help a Bangalore-based aesthetic clinic achieve incredible growth.",
    category: "Medspa Marketing",
    date: "Dec 20, 2024",
    author: "Millionaire Doctors Team",
    readTime: "10 min read",
    content: [
      "When Dr. Patel first came to us, his Bangalore-based aesthetic clinic was generating around Rs 5 lakh per month in revenue. Six months later, that number had grown to over Rs 20 lakh. Here's exactly how we made it happen.",
      "The first step was a complete audit of his existing marketing efforts. He was spending Rs 30,000 per month on boosted Instagram posts with no clear strategy, targeting, or tracking. The leads he got were mostly price shoppers looking for the cheapest option.",
      "We restructured his ad strategy with a Rs 1.5 lakh monthly budget focused on Meta ads. Instead of generic promotional posts, we created AI-enhanced testimonial ads featuring his happiest patients. These ads immediately differentiated his clinic from competitors.",
      "The second major change was implementing our lead calling service. Previously, his receptionist would try to call leads when she had time — often hours or even a day later. We deployed our dedicated calling team with a 5-minute response commitment.",
      "Third, we noticed his consultation-to-treatment conversion rate was only 22%. Our sales training program taught his team consultative selling techniques — understanding patient needs, presenting treatment options based on those needs, and handling pricing objections with confidence rather than discounts.",
      "The results came in phases. Month 1-2: Lead volume tripled while cost per lead dropped 40%. Month 3-4: Appointment bookings doubled as the calling team converted more leads. Month 5-6: Consultation conversion improved to 48%, dramatically increasing revenue per patient.",
      "The compounding effect of better ads, faster follow-up, and improved conversion created the 4X revenue growth. No single change would have achieved this — it was the integrated system working together.",
    ],
  },
];

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return { title: "Blog Post Not Found" };
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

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

  return (
    <>
      {/* Hero */}
      <Section variant="navy" className="pt-32 md:pt-40">
        <Container>
          <div className="max-w-3xl mx-auto">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-8"
            >
              <ArrowLeft size={16} />
              Back to Blog
            </Link>

            <span
              className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4 ${getCategoryColor(
                post.category
              )}`}
            >
              {post.category}
            </span>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-white/60 text-sm">
              <div className="flex items-center gap-1.5">
                <User size={14} />
                {post.author}
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar size={14} />
                {post.date}
              </div>
              <div className="flex items-center gap-1.5">
                <Clock size={14} />
                {post.readTime}
              </div>
              <div className="flex items-center gap-1.5">
                <Tag size={14} />
                {post.category}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* Article Body */}
      <Section variant="white">
        <Container>
          <article className="max-w-3xl mx-auto">
            <div className="space-y-6">
              {post.content.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-gray-700 leading-relaxed text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </article>
        </Container>
      </Section>

      {/* CTA Banner */}
      <Section variant="navy">
        <Container>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Want These Results for{" "}
              <span className="text-orange">Your Clinic?</span>
            </h2>
            <p className="text-white/70 text-lg mb-8">
              Book a free strategy call and let us show you exactly how we can
              grow your medspa&apos;s revenue.
            </p>
            <Link href="/contact">
              <Button size="lg">Book a Free Strategy Call</Button>
            </Link>
          </div>
        </Container>
      </Section>
    </>
  );
}
