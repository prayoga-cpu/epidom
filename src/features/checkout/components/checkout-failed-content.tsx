"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useI18n } from "@/components/lang/i18n-provider";
import { Button } from "@/components/ui/button";
import { SUPPORT_MAILTO } from "@/lib/constants/contact";
import { safeInternalPath } from "@/lib/safe-redirect";
import { parsePlanIntent, pricingHrefFor } from "@/features/onboarding/lib/plan-intent";
import { AlertCircle, Home, LayoutDashboard } from "lucide-react";

export function CheckoutFailedContent() {
  const { t } = useI18n();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isLoading, setIsLoading] = useState(false);

  const reason = searchParams.get("reason");
  const sessionId = searchParams.get("session_id");
  const canceled = reason === "canceled";
  // Set by /api/subscriptions/checkout: the plan, so "Try again" reopens it on
  // /pricing, and `next`, the store an owner who just finished setup goes on to.
  const intent = parsePlanIntent(searchParams);
  const next = safeInternalPath(searchParams.get("next"));

  const getErrorMessage = () => {
    switch (reason) {
      case "payment_failed":
        return t("checkout.failed.paymentFailed");
      case "canceled":
        return t("checkout.failed.canceled");
      case "expired":
        return t("checkout.failed.sessionExpired");
      default:
        return t("checkout.failed.unknownError");
    }
  };

  const handleRetry = () => {
    setIsLoading(true);
    router.push(intent ? pricingHrefFor(intent) : "/pricing");
  };

  const handleGoHome = () => {
    setIsLoading(true);
    router.push(next ?? "/");
  };

  const handleContact = () => {
    window.location.href = SUPPORT_MAILTO;
  };

  return (
    <div className="bg-background min-h-[calc(100dvh/var(--app-zoom,1))]">
      <div className="flex min-h-[calc(100dvh/var(--app-zoom,1))] items-center justify-center px-4 py-12 md:py-20">
        <div className="w-full max-w-md space-y-8 text-center">
          {/* Error Icon */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="bg-destructive/10 absolute inset-0 rounded-full blur-xl"></div>
              <AlertCircle
                className="text-destructive relative h-20 w-20 animate-pulse"
                strokeWidth={1.5}
              />
            </div>
          </div>

          {/* Title */}
          <div className="space-y-3">
            <h1 className="text-foreground text-xl sm:text-4xl font-semibold sm:font-bold tracking-tight">
              {t(canceled ? "checkout.failed.canceledTitle" : "checkout.failed.title")}
            </h1>
            <p className="text-muted-foreground text-base">
              {t(canceled ? "checkout.failed.canceledSubtitle" : "checkout.failed.subtitle")}
            </p>
          </div>

          {/* Error Details */}
          <div className="border-destructive/20 bg-destructive/5 space-y-4 rounded-2xl border p-6 text-left shadow-sm">
            <div>
              <p className="text-destructive text-sm font-semibold tracking-wider uppercase">
                {t("checkout.failed.reason")}
              </p>
              <p className="text-foreground mt-1 text-base font-medium">{getErrorMessage()}</p>
            </div>
            {sessionId && (
              <div className="border-destructive/10 border-t pt-4">
                <p className="text-muted-foreground mb-1 text-xs font-semibold tracking-wider uppercase">
                  {t("checkout.failed.sessionId")}
                </p>
                <p className="text-muted-foreground font-mono text-sm break-all select-all">
                  {sessionId}
                </p>
              </div>
            )}
          </div>

          {/* Help Message */}
          <div className="rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-5 text-left">
            <p className="text-sm leading-relaxed font-medium text-yellow-600 dark:text-yellow-400/90">
              {t("checkout.failed.helpMessage")}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-2">
            <Button
              onClick={handleRetry}
              disabled={isLoading}
              className="btn-smooth h-12 w-full rounded-xl text-base font-semibold"
              size="lg"
            >
              {isLoading ? t("common.loading") : t("checkout.failed.tryAgainButton")}
            </Button>
            <Button
              onClick={handleGoHome}
              disabled={isLoading}
              variant="outline"
              className="btn-smooth h-12 w-full rounded-xl text-base font-semibold"
              size="lg"
            >
              {next ? (
                <LayoutDashboard className="mr-2 h-4 w-4" />
              ) : (
                <Home className="mr-2 h-4 w-4" />
              )}
              {isLoading
                ? t("common.loading")
                : next
                  ? t("checkout.failed.continueToStore")
                  : t("common.goHome")}
            </Button>
          </div>

          {/* Support Link */}
          <div className="pt-2 text-center">
            <p className="text-muted-foreground text-sm">
              {t("common.needHelp")}{" "}
              <button
                onClick={handleContact}
                className="text-primary cursor-pointer font-semibold hover:underline"
              >
                {t("common.contactSupport")}
              </button>
            </p>
          </div>

          {/* Footer Note */}
          <p className="text-muted-foreground pt-2 text-xs">
            {t("checkout.failed.chargeNotApplied")}
          </p>
        </div>
      </div>
    </div>
  );
}
