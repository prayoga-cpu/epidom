import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import type { ReactNode } from "react";
import { PhoneDensityProvider, callerSets, OWN_PADDING, OWN_FONT_SIZE } from "../phone-density";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from "../dialog";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogTitle,
} from "../alert-dialog";
import { Select, SelectTrigger, SelectValue } from "../select";
import { Tabs, TabsList, TabsTrigger } from "../tabs";
import { Switch } from "../switch";
import { Checkbox } from "../checkbox";
import { Label } from "../label";
import { Textarea } from "../textarea";
import { Input } from "../input";
import { Form, FormField, FormItem, FormMessage } from "../form";
import { DialogHeader } from "../dialog";
import { useForm } from "react-hook-form";
import { fireEvent } from "@testing-library/react";

vi.mock("@/components/lang/optional-i18n", () => ({ useOptionalI18n: () => null }));

/**
 * The phone standard is opted into by a shell (the Store Dashboard), never
 * applied to a primitive everywhere: POS Mode and the storefront render the same
 * primitives without the provider and must not move. Every class added is
 * max-sm:, so from 640 px nothing changes in any shell.
 */
function classesOf(el: Element | null) {
  return (el?.getAttribute("class") ?? "").split(/\s+/);
}

/** Every element's class list, in document order, without its max-sm: classes. */
function classesWithoutPhone(root: Element) {
  return [...root.querySelectorAll("[class]")].map((el) =>
    classesOf(el)
      .filter((c) => !c.startsWith("max-sm:"))
      .join(" ")
  );
}

function both(ui: ReactNode) {
  const plain = render(<div>{ui}</div>);
  const plainClasses = classesWithoutPhone(plain.container);
  plain.unmount();
  const dense = render(
    <div>
      <PhoneDensityProvider>{ui}</PhoneDensityProvider>
    </div>
  );
  return { plainClasses, denseClasses: classesWithoutPhone(dense.container) };
}

