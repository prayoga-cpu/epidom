"use client";

import { localizeServerMessage } from "@/lib/i18n/server-messages";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useI18n } from "@/components/lang/i18n-provider";
import { useConfirm } from "@/components/ui/use-confirm";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog } from "@/components/ui/dialog";
import { FormDialogLayout } from "@/components/ui/form-dialog-layout";
import { Input } from "@/components/ui/input";
import { PhoneInput } from "@/components/ui/phone-input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { createStaffSchema, type CreateStaffInput } from "@/lib/validation/operations.schemas";
import { phoneSchema, optionalEmailSchema } from "@/lib/validation/common.schemas";
import type { ZodType } from "zod";
import { apiClient, ApiClientError } from "@/lib/api/client";
import {
  UserRound,
  Plus,
  Pencil,
  UserX,
  Crown,
  Mail,
  Loader2,
  ChevronDown,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { usePhone } from "@/hooks/use-phone";
import type { StaffRole } from "@prisma/client";
import {
  STAFF_ROLE_LABEL_KEYS,
  staffRoleLabel,
} from "@/features/dashboard/shared/lib/staff-role-label";
import { useOwnerPinStatus } from "@/features/dashboard/shared/hooks/use-owner-pin";
import { SetOwnerPinDialog } from "@/features/dashboard/shared/set-owner-pin-dialog";
import { PageAccessChecklist } from "./page-access-checklist";
import {
  ROLE_DEFAULT_PAGES,
  STAFF_ROLE_TEMPLATES,
  isBaseRoleTemplate,
} from "@/config/staff-permissions.config";
import { getStaffInviteUi } from "@/features/dashboard/shared/lib/staff-invite-ui";

interface StaffMember {
  id: string;
  name: string;
  username: string | null;
  email: string | null;
  whatsapp: string | null;
  role: StaffRole;
  customRoleLabel: string | null;
  allowedPages: string[];
  isActive: boolean;
  inviteStatus: string | null;
  payType: "HOURLY" | "MONTHLY" | "SALES" | "NONE";
  payRate: number | null;
  overtimeRate: number | null;
  allowances: StaffAllowance[];
  contractType: "FREELANCE" | "PART_TIME" | "FULL_TIME" | "CONTRACT" | null;
  /** A real Epidom sign-in is linked to this member (their emailed invite was
   * claimed, which is what verifies the email). Derived server-side. */
  hasLinkedAccount?: boolean;
  /** A sign-in invite was sent and hasn't been claimed or expired yet. */
  hasPendingAccountInvite?: boolean;
  createdAt: string;
}

type AllowanceBasis = "PER_DAY" | "PER_MONTH";

interface StaffAllowance {
  id: string;
  name: string;
  amount: number;
  basis: AllowanceBasis;
}

/** An allowance row being edited — strings, so a half-typed amount isn't coerced. */
interface AllowanceDraft {
  key: string;
  name: string;
  amount: string;
  basis: AllowanceBasis;
}

interface StaffClientProps {
  storeId: string;
  currentUserId: string;
  currentUserName: string;
  currentUserEmail: string;
  /** e.g. "GMT+7" — the store's business timezone, which is the clock the
   * midnight PIN-session expiry (see src/lib/staff-session.ts) actually runs
   * on, not the viewer's own browser timezone. */
  storeTimeZoneLabel: string;
}

/** Sentinel Select value for the OWNER row's locked, unchangeable role —
 * OWNER isn't itself one of STAFF_ROLE_TEMPLATES (an owner's own access
 * can't be edited via a job-title template), so it needs its own value. */
const OWNER_TEMPLATE_VALUE = "OWNER";

// useLayoutEffect warns when the component is rendered on the server.
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

// Mirrors the backend `usernameSchema` character set (lowercase letters,
// numbers, underscore, dot) so invalid characters never reach submit —
// strips/lowercases live instead of only surfacing a validation error.
function formatUsernameInput(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9_.]/g, "");
}

// Emails can't contain whitespace and are treated case-insensitively
// elsewhere in the app (see `optionalEmailSchema`) — strip/lowercase live
// instead of only catching it on submit.
function formatEmailInput(value: string): string {
  return value.replace(/\s/g, "").toLowerCase();
}

// Runs a field's own Zod schema outside of full-form validation, for the
// Edit Staff dialog's plain useState fields (no react-hook-form there).
function firstZodError(schema: ZodType<unknown>, value: string): string | null {
  const result = schema.safeParse(value);
  return result.success ? null : (result.error.issues[0]?.message ?? null);
}

const STAFF_FIELD_LABEL_KEYS: Record<string, string> = {
  name: "common.name",
  username: "pages.staffUsername",
  email: "common.email",
  whatsapp: "pages.staffWhatsappNumber",
  role: "pages.staffRole",
  customRoleLabel: "pages.staffCustomRoleLabel",
  pin: "pages.staffFieldPin",
  payRate: "pages.staffPayRate",
  contractType: "pages.staffContractType",
};

// The API's 400 response message is a generic "Validation failed" — the
// actually-useful per-field reason lives in `error.details.fieldErrors`
// (Zod's `.flatten()` shape) and was previously discarded, leaving the toast
// unable to tell the owner which field broke (e.g. a leftover non-phone
// value in WhatsApp Number).
function describeStaffError(
  err: unknown,
  fallback: string,
  t: (key: string) => string
): string {
  if (err instanceof ApiClientError) {
    const fieldErrors = (
      err.response.error.details as { fieldErrors?: Record<string, string[]> } | undefined
    )?.fieldErrors;
    const firstEntry = fieldErrors && Object.entries(fieldErrors).find(([, msgs]) => msgs?.length);
    if (firstEntry) {
      const [field, [message]] = firstEntry;
      const labelKey = STAFF_FIELD_LABEL_KEYS[field];
      return `${labelKey ? t(labelKey) : field}: ${message}`;
    }
    return err.message || fallback;
  }
  return err instanceof Error ? err.message : fallback;
}

/** The real-sign-in status of a staff member — deliberately separate from the
 * `inviteStatus` badges beside it, which only ever meant "a PIN email was sent". */
function AccountBadge({
  member,
  t,
}: {
  member: Pick<StaffMember, "hasLinkedAccount" | "hasPendingAccountInvite">;
  t: (key: string) => string;
}) {
  if (member.hasLinkedAccount) {
    return (
      <Badge
        variant="outline"
        className="gap-1 border-emerald-400 text-emerald-600 max-sm:text-emerald-700 max-sm:dark:text-emerald-400"
      >
        <ShieldCheck className="h-3 w-3" aria-hidden />
        {t("pages.staffAccountLinked")}
      </Badge>
    );
  }
  if (member.hasPendingAccountInvite) {
    return (
      <Badge
        variant="outline"
        className="border-amber-400 text-amber-600 max-sm:text-amber-700 max-sm:dark:text-amber-400"
      >
        {t("pages.staffAccountInvitePending")}
      </Badge>
    );
  }
  return null;
}

