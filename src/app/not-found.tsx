import Link from "next/link";
import Section from "@/components/ui/section";
import Container from "@/components/ui/container";
import Button from "@/components/ui/button";

export default function NotFound() {
  return (
    <Section variant="navy" className="min-h-[70vh] flex items-center">
      <Container>
        <div className="text-center">
          <div className="text-8xl font-bold text-orange mb-4">404</div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Page Not Found
          </h1>
          <p className="text-white/70 text-lg mb-8 max-w-md mx-auto">
            The page you&apos;re looking for doesn&apos;t exist or has been
            moved.
          </p>
          <Link href="/">
            <Button size="lg">Go Back Home</Button>
          </Link>
        </div>
      </Container>
    </Section>
  );
}
