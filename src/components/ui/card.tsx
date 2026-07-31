import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";

import { cn } from "@/lib/cn";

const cardVariants = cva(
  "overflow-hidden border transition duration-[var(--atlas-duration-standard)]",
  {
    variants: {
      variant: {
        standard: "border-border bg-surface text-foreground shadow-low",
        interactive:
          "border-border bg-surface text-foreground shadow-low hover:-translate-y-1 hover:border-primary/40 hover:shadow-medium motion-reduce:transform-none",
        dark: "border-inverse bg-inverse text-inverse-foreground shadow-medium",
        feature: "border-primary/20 bg-surface text-foreground shadow-medium",
        service: "border-border bg-surface-subtle text-foreground",
        portfolio: "border-transparent bg-inverse text-inverse-foreground shadow-high",
      },
      radius: {
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        xl: "rounded-xl",
      },
      padding: {
        none: "p-0",
        sm: "p-4",
        md: "p-6",
        lg: "p-8",
      },
    },
    defaultVariants: {
      variant: "standard",
      radius: "lg",
      padding: "md",
    },
  },
);

type CardProps = HTMLAttributes<HTMLDivElement> & VariantProps<typeof cardVariants>;

export function Card({ className, padding, radius, variant, ...props }: CardProps) {
  return <div className={cn(cardVariants({ padding, radius, variant }), className)} {...props} />;
}

export function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mb-5 space-y-2", className)} {...props} />;
}

export function CardContent({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("space-y-4", className)} {...props} />;
}

export function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mt-6 flex items-center gap-3", className)} {...props} />;
}
