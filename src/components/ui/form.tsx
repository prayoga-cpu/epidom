"use client";

import * as React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { Slot } from "@radix-ui/react-slot";
import {
  Controller,
  FormProvider,
  useFormContext,
  useFormState,
  type ControllerProps,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { OWN_FONT_SIZE, callerSets, usePhoneDensity } from "@/components/ui/phone-density";
import { localizeServerMessage } from "@/lib/i18n/server-messages";

const Form = FormProvider;

type FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = {
  name: TName;
};

const FormFieldContext = React.createContext<FormFieldContextValue>({} as FormFieldContextValue);

const FormField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  ...props
}: ControllerProps<TFieldValues, TName>) => {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  );
};

const useFormField = () => {
  const fieldContext = React.useContext(FormFieldContext);
  const itemContext = React.useContext(FormItemContext);
  const { getFieldState, control } = useFormContext();
  const formState = useFormState({ name: fieldContext.name });
  // A form whose errors can appear or clear while the person is still typing or
  // tapping around (validated live, or already submitted once) must not have its
  // fields slide under their thumb: its messages keep their line (FormMessage).
  const mode = control?._options?.mode;
  const settled = !!formState.isSubmitted || (!!mode && mode !== "onSubmit");
  const fieldState = getFieldState(fieldContext.name, formState);

  if (!fieldContext) {
    throw new Error("useFormField should be used within <FormField>");
  }

  const { id } = itemContext;

  return {
    id,
    name: fieldContext.name,
    formItemId: `${id}-form-item`,
    formDescriptionId: `${id}-form-item-description`,
    formMessageId: `${id}-form-item-message`,
    reservesMessageLine: settled,
    ...fieldState,
  };
};

type FormItemContextValue = {
  id: string;
};

const FormItemContext = React.createContext<FormItemContextValue>({} as FormItemContextValue);

function FormItem({ className, ...props }: React.ComponentProps<"div">) {
  const id = React.useId();

  return (
    <FormItemContext.Provider value={{ id }}>
      <div data-slot="form-item" className={cn("grid gap-2", className)} {...props} />
    </FormItemContext.Provider>
  );
}

function FormLabel({ className, ...props }: React.ComponentProps<typeof LabelPrimitive.Root>) {
  const { error, formItemId } = useFormField();

  return (
    <Label
      data-slot="form-label"
      data-error={!!error}
      className={cn("data-[error=true]:text-destructive", className)}
      htmlFor={formItemId}
      {...props}
    />
  );
}

function FormControl({ ...props }: React.ComponentProps<typeof Slot>) {
  const { error, formItemId, formDescriptionId, formMessageId } = useFormField();

  return (
    <Slot
      data-slot="form-control"
      id={formItemId}
      aria-describedby={!error ? `${formDescriptionId}` : `${formDescriptionId} ${formMessageId}`}
      aria-invalid={!!error}
      {...props}
    />
  );
}

function FormDescription({ className, ...props }: React.ComponentProps<"p">) {
  const { formDescriptionId } = useFormField();
  // Phone standard inside the Store Dashboard: a hint is meta text, 12 px.
  const dense = usePhoneDensity();

  // Always render to prevent layout shift when description appears/disappears
  // Use min-height to maintain consistent spacing
  if (!props.children) {
    return null; // Don't render if no content
  }

  return (
    <p
      data-slot="form-description"
      id={formDescriptionId}
      className={cn(
        "text-muted-foreground min-h-[1rem] text-sm",
        dense && !callerSets(className, OWN_FONT_SIZE) && "max-sm:text-xs",
        className
      )}
      {...props}
    />
  );
}

function FormMessage({ className, ...props }: React.ComponentProps<"p">) {
  const { error, formMessageId, reservesMessageLine } = useFormField();
  // Shared zod schemas and server field errors both carry English sentences.
  const body = error ? localizeServerMessage(String(error?.message ?? "")) : props.children;
  // Phone standard inside the Store Dashboard: an empty message takes no room
  // (20 px plus a gap under every field made a form twice as tall as its
  // fields) while nothing can have been flagged yet. Once the form has been
  // submitted, or validates as you go, the line is kept: an error that appears
  // or clears must not move the next field under a thumb already heading for it.
  const dense = usePhoneDensity();

  // Always render container to prevent layout shift
  // Use min-height to reserve space for error messages
  return (
    <p
      data-slot="form-message"
      id={formMessageId}
      className={cn(
        "text-destructive min-h-[1.25rem] text-sm",
        !body && "invisible", // Hide but keep space when no error
        !body && dense && !reservesMessageLine && "max-sm:hidden",
        className
      )}
      {...props}
    >
      {body || "\u00A0"} {/* Non-breaking space to maintain height */}
    </p>
  );
}

export {
  useFormField,
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
  FormField,
};
