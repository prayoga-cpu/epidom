"use client";

import { localizeServerMessage } from "@/lib/i18n/server-messages";
import { useEffect, useMemo, useState } from "react";
import { useI18n } from "@/components/lang/i18n-provider";
import { StoreCard } from "./store-card";
import { AdminCard } from "./admin-card";
import { CreateStoreDialog } from "./create-store-dialog";
import { FinishSetupBanner } from "./finish-setup-banner";
import { useStores } from "../hooks/use-stores";
import { useStoreOverviews } from "../hooks/use-store-overviews";
import { useSubscriptionStatus } from "../hooks/use-subscription-status";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle, Store, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useSession } from "@/lib/auth-client";
import { isAdminEmail } from "@/lib/admin";
import {
  PARTNER_PAGE_PATH,
  hasAnyAdminAccess,
  type AdminAccessSummary,
} from "@/config/admin-sections.config";
import { isUnauthorizedError } from "@/lib/api/unauthorized";
import { minPlanForStores, upgradeHrefFor, type PlanTier } from "@/lib/plans/entitlements";
import {
  clearWizardRedirect,
  gatekeeperVerdict,
  rememberWizardRedirect,
  setupSkipped,
  wizardRedirectedRecently,
  type GatekeeperProfile,
} from "../lib/stores-gatekeeper";

/**
 * Where the gatekeeper stands: still asking the profile, sending the account
 * to /onboarding, or letting it stay (with the business's country and
 * timezone for the Create a store dialog's defaults, and whether the account
 * owns a business at all).
 */
type GateState =
  | { status: "pending" }
  | { status: "redirecting" }
  | {
      status: "stay";
      businessCountry: string | null;
      businessTimezone: string | null;
      hasBusiness: boolean;
      /** Setup was left before its last Confirm (skipped on the plan questions): offer to finish it. */
      setupUnfinished: boolean;
      /** Admin pages / partner page the account may open (null when unknown). */
      adminAccess: AdminAccessSummary | null;
    };

