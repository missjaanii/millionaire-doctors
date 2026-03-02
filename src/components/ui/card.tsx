import { cn } from "@/lib/utils";
import { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "navy" | "outlined";
  hover?: boolean;
  children: React.ReactNode;
}

export default function Card({
  variant = "default",
  hover = true,
  children,
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl p-6 md:p-8 transition-all duration-300",
        variant === "default" && "bg-white shadow-md border border-gray-100",
        variant === "navy" && "bg-navy text-white",
        variant === "outlined" && "border-2 border-gray-200 bg-white",
        hover && "hover:shadow-xl hover:-translate-y-1",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
