"use client";

import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";

import { cn } from "@/lib/utils";
import { OWN_FONT_SIZE, callerSets, usePhoneDensity } from "@/components/ui/phone-density";

function Label({ className, ...props }: React.ComponentProps<typeof LabelPrimitive.Root>) {
  // Phone standard inside the Store Dashboard: a field label is meta text, 12 px
  // (phone-density.tsx). A caller's own size wins.
  const dense = usePhoneDensity();
  return (
    <LabelPrimitive.Root
      data-slot="label"
      className={cn(
        "flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50",
        dense && !callerSets(className, OWN_FONT_SIZE) && "max-sm:text-xs",
        className
      )}
      {...props}
    />
  );
}

export { Label };
