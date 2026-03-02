import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  variant?: "navy" | "white" | "gray";
  children: React.ReactNode;
}

export default function Section({
  variant = "white",
  children,
  className,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(
        "py-16 md:py-24",
        variant === "navy" && "bg-navy text-white",
        variant === "white" && "bg-white text-gray-800",
        variant === "gray" && "bg-gray-50 text-gray-800",
        className
      )}
      {...props}
    >
      {children}
    </section>
  );
}
