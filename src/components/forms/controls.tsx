import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

import { cn } from "@/lib/cn";

const controlStyles =
  "min-h-12 w-full rounded-md border border-border bg-surface px-4 text-foreground shadow-low transition duration-[var(--atlas-duration-quick)] placeholder:text-muted/70 hover:border-muted focus:border-focus focus:outline-none focus:shadow-focus disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:text-muted disabled:shadow-none aria-invalid:border-danger aria-invalid:shadow-[var(--atlas-shadow-focus)] data-[state=success]:border-success";

export function Input({
  className,
  type = "text",
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return <input type={type} className={cn(controlStyles, className)} {...props} />;
}

export function Textarea({
  className,
  rows = 5,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      rows={rows}
      className={cn(controlStyles, "min-h-32 resize-y py-3", className)}
      {...props}
    />
  );
}

export function Select({ className, children, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(controlStyles, "cursor-pointer appearance-auto pr-10", className)}
      {...props}
    >
      {children}
    </select>
  );
}

export function Checkbox({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      type="checkbox"
      className={cn(
        "size-5 shrink-0 cursor-pointer rounded-sm border-border bg-surface accent-primary focus:outline-none focus:shadow-focus disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export function Radio({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      type="radio"
      className={cn(
        "size-5 shrink-0 cursor-pointer border-border bg-surface accent-primary focus:outline-none focus:shadow-focus disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
