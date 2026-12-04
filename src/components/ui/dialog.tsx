"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { XIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { useOptionalI18n } from "@/components/lang/optional-i18n";
import {
  OWN_DIRECTION,
  OWN_GAP,
  OWN_PADDING,
  callerSets,
  usePhoneDensity,
} from "@/components/ui/phone-density";

function Dialog({ ...props }: React.ComponentProps<typeof DialogPrimitive.Root>) {
  return <DialogPrimitive.Root data-slot="dialog" {...props} />;
}

function DialogTrigger({ ...props }: React.ComponentProps<typeof DialogPrimitive.Trigger>) {
  return <DialogPrimitive.Trigger data-slot="dialog-trigger" {...props} />;
}

function DialogPortal({ ...props }: React.ComponentProps<typeof DialogPrimitive.Portal>) {
  return <DialogPrimitive.Portal data-slot="dialog-portal" {...props} />;
}

function DialogClose({ ...props }: React.ComponentProps<typeof DialogPrimitive.Close>) {
  return <DialogPrimitive.Close data-slot="dialog-close" {...props} />;
}

function DialogOverlay({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      data-slot="dialog-overlay"
      className={cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-epi-navy-800/55 backdrop-blur-sm dark:bg-black/50",
        className
      )}
      {...props}
    />
  );
}

function DialogContent({
  className,
  children,
  showCloseButton = true,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & {
  showCloseButton?: boolean;
}) {
  // Optional: a dialog can render above/outside an I18nProvider (tests, error fallbacks).
  const i18n = useOptionalI18n();
  // Phone standard inside the Store Dashboard (phone-density.tsx): 16 px of
  // padding instead of 24 and a 32 px close button around the same 16 px icon
  // (its centre does not move). Below sm only; a caller's own padding wins.
  const dense = usePhoneDensity();
  return (
    <DialogPortal data-slot="dialog-portal">
      <DialogOverlay />
      <DialogPrimitive.Content
        data-slot="dialog-content"
        className={cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg",
          dense && !callerSets(className, OWN_PADDING) && "max-sm:p-4",
          dense && !callerSets(className, OWN_GAP) && "max-sm:gap-3",
          className
        )}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            data-slot="dialog-close"
            className={cn(
              "ring-offset-background focus:ring-ring data-[state=open]:bg-accent data-[state=open]:text-muted-foreground absolute top-4 right-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
              dense &&
                "max-sm:top-2 max-sm:right-2 max-sm:inline-flex max-sm:size-8 max-sm:items-center max-sm:justify-center max-sm:rounded-md"
            )}
          >
            <XIcon />
            <span className="sr-only">{i18n ? i18n.t("common.actions.close") : "Close"}</span>
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </DialogPortal>
  );
}

/** An unprefixed padding that reaches the right edge (`p-`, `px-`, `pr-`, `pe-`), not `pb-2`. */
const OWN_RIGHT_PADDING = /(?:^|\s)!?p[xrse]?-/;

/** A caller that left-aligns the header on a phone (`text-left`, `text-start`). */
const LEFT_ALIGNED = /(?:^|\s)!?(?:max-sm:)?text-(?:left|start)(?:\s|$)/;

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
  // Phone standard: the 32 px close box sits 8 px from the edge, over the
  // header's own 16 px padding; keep the title clear of it so a tap on its last
  // letters does not close the dialog. A left-aligned header only needs room on
  // the right; a centred one (the default below sm) gets the same room on both
  // sides, or its text sits 16 px off the dialog's centre.
  const dense = usePhoneDensity();
  const clearance = callerSets(className, LEFT_ALIGNED) ? "max-sm:pr-8" : "max-sm:px-8";
  return (
    <div
      data-slot="dialog-header"
      className={cn(
        "flex flex-col gap-2 text-center sm:text-left",
        dense && !callerSets(className, OWN_RIGHT_PADDING) && clearance,
        className
      )}
      {...props}
    />
  );
}

function DialogFooter({ className, ...props }: React.ComponentProps<"div">) {
  // Phone standard: the actions share one row where they fit (wrapping when
  // they do not), as they already do from sm. A caller's own direction wins.
  // wrap-reverse keeps the primary action (last in the DOM) on top when
  // full-width buttons stack, as flex-col-reverse did.
  const dense = usePhoneDensity();
  return (
    <div
      data-slot="dialog-footer"
      className={cn(
        "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
        dense &&
          !callerSets(className, OWN_DIRECTION) &&
          "max-sm:flex-row max-sm:flex-wrap-reverse max-sm:justify-end",
        className
      )}
      {...props}
    />
  );
}

function DialogTitle({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Title>) {
  // Phone standard: a dialog title is a section heading, 16 px.
  const dense = usePhoneDensity();
  return (
    <DialogPrimitive.Title
      data-slot="dialog-title"
      className={cn("text-lg leading-none font-semibold", className, dense && "max-sm:text-base")}
      {...props}
    />
  );
}

function DialogDescription({
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>) {
  return (
    <DialogPrimitive.Description
      data-slot="dialog-description"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
};
