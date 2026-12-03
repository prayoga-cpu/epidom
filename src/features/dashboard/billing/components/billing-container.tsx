"use client";

import { localizeServerMessage } from "@/lib/i18n/server-messages";
import { useEffect, useState } from "react";
import { useI18n } from "@/components/lang/i18n-provider";
import { ClaudeConnectorPromo } from "@/features/claude-connector/components/claude-connector-promo";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  CreditCard,
  CheckCircle2,
  AlertCircle,
  ArrowUpCircle,
  XCircle,
  ExternalLink,
  Calendar,
  CircleDollarSign,
  Store,
  Loader2,
} from "lucide-react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useFinanceSettings } from "@/features/dashboard/profile/hooks/use-finance-settings";
import { useSubscriptionStatus } from "@/features/stores/stores/hooks/use-subscription-status";
import { getStatusColor, getStatusLabel } from "@/lib/utils/subscription-helpers";
import { PLAN_PRICING } from "@/lib/constants/plan-pricing";
import { isLifetimePeriod, formatCurrency } from "@/lib/utils/formatting";
import { getApiErrorMessage } from "@/lib/utils/api-error";
import { useConfirm } from "@/components/ui/use-confirm";
import { BetaPlanSwitcher } from "./beta-plan-switcher";
import { PlanCards, type PlanChangeMode } from "./plan-cards";
import { TrialNotice } from "./trial-notice";
import { isPaidPlan, resolvePriceCurrency } from "../lib/plan-price";
import { minPlanForStores, PLAN_LABELS } from "@/lib/plans/entitlements";

// Plan prices come from src/lib/constants/plan-pricing.ts, the single source
// the public /pricing page and the Stripe Prices are built from. They are
// quoted in the store's currency when Stripe has an exact price in it (EUR,
// USD, IDR), never converted at a live rate — see resolvePriceCurrency.

