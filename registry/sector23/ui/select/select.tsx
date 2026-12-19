"use client";

import { mergeProps, useRender } from "@base-ui/react";
import { Select as BaseSelect } from "@base-ui/react";
import { Check, ChevronDown, ChevronsUpDown, ChevronUp, X } from "lucide-react";
import { createContext, useContext } from "react";

import { mergeClassName } from "@/lib/merge-tv";

import type { SelectVariantProps } from "./select.styles";

import { select } from "./select.styles";

type SelectContext = SelectVariantProps;

const SelectContext = createContext<SelectContext>({
  size: "medium",
});

function useSelect() {
  return useContext(SelectContext);
}

const useSelectFilter = BaseSelect.useFilter;

type SelectFilterProviderProps = BaseSelect.FilterProvider.Props;

function SelectFilterProvider(props: SelectFilterProviderProps) {
  return <BaseSelect.FilterProvider {...props} />;
}

type SelectProps<Value, Multiple extends boolean | undefined = false> = BaseSelect.Root.Props<
  Value,
  Multiple
> &
  SelectVariantProps;

function Select<Value, Multiple extends boolean | undefined = false>({
  size,
  children,
  ...props
}: SelectProps<Value, Multiple>) {
  return (
    <SelectContext.Provider value={{ size }}>
      <BaseSelect.Root<Value, Multiple> {...props}>{children}</BaseSelect.Root>
    </SelectContext.Provider>
  );
}

type SelectLabelProps = BaseSelect.Label.Props;

function SelectLabel({ className, ...props }: SelectLabelProps) {
  return (
    <BaseSelect.Label
      data-slot="select-label"
      className={mergeClassName(select().label(), className)}
      {...props}
    />
  );
}

type SelectTriggerProps = BaseSelect.Trigger.Props;

function SelectTrigger({ className, ...props }: SelectTriggerProps) {
  const { size } = useSelect();

  return (
    <BaseSelect.Trigger
      data-slot="select-trigger"
      className={mergeClassName(select({ size }).trigger(), className)}
      {...props}
    />
  );
}

type SelectValueProps = BaseSelect.Value.Props;

function SelectValue({ className, ...props }: SelectValueProps) {
  return (
    <BaseSelect.Value
      data-slot="select-value"
      className={mergeClassName(select().value(), className)}
      {...props}
    />
  );
}

type SelectIconProps = BaseSelect.Icon.Props;

function SelectIcon({ className, children, ...props }: SelectIconProps) {
  const { size } = useSelect();

  return (
    <BaseSelect.Icon
      data-slot="select-icon"
      className={mergeClassName(select({ size }).icon(), className)}
      {...props}
    >
      {children ?? <ChevronsUpDown />}
    </BaseSelect.Icon>
  );
}

type SelectBackdropProps = BaseSelect.Backdrop.Props;

function SelectBackdrop({ className, ...props }: SelectBackdropProps) {
  return (
    <BaseSelect.Backdrop
      data-slot="select-backdrop"
      className={mergeClassName(select().backdrop(), className)}
      {...props}
    />
  );
}

type SelectPortalProps = BaseSelect.Portal.Props;

function SelectPortal({ className, ...props }: SelectPortalProps) {
  return (
    <BaseSelect.Portal
      data-slot="select-portal"
      className={mergeClassName(select().portal(), className)}
      {...props}
    />
  );
}

type SelectPositionerProps = BaseSelect.Positioner.Props;

function SelectPositioner({ className, sideOffset = 8, ...props }: SelectPositionerProps) {
  return (
    <BaseSelect.Positioner
      data-slot="select-positioner"
      className={mergeClassName(select().positioner(), className)}
      sideOffset={sideOffset}
      {...props}
    />
  );
}

type SelectPopupProps = BaseSelect.Popup.Props;

function SelectPopup({ className, ...props }: SelectPopupProps) {
  return (
    <BaseSelect.Popup
      data-slot="select-popup"
      className={mergeClassName(select().popup(), className)}
      {...props}
    />
  );
}

type SelectInputContainerProps = useRender.ComponentProps<"div">;

function SelectInputContainer({ className, render, ...props }: SelectInputContainerProps) {
  const { size } = useSelect();

  const defaultProps = {
    className: select({ size }).inputContainer({ className }),
    "data-slot": "select-input-container",
  };

  const element = useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(defaultProps, props),
  });

  return element;
}

type SelectInputProps = BaseSelect.Input.Props;

function SelectInput({ className, ...props }: SelectInputProps) {
  const { size } = useSelect();

  return (
    <BaseSelect.Input
      data-slot="select-input"
      className={mergeClassName(select({ size }).input(), className)}
      {...props}
    />
  );
}

type SelectClearProps = BaseSelect.Clear.Props;

