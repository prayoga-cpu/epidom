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
   * "surface" follows the page theme, for the light (or dark) card of the phone
   * menu drawer — the same two tones as ThemeToggle, which sits beside it.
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
              tone === "surface" && "text-muted-foreground hover:text-foreground size-10"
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
