"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pencil } from "lucide-react";
import { EditPersonalInfoDialog } from "./edit-personal-info-dialog";
import { useI18n } from "@/components/lang/i18n-provider";
import { normalizeDefaultLanding } from "@/lib/last-visited";

interface PersonalInfoCardProps {
  user: {
    id: string;
    name?: string | null;
    email: string;
    phone?: string | null;
    locale: "en" | "fr" | "id" | "th" | undefined;
    timezone: string;
    rememberLastVisited?: boolean;
    defaultLanding?: string;
  };
  onUpdate?: () => void;
}

export function PersonalInfoCard({ user, onUpdate }: PersonalInfoCardProps) {
  const [editOpen, setEditOpen] = useState(false);
  const { t } = useI18n();

  const getLanguageLabel = (locale?: string) => {
    switch (locale) {
      case "en":
        return t("common.language.en");
      case "fr":
        return t("common.language.fr");
      case "id":
        return t("common.language.id");
      case "th":
        return t("common.language.th");
      default:
        return locale || t("common.notAvailable");
    }
  };

  const infoItems = [
    { label: t("auth.name"), value: user.name || "—" },
    { label: t("auth.email"), value: user.email },
    { label: t("profile.personal.phone"), value: user.phone || "—" },
    { label: t("profile.personal.language"), value: getLanguageLabel(user.locale) },
    { label: t("profile.personal.timezone"), value: user.timezone || "—" },
    {
      label: t("profile.personal.defaultLanding"),
      value: t(`profile.personal.landingOptions.${normalizeDefaultLanding(user.defaultLanding)}`),
    },
    {
      label: t("profile.personal.rememberLastVisited"),
      value:
        user.rememberLastVisited ?? true
          ? t("profile.feesAndTaxes.enabled")
          : t("profile.feesAndTaxes.disabled"),
    },
  ];

  return (
    <>
      <Card className="h-full border-2">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle className="text-base font-semibold sm:text-xl sm:font-bold">{t("profile.personal.title")}</CardTitle>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setEditOpen(true)}
            className="h-9 w-9 gap-0 p-0 sm:h-auto sm:w-auto sm:gap-2 sm:px-3"
          >
            <Pencil className="h-4 w-4" />
            <span className="hidden sm:inline">{t("profile.actions.edit")}</span>
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            {infoItems.map((item, index) => (
              <div key={index} className="min-w-0 space-y-1">
                <p className="text-muted-foreground text-sm font-medium">{item.label}</p>
                <p className="text-base font-semibold break-words">{item.value}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <EditPersonalInfoDialog
        open={editOpen}
        onOpenChange={setEditOpen}
        user={user}
        onUpdate={onUpdate}
      />
    </>
  );
}