/** Contact Details and Contract are both fully optional, and most staff
 * rows never fill them in — a new staffer starts these collapsed (nothing
 * to show yet, click to open and fill), while editing an existing one
 * starts expanded only when it already has something in it (see the two
 * call sites' `defaultOpen`/`open` wiring). */
function CollapsibleCard({
  title,
  open,
  onOpenChange,
  children,
}: {
  title: React.ReactNode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border p-3">
      <button
        type="button"
        onClick={() => onOpenChange(!open)}
        className="flex w-full cursor-pointer items-center justify-between gap-2 text-left max-sm:min-h-8"
        aria-expanded={open}
      >
        {title}
        <ChevronDown
          className={cn("text-muted-foreground h-4 w-4 shrink-0 transition-transform", open && "rotate-180")}
          aria-hidden
        />
      </button>
      {open && <div className="mt-3 space-y-3">{children}</div>}
    </div>
  );
}

export function StaffClient({
  storeId,
  currentUserId,
  currentUserName,
  currentUserEmail,
  storeTimeZoneLabel,
}: StaffClientProps) {
  const { t } = useI18n();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { confirm, confirmDialog } = useConfirm();
  const queryClient = useQueryClient();
  const [addOpen, setAddOpen] = useState(false);
  const [addCustomRoleActive, setAddCustomRoleActive] = useState(false);
  const [addTemplateId, setAddTemplateId] = useState("cashier");
  const [addContactOpen, setAddContactOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<StaffMember | null>(null);
  const [setPinOpen, setSetPinOpen] = useState(false);
  const { data: pinStatus } = useOwnerPinStatus();
  // Phone: each member is one compact row with its two actions as icon buttons,
  // and the security notice stops at three lines (see usePhone).
  const phone = usePhone();
  const [noticeOpen, setNoticeOpen] = useState(false);
  // « Read more » only when the notice really is cut: measured while it is
  // clamped (scrollHeight > clientHeight), again when its width changes or the
  // fonts arrive. Layout effect, so the button is decided before the first paint.
  const noticeText = t("pages.staffSecurityNotice").replace("{time}", storeTimeZoneLabel);
  const noticeRef = useRef<HTMLParagraphElement>(null);
  const [noticeClamped, setNoticeClamped] = useState(false);
  useIsoLayoutEffect(() => {
    const el = noticeRef.current;
    if (!phone || noticeOpen || !el) return;
    const measure = () => setNoticeClamped(el.scrollHeight > el.clientHeight + 1);
    measure();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(measure);
    observer?.observe(el);
    void document.fonts?.ready.then(measure);
    return () => observer?.disconnect();
  }, [phone, noticeOpen, noticeText]);

  // Edit form state
  const [editName, setEditName] = useState("");
  const [editUsername, setEditUsername] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editWhatsapp, setEditWhatsapp] = useState("");
  const [editRole, setEditRole] = useState<StaffRole>("CASHIER");
  const [editCustomRoleLabel, setEditCustomRoleLabel] = useState("");
  const [editCustomRoleActive, setEditCustomRoleActive] = useState(false);
  const [editTemplateId, setEditTemplateId] = useState("cashier");
  const [editPayType, setEditPayType] = useState<"HOURLY" | "MONTHLY" | "SALES" | "NONE">("NONE");
  const [editPayRate, setEditPayRate] = useState("");
  const [editOvertimeRate, setEditOvertimeRate] = useState("");
  const [editAllowances, setEditAllowances] = useState<AllowanceDraft[]>([]);
  const allowanceKeySeq = useRef(0);
  const newAllowanceKey = () => `new-${++allowanceKeySeq.current}`;
  const [editContractType, setEditContractType] = useState<
    "FREELANCE" | "PART_TIME" | "FULL_TIME" | "CONTRACT" | ""
  >("");
  const [editAllowedPages, setEditAllowedPages] = useState<string[]>([]);
  const [editIsActive, setEditIsActive] = useState(true);
  const [editPin, setEditPin] = useState("");
  const [editSendPin, setEditSendPin] = useState(false);
  const [editRemovePin, setEditRemovePin] = useState(false);
  const [editLoading, setEditLoading] = useState(false);
  // Both cards start collapsed for a staffer with nothing in them yet — see
  // openEdit below for the "expand if already filled in" initialization,
  // and the Add dialog's own addContactOpen/addContractOpen (always false,
  // a brand-new staff member never has anything to show yet).
  const [editContactOpen, setEditContactOpen] = useState(false);
  const [editContractOpen, setEditContractOpen] = useState(false);

  const { data, isLoading } = useQuery({
    // Its own key, with the pay setup (?include=pay). ["staff", storeId] is the
    // pay-free list the PIN pickers share and the device caches offline.
    queryKey: ["staff-admin", storeId],
    queryFn: () =>
      apiClient.get<{ staff: StaffMember[] }>(`/stores/${storeId}/staff`, { include: "pay" }),
  });

  const staff = data?.staff ?? [];
  const activeCount = staff.filter((s) => s.isActive).length;
  const roleLabel = (r: StaffRole) => t(STAFF_ROLE_LABEL_KEYS[r]);
  const displayRoleLabel = (member: Pick<StaffMember, "role" | "customRoleLabel">) =>
    staffRoleLabel(member, t);
  const editTemplate = STAFF_ROLE_TEMPLATES.find((tpl) => tpl.id === editTemplateId);
  // editTarget is a snapshot taken when the dialog opened; the live row from
  // the query is what knows an invite was just sent or claimed.
  const liveEditTarget = editTarget ? (staff.find((m) => m.id === editTarget.id) ?? editTarget) : null;

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<CreateStaffInput & { email?: string; sendInvite?: boolean }>({
    resolver: zodResolver(createStaffSchema) as never,
    defaultValues: {
      role: "CASHIER",
      sendInvite: false,
      allowedPages: ROLE_DEFAULT_PAGES.CASHIER,
    },
  });

  const watchEmail = watch("email" as never);
  const watchWhatsapp = watch("whatsapp" as never);
  const watchSendInvite = watch("sendInvite" as never);
  const watchRole = watch("role");
  const watchAllowedPages = watch("allowedPages" as never) as string[] | undefined;
  const addTemplate = STAFF_ROLE_TEMPLATES.find((tpl) => tpl.id === addTemplateId);

  // Re-validates as-you-type instead of only on submit — reacting to `watch`
  // (rather than triggering inline from the input's onChange) so this always
  // runs after react-hook-form's own state update has committed the
  // formatted value, not whatever was in the field before formatting ran.
  useEffect(() => {
    trigger("email" as never);
  }, [watchEmail, trigger]);
  useEffect(() => {
    trigger("whatsapp" as never);
  }, [watchWhatsapp, trigger]);

  const addMutation = useMutation({
    mutationFn: (body: CreateStaffInput & { email?: string; sendInvite?: boolean }) =>
      apiClient.post(`/stores/${storeId}/staff`, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["staff", storeId] });
      queryClient.invalidateQueries({ queryKey: ["staff-admin", storeId] });
      setAddOpen(false);
      reset();
      setAddCustomRoleActive(false);
      toast.success(t("pages.staffAdded"));
    },
    onError: (err: Error) => toast.error(describeStaffError(err, t("pages.staffAddFailed"), t)),
  });

  // Owner-only, and it emails a link that grants a real sign-in to this
  // store — so the server awaits delivery and only reports success when the
  // mail provider accepted it (unlike the fire-and-forget PIN email).
  const inviteMutation = useMutation({
    mutationFn: (staffId: string) =>
      apiClient.post(`/stores/${storeId}/staff/${staffId}/invite`, {}),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["staff", storeId] });
      queryClient.invalidateQueries({ queryKey: ["staff-admin", storeId] });
      toast.success(t("pages.staffInviteSentToast"));
    },
    onError: (err: Error) => toast.error(describeStaffError(err, t("pages.staffInviteFailedToast"), t)),
  });

  const deactivateMutation = useMutation({
    mutationFn: (staffId: string) => apiClient.delete(`/stores/${storeId}/staff/${staffId}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["staff", storeId] });
      queryClient.invalidateQueries({ queryKey: ["staff-admin", storeId] });
      toast.success(t("pages.staffDeactivated"));
    },
    onError: (err: Error) => toast.error(localizeServerMessage(err.message || t("pages.staffDeactivateFailed"))),
  });

  const openEdit = (member: StaffMember) => {
    setEditTarget(member);
    setEditName(member.name);
    setEditUsername(member.username ?? "");
    setEditEmail(member.email ?? "");
    setEditWhatsapp(member.whatsapp ?? "");
    setEditRole(member.role);
    setEditCustomRoleLabel(member.customRoleLabel ?? "");
    // Best-effort only — this drives which template the merged Role
    // dropdown shows pre-selected, not the actual stored permissions
    // (role/customRoleLabel/allowedPages, set independently above/below). A
    // custom label that exactly matches one of this role's named templates
    // (in the CURRENT locale) selects that template with the checkbox off;
    // any other label — hand-typed, or saved under a since-changed locale —
    // falls back to the role's base template with "Use custom label" on, so
    // what's actually stored isn't silently discarded.
    const namedMatch = STAFF_ROLE_TEMPLATES.find(
      (tpl) =>
        tpl.role === member.role &&
        !isBaseRoleTemplate(tpl.id) &&
        t(tpl.labelKey) === member.customRoleLabel
    );
    if (namedMatch) {
      setEditTemplateId(namedMatch.id);
      setEditCustomRoleActive(false);
    } else {
      const baseMatch = STAFF_ROLE_TEMPLATES.find(
        (tpl) => tpl.role === member.role && isBaseRoleTemplate(tpl.id)
      );
      setEditTemplateId(baseMatch?.id ?? "cashier");
      setEditCustomRoleActive(!!member.customRoleLabel?.trim());
    }
    setEditPayType(member.payType);
    setEditPayRate(member.payRate != null ? String(member.payRate) : "");
    setEditOvertimeRate(member.overtimeRate != null ? String(member.overtimeRate) : "");
    setEditAllowances(
      (member.allowances ?? []).map((a) => ({
        key: a.id,
        name: a.name,
        amount: String(a.amount),
        basis: a.basis,
      }))
    );
    setEditContractType(member.contractType ?? "");
    // Optional cards open by default only when there's already something in
    // them — an empty one stays a one-line collapsed header until the owner
    // chooses to fill it in.
    setEditContactOpen(!!(member.email || member.whatsapp));
    setEditContractOpen(
      member.payType !== "NONE" ||
        !!member.contractType ||
        member.overtimeRate != null ||
        (member.allowances ?? []).length > 0
    );
    setEditAllowedPages(
      member.allowedPages.length > 0 ? member.allowedPages : ROLE_DEFAULT_PAGES[member.role]
    );
    setEditIsActive(member.isActive);
    setEditPin("");
    setEditSendPin(false);
    setEditRemovePin(false);
  };

  // Deep link from the staff PIN switcher's "Forgot PIN? Edit it" — opens
  // straight into that staff member's edit dialog (which is where PIN
  // editing lives) instead of leaving the owner to hunt for them in the
  // table.
  const appliedEditParam = useRef(false);
  useEffect(() => {
    if (appliedEditParam.current) return;
    const editStaffId = searchParams.get("editStaffId");
    if (!editStaffId || staff.length === 0) return;
    const member = staff.find((s) => s.id === editStaffId);
    if (member) {
      appliedEditParam.current = true;
      openEdit(member);
      router.replace(`/store/${storeId}/staff`);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams, staff]);

  const editEmailError = firstZodError(optionalEmailSchema, editEmail);
  const editWhatsappError = firstZodError(phoneSchema, editWhatsapp);

  const handleEditSave = async () => {
    if (!editTarget) return;
    setEditLoading(true);
    try {
      const body: Record<string, unknown> = {
        name: editName,
        username: editUsername,
        email: editEmail,
        whatsapp: editWhatsapp,
        role: editRole,
        customRoleLabel: editCustomRoleLabel,
        allowedPages: editAllowedPages,
        isActive: editIsActive,
      };
      // Only when the pay setup was actually loaded: a row without it (the list
      // came back without pay) must not save its blank form over the real pay.
      if (editTarget.payType !== undefined) {
        Object.assign(body, {
          payType: editPayType,
          payRate: editPayType === "NONE" || editPayRate.trim() === "" ? null : Number(editPayRate),
          overtimeRate: editOvertimeRate.trim() === "" ? null : Number(editOvertimeRate),
          // A row left completely blank is dropped rather than rejected — the
          // "Add allowance" button shouldn't make Save fail if it's never filled in.
          allowances: editAllowances
            .filter((a) => a.name.trim() !== "" || a.amount.trim() !== "")
            .map((a) => ({ name: a.name.trim(), amount: Number(a.amount || 0), basis: a.basis })),
          contractType: editContractType === "" ? null : editContractType,
        });
      }
      if (editRemovePin) {
        body.pin = "";
      } else if (editPin.length === 4) {
        body.pin = editPin;
        body.sendPinEmail = editSendPin;
      }
      await apiClient.patch(`/stores/${storeId}/staff/${editTarget.id}`, body);
      queryClient.invalidateQueries({ queryKey: ["staff", storeId] });
      queryClient.invalidateQueries({ queryKey: ["staff-admin", storeId] });
      setEditTarget(null);
      toast.success(t("pages.staffUpdated"));
      if (editPin.length === 4 && editSendPin && editEmail) {
        toast.success(t("pages.staffPinSentToEmail"));
      }
    } catch (err) {
      toast.error(describeStaffError(err, t("pages.staffUpdateFailed"), t));
    } finally {
      setEditLoading(false);
    }
  };

  return (
    <div className="min-h-[calc((100vh-150px)/var(--app-zoom,1))] space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="grid gap-1">
          <h1 className="text-xl font-semibold sm:font-bold tracking-tight sm:text-3xl">{t("pages.staffTitle")}</h1>
          <p className="text-muted-foreground text-sm">{t("pages.staffDesc")}</p>
        </div>
        <Button
          size="sm"
          onClick={() => {
            // Require an Owner PIN before the first staff account exists —
            // it's what lets a shared device gate "switch back to Owner".
            if (!pinStatus?.hasPin) setSetPinOpen(true);
            else setAddOpen(true);
          }}
          className="shrink-0"
        >
          <Plus className="mr-2 h-4 w-4" />
          {t("pages.addStaff")}
        </Button>
      </div>

      <div className="bg-muted/20 text-muted-foreground rounded-lg border p-3 text-xs leading-normal">
        <p
          ref={noticeRef}
          id="staff-security-notice"
          className={cn(phone && !noticeOpen && "line-clamp-3")}
        >
          {noticeText}
        </p>
        {phone && (noticeClamped || noticeOpen) && (
          <button
            type="button"
            aria-expanded={noticeOpen}
            aria-controls="staff-security-notice"
            className="text-foreground -my-1 inline-flex min-h-8 items-center text-xs font-medium underline underline-offset-2"
            onClick={() => setNoticeOpen((open) => !open)}
          >
            {noticeOpen ? t("pages.staffSecurityNoticeLess") : t("pages.staffSecurityNoticeMore")}
          </button>
        )}
      </div>

      {/* Owner account row — the one persona StaffRole.OWNER and
          requireStaffPageAccess/requireOwnerOnly already treat as fully
          unrestricted (see sidebar.tsx's staffAllowedPages, "role-based, not
          ID-based"). The hint line makes that existing behavior explicit
          rather than implicit, so it isn't mistaken for a regular staff row
          that merely happens to carry the OWNER role (e.g. a seeded one). */}
      <div className="bg-muted/30 flex items-center gap-3 rounded-lg border px-3 py-2 sm:px-4 sm:py-3">
        <Crown className="h-4 w-4 shrink-0 text-amber-500" />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold">{currentUserName}</p>
          {currentUserEmail && <p className="text-muted-foreground text-xs">{currentUserEmail}</p>}
          <p className="text-muted-foreground mt-0.5 text-xs">{t("pages.staffOwnerMasterHint")}</p>
        </div>
        <Badge variant="outline" className="border-amber-400 text-amber-600">
          {t("pages.staffRoleOwner")}
        </Badge>
      </div>

      {/* Mobile/Tablet: Card Layout */}
      <div className="space-y-0 sm:space-y-3 lg:hidden">
        {isLoading ? (
          <p className="text-muted-foreground py-8 text-center text-sm">{t("common.loading")}</p>
        ) : staff.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-8 text-center">
            <UserRound className="text-muted-foreground h-8 w-8" />
            <p className="text-muted-foreground text-sm">{t("pages.staffNoStaffYet")}</p>
          </div>
        ) : (
          staff.map((member) =>
            phone ? (
              // Phone: one row (name, role, edit, deactivate) and a line of
              // badges under it; the actions are 32 px icon buttons named by
              // their label and the member.
              <div key={member.id} className="space-y-1 border-b px-1 py-2">
                <div className="flex items-center gap-2">
                  <p className="min-w-0 flex-1 truncate text-sm font-semibold">{member.name}</p>
                  <Badge variant="secondary" className="shrink-0">
                    {displayRoleLabel(member)}
                  </Badge>
                  <div className="flex shrink-0 items-center">
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => openEdit(member)}
                      aria-label={`${t("common.actions.edit")} — ${member.name}`}
                    >
                      <Pencil className="h-4 w-4" aria-hidden />
                    </Button>
                    {member.isActive && (
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        disabled={activeCount <= 1 || member.role === "OWNER"}
                        onClick={async () => {
                          const ok = await confirm({
                            title: t("pages.staffDeactivateTitle"),
                            description: t("pages.staffDeactivateDesc").replace("{name}", member.name),
                            variant: "destructive",
                            confirmText: t("pages.staffDeactivateConfirm"),
                            cancelText: t("actions.cancel"),
                          });
                          if (ok) deactivateMutation.mutate(member.id);
                        }}
                        aria-label={`${t("pages.staffDeactivateConfirm")} — ${member.name}`}
                      >
                        <UserX className="h-4 w-4" aria-hidden />
                      </Button>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {member.username && (
                    <span className="text-muted-foreground text-xs">@{member.username}</span>
                  )}
                  <Badge variant={member.isActive ? "default" : "outline"}>
                    {member.isActive ? t("pages.staffActive") : t("pages.staffInactive")}
                  </Badge>
                  {/* 700 shades: the 600s read 3.2:1 on the white card. */}
                  {member.inviteStatus === "pending" && (
                    <Badge
                      variant="outline"
                      className="border-amber-400 text-amber-700 dark:text-amber-400"
                    >
                      {t("pages.staffInvitePending")}
                    </Badge>
                  )}
                  {member.inviteStatus === "accepted" && (
                    <Badge
                      variant="outline"
                      className="border-emerald-400 text-emerald-700 dark:text-emerald-400"
                    >
                      {t("pages.staffInvited")}
                    </Badge>
                  )}
                  <AccountBadge member={member} t={t} />
                </div>
              </div>
            ) : (
            <div
              key={member.id}
              className="sm:bg-muted/50 space-y-1.5 border-b p-2 sm:space-y-3 sm:rounded-lg sm:border sm:p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{member.name}</p>
                  {member.username ? (
                    <span className="text-muted-foreground mt-0.5 flex items-center gap-1 text-xs">
                      @{member.username}
                    </span>
                  ) : (
                    <span className="text-muted-foreground/50 hidden text-xs sm:inline">—</span>
                  )}
                </div>
                <Badge variant="secondary">{displayRoleLabel(member)}</Badge>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={member.isActive ? "default" : "outline"}>
                  {member.isActive ? t("pages.staffActive") : t("pages.staffInactive")}
                </Badge>
                {member.inviteStatus === "pending" && (
                  <Badge variant="outline" className="border-amber-400 text-amber-600">
                    {t("pages.staffInvitePending")}
                  </Badge>
                )}
                {member.inviteStatus === "accepted" && (
                  <Badge variant="outline" className="border-emerald-400 text-emerald-600">
                    {t("pages.staffInvited")}
                  </Badge>
                )}
                <AccountBadge member={member} t={t} />
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => openEdit(member)}
                >
                  <Pencil className="mr-2 h-4 w-4" />
                  {t("common.actions.edit")}
                </Button>
                {member.isActive && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    disabled={activeCount <= 1 || member.role === "OWNER"}
                    onClick={async () => {
                      const ok = await confirm({
                        title: t("pages.staffDeactivateTitle"),
                        description: t("pages.staffDeactivateDesc").replace("{name}", member.name),
                        variant: "destructive",
                        confirmText: t("pages.staffDeactivateConfirm"),
                        cancelText: t("actions.cancel"),
                      });
                      if (ok) deactivateMutation.mutate(member.id);
                    }}
                  >
                    <UserX className="mr-2 h-4 w-4" />
                    {t("pages.staffDeactivateConfirm")}
                  </Button>
                )}
              </div>
            </div>
            )
          )
        )}
      </div>

      {/* Desktop: Table Layout */}
      <div className="-mx-4 hidden overflow-x-auto sm:mx-0 lg:block">
        <div className="min-w-[560px]">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("common.name")}</TableHead>
                <TableHead>{t("pages.staffUsername")}</TableHead>
                <TableHead>{t("pages.staffRole")}</TableHead>
                <TableHead>{t("tables.status")}</TableHead>
                <TableHead className="text-right">{t("tables.actions")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-muted-foreground py-8 text-center">
                    {t("common.loading")}
                  </TableCell>
                </TableRow>
              ) : staff.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} className="py-8 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <UserRound className="text-muted-foreground h-8 w-8" />
                      <p className="text-muted-foreground text-sm">{t("pages.staffNoStaffYet")}</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                staff.map((member) => (
                  <TableRow key={member.id}>
                    <TableCell className="font-medium">{member.name}</TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {member.username ? (
                        `@${member.username}`
                      ) : (
                        <span className="text-muted-foreground/50">—</span>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{displayRoleLabel(member)}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Badge variant={member.isActive ? "default" : "outline"}>
                          {member.isActive ? t("pages.staffActive") : t("pages.staffInactive")}
                        </Badge>
                        {member.inviteStatus === "pending" && (
                          <Badge variant="outline" className="border-amber-400 text-amber-600">
                            {t("pages.staffInvitePending")}
                          </Badge>
                        )}
                        {member.inviteStatus === "accepted" && (
                          <Badge variant="outline" className="border-emerald-400 text-emerald-600">
                            {t("pages.staffInvited")}
                          </Badge>
                        )}
                        <AccountBadge member={member} t={t} />
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => openEdit(member)}
                          aria-label={t("common.actions.edit")}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        {member.isActive && (
                          <Button
                            variant="ghost"
                            size="sm"
                            disabled={activeCount <= 1 || member.role === "OWNER"}
                            onClick={async () => {
                              const ok = await confirm({
                                title: t("pages.staffDeactivateTitle"),
                                description: t("pages.staffDeactivateDesc").replace(
                                  "{name}",
                                  member.name
                                ),
                                variant: "destructive",
                                confirmText: t("pages.staffDeactivateConfirm"),
                                cancelText: t("actions.cancel"),
                              });
                              if (ok) deactivateMutation.mutate(member.id);
                            }}
                            aria-label={t("pages.staffDeactivateConfirm")}
                          >
                            <UserX className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Add Staff Dialog */}
      <Dialog
        open={addOpen}
        onOpenChange={(open) => {
          setAddOpen(open);
          if (!open) {
            reset();
            setAddCustomRoleActive(false);
            setAddContactOpen(false);
          }
        }}
      >
        <FormDialogLayout
          title={t("pages.addStaff")}
          footer={
            <>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setAddOpen(false);
                  reset();
                }}
              >
                {t("common.actions.cancel")}
              </Button>
              {/* form="add-staff-form" (not a wrapping <form>): DialogContent
                  renders through a Portal, so a <form> wrapping
                  FormDialogLayout never actually contains this button in the
                  real DOM. */}
              <Button
                type="submit"
                form="add-staff-form"
                disabled={isSubmitting || addMutation.isPending}
              >
                {addMutation.isPending ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  t("common.actions.save")
                )}
              </Button>
            </>
          }
        >
          <form
            id="add-staff-form"
            onSubmit={handleSubmit((data) => addMutation.mutate(data as never))}
            className="space-y-4"
          >
            <div className="space-y-1">
              <Label htmlFor="name">{t("common.name")}</Label>
              <Input id="name" {...register("name")} />
              {errors.name && <p className="text-destructive text-xs">{errors.name.message}</p>}
            </div>
            <div className="space-y-1">
              <Label htmlFor="add-username">{t("pages.staffUsername")}</Label>
              <Input
                id="add-username"
                autoCapitalize="none"
                autoCorrect="off"
                maxLength={20}
                placeholder={t("pages.staffUsernamePlaceholder")}
                {...register("username", {
                  onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                    e.target.value = formatUsernameInput(e.target.value);
                  },
                })}
              />
              {errors.username && (
                <p className="text-destructive text-xs">{errors.username.message}</p>
              )}
            </div>
            <div className="space-y-1">
              <Label>{t("pages.staffRole")}</Label>
              <Select
                value={addTemplateId}
                onValueChange={(v) => {
                  setAddTemplateId(v);
                  const template = STAFF_ROLE_TEMPLATES.find((tpl) => tpl.id === v);
                  if (!template) return;
                  setValue("role", template.role);
                  setValue("allowedPages" as never, template.allowedPages as never);
                  // A custom label already typed in stays untouched (it's an
                  // intentional override); otherwise the new template's own
                  // name is what should display.
                  if (!addCustomRoleActive) {
                    setValue(
                      "customRoleLabel" as never,
                      (isBaseRoleTemplate(v) ? "" : t(template.labelKey)) as never
                    );
                  }
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {STAFF_ROLE_TEMPLATES.map((tpl) => (
                    <SelectItem key={tpl.id} value={tpl.id}>
                      {t(tpl.labelKey)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <label className="mt-2 flex cursor-pointer items-center gap-2 text-sm select-none max-sm:min-h-8">
                <input
                  type="checkbox"
                  className="rounded"
                  checked={addCustomRoleActive}
                  onChange={(e) => {
                    const next = e.target.checked;
                    setAddCustomRoleActive(next);
                    if (!next) {
                      // Falls back to the selected template's own name
                      // instead of leaving whatever was typed behind.
                      setValue(
                        "customRoleLabel" as never,
                        (!isBaseRoleTemplate(addTemplateId) && addTemplate
                          ? t(addTemplate.labelKey)
                          : "") as never
                      );
                    }
                  }}
                />
                {t("pages.staffUseCustomLabel")}
              </label>
              {addCustomRoleActive && (
                <Input
                  id="add-custom-role"
                  className="mt-1"
                  autoFocus
                  placeholder={t("pages.staffCustomRoleLabelPlaceholder")}
                  {...register("customRoleLabel" as never)}
                />
              )}
            </div>
            <PageAccessChecklist
              role={watchRole}
              value={watchAllowedPages ?? []}
              onChange={(pages) => setValue("allowedPages" as never, pages as never)}
              templatePages={addTemplate?.allowedPages}
              templateLabel={
                !isBaseRoleTemplate(addTemplateId) && addTemplate
                  ? t(addTemplate.labelKey)
                  : undefined
              }
            />
            <div className="space-y-1">
              <Label htmlFor="pin">
                {t("pages.staffPin")}{" "}
                <span className="text-muted-foreground text-xs">{t("pages.staffOptional")}</span>
              </Label>
              <Input
                id="pin"
                type="password"
                maxLength={4}
                inputMode="numeric"
                placeholder={t("pages.staffPinPlaceholder")}
                {...register("pin")}
              />
              {errors.pin && <p className="text-destructive text-xs">{errors.pin.message}</p>}
            </div>

            <CollapsibleCard
              open={addContactOpen}
              onOpenChange={setAddContactOpen}
              title={
                <p className="text-muted-foreground text-xs font-semibold">
                  {t("pages.staffContactDetails")}{" "}
                  <span className="font-normal">{t("pages.staffOptional")}</span>
                </p>
              }
            >
              <div className="space-y-1">
                <Label htmlFor="add-email">{t("tables.email")}</Label>
                <Input
                  id="add-email"
                  type="email"
                  placeholder={t("pages.staffEmailPlaceholder")}
                  {...register("email" as never, {
                    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                      e.target.value = formatEmailInput(e.target.value);
                    },
                  })}
                />
                {errors.email && (
                  <p className="text-destructive text-xs">{errors.email.message as string}</p>
                )}
              </div>
              <div className="space-y-1">
                <Label htmlFor="add-whatsapp">{t("pages.staffWhatsappNumber")}</Label>
                <PhoneInput
                  id="add-whatsapp"
                  placeholder={t("pages.staffWhatsappPlaceholder")}
                  defaultCountry="ID"
                  value={(watchWhatsapp as unknown as string) || ""}
                  onChange={(value) =>
                    setValue("whatsapp" as never, (value ?? "") as never, { shouldDirty: true })
                  }
                />
                {errors.whatsapp && (
                  <p className="text-destructive text-xs">{errors.whatsapp.message as string}</p>
                )}
              </div>
            </CollapsibleCard>

            {watchEmail && (
              <label className="flex cursor-pointer items-center gap-2 text-sm select-none max-sm:min-h-8">
                <input type="checkbox" className="rounded" {...register("sendInvite" as never)} />
                {t("pages.staffSendPinToEmail")}
              </label>
            )}
          </form>
        </FormDialogLayout>
      </Dialog>

      {/* Edit Staff Dialog */}
      {editTarget && (
        <Dialog open={!!editTarget} onOpenChange={(open) => !open && setEditTarget(null)}>
          <FormDialogLayout
            title={t("pages.staffEditTitle").replace("{name}", editTarget.name)}
            footer={
              <>
                <Button variant="outline" onClick={() => setEditTarget(null)}>
                  {t("common.actions.cancel")}
                </Button>
                <Button
                  onClick={handleEditSave}
                  disabled={
                    editLoading ||
                    !editName.trim() ||
                    (editPin.length > 0 && editPin.length < 4) ||
                    !!editEmailError ||
                    !!editWhatsappError
                  }
                >
                  {editLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    t("common.actions.save")
                  )}
                </Button>
              </>
            }
          >
            <div className="space-y-4">
              <div className="space-y-1">
                <Label>{t("common.name")}</Label>
                <Input value={editName} onChange={(e) => setEditName(e.target.value)} />
              </div>
              <div className="space-y-1">
                <Label>{t("pages.staffUsername")}</Label>
                <Input
                  autoCapitalize="none"
                  autoCorrect="off"
                  maxLength={20}
                  value={editUsername}
                  onChange={(e) => setEditUsername(formatUsernameInput(e.target.value))}
                  placeholder={t("pages.staffUsernamePlaceholder")}
                />
              </div>
              <div className="space-y-1">
                <Label>{t("pages.staffRole")}</Label>
                <Select
                  value={editTarget.role === "OWNER" ? OWNER_TEMPLATE_VALUE : editTemplateId}
                  onValueChange={(v) => {
                    setEditTemplateId(v);
                    const template = STAFF_ROLE_TEMPLATES.find((tpl) => tpl.id === v);
                    if (!template) return;
                    setEditRole(template.role);
                    setEditAllowedPages(template.allowedPages);
                    // A custom label already typed in stays untouched (it's
                    // an intentional override); otherwise the new
                    // template's own name is what should display.
                    if (!editCustomRoleActive) {
                      setEditCustomRoleLabel(isBaseRoleTemplate(v) ? "" : t(template.labelKey));
                    }
                  }}
                  disabled={editTarget.role === "OWNER"}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {editTarget.role === "OWNER" && (
                      <SelectItem value={OWNER_TEMPLATE_VALUE}>{roleLabel("OWNER")}</SelectItem>
                    )}
                    {STAFF_ROLE_TEMPLATES.map((tpl) => (
                      <SelectItem key={tpl.id} value={tpl.id}>
                        {t(tpl.labelKey)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {editTarget.role === "OWNER" && (
                  <p className="text-muted-foreground mt-1 text-[10px] max-sm:text-xs">
                    {t("pages.staffOwnerRoleLocked")}
                  </p>
                )}
                {editTarget.role !== "OWNER" && (
                  <label className="mt-2 flex cursor-pointer items-center gap-2 text-sm select-none max-sm:min-h-8">
                    <input
                      type="checkbox"
                      className="rounded"
                      checked={editCustomRoleActive}
                      onChange={(e) => {
                        const next = e.target.checked;
                        setEditCustomRoleActive(next);
                        if (!next) {
                          // Falls back to the selected template's own name
                          // instead of leaving whatever was typed behind.
                          setEditCustomRoleLabel(
                            !isBaseRoleTemplate(editTemplateId) && editTemplate
                              ? t(editTemplate.labelKey)
                              : ""
                          );
                        }
                      }}
                    />
                    {t("pages.staffUseCustomLabel")}
                  </label>
                )}
                {editCustomRoleActive && (
                  <Input
                    className="mt-1"
                    autoFocus
                    value={editCustomRoleLabel}
                    onChange={(e) => setEditCustomRoleLabel(e.target.value)}
                    placeholder={t("pages.staffCustomRoleLabelPlaceholder")}
                  />
                )}
              </div>

              {/* Contact Details and Pay Rate don't apply to the owner's own
                  StaffMember row — that contact info is the account's own
                  Profile (this dialog's editEmail/editWhatsapp would just be
                  a redundant, driftable copy of it), and an owner isn't paid
                  as staff. */}
              {editTarget.role !== "OWNER" && (
                <CollapsibleCard
                  open={editContactOpen}
                  onOpenChange={setEditContactOpen}
                  title={
                    <p className="text-muted-foreground text-xs font-semibold">
                      {t("pages.staffContactDetails")}{" "}
                      <span className="font-normal">{t("pages.staffOptional")}</span>
                    </p>
                  }
                >
                  <div className="space-y-1">
                    <Label>{t("tables.email")}</Label>
                    <Input
                      type="email"
                      value={editEmail}
                      onChange={(e) => setEditEmail(formatEmailInput(e.target.value))}
                      placeholder={t("pages.staffEmailPlaceholder")}
                    />
                    {editEmailError && <p className="text-destructive text-xs">{editEmailError}</p>}
                  </div>
                  <div className="space-y-1">
                    <Label>{t("pages.staffWhatsappNumber")}</Label>
                    <PhoneInput
                      defaultCountry="ID"
                      value={editWhatsapp}
                      onChange={(value) => setEditWhatsapp(value ?? "")}
                      placeholder={t("pages.staffWhatsappPlaceholder")}
                    />
                    {editWhatsappError && (
                      <p className="text-destructive text-xs">{editWhatsappError}</p>
                    )}
                  </div>

                  {/* Real sign-in for this staff member. `hasLinkedAccount`
                      is the "email verified" signal: it's only ever set by
                      claiming the emailed link (or signing in to the account
                      that owns this exact address), never by merely sending
                      one. */}
                  <div className="space-y-2 rounded-md border border-dashed p-3">
                    <p className="text-xs font-semibold">{t("pages.staffSignInAccount")}</p>
                    {liveEditTarget?.hasLinkedAccount ? (
                      <p className="flex items-center gap-1.5 text-xs text-emerald-600">
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden />
                        {t("pages.staffAccountLinkedHint")}
                      </p>
                    ) : (
                      (() => {
                        const invite = getStaffInviteUi({
                          email: editEmail,
                          savedEmail: editTarget.email,
                          emailError: editEmailError,
                          isActive: !!liveEditTarget?.isActive,
                          allowedPages: editAllowedPages,
                          hasPendingInvite: !!liveEditTarget?.hasPendingAccountInvite,
                        });
                        const HINT_KEYS = {
                          needEmail: "pages.staffInviteHintNeedEmail",
                          saveFirst: "pages.staffInviteHintSaveFirst",
                          posOnly: "pages.staffInviteHintPosOnly",
                          pending: "pages.staffInviteHintPending",
                          default: "pages.staffInviteHintDefault",
                        } as const;
                        return (
                          <>
                            <p className="text-muted-foreground text-xs">
                              {t(HINT_KEYS[invite.hint])}
                            </p>
                            <Button
                              type="button"
                              size="sm"
                              variant="outline"
                              className="h-10"
                              disabled={!invite.canSend || inviteMutation.isPending}
                              onClick={() => inviteMutation.mutate(editTarget.id)}
                            >
                              {inviteMutation.isPending ? (
                                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                              ) : (
                                <Mail className="h-4 w-4" aria-hidden />
                              )}
                              {invite.isResend
                                ? t("pages.staffResendSignInInvite")
                                : t("pages.staffSendSignInInvite")}
                            </Button>
                          </>
                        );
                      })()
                    )}
                  </div>
                </CollapsibleCard>
              )}

              {editTarget.role !== "OWNER" && (
                <CollapsibleCard
                  open={editContractOpen}
                  onOpenChange={setEditContractOpen}
                  title={
                    <p className="text-muted-foreground text-xs font-semibold">
                      {t("pages.staffContractTitle")}{" "}
                      <span className="font-normal">{t("pages.staffOptional")}</span>
                    </p>
                  }
                >
                  <div className="space-y-1">
                    <Label>{t("pages.staffContractType")}</Label>
                    <Select
                      value={editContractType || undefined}
                      onValueChange={(v) =>
                        setEditContractType(v as "FREELANCE" | "PART_TIME" | "FULL_TIME" | "CONTRACT")
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder={t("pages.staffContractTypeNotSet")} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="FREELANCE">{t("pages.staffContractTypeFreelance")}</SelectItem>
                        <SelectItem value="PART_TIME">{t("pages.staffContractTypePartTime")}</SelectItem>
                        <SelectItem value="FULL_TIME">{t("pages.staffContractTypeFullTime")}</SelectItem>
                        <SelectItem value="CONTRACT">{t("pages.staffContractTypeContract")}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1">
                    <Label>{t("pages.staffPayType")}</Label>
                    <Select
                      value={editPayType}
                      onValueChange={(v) => setEditPayType(v as "HOURLY" | "MONTHLY" | "SALES" | "NONE")}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="NONE">{t("pages.staffPayTypeNone")}</SelectItem>
                        <SelectItem value="HOURLY">{t("pages.staffPayTypeHourly")}</SelectItem>
                        <SelectItem value="MONTHLY">{t("pages.staffPayTypeMonthly")}</SelectItem>
                        <SelectItem value="SALES">{t("pages.staffPayTypeSales")}</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  {editPayType !== "NONE" && (
                    <div className="space-y-1">
                      <Label>
                        {editPayType === "HOURLY"
                          ? t("pages.staffPayRateHourly")
                          : editPayType === "MONTHLY"
                            ? t("pages.staffPayRateMonthly")
                            : t("pages.staffPayRateSales")}
                      </Label>
                      <Input
                        type="number"
                        inputMode="decimal"
                        min={0}
                        max={editPayType === "SALES" ? 100 : undefined}
                        value={editPayRate}
                        onChange={(e) => setEditPayRate(e.target.value)}
                      />
                    </div>
                  )}
                  <div className="space-y-1">
                    <Label htmlFor="staff-overtime-rate">{t("pages.staffOvertimeRate")}</Label>
                    <Input
                      id="staff-overtime-rate"
                      type="number"
                      inputMode="decimal"
                      min={0}
                      value={editOvertimeRate}
                      onChange={(e) => setEditOvertimeRate(e.target.value)}
                    />
                    <p className="text-muted-foreground text-xs">{t("pages.staffOvertimeRateHint")}</p>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <Label>{t("pages.staffAllowancesTitle")}</Label>
                      <p className="text-muted-foreground text-xs">{t("pages.staffAllowancesHint")}</p>
                    </div>
                    {editAllowances.map((allowance, index) => {
                      const update = (patch: Partial<AllowanceDraft>) =>
                        setEditAllowances((rows) =>
                          rows.map((row) => (row.key === allowance.key ? { ...row, ...patch } : row))
                        );
                      return (
                        <div key={allowance.key} className="space-y-2 rounded-md border p-2">
                          <div className="flex items-center gap-2">
                            <Input
                              aria-label={`${t("pages.staffAllowanceName")} ${index + 1}`}
                              placeholder={t("pages.staffAllowanceNamePlaceholder")}
                              maxLength={60}
                              className="flex-1"
                              value={allowance.name}
                              onChange={(e) => update({ name: e.target.value })}
                            />
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              className="h-10 w-10 shrink-0"
                              aria-label={t("pages.staffAllowanceRemove")}
                              onClick={() =>
                                setEditAllowances((rows) => rows.filter((row) => row.key !== allowance.key))
                              }
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          <div className="flex items-center gap-2">
                            <Input
                              aria-label={`${t("pages.staffAllowanceAmount")} ${index + 1}`}
                              type="number"
                              inputMode="decimal"
                              min={0}
                              placeholder={t("pages.staffAllowanceAmount")}
                              className="flex-1"
                              value={allowance.amount}
                              onChange={(e) => update({ amount: e.target.value })}
                            />
                            <Select
                              value={allowance.basis}
                              onValueChange={(v) => update({ basis: v as AllowanceBasis })}
                            >
                              <SelectTrigger
                                className="w-40 shrink-0"
                                aria-label={`${t("pages.staffAllowanceBasis")} ${index + 1}`}
                              >
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="PER_DAY">{t("pages.staffAllowancePerDay")}</SelectItem>
                                <SelectItem value="PER_MONTH">{t("pages.staffAllowancePerMonth")}</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                      );
                    })}
                    {editAllowances.length < 20 && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="h-10"
                        onClick={() =>
                          setEditAllowances((rows) => [
                            ...rows,
                            { key: newAllowanceKey(), name: "", amount: "", basis: "PER_DAY" },
                          ])
                        }
                      >
                        <Plus className="mr-1 h-4 w-4" />
                        {t("pages.staffAllowanceAdd")}
                      </Button>
                    )}
                  </div>
                </CollapsibleCard>
              )}

              <PageAccessChecklist
                role={editRole}
                value={editAllowedPages}
                onChange={setEditAllowedPages}
                templatePages={editTemplate?.allowedPages}
                templateLabel={
                  !isBaseRoleTemplate(editTemplateId) && editTemplate
                    ? t(editTemplate.labelKey)
                    : undefined
                }
                master={editTarget.role === "OWNER"}
              />

              <div className="space-y-1">
                <Label>{t("tables.status")}</Label>
                <Select
                  value={editIsActive ? "ACTIVE" : "INACTIVE"}
                  onValueChange={(v) => setEditIsActive(v === "ACTIVE")}
                  disabled={
                    editTarget.isActive && (activeCount <= 1 || editTarget.role === "OWNER")
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ACTIVE">{t("pages.staffActive")}</SelectItem>
                    <SelectItem value="INACTIVE">{t("pages.staffInactive")}</SelectItem>
                  </SelectContent>
                </Select>
                {editTarget.isActive && (activeCount <= 1 || editTarget.role === "OWNER") && (
                  <p className="mt-1 text-[10px] max-sm:text-xs text-amber-500/80">
                    {editTarget.role === "OWNER"
                      ? t("pages.staffOwnerMustStayActive")
                      : t("pages.staffMinOneActive")}
                  </p>
                )}
              </div>

              {editTarget.role === "OWNER" ? (
                // This row's own `pin` field is a different, unrelated PIN
                // from the real Owner PIN (useOwnerPinStatus/SetOwnerPinDialog)
                // that actually gates "Continue as Owner" — role OWNER rows
                // are filtered out of the staff PIN picker entirely (see
                // activeStaff above), so editing it here would do nothing.
                // The real Owner PIN already has its own email-OTP recovery
                // (request-otp) and lives on the Profile page, not here.
                <div className="space-y-1 rounded-lg border p-3">
                  <p className="text-muted-foreground text-xs">
                    {t("pages.staffOwnerPinManagedElsewhere")}
                  </p>
                  <Button asChild variant="link" size="sm" className="h-auto p-0 text-xs max-sm:min-h-8">
                    <Link href={`/store/${storeId}/profile`}>{t("pages.staffOwnerManageInProfile")}</Link>
                  </Button>
                  {/* Ownership itself can't be edited from a staff row either:
                      it moves the whole store to another account, which is a
                      verified, emailed handoff that lives in Profile. */}
                  <div className="mt-2 space-y-1 border-t pt-2">
                    <p className="text-muted-foreground text-xs">
                      {t("pages.staffOwnerTransferHint")}
                    </p>
                    <Button asChild variant="link" size="sm" className="h-auto px-0 py-2 text-xs">
                      <Link href={`/store/${storeId}/profile#transfer-ownership`}>
                        {t("pages.staffOwnerTransferLink")}
                      </Link>
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="space-y-1">
                    <Label>
                      {t("pages.staffNewPin")}{" "}
                      <span className="text-muted-foreground text-xs">
                        {t("pages.staffKeepCurrentPin")}
                      </span>
                    </Label>
                    <Input
                      type="password"
                      maxLength={4}
                      inputMode="numeric"
                      placeholder={t("pages.staffPinPlaceholder")}
                      value={editPin}
                      onChange={(e) => setEditPin(e.target.value.replace(/\D/g, "").slice(0, 4))}
                      disabled={editRemovePin}
                    />
                    {editPin.length > 0 && editPin.length < 4 && (
                      <p className="text-destructive mt-1 text-xs">
                        {t("pages.staffPinLengthError")}
                      </p>
                    )}
                  </div>
                  <label className="flex cursor-pointer items-center gap-2 text-sm select-none max-sm:min-h-8">
                    <input
                      type="checkbox"
                      className="rounded"
                      checked={editRemovePin}
                      onChange={(e) => {
                        setEditRemovePin(e.target.checked);
                        if (e.target.checked) setEditPin("");
                      }}
                    />
                    {t("pages.staffRemovePin")}
                  </label>
                  {editPin.length === 4 && editEmail && (
                    <label className="flex cursor-pointer items-center gap-2 text-sm select-none max-sm:min-h-8">
                      <input
                        type="checkbox"
                        className="rounded"
                        checked={editSendPin}
                        onChange={(e) => setEditSendPin(e.target.checked)}
                      />
                      {t("pages.staffSendNewPinTo").replace("{email}", editEmail)}
                    </label>
                  )}
                </>
              )}
            </div>
          </FormDialogLayout>
        </Dialog>
      )}
      <SetOwnerPinDialog
        open={setPinOpen}
        onOpenChange={setSetPinOpen}
        title={t("pages.staffSetPinFirstTitle")}
        description={t("pages.staffSetPinFirstDesc")}
        onSuccess={() => setAddOpen(true)}
      />
      {confirmDialog}
    </div>
  );
}
