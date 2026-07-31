import type { HTMLAttributes, LabelHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/cn";

export function Field({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("grid gap-2", className)} {...props} />;
}

export function FieldLabel({ className, ...props }: LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className={cn("type-small font-semibold text-foreground", className)} {...props} />;
}

type FieldDescriptionProps = HTMLAttributes<HTMLParagraphElement> & {
  tone?: "muted" | "success" | "danger";
};

export function FieldDescription({ className, tone = "muted", ...props }: FieldDescriptionProps) {
  return (
    <p
      className={cn(
        "type-small",
        tone === "muted" && "text-muted",
        tone === "success" && "text-success",
        tone === "danger" && "text-danger",
        className,
      )}
      {...props}
    />
  );
}

export function RequiredMark(): ReactNode {
  return (
    <span className="text-danger" aria-hidden="true">
      *
    </span>
  );
}
