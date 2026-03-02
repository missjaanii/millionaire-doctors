import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "whatsapp";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-300 cursor-pointer",
          variant === "primary" &&
            "bg-orange text-white hover:bg-orange-dark hover:scale-105 shadow-lg shadow-orange/25",
          variant === "secondary" &&
            "border-2 border-white text-white hover:bg-white/10",
          variant === "ghost" &&
            "text-orange underline underline-offset-4 hover:text-orange-dark",
          variant === "whatsapp" &&
            "bg-whatsapp text-white hover:brightness-110 hover:scale-105",
          size === "sm" && "px-4 py-2 text-sm",
          size === "md" && "px-6 py-3 text-base",
          size === "lg" && "px-8 py-4 text-lg",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