export function StoresContainer() {
  const { t } = useI18n();
  const queryClient = useQueryClient();
  const { data: stores, isLoading, error, refetch } = useStores();
  // The account has no live session — it expired or was revoked while this page
  // was open (the proxy only checks that a session cookie exists, and the layout
  // only guards a fresh load). Signing in is the only way forward, so go there
  // rather than park on a "Try Again" that can never work. Hard navigation, for
  // the same reason as the onboarding redirect below.
  const unauthorized = isUnauthorizedError(error);
  useEffect(() => {
    if (unauthorized) window.location.href = "/login";
  }, [unauthorized]);
  // Branding and summary for the cards. Fetched alongside the list, never
  // waited on: the cards render from useStores and fill in when this lands,
  // and if it fails they simply go without.
  const { data: overviews, isLoading: overviewsLoading } = useStoreOverviews(!unauthorized);
  const overviewById = useMemo(
    () => new Map((overviews ?? []).map((overview) => [overview.storeId, overview])),
    [overviews]
  );
  // The currency each store really uses, for the Create a store dialog's
  // "copies another currency" warning (a legacy store's country often says nothing).
  const currencyById = useMemo(
    () =>
      Object.fromEntries((overviews ?? []).map((overview) => [overview.storeId, overview.currency])),
    [overviews]
  );
  const { data: subscriptionStatus, isLoading: isLoadingSubscription } = useSubscriptionStatus();
  const [isActivating, setIsActivating] = useState(false);
  const { data: session } = useSession();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  // The hardcoded emails know right away; everyone else (DB-flag admins,
  // accounts given some admin pages, partners) once the profile is in.

  async function handleActivateFree() {
    setIsActivating(true);
    try {
      const res = await fetch("/api/subscriptions/activate-free", { method: "POST" });
      if (res.ok) {
        await queryClient.invalidateQueries({ queryKey: ["subscription-status"] });
        await queryClient.invalidateQueries({ queryKey: ["stores"] });
      }
    } finally {
      setIsActivating(false);
    }
  }
  /**
   * GATEKEEPER LOGIC:
   * Protects the /stores route from incomplete owners (see gatekeeperVerdict):
   * an owner with no business/store, or whose setup wizard is still in
   * progress, belongs on /onboarding. Linked staff logins never go there.
   * Until the answer is in, the page keeps its skeleton so neither the empty
   * state nor the grid flashes before a redirect. A failed check lets the
   * page render as before (fail open).
   */
  const [gate, setGate] = useState<GateState>({ status: "pending" });
  const gateAccess = gate.status === "stay" ? gate.adminAccess : null;
  const adminCardAccess: AdminAccessSummary = {
    full: isAdminEmail(session?.user?.email) || gateAccess?.full === true,
    sections: gateAccess?.sections ?? [],
    partner: gateAccess?.partner === true,
  };
  const isAdmin = mounted && hasAnyAdminAccess(adminCardAccess);
  useEffect(() => {
    let cancelled = false;
    const stay = (profile?: GatekeeperProfile | null) => {
      if (cancelled) return;
      setGate({
        status: "stay",
        businessCountry: profile?.business?.country ?? null,
        businessTimezone: profile?.business?.timezone ?? null,
        hasBusiness: !!profile?.business,
        setupUnfinished: gatekeeperVerdict(profile) === "wizard-unfinished",
        adminAccess:
          (profile as { adminAccess?: AdminAccessSummary } | null | undefined)?.adminAccess ?? null,
      });
    };

    const checkCompliance = async () => {
      try {
        const res = await fetch("/api/user/profile");
        if (!res.ok) return stay();
        const { data: profile } = (await res.json()) as { data?: GatekeeperProfile | null };
        // Checked before any side effect: a discarded run (StrictMode's double
        // effect) must not record a redirect the live run would then skip.
        if (cancelled) return;
        const verdict = gatekeeperVerdict(profile);
        // Setup was skipped on purpose: stay. With no store, Create a store is
        // here; with the store saved (skipped on the plan questions), the
        // banner offers the last step instead of forcing it.
        if ((verdict === "no-store" || verdict === "wizard-unfinished") && setupSkipped()) {
          return stay(profile);
        }
        if (verdict === "partner-page") {
          setGate({ status: "redirecting" });
          window.location.href = PARTNER_PAGE_PATH;
          return;
        }
        if (verdict === "stay") {
          clearWizardRedirect();
          return stay(profile);
        }
        // Loop breaker: right after sending an owner to finish the wizard, a
        // second landing here means /onboarding sent them back (or they chose
        // to leave it) — let them stay rather than bounce forever.
        if (verdict === "wizard-unfinished") {
          if (wizardRedirectedRecently()) return stay(profile);
          rememberWizardRedirect();
        }
        setGate({ status: "redirecting" });
        // Hard navigation, not router.replace(): a soft/client navigation here
        // can replay a stale cached "redirect to /login" from an earlier
        // unauthenticated visit to /onboarding (Next.js client router cache),
        // looping the freshly-authenticated user back to the login page.
        window.location.href = "/onboarding";
      } catch (error) {
        console.error("Gatekeeper compliance check failed", error);
        stay();
      }
    };

    checkCompliance();
    return () => {
      cancelled = true;
    };
  }, []);
  const gateDecided = gate.status === "stay";
  // The skeleton covers both the stores fetch and the gatekeeper's answer.
  const showSkeleton = isLoading || !gateDecided;
  // A linked staff login: every store it can see is one it works at, so there
  // is no plan of its own to upgrade and no store of its own to create here.
  // Not an owner who is also staff elsewhere: with a business of their own
  // (even one whose last store was deleted) they keep Create a store, since
  // the gatekeeper lets any staff-linked account stay here.
  const ownsBusiness = gate.status === "stay" && gate.hasBusiness;
  const isStaffOnly =
    !ownsBusiness && !!stores?.length && stores.every((store) => store.accessRole === "staff");

  /**
   * Render create store button based on subscription status
   */
  const renderCreateStoreButton = () => {
    // Loading state - show skeleton button that matches actual button size
    // Width matches the "Activate the free plan" button:
    // - Mobile: w-full (matches button's w-full)
    // - Desktop: fixed width that approximates button's content-based width (w-auto)
    // Label + ArrowRight icon + padding ≈ 200px (sm) to 220px (md)
    // Also held while the gatekeeper decides: the Create a store dialog takes
    // the business's country from its answer.
    if (isLoadingSubscription || showSkeleton) {
      return (
        <Skeleton className="h-9 w-full rounded-full sm:h-10 sm:w-[200px] md:h-11 md:w-[220px]" />
      );
    }

    if (isStaffOnly) return null;

    const hasSubscription = subscriptionStatus?.hasSubscription ?? false;
    const subscription = subscriptionStatus?.subscription;
    const storeUsage = subscriptionStatus?.storeUsage;

    // Calculate canCreateMore from both subscription status and current stores count
    // This provides real-time check even if subscription-status cache is stale
    const canCreateMoreFromSubscription = storeUsage?.canCreateMore ?? false;
    const storeLimit = storeUsage?.limit;
    // Only stores this account owns count toward its plan: GET /api/stores also
    // lists the store where the account works as linked staff (accessRole
    // "staff"), which the server's limit check never counts.
    const ownedStoreCount = (stores ?? []).filter((store) => store.accessRole !== "staff").length;

    // If we have store limit info, calculate directly from the owned stores
    // This ensures button updates immediately after creating a store
    // ENTERPRISE (limit = Infinity) always allows creating; FREE/POS stop at 1
    // and OPERATIONS at 3 (PLAN_MAX_STORES)
    const canCreateMore =
      storeLimit === Infinity || storeLimit === null
        ? true // ENTERPRISE: unlimited stores
        : storeLimit !== undefined
          ? ownedStoreCount < storeLimit // Calculate from current count
          : canCreateMoreFromSubscription; // Fallback to subscription status

    // No subscription - activate the free plan directly (no payment step);
    // the Create a store button replaces this once it is active.
    if (!hasSubscription || subscription?.status !== "ACTIVE") {
      return (
        <Button
          size="lg"
          onClick={handleActivateFree}
          disabled={isActivating}
          style={{ background: "var(--epi-gold-500)", color: "var(--epi-navy-900)" }}
          className="w-full rounded-full px-4 py-2.5 text-xs font-semibold shadow-md transition-all hover:opacity-90 hover:shadow-lg sm:w-auto sm:px-6 sm:py-3 sm:text-sm md:px-8 md:py-3.5 md:text-base"
        >
          {isActivating ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              {t("stores.activateFreePlan")}
              <ArrowRight className="ml-1.5 h-3.5 w-3.5 sm:ml-2 sm:h-4 sm:w-4" />
            </>
          )}
        </Button>
      );
    }

    // Has subscription but the store limit is reached: the plans page, on the
    // lowest plan that fits one more store (Operations from FREE/POS,
    // Enterprise from Operations at 3 — the limit error names the same plan).
    // It used to call activate-free, which only re-granted the FREE plan and
    // changed nothing.
    if (!canCreateMore) {
      return (
        <Button
          asChild
          size="lg"
          style={{ background: "var(--epi-gold-500)", color: "var(--epi-navy-900)" }}
          className="w-full rounded-full px-4 py-2.5 text-xs font-semibold shadow-md transition-all hover:opacity-90 hover:shadow-lg sm:w-auto sm:px-6 sm:py-3 sm:text-sm md:px-8 md:py-3.5 md:text-base"
        >
          <Link href={upgradeHrefFor(minPlanForStores(ownedStoreCount + 1))}>
            {t("stores.upgradePlan")}
            <ArrowRight className="ml-1.5 h-3.5 w-3.5 sm:ml-2 sm:h-4 sm:w-4" />
          </Link>
        </Button>
      );
    }

    // Has subscription and can create more - show CreateStoreDialog
    return (
      <CreateStoreDialog
        businessCountry={gate.status === "stay" ? gate.businessCountry : null}
        businessTimezone={gate.status === "stay" ? gate.businessTimezone : null}
        sourceCurrencyById={currencyById}
      />
    );
  };

  return (
    <div className="bg-background flex h-full flex-col overflow-hidden">
      {/* Header Section - Enhanced with subtle gradient */}
      <div className="border-border bg-card shrink-0 border-b">
        <div className="mx-auto w-full max-w-7xl px-4 py-3 sm:px-6 sm:py-4 md:px-8 md:py-6">
          {/* Title and Create Button */}
          <div className="animate-slide-up flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <h1 className="text-foreground text-xl font-semibold sm:font-bold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
              {t("stores.title")}
            </h1>
            <div className="w-full shrink-0 sm:w-auto">{renderCreateStoreButton()}</div>
          </div>
        </div>
      </div>

      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-7xl px-4 py-4 sm:px-6 sm:py-5 md:px-8 md:py-6 lg:py-8">
          {gate.status === "stay" && gate.setupUnfinished && !showSkeleton ? (
            <FinishSetupBanner />
          ) : null}

          {/* Loading State (also while the gatekeeper decides — no flash before a redirect) */}
          {showSkeleton && (
            <div className="animate-slide-up-delayed grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 md:gap-5 lg:gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="space-y-2 sm:space-y-3">
                  <Skeleton className="aspect-video w-full rounded-xl" />
                  <Skeleton className="h-5 w-3/4 sm:h-6" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))}
            </div>
          )}

          {/* Error State */}
          {error && !showSkeleton && !unauthorized && (
            <div className="animate-slide-up-delayed flex min-h-[calc((100vh-250px)/var(--app-zoom,1))] items-center justify-center px-4 py-8 text-center sm:min-h-[calc((100vh-300px)/var(--app-zoom,1))] sm:py-12 md:py-16">
              <div className="w-full max-w-md">
                <AlertCircle className="text-destructive mx-auto mb-4 h-10 w-10 sm:h-12 sm:w-12" />
                <p className="text-foreground mb-2 text-base font-semibold sm:text-lg">
                  {t("stores.errorLoading") || "Failed to load stores"}
                </p>
                <p className="text-muted-foreground mb-6 text-sm sm:text-base">
                  {localizeServerMessage(error.message) || t("common.validation.unexpectedError")}
                </p>
                <Button onClick={() => refetch()} variant="outline" className="w-full sm:w-auto">
                  {t("common.routeError.tryAgain")}
                </Button>
              </div>
            </div>
          )}

          {/* Empty State - Enhanced with visual and CTA */}
          {!showSkeleton && !error && stores?.length === 0 && (
            <div className="animate-slide-up-delayed flex min-h-[calc((100vh-250px)/var(--app-zoom,1))] items-center justify-center px-4 py-8 text-center sm:min-h-[calc((100vh-300px)/var(--app-zoom,1))] sm:py-12 md:py-16">
              <div className="mx-auto w-full max-w-md">
                {/* Visual Icon */}
                <div className="bg-muted mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full sm:mb-6 sm:h-20 sm:w-20 md:h-24 md:w-24">
                  <Store className="text-muted-foreground h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12" />
                </div>

                {/* Text Content */}
                <h3 className="text-foreground mb-2 text-lg font-semibold sm:mb-3 sm:text-xl md:text-2xl">
                  {t("stores.noStores")}
                </h3>
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed sm:mb-6 sm:text-base md:text-lg">
                  {t("stores.createFirst")}
                </p>

                {/* CTA Button */}
                <div className="flex justify-center">{renderCreateStoreButton()}</div>
              </div>
            </div>
          )}

          {/* Stores Grid */}
          {!showSkeleton && !error && stores && stores.length > 0 && (
            <div className="animate-slide-up-delayed grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:grid-cols-3 md:gap-5 lg:gap-6 xl:gap-8">
              {/* Show loading skeleton for store cards while subscription status is loading */}
              {isLoadingSubscription
                ? [...Array(stores.length)].map((_, i) => (
                    <div key={`skeleton-${i}`} className="space-y-2 sm:space-y-3">
                      <Skeleton className="aspect-video w-full rounded-xl" />
                      <Skeleton className="h-5 w-3/4 sm:h-6" />
                      <Skeleton className="h-4 w-1/2" />
                    </div>
                  ))
                : stores.map((store) => {
                    // Only block stores if subscription status is loaded and not active
                    // Don't block during loading to prevent false "upgrade" messages
                    const hasActiveSubscription =
                      subscriptionStatus?.hasSubscription &&
                      subscriptionStatus?.subscription?.status === "ACTIVE";
                    // Only set blocked if subscription status is loaded (not undefined)
                    // This prevents showing blocked state during loading
                    const isBlocked = subscriptionStatus !== undefined && !hasActiveSubscription;
                    // One subscription per business, so every store under it
                    // shares the same plan — cheap to compute here rather
                    // than a per-card query.
                    const currentPlan: PlanTier =
                      (subscriptionStatus?.subscription?.plan as PlanTier) ?? "FREE";

                    return (
                      <StoreCard
                        key={store.id}
                        store={store}
                        // The plan that gates a staff card is the OWNER's, which
                        // the POS layout enforces on entry — never this account's.
                        isBlocked={store.accessRole === "staff" ? false : isBlocked}
                        currentPlan={currentPlan}
                        overview={overviewById.get(store.id) ?? null}
                        overviewLoading={overviewsLoading}
                      />
                    );
                  })}
              {!isLoadingSubscription && isAdmin && <AdminCard access={adminCardAccess} />}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
