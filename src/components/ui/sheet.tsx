"use client";

import * as React from "react";
import * as SheetPrimitive from "@radix-ui/react-dialog";
import { XIcon, ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { useOptionalI18n } from "@/components/lang/optional-i18n";
import { usePhoneDensity } from "@/components/ui/phone-density";

function Sheet({ ...props }: React.ComponentProps<typeof SheetPrimitive.Root>) {
  return <SheetPrimitive.Root data-slot="sheet" {...props} />;
}

function SheetTrigger({ ...props }: React.ComponentProps<typeof SheetPrimitive.Trigger>) {
  return <SheetPrimitive.Trigger data-slot="sheet-trigger" {...props} />;
}

function SheetClose({ ...props }: React.ComponentProps<typeof SheetPrimitive.Close>) {
  return <SheetPrimitive.Close data-slot="sheet-close" {...props} />;
}

function SheetPortal({ ...props }: React.ComponentProps<typeof SheetPrimitive.Portal>) {
  return <SheetPrimitive.Portal data-slot="sheet-portal" {...props} />;
}

function SheetOverlay({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Overlay>) {
  return (
    <SheetPrimitive.Overlay
      data-slot="sheet-overlay"
      className={cn(
        "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 bg-epi-navy-800/55 fixed inset-0 z-[70] backdrop-blur-sm dark:bg-black/50",
        className
      )}
      {...props}
    />
  );
}

function SheetContent({
  className,
  children,
  side = "right",
  navigation = false,
  title,
  description,
  hideClose = false,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Content> & {
  side?: "top" | "right" | "bottom" | "left";
  /**
   * Marks this sheet as the app's navigation drawer: it gets nav-specific
   * screen-reader labels and a directional chevron to dismiss it, rather than
   * the generic "Sheet" labelling and an X.
   *
   * This used to be inferred from `side === "left"`, which was really just
   * "the dashboard drawer is the only left-sided sheet in the app" written as
   * a rule about geometry. Moving that drawer to the right would have silently
   * demoted it to a generic sheet — so the intent is now stated outright and
   * the side is free to change.
   */
  navigation?: boolean;
  /** Screen-reader title and description, in place of the generic ones below. */
  title?: string;
  description?: string;
  /** Leave out the corner close button — for a sheet that draws its own. */
  hideClose?: boolean;
}) {
  // Optional: a sheet can render above/outside an I18nProvider (tests, error fallbacks).
  const i18n = useOptionalI18n();
  const tr = (key: string, fallback: string) => (i18n ? i18n.t(key) : fallback);
  // Phone standard inside the Store Dashboard: the corner close button is a
  // 32-36 px box around the same icon, its centre unmoved (phone-density.tsx).
  const dense = usePhoneDensity();
  return (
    <SheetPortal>
      <SheetOverlay />
      <SheetPrimitive.Content
        data-slot="sheet-content"
        className={cn(
          "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out fixed z-[70] flex flex-col gap-4 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500",
          side === "right" &&
            "data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right inset-y-0 right-0 h-full w-3/4 border-l sm:max-w-sm",
          side === "left" &&
            "data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left inset-y-0 left-0 h-full w-3/4 border-r sm:max-w-sm",
          side === "top" &&
            "data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top inset-x-0 top-0 h-auto border-b",
          side === "bottom" &&
            "data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom inset-x-0 bottom-0 h-auto border-t",
          className
        )}
        {...props}
      >
        {/* Visually hidden title and description for accessibility */}
        <SheetPrimitive.Title className="sr-only">
          {title ??
            (navigation
              ? tr("uiText.common.navigationMenu", "Navigation Menu")
              : tr("uiText.common.sheet", "Sheet"))}
        </SheetPrimitive.Title>
        <SheetPrimitive.Description className="sr-only">
          {description ??
            (navigation
              ? tr(
                  "uiText.common.navigationMenuDesc",
                  "Navigation menu for accessing dashboard pages and features"
                )
              : tr("uiText.common.sheetContent", "Sheet content"))}
        </SheetPrimitive.Description>
        {children}
        {!hideClose && (
          <SheetPrimitive.Close
            className={cn(
              "ring-offset-background focus:ring-ring data-[state=open]:bg-secondary absolute top-4 rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none",
              // Pinned to the screen edge the sheet is anchored to, so dismissing
              // it is always a reach toward the side it will disappear into.
              side === "left" ? "left-4" : "right-4",
              dense &&
                "max-sm:top-2 max-sm:inline-flex max-sm:items-center max-sm:justify-center max-sm:rounded-md",
              dense && (side === "left" ? "max-sm:left-2" : "max-sm:right-2"),
              dense && (navigation ? "max-sm:size-9" : "max-sm:size-8")
            )}
          >
            {navigation ? (
              // Points the way the drawer travels when it closes.
              side === "left" ? (
                <ChevronLeft className="size-5" />
              ) : (
                <ChevronRight className="size-5" />
              )
            ) : (
              <XIcon className="size-4" />
            )}
            <span className="sr-only">{tr("common.actions.close", "Close")}</span>
          </SheetPrimitive.Close>
        )}
      </SheetPrimitive.Content>
    </SheetPortal>
  );
}

function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-header"
      className={cn("flex flex-col gap-1.5 p-4", className)}
      {...props}
    />
  );
}

function SheetFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="sheet-footer"
      className={cn("mt-auto flex flex-col gap-2 p-4", className)}
      {...props}
    />
  );
}

function SheetTitle({ className, ...props }: React.ComponentProps<typeof SheetPrimitive.Title>) {
  return (
    <SheetPrimitive.Title
      data-slot="sheet-title"
      className={cn("text-foreground font-semibold", className)}
      {...props}
    />
  );
}

function SheetDescription({
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Description>) {
  return (
    <SheetPrimitive.Description
      data-slot="sheet-description"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}

export {
  Sheet,
  SheetTrigger,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
};
