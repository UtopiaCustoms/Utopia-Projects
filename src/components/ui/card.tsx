import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";

import { cn } from "@/lib/cn";

const cardVariants = cva(
  "overflow-hidden border transition duration-[var(--atlas-duration-standard)] ease-[var(--atlas-ease-premium)]",
  {
    variants: {
      variant: {
        standard: "border-border bg-surface text-foreground",
        interactive:
          "border-border bg-surface text-foreground hover:border-primary/60 motion-safe:hover:-translate-y-1 motion-reduce:transform-none",
        dark: "border-border bg-background text-foreground",
        feature: "border-primary/35 bg-surface text-foreground",
        service: "border-border bg-transparent text-foreground",
        portfolio: "border-border/60 bg-background text-foreground",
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
      radius: "sm",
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