function SelectClear({ className, children, ...props }: SelectClearProps) {
  const { size } = useSelect();

  return (
    <BaseSelect.Clear
      data-slot="select-clear"
      className={mergeClassName(select({ size }).clear(), className)}
      {...props}
    >
      {children ?? <X />}
    </BaseSelect.Clear>
  );
}

type SelectEmptyProps = BaseSelect.Empty.Props;

function SelectEmpty({ className, ...props }: SelectEmptyProps) {
  const { size } = useSelect();

  return (
    <BaseSelect.Empty
      data-slot="select-empty"
      className={mergeClassName(select({ size }).empty(), className)}
      {...props}
    />
  );
}

type SelectListProps = BaseSelect.List.Props;

function SelectList({ className, ...props }: SelectListProps) {
  return (
    <BaseSelect.List
      data-slot="select-list"
      className={mergeClassName(select().list(), className)}
      {...props}
    />
  );
}

type SelectArrowProps = BaseSelect.Arrow.Props;

function SelectArrow({ className, ...props }: SelectArrowProps) {
  return (
    <BaseSelect.Arrow
      data-slot="select-arrow"
      className={mergeClassName(select().arrow(), className)}
      {...props}
    />
  );
}

type SelectItemProps = BaseSelect.Item.Props;

function SelectItem({ className, ...props }: SelectItemProps) {
  const { size } = useSelect();

  return (
    <BaseSelect.Item
      data-slot="select-item"
      className={mergeClassName(select({ size }).item(), className)}
      {...props}
    />
  );
}

type SelectItemTextProps = BaseSelect.ItemText.Props;

function SelectItemText({ className, ...props }: SelectItemTextProps) {
  const { size } = useSelect();

  return (
    <BaseSelect.ItemText
      data-slot="select-item-text"
      className={mergeClassName(select({ size }).itemText(), className)}
      {...props}
    />
  );
}

type SelectItemIndicatorProps = BaseSelect.ItemIndicator.Props;

function SelectItemIndicator({ className, children, ...props }: SelectItemIndicatorProps) {
  const { size } = useSelect();

  return (
    <BaseSelect.ItemIndicator
      data-slot="select-item-indicator"
      className={mergeClassName(select({ size }).itemIndicator(), className)}
      {...props}
    >
      {children ?? <Check />}
    </BaseSelect.ItemIndicator>
  );
}

type SelectGroupProps = BaseSelect.Group.Props;

function SelectGroup({ className, ...props }: SelectGroupProps) {
  return (
    <BaseSelect.Group
      data-slot="select-group"
      className={mergeClassName(select().group(), className)}
      {...props}
    />
  );
}

type SelectGroupLabelProps = BaseSelect.GroupLabel.Props;

function SelectGroupLabel({ className, ...props }: SelectGroupLabelProps) {
  const { size } = useSelect();

  return (
    <BaseSelect.GroupLabel
      data-slot="select-group-label"
      className={mergeClassName(select({ size }).groupLabel(), className)}
      {...props}
    />
  );
}

type SelectScrollUpArrowProps = BaseSelect.ScrollUpArrow.Props;

function SelectScrollUpArrow({ className, children, ...props }: SelectScrollUpArrowProps) {
  return (
    <BaseSelect.ScrollUpArrow
      data-slot="select-scroll-up-arrow"
      className={mergeClassName(select().scrollUpArrow(), className)}
      {...props}
    >
      {children ?? <ChevronUp />}
    </BaseSelect.ScrollUpArrow>
  );
}

type SelectScrollDownArrowProps = BaseSelect.ScrollDownArrow.Props;

function SelectScrollDownArrow({ className, children, ...props }: SelectScrollDownArrowProps) {
  return (
    <BaseSelect.ScrollDownArrow
      data-slot="select-scroll-down-arrow"
      className={mergeClassName(select().scrollDownArrow(), className)}
      {...props}
    >
      {children ?? <ChevronDown />}
    </BaseSelect.ScrollDownArrow>
  );
}

type SelectSeparatorProps = BaseSelect.Separator.Props;

function SelectSeparator({ className, ...props }: SelectSeparatorProps) {
  return (
    <BaseSelect.Separator
      data-slot="select-separator"
      className={mergeClassName(select().separator(), className)}
      {...props}
    />
  );
}

export {
  useSelectFilter,
  SelectFilterProvider,
  Select,
  SelectLabel,
  SelectTrigger,
  SelectValue,
  SelectIcon,
  SelectBackdrop,
  SelectPortal,
  SelectPositioner,
  SelectPopup,
  SelectInputContainer,
  SelectInput,
  SelectClear,
  SelectEmpty,
  SelectList,
  SelectArrow,
  SelectItem,
  SelectItemText,
  SelectItemIndicator,
  SelectGroup,
  SelectGroupLabel,
  SelectScrollUpArrow,
  SelectScrollDownArrow,
  SelectSeparator,
};
