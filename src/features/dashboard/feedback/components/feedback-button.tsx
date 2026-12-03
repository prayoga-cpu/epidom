"use client";

import { useState } from "react";
import { Bug } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useI18n } from "@/components/lang/i18n-provider";
import { cn } from "@/lib/utils";
import { FeedbackDialog } from "./feedback-dialog";

interface FeedbackButtonProps {
  /**
   * "topbar" (default) is cream on the navy rail and its More popover.
   * "surface" follows the page theme, for the light (or dark) card of the menu
   * drawer — the same two tones as ThemeToggle, which sits beside it. On a phone
   * it is 40 px and muted like that toggle; from sm (the drawer on an iPad) it
   * keeps its 3.54.0 look, 36 px in the text colour.
   */
  tone?: "topbar" | "surface";
}

/**
 * Button that opens the feedback dialog
 */
export function FeedbackButton({ tone = "topbar" }: FeedbackButtonProps) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);

  return (
    <>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "h-9 w-9 shrink-0",
              tone === "topbar" && "hover:bg-white/10",
              // Phone classes only (max-sm:): the drawer also opens on an iPad,
              // where this button must stay exactly as it was before 3.54.1.
              tone === "surface" &&
                "text-foreground hover:text-foreground sm:hover:bg-white/10 max-sm:size-10 max-sm:text-muted-foreground max-sm:hover:text-foreground"
            )}
            style={tone === "topbar" ? { color: "var(--epi-cream-50)" } : undefined}
            onClick={() => setOpen(true)}
            aria-label={t("feedback.buttonLabel")}
          >
            <Bug className="size-4" />
            <span className="sr-only">{t("feedback.buttonLabel")}</span>
          </Button>
        </TooltipTrigger>
        <TooltipContent>{t("feedback.buttonLabel")}</TooltipContent>
      </Tooltip>
      <FeedbackDialog open={open} onOpenChange={setOpen} />
    </>
  );
}