export function BillingContainer() {
  const { t, formatDate, locale, intlLocale } = useI18n();
  const params = useParams<{ storeId?: string }>();
  const storeId = params?.storeId;
  const searchParams = useSearchParams();
  // The store's own currency, read from its finance settings rather than
  // useCurrency(): that one reports IDR as a placeholder and stays loading
  // through an exchange-rate fetch plan prices never use. Same query key as the
  // currency provider's, so this is the cached answer, not a second request.
  const { data: financeSettings, isLoading: financeLoading } = useFinanceSettings(storeId);
  const priceCurrency = resolvePriceCurrency(financeSettings?.currency, locale);
  const { data, isLoading: loading, error: subscriptionError, refetch } = useSubscriptionStatus();
  const { confirm, confirmDialog } = useConfirm();
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const success = searchParams.get("success");
  const plan = searchParams.get("plan");

  const handleManagePayment = async () => {
    try {
      setActionLoading(true);
      const response = await fetch("/api/subscriptions/portal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(getApiErrorMessage(result, localizeServerMessage("Failed to open customer portal")));
      }

      // Redirect to Stripe Customer Portal
      window.location.href = result.data.url;
    } catch (err: any) {
      setError(localizeServerMessage(err.message));
      setActionLoading(false);
    }
  };

  const handleCancelSubscription = async () => {
    const ok = await confirm({
      title: t("billing.cancelSubscription"),
      description: t("billing.confirmCancel"),
      variant: "destructive",
      confirmText: t("billing.cancelSubscription"),
      cancelText: t("actions.cancel"),
    });
    if (!ok) return;

    try {
      setActionLoading(true);
      const response = await fetch("/api/subscriptions/cancel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(getApiErrorMessage(result, localizeServerMessage("Failed to cancel subscription")));
      }

      // Refresh page to update subscription status
      window.location.reload();
    } catch (err: any) {
      setError(localizeServerMessage(err.message));
      setActionLoading(false);
    }
  };

  // Signed-in users stay in the app (the website is only reachable logged
  // out), so the plans live on this page.
  const handleUpgrade = () => {
    document.getElementById("plans")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  /**
   * Pay the price an admin quoted for this account. The amount lives on the
   * subscription, not in this request — we only say where to come back to.
   */
  const handlePayCustomPrice = async () => {
    try {
      setActionLoading(true);
      const returnPath = storeId ? `/store/${storeId}/billing` : "/profile";
      const response = await fetch("/api/subscriptions/custom-price/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          successUrl: `${returnPath}?success=true&plan=${data?.subscription?.customPricePlan ?? ""}`,
          cancelUrl: `${returnPath}?canceled=true`,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(getApiErrorMessage(result, localizeServerMessage("Failed to start checkout")));
      }

      window.location.href = result.data.url;
    } catch (err: any) {
      setError(localizeServerMessage(err.message));
      setActionLoading(false);
    }
  };

  // Coming back from a custom-price checkout, the confirming webhook may still
  // be in flight — poll briefly so a paid quote doesn't sit there reading
  // "payment needed" until the user thinks to refresh.
  const awaitingWebhook = !!success && !!data?.subscription?.customPricePending;
  useEffect(() => {
    if (!awaitingWebhook) return;
    const poll = setInterval(() => refetch(), 2000);
    const giveUp = setTimeout(() => clearInterval(poll), 30000);
    return () => {
      clearInterval(poll);
      clearTimeout(giveUp);
    };
  }, [awaitingWebhook, refetch]);

  if (loading || financeLoading) {
    return <BillingLoadingSkeleton />;
  }

  if (error || subscriptionError) {
    return (
      <div className="container mx-auto max-w-5xl py-8">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            {error || localizeServerMessage(subscriptionError?.message) || t("billing.loadFailed")}
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  if (!data?.hasSubscription) {
    return <NoSubscriptionState />;
  }

  const { subscription, storeUsage } = data;
  // "room" | "full" | "over" — only for a finite limit (Infinity arrives as
  // null over JSON). Free's single store is the norm, not a warning, unless a
  // downgrade left it with more.
  const storeLimitState: "room" | "full" | "over" = (() => {
    if (!storeUsage || storeUsage.limit == null || !Number.isFinite(storeUsage.limit)) {
      return "room";
    }
    if (storeUsage.current > storeUsage.limit) return "over";
    if (storeUsage.current === storeUsage.limit && subscription?.plan !== "FREE") return "full";
    return "room";
  })();
  const currentPlan = subscription?.plan ?? "FREE";

  // Only show Stripe billing actions when they can actually succeed.
  const canManage = !!subscription?.canManagePayment;
  const canCancel = !!subscription?.canCancel && !subscription?.cancelAtPeriodEnd;
  // Admin-granted (BETA) accounts switch plans freestyle, with no Stripe billing.
  const isBeta = !!subscription?.isBeta;
  // Mirrors /api/subscriptions/checkout, which sends an account already paying
  // through Stripe to the Customer Portal instead of a second Checkout.
  const planChangeMode: PlanChangeMode = isBeta
    ? "beta"
    : subscription?.status === "ACTIVE" && currentPlan !== "FREE" && canManage
      ? "portal"
      : "checkout";

  const labelForPlan = (value: string | null | undefined) =>
    value === "FREE"
      ? t("profile.subscription.plans.free_price")
      : value === "POS"
        ? t("profile.subscription.plans.starter")
        : value === "OPERATIONS"
          ? t("profile.subscription.plans.pro")
          : t("profile.subscription.plans.enterprise");

  const planName = labelForPlan(subscription?.plan);

  // A live POS trial on a real Stripe subscription (not one cancelled before
  // its end, which the cancellation notice covers).
  const trialRunning =
    !!subscription?.isTrialing &&
    subscription.status === "ACTIVE" &&
    !subscription.cancelAtPeriodEnd &&
    !!subscription.canCancel;

  // An admin quoted this account a price it hasn't paid yet: everything gated
  // by the plan is suspended until Stripe confirms the payment started here.
  const customPricePending = !!subscription?.customPricePending;
  const customPriceLabel =
    subscription?.customPriceAmount != null
      ? `${formatCurrency(subscription.customPriceAmount, subscription.customPriceCurrency ?? "EUR")}${
          subscription.customPriceInterval === "YEARLY"
            ? t("billing.perYear")
            : t("billing.perMonth")
        }`
      : null;

  return (
    <div className="container mx-auto max-w-5xl space-y-6 py-8">
      {/* Success Alert */}
      {success && (
        <Alert className="border-green-200 bg-green-50">
          <CheckCircle2 className="h-4 w-4 text-green-600" />
          <AlertTitle className="line-clamp-none text-green-900">
            {t("checkout.success.congratsTitle")}
          </AlertTitle>
          <AlertDescription className="text-green-800">
            {t("billing.subscriptionActivated")?.replace("{plan}", labelForPlan(plan)) ||
              `Subscription activated successfully! Welcome to ${labelForPlan(plan)} plan.`}
          </AlertDescription>
        </Alert>
      )}

      {/* Admin-quoted price awaiting payment — access is suspended until it clears */}
      {customPricePending && (
        <Card className="border-amber-500/40">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CircleDollarSign className="h-5 w-5 text-amber-500" />
              {t("billing.customPricePending.title")}
            </CardTitle>
            <CardDescription>{t("billing.customPricePending.description")}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col gap-4 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <p className="text-muted-foreground text-sm">
                  {labelForPlan(subscription?.customPricePlan)}
                </p>
                <p className="text-2xl font-bold">{customPriceLabel}</p>
              </div>
              <Button
                onClick={handlePayCustomPrice}
                disabled={actionLoading}
                className="w-full gap-2 sm:w-auto"
              >
                {actionLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <CreditCard className="h-4 w-4" />
                )}
                {t("billing.customPricePending.payNow")}
              </Button>
            </div>
            <p className="text-muted-foreground text-xs">
              {t("billing.customPricePending.restrictedNote")}
            </p>
          </CardContent>
        </Card>
      )}

      {/* POS trial: days left, and Add a card while none is saved */}
      {trialRunning && subscription?.trialEndsAt && (
        <TrialNotice
          trialEndsAt={subscription.trialEndsAt}
          returnPath={storeId ? `/store/${storeId}/billing` : "/stores"}
        />
      )}

      {/* Cancellation Notice */}
      {subscription?.cancelAtPeriodEnd && (
        <Alert variant="destructive">
          <XCircle className="h-4 w-4" />
          <AlertDescription>
            {t("billing.subscriptionWillCancel")?.replace(
              "{date}",
              subscription.currentPeriodEnd
                ? formatDate(subscription.currentPeriodEnd)
                : t("billing.nextBilling") || "the end of the billing period"
            ) ||
              `Your subscription will be canceled on ${subscription.currentPeriodEnd ? formatDate(subscription.currentPeriodEnd) : "the end of the billing period"}. You'll retain access until then.`}
          </AlertDescription>
        </Alert>
      )}

      {/* Current Plan */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            {t("billing.currentPlan")}
          </CardTitle>
          <CardDescription>{t("billing.title")}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Plan Info */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <h3 className="text-2xl font-bold">{planName}</h3>
                <Badge className={getStatusColor(subscription?.status)}>
                  {getStatusLabel(subscription?.status, t)}
                </Badge>
                {isBeta && (
                  <Badge
                    variant="outline"
                    className="border-emerald-500 text-emerald-600 dark:text-emerald-400"
                  >
                    BETA
                  </Badge>
                )}
              </div>
              <p className="text-muted-foreground text-sm">
                {customPriceLabel ??
                  (currentPlan === "FREE"
                    ? t("billing.freeForever")
                    : isPaidPlan(currentPlan)
                      ? `${formatCurrency(
                          PLAN_PRICING[currentPlan][priceCurrency].monthly,
                          priceCurrency,
                          intlLocale
                        )}${t("billing.perMonth")}`
                      : t("profile.subscription.pricing.enterprise"))}
              </p>
              {customPriceLabel && (
                <p className="text-muted-foreground text-xs">
                  {customPricePending
                    ? t("billing.customPricePending.note")
                    : isBeta
                      ? t("billing.customPriceNoteBeta")
                      : t("billing.customPriceNoteStripe")}
                </p>
              )}
            </div>
            {subscription?.plan === "POS" && (
              <Button
                onClick={handleUpgrade}
                variant="outline"
                className="w-full shrink-0 sm:w-auto"
              >
                {t("billing.upgradeToPro")}
              </Button>
            )}
          </div>

          {/* Billing Period */}
          {subscription?.currentPeriodEnd && (
            <div className="flex items-center gap-2 rounded-lg border p-4">
              <Calendar className="text-muted-foreground h-5 w-5" />
              <div className="flex-1">
                <p className="text-sm font-medium">
                  {isLifetimePeriod(subscription.currentPeriodEnd)
                    ? t("billing.lifetime")
                    : trialRunning
                      ? t("billing.trial.ends")
                      : t("billing.nextBilling")}
                </p>
                {!isLifetimePeriod(subscription.currentPeriodEnd) && (
                  <p className="text-muted-foreground text-sm">
                    {formatDate(subscription.currentPeriodEnd, "PPP")}
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Store Usage */}
          {storeUsage && (
            <div className="flex items-center gap-2 rounded-lg border p-4">
              <Store className="text-muted-foreground h-5 w-5" />
              <div className="flex-1">
                <p className="text-sm font-medium">{t("billing.storeUsage")}</p>
                <p className="text-muted-foreground text-sm">
                  {storeUsage.current} /{" "}
                  {/* An unlimited plan's Infinity arrives as null: JSON has no Infinity. */}
                  {storeUsage.limit == null || !Number.isFinite(storeUsage.limit)
                    ? t("billing.unlimited")
                    : storeUsage.limit}{" "}
                  {t("billing.stores")}
                </p>
                {storeLimitState !== "room" && (
                  <p className="text-muted-foreground mt-1 text-xs">
                    {t("billing.moreStoresNeed").replace(
                      "{plan}",
                      PLAN_LABELS[minPlanForStores(storeUsage.current + 1)]
                    )}
                  </p>
                )}
              </div>
              {/* Any paid plan can be full (Operations stops at three), and a
                  business can sit OVER its limit after a downgrade — its stores
                  keep working, it just can't add another. */}
              {storeLimitState !== "room" && (
                <Badge variant={storeLimitState === "over" ? "destructive" : "secondary"}>
                  {storeLimitState === "over" ? t("billing.overLimit") : t("billing.limitReached")}
                </Badge>
              )}
            </div>
          )}

          {/* Actions */}
          {isBeta ? (
            <div className="space-y-2 border-t pt-6">
              <p className="text-muted-foreground text-sm">{t("billing.betaAccount")}</p>
              <BetaPlanSwitcher currentPlan={subscription?.plan ?? "FREE"} />
            </div>
          ) : canManage || canCancel ? (
            <div className="flex flex-wrap gap-3 border-t pt-6">
              {canManage && (
                <Button
                  onClick={handleManagePayment}
                  disabled={actionLoading}
                  variant="outline"
                  className="gap-2"
                >
                  {actionLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <ExternalLink className="h-4 w-4" />
                  )}
                  {t("billing.managePayment")}
                </Button>
              )}

              {canCancel && (
                <Button
                  onClick={handleCancelSubscription}
                  disabled={actionLoading}
                  variant="destructive"
                  className="gap-2"
                >
                  {actionLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <XCircle className="h-4 w-4" />
                  )}
                  {t("billing.cancelSubscription")}
                </Button>
              )}
            </div>
          ) : (
            <div className="space-y-3 border-t pt-6">
              <p className="text-muted-foreground text-sm">
                {t(
                  currentPlan === "FREE"
                    ? "billing.notStripeManaged"
                    : "billing.notStripeManagedPaid"
                ).replace("{plan}", planName)}
              </p>
              {(subscription?.plan === "FREE" || subscription?.plan === "POS") && (
                <Button onClick={handleUpgrade} className="gap-2">
                  <ArrowUpCircle className="h-4 w-4" />
                  {t("billing.viewPlans")}
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* An unpaid admin quote comes first: switching plans around it would
          leave the quote dangling, so the plans wait until it is settled. */}
      {storeId && <ClaudeConnectorPromo surface="billing" storeId={storeId} />}
      {!customPricePending && (
        <PlanCards currentPlan={currentPlan} mode={planChangeMode} currency={priceCurrency} />
      )}
      {confirmDialog}
    </div>
  );
}

function BillingLoadingSkeleton() {
  return (
    <div className="container mx-auto max-w-5xl space-y-6 py-8">
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-64" />
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-20 w-full" />
          <Skeleton className="h-10 w-32" />
        </CardContent>
      </Card>
    </div>
  );
}

function NoSubscriptionState() {
  const router = useRouter();
  const { t } = useI18n();

  return (
    <div className="container mx-auto max-w-5xl py-16">
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
          <CreditCard className="text-muted-foreground mb-4 h-16 w-16" />
          <h2 className="mb-2 text-xl sm:text-2xl font-semibold sm:font-bold">{t("billing.noSubscription")}</h2>
          <p className="text-muted-foreground mb-6">{t("billing.noSubscriptionDesc")}</p>
          <Button onClick={() => router.push("/pricing#plans")} size="lg" className="gap-2">
            <ArrowUpCircle className="h-5 w-5" />
            {t("billing.viewPlans")}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
