"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { usePhoneDensity } from "@/components/ui/phone-density";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    // Phone standard inside the Store Dashboard: 16 px, whatever the caller
    // asked for. iOS zooms the page on focus into a field under 16 px.
    const dense = usePhoneDensity();
    return (
      <textarea
        className={cn(
          "border-input bg-background ring-offset-background placeholder:text-muted-foreground focus-visible:ring-ring flex min-h-[100px] w-full rounded-md border px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
          className,
          dense && "max-sm:text-base"
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

export { Textarea };
