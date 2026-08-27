import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/cn";

export const buttonVariants = cva(
  "type-button group inline-flex min-h-11 items-center justify-center gap-3 rounded-sm border transition-[color,background-color,border-color,transform] duration-[var(--atlas-duration-standard)] ease-[var(--atlas-ease-premium)] focus-visible:outline-none focus-visible:shadow-focus disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 motion-reduce:transform-none",
  {
    variants: {
      variant: {
        primary:
          "border-primary bg-primary text-primary-foreground hover:border-accent hover:bg-accent",
        secondary:
          "border-secondary bg-secondary text-secondary-foreground hover:border-foreground hover:bg-foreground",
        outline:
          "border-foreground/35 bg-transparent text-foreground hover:border-primary hover:text-primary",
        ghost: "border-transparent bg-transparent text-foreground hover:text-primary",
        text: "min-h-0 rounded-none border-0 bg-transparent p-0 text-primary hover:translate-y-0 hover:text-accent",
      },
      size: {
        sm: "h-10 min-h-10 px-5",
        md: "h-12 px-7",
        lg: "h-14 px-9",
      },
      fullWidth: {
        true: "w-full",
        false: "w-auto",
      },
    },
    compoundVariants: [
      { variant: "text", size: "sm", className: "h-auto min-h-0 px-0" },
      { variant: "text", size: "md", className: "h-auto min-h-0 px-0" },
      { variant: "text", size: "lg", className: "h-auto min-h-0 px-0" },
    ],
    defaultVariants: {
      variant: "primary",
      size: "md",
      fullWidth: false,
    },
  },
);

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    icon?: ReactNode;
    iconPosition?: "start" | "end";
    loading?: boolean;
  };

export function Button({
  children,
  className,
  disabled,
  fullWidth,
  icon,
  iconPosition = "start",
  loading = false,
  size,
  type = "button",
  variant,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size, fullWidth }), className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? <Spinner /> : iconPosition === "start" ? icon : null}
      <span>{children}</span>
      {!loading && iconPosition === "end" ? icon : null}
    </button>
  );
}

function Spinner() {
  return (
    <svg
      aria-hidden="true"
      className="size-4 animate-spin motion-reduce:animate-none"
      viewBox="0 0 24 24"
      fill="none"
    >
      <circle className="opacity-25" cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" />
      <path
        className="opacity-90"
        d="M21 12a9 9 0 0 0-9-9"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="3"
      />
    </svg>
  );
}
