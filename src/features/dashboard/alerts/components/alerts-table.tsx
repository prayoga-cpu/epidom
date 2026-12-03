"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { useI18n } from "@/components/lang/i18n-provider";
import { type LowStockAlert } from "@/features/dashboard/shared/hooks/use-alerts";
import { AlertCircle, ShoppingCart, Package2 } from "lucide-react";

interface AlertsTableProps {
  alerts: LowStockAlert[];
  storeId: string;
  onViewDetails?: (alert: LowStockAlert) => void;
}

export function AlertsTable({ alerts, storeId, onViewDetails }: AlertsTableProps) {
  const { t, formatDate } = useI18n();
  const router = useRouter();

  // Group alerts by supplier
  const alertsBySupplier = useMemo(() => {
    if (!alerts || alerts.length === 0) return [];

    const grouped = new Map<string, Array<LowStockAlert>>();
    const noSupplierAlerts: LowStockAlert[] = [];

    alerts.forEach((alert) => {
      // Check if alert has suppliers
      if (!alert.suppliers || alert.suppliers.length === 0) {
        noSupplierAlerts.push(alert);
        return;
      }

      // Group by preferred supplier or first supplier
      const preferredSupplier = alert.suppliers.find((s) => s.isPreferred);
      const supplier = preferredSupplier || alert.suppliers[0];

      const supplierKey = supplier.name;

      if (!grouped.has(supplierKey)) {
        grouped.set(supplierKey, []);
      }

      grouped.get(supplierKey)!.push(alert);
    });

    // Convert to array and add supplier info
    const result = Array.from(grouped.entries()).map(([supplierName, items]) => {
      const firstItem = items[0];
      const supplier =
        firstItem.suppliers.find((s) => s.name === supplierName) || firstItem.suppliers[0];

      return {
        supplier: {
          id: supplier.id,
          name: supplierName,
        },
        items,
      };
    });

    // Add materials without suppliers at the end
    if (noSupplierAlerts.length > 0) {
      result.push({
        supplier: {
          id: "no-supplier",
          name: t("alerts.noSupplierAssigned"),
        },
        items: noSupplierAlerts,
      });
    }

    return result;
  }, [alerts, t]);

  if (alertsBySupplier.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <div className="bg-primary/10 mb-4 rounded-full p-3">
            <AlertCircle className="text-primary h-6 w-6" />
          </div>
          <h3 className="mb-2 text-lg font-semibold">{t("alerts.noActiveAlerts")}</h3>
          <p className="text-muted-foreground text-sm">{t("alerts.noActiveAlertsDescription")}</p>
        </CardContent>
      </Card>
    );
  }

  const goToStock = (params: Record<string, string>) => {
    const search = new URLSearchParams({ tab: "stock", ...params });
    router.push(`/store/${storeId}/management?${search.toString()}`);
  };

  return (
    <section className="space-y-3 sm:space-y-6">
      {alertsBySupplier.map((supplierGroup, idx) => (
        <div
          key={idx}
          className="bg-card relative z-0 rounded-xl border p-3 shadow-md transition-shadow hover:z-10 hover:shadow-lg sm:p-5"
        >
          {/* Supplier Header */}
          <div className="mb-2 flex flex-row items-center justify-between gap-2 sm:mb-4 sm:gap-4">
            <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
              <p
                className={onViewDetails ? "cursor-pointer truncate text-base font-semibold" : "truncate text-base font-semibold"}
                onClick={onViewDetails ? () => onViewDetails(supplierGroup.items[0]) : undefined}
              >
                {supplierGroup.supplier.name}
              </p>
            </div>
            <Badge variant="destructive">
              {t("alerts.table.lowStock")} ({supplierGroup.items.length})
            </Badge>
          </div>

          {/* Materials Table with Progress Bars */}
          <div className="overflow-x-auto">
            <div className="sm:min-w-[580px]">
              <div className="overflow-hidden rounded-lg border shadow-sm">
                <div className="from-foreground/90 to-foreground/80 text-background hidden bg-gradient-to-r px-4 py-3 text-xs font-bold sm:flex">
                  <div className="w-2/6">{t("alerts.table.material")}</div>
                  <div className="w-2/6 text-center">{t("alerts.table.stockLevel")}</div>
                  <div className="w-1/6 text-center">{t("alerts.table.currentStock")}</div>
                  <div className="w-1/6 text-center">{t("alerts.table.minStock")}</div>
                </div>
                <ul className="divide-border divide-y">
                  {supplierGroup.items.map((alert) => (
                    <li
                      key={alert.id}
                      className="hover:bg-muted/30 px-3 py-2 text-sm transition-colors max-sm:grid max-sm:grid-cols-[1fr_auto] max-sm:items-center max-sm:gap-x-3 max-sm:gap-y-1 sm:flex sm:items-center sm:px-4 sm:py-3"
                    >
                      <div className="font-medium sm:w-2/6">
                        {alert.materialName}
                        <span className="text-muted-foreground ml-2 text-xs">({alert.materialSku})</span>
                      </div>
                      <div className="max-sm:col-start-1 max-sm:row-start-2 sm:w-2/6 sm:px-3">
                        <Progress
                          value={Math.min(alert.stockPercentage, 100)}
                          className="bg-muted h-2 [&>div]:bg-red-600"
                        />
                      </div>
                      <div className="font-semibold text-red-600 max-sm:col-start-2 max-sm:row-start-1 max-sm:text-right sm:w-1/6 sm:text-center dark:text-red-400">
                        {Number(alert.currentStock)} {alert.unit}
                      </div>
                      <div className="font-semibold text-emerald-600 max-sm:col-start-2 max-sm:row-start-2 max-sm:text-right max-sm:text-xs sm:w-1/6 sm:text-center dark:text-emerald-400">
                        <span className="text-muted-foreground font-normal sm:hidden">{t("alerts.table.minStock")} </span>
                        {Number(alert.minStock)} {alert.unit}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Action Buttons — deep-link into Management's Stock tab, where
              reordering/refilling now lives. */}
          <div className="mt-3 flex flex-wrap justify-end gap-2 sm:mt-4">
            {supplierGroup.supplier.id === "no-supplier" ? (
              <Button variant="outline" size="sm" disabled>
                {t("alerts.actions.noSupplier")}
              </Button>
            ) : (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => goToStock({ supplierId: supplierGroup.supplier.id })}
                  className="gap-2"
                >
                  <Package2 className="h-4 w-4" />
                  {t("alerts.bulkOrder.button")}
                </Button>
                <Button
                  variant="default"
                  size="sm"
                  onClick={() => goToStock({ highlight: supplierGroup.items[0].materialId })}
                  className="gap-2"
                >
                  <ShoppingCart className="h-4 w-4" />
                  {t("alerts.actions.createOrder")}
                </Button>
              </>
            )}
          </div>

          {/* Date Footer */}
          <div className="mt-2 text-right sm:mt-3">
            <span className="text-muted-foreground text-xs">
              {formatDate(supplierGroup.items[0].createdAt)}
            </span>
          </div>
        </div>
      ))}
    </section>
  );
}