describe("PhoneDensityProvider: primitives outside it are unchanged", () => {
  it("adds no max-sm: class to any primitive without the provider (POS, storefront)", () => {
    const { container } = render(
      <div>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="pick" />
          </SelectTrigger>
        </Select>
        <Tabs defaultValue="a">
          <TabsList>
            <TabsTrigger value="a">A</TabsTrigger>
          </TabsList>
        </Tabs>
        <Switch aria-label="s" />
        <Checkbox aria-label="c" />
        <Label>Field</Label>
        <Textarea aria-label="t" />
        <Input aria-label="i" />
      </div>
    );
    expect(container.innerHTML).not.toMatch(/max-sm:/);
  });

  it("adds no max-sm: class to a dialog without the provider", () => {
    render(
      <Dialog open>
        <DialogContent>
          <DialogTitle>Title</DialogTitle>
          <DialogDescription>Body</DialogDescription>
          <DialogFooter>
            <button>Cancel</button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
    expect(document.body.innerHTML).not.toMatch(/max-sm:/);
  });
});

describe("PhoneDensityProvider: the Store Dashboard's phone sizes", () => {
  it("dialog: 16 px padding, 12 px gap, a 16 px title, one footer row, a 32 px close button", () => {
    render(
      <PhoneDensityProvider>
        <Dialog open>
          <DialogContent>
            <DialogTitle>Title</DialogTitle>
            <DialogDescription>Body</DialogDescription>
            <DialogFooter>
              <button>Cancel</button>
              <button>Save</button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </PhoneDensityProvider>
    );
    const content = classesOf(document.querySelector('[data-slot="dialog-content"]'));
    expect(content).toEqual(expect.arrayContaining(["p-6", "max-sm:p-4", "gap-4", "max-sm:gap-3"]));
    expect(classesOf(screen.getByText("Title"))).toEqual(
      expect.arrayContaining(["text-lg", "max-sm:text-base"])
    );
    expect(classesOf(document.querySelector('[data-slot="dialog-footer"]'))).toEqual(
      expect.arrayContaining(["flex-col-reverse", "max-sm:flex-row", "max-sm:flex-wrap-reverse", "sm:flex-row"])
    );
    expect(classesOf(document.querySelector('[data-slot="dialog-close"]'))).toEqual(
      expect.arrayContaining(["max-sm:size-8", "max-sm:top-2", "max-sm:right-2"])
    );
  });

  it("dialog: a caller's own padding, gap and direction win (FormDialogLayout's p-0 stays 0)", () => {
    render(
      <PhoneDensityProvider>
        <Dialog open>
          <DialogContent className="flex flex-col gap-0 p-0">
            <DialogTitle>Title</DialogTitle>
            <DialogDescription>Body</DialogDescription>
            <DialogFooter className="flex-col">
              <button>OK</button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </PhoneDensityProvider>
    );
    const content = classesOf(document.querySelector('[data-slot="dialog-content"]'));
    expect(content).toContain("p-0");
    expect(content).not.toContain("max-sm:p-4");
    expect(content).not.toContain("max-sm:gap-3");
    expect(classesOf(document.querySelector('[data-slot="dialog-footer"]'))).not.toContain(
      "max-sm:flex-row"
    );
  });

  it("alert dialog: the same padding, title and footer row", () => {
    render(
      <PhoneDensityProvider>
        <AlertDialog open>
          <AlertDialogContent>
            <AlertDialogTitle>Sure?</AlertDialogTitle>
            <AlertDialogDescription>Really.</AlertDialogDescription>
            <AlertDialogFooter>
              <button>No</button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </PhoneDensityProvider>
    );
    expect(classesOf(screen.getByRole("alertdialog"))).toEqual(
      expect.arrayContaining(["max-sm:p-4", "max-sm:gap-3"])
    );
    expect(classesOf(screen.getByText("Sure?"))).toContain("max-sm:text-base");
    expect(classesOf(document.querySelector('[data-slot="alert-dialog-footer"]'))).toContain(
      "max-sm:flex-row"
    );
  });

  it("fields: selects, textareas and inputs read 16 px; labels 12 px", () => {
    render(
      <PhoneDensityProvider>
        <Select>
          <SelectTrigger aria-label="sort">
            <SelectValue placeholder="pick" />
          </SelectTrigger>
        </Select>
        <Label>Field</Label>
        <Textarea aria-label="notes" className="text-xs" />
        <Input aria-label="name" className="text-sm" />
      </PhoneDensityProvider>
    );
    expect(classesOf(screen.getByRole("combobox"))).toEqual(
      expect.arrayContaining(["text-sm", "max-sm:text-base"])
    );
    expect(classesOf(screen.getByText("Field"))).toEqual(
      expect.arrayContaining(["text-sm", "max-sm:text-xs"])
    );
    // iOS zooms the page into a field under 16 px, so a caller's size loses on a phone.
    expect(classesOf(screen.getByLabelText("notes"))).toEqual(
      expect.arrayContaining(["text-xs", "max-sm:text-base"])
    );
    expect(classesOf(screen.getByLabelText("name"))).toEqual(
      expect.arrayContaining(["text-sm", "max-sm:text-base"])
    );
  });

  it("a select or label a caller sized itself keeps that size", () => {
    render(
      <PhoneDensityProvider>
        <Select>
          <SelectTrigger aria-label="tiny" className="text-xs">
            <SelectValue placeholder="pick" />
          </SelectTrigger>
        </Select>
        <Label className="text-base">Big</Label>
      </PhoneDensityProvider>
    );
    expect(classesOf(screen.getByRole("combobox"))).not.toContain("max-sm:text-base");
    expect(classesOf(screen.getByText("Big"))).not.toContain("max-sm:text-xs");
  });

  it("tabs are 32 px and up; switches and checkboxes get a 32 px hit area", () => {
    render(
      <PhoneDensityProvider>
        <Tabs defaultValue="a">
          <TabsList>
            <TabsTrigger value="a">A</TabsTrigger>
          </TabsList>
        </Tabs>
        <Switch aria-label="on" />
        <Checkbox aria-label="pick" />
      </PhoneDensityProvider>
    );
    expect(classesOf(screen.getByRole("tablist"))).toContain("max-sm:min-h-10");
    expect(classesOf(screen.getByRole("tab"))).toContain("max-sm:min-h-8");
    expect(classesOf(screen.getByRole("switch"))).toEqual(
      expect.arrayContaining(["max-sm:after:absolute", "max-sm:after:-inset-y-2"])
    );
    expect(classesOf(screen.getByRole("checkbox"))).toEqual(
      expect.arrayContaining(["max-sm:after:absolute", "max-sm:after:-inset-2.5"])
    );
  });

  it("every class it adds is a phone class: nothing from sm changes", () => {
    const ui = (
      <>
        <Select>
          <SelectTrigger aria-label="sort">
            <SelectValue placeholder="pick" />
          </SelectTrigger>
        </Select>
        <Tabs defaultValue="a">
          <TabsList>
            <TabsTrigger value="a">A</TabsTrigger>
          </TabsList>
        </Tabs>
        <Switch aria-label="on" />
        <Checkbox aria-label="pick" />
        <Label>Field</Label>
        <Textarea aria-label="notes" />
        <Input aria-label="name" />
      </>
    );
    const { plainClasses, denseClasses } = both(ui);
    expect(denseClasses).toEqual(plainClasses);
  });
});

describe("PhoneDensityProvider: repairs of the first review round", () => {
  it("a dialog header keeps clear of the close button, unless the caller pads it", () => {
    render(
      <PhoneDensityProvider>
        <Dialog open>
          <DialogContent>
            <DialogHeader data-testid="plain">
              <DialogTitle>Adjust stock - a very long item name</DialogTitle>
            </DialogHeader>
            <DialogHeader data-testid="own" className="px-0">
              <DialogDescription>Body</DialogDescription>
            </DialogHeader>
            <DialogHeader data-testid="below" className="pb-2">
              <DialogDescription>Below</DialogDescription>
            </DialogHeader>
            <DialogHeader data-testid="left" className="text-left sm:text-left">
              <DialogDescription>Left</DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </PhoneDensityProvider>
    );
    // Centred (the default below sm): the same room both sides, so the text stays
    // on the dialog's centre line.
    expect(classesOf(screen.getByTestId("plain"))).toContain("max-sm:px-8");
    expect(classesOf(screen.getByTestId("plain"))).not.toContain("max-sm:pr-8");
    expect(classesOf(screen.getByTestId("own"))).not.toContain("max-sm:px-8");
    expect(classesOf(screen.getByTestId("own"))).not.toContain("max-sm:pr-8");
    // pb-2 does not reach the right edge: the close button still needs its room.
    expect(classesOf(screen.getByTestId("below"))).toContain("max-sm:px-8");
    // Left-aligned: room on the right only.
    expect(classesOf(screen.getByTestId("left"))).toContain("max-sm:pr-8");
    expect(classesOf(screen.getByTestId("left"))).not.toContain("max-sm:px-8");
  });

  it("a header outside the dashboard is unchanged", () => {
    render(
      <Dialog open>
        <DialogContent>
          <DialogHeader data-testid="plain">
            <DialogTitle>T</DialogTitle>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    );
    expect(classesOf(screen.getByTestId("plain")).some((c) => c.startsWith("max-sm:"))).toBe(false);
  });

  it("footers wrap in reverse: full-width buttons keep the primary action on top", () => {
    render(
      <PhoneDensityProvider>
        <AlertDialog open>
          <AlertDialogContent>
            <AlertDialogTitle>T</AlertDialogTitle>
            <AlertDialogDescription>D</AlertDialogDescription>
            <AlertDialogFooter>
              <button className="w-full">Cancel</button>
              <button className="w-full">Save</button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </PhoneDensityProvider>
    );
    const footer = classesOf(document.querySelector('[data-slot="alert-dialog-footer"]'));
    expect(footer).toContain("max-sm:flex-wrap-reverse");
    expect(footer).not.toContain("max-sm:flex-wrap");
  });

  function Harness({ mode }: { mode?: "onSubmit" | "onChange" }) {
    const form = useForm({ defaultValues: { a: "" }, mode });
    return (
      <PhoneDensityProvider>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(() => {})} data-testid="f">
            <FormField
              control={form.control}
              name="a"
              render={() => (
                <FormItem>
                  <FormMessage data-testid="msg" />
                </FormItem>
              )}
            />
          </form>
        </Form>
      </PhoneDensityProvider>
    );
  }

  it("an empty form message takes no room until the form validates as you go or was submitted", async () => {
    const first = render(<Harness />);
    expect(classesOf(screen.getByTestId("msg"))).toContain("max-sm:hidden");
    fireEvent.submit(screen.getByTestId("f"));
    await vi.waitFor(() =>
      expect(classesOf(screen.getByTestId("msg"))).not.toContain("max-sm:hidden")
    );
    first.unmount();
    render(<Harness mode="onChange" />);
    expect(classesOf(screen.getByTestId("msg"))).not.toContain("max-sm:hidden");
  });
});

describe("callerSets", () => {
  it("sees unprefixed padding and font sizes only", () => {
    expect(callerSets("p-0 flex", OWN_PADDING)).toBe(true);
    expect(callerSets("px-4", OWN_PADDING)).toBe(true);
    expect(callerSets("sm:p-4 flex", OWN_PADDING)).toBe(false);
    expect(callerSets("text-xs", OWN_FONT_SIZE)).toBe(true);
    expect(callerSets("text-[11px]", OWN_FONT_SIZE)).toBe(true);
    expect(callerSets("text-red-500 sm:text-lg", OWN_FONT_SIZE)).toBe(false);
    expect(callerSets(undefined, OWN_PADDING)).toBe(false);
  });
});
