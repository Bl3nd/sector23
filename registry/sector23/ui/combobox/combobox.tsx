"use client";

import { mergeProps, useRender } from "@base-ui/react";
import { Combobox as BaseCombobox } from "@base-ui/react";
import { Check, ChevronDown, X } from "lucide-react";
import { createContext, useContext } from "react";

import { mergeClassName } from "@/lib/merge-tv";

import type { ComboboxVariantProps } from "./combobox.styles";

import { combobox } from "./combobox.styles";

type ComboboxContext = ComboboxVariantProps;

const ComboboxContext = createContext<ComboboxContext>({
  size: "medium",
});

function useCombobox() {
  return useContext(ComboboxContext);
}

const useComboboxFilter = BaseCombobox.useFilter;
const useComboboxFilteredItems = BaseCombobox.useFilteredItems;
const createComboboxItems = BaseCombobox.createItems;

type ComboboxProps<
  Value,
  Multiple extends boolean | undefined = false,
  Item = Value,
> = BaseCombobox.Root.Props<Value, Multiple, Item> & ComboboxVariantProps;

function Combobox<Value, Multiple extends boolean | undefined = false, Item = Value>({
  size,
  children,
  ...props
}: ComboboxProps<Value, Multiple, Item>) {
  return (
    <ComboboxContext.Provider value={{ size }}>
      <BaseCombobox.Root<Value, Multiple, Item> {...props}>{children}</BaseCombobox.Root>
    </ComboboxContext.Provider>
  );
}

type ComboboxLabelProps = BaseCombobox.Label.Props;

function ComboboxLabel({ className, ...props }: ComboboxLabelProps) {
  return (
    <BaseCombobox.Label
      data-slot="combobox-label"
      className={mergeClassName(combobox().label(), className)}
      {...props}
    />
  );
}

type ComboboxValueProps = BaseCombobox.Value.Props;

function ComboboxValue(props: ComboboxValueProps) {
  return <BaseCombobox.Value {...props} />;
}

type ComboboxIconProps = BaseCombobox.Icon.Props;

function ComboboxIcon({ className, children, ...props }: ComboboxIconProps) {
  const { size } = useCombobox();

  return (
    <BaseCombobox.Icon
      data-slot="combobox-icon"
      className={mergeClassName(combobox({ size }).icon(), className)}
      {...props}
    >
      {children ?? <ChevronDown />}
    </BaseCombobox.Icon>
  );
}

type ComboboxControlGroupProps = useRender.ComponentProps<"div">;

function ComboboxControlGroup({ className, render, ...props }: ComboboxControlGroupProps) {
  const defaultProps = {
    className: combobox().controlGroup({ className }),
    "data-slot": "combobox-control-group",
  };

  const element = useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(defaultProps, props),
  });

  return element;
}

type ComboboxInputProps = BaseCombobox.Input.Props;

function ComboboxInput({ className, ...props }: ComboboxInputProps) {
  const { size } = useCombobox();

  return (
    <BaseCombobox.Input
      data-slot="combobox-input"
      className={mergeClassName(combobox({ size }).input(), className)}
      {...props}
    />
  );
}

type ComboboxInputGroupProps = BaseCombobox.InputGroup.Props;

function ComboboxInputGroup({ className, ...props }: ComboboxInputGroupProps) {
  const { size } = useCombobox();

  return (
    <BaseCombobox.InputGroup
      data-slot="combobox-input-group"
      className={mergeClassName(combobox({ size }).inputGroup(), className)}
      {...props}
    />
  );
}

type ComboboxInputGroupActionsProps = useRender.ComponentProps<"div">;

function ComboboxInputGroupActions({
  className,
  render,
  ...props
}: ComboboxInputGroupActionsProps) {
  const { size } = useCombobox();

  const defaultProps = {
    className: combobox({ size }).inputGroupActions({ className }),
    "data-slot": "combobox-input-group-actions",
  };

  const element = useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(defaultProps, props),
  });

  return element;
}

type ComboboxClearProps = BaseCombobox.Clear.Props;

function ComboboxClear({ className, children, ...props }: ComboboxClearProps) {
  const { size } = useCombobox();

  return (
    <BaseCombobox.Clear
      data-slot="combobox-clear"
      className={mergeClassName(combobox({ size }).clear(), className)}
      {...props}
    >
      {children ?? <X />}
    </BaseCombobox.Clear>
  );
}

type ComboboxTriggerProps = BaseCombobox.Trigger.Props;

function ComboboxTrigger({ className, ...props }: ComboboxTriggerProps) {
  return (
    <BaseCombobox.Trigger
      data-slot="combobox-trigger"
      className={mergeClassName(combobox().trigger(), className)}
      {...props}
    />
  );
}

type ComboboxChipsProps = BaseCombobox.Chips.Props;

function ComboboxChips({ className, ...props }: ComboboxChipsProps) {
  return (
    <BaseCombobox.Chips
      data-slot="combobox-chips"
      className={mergeClassName(combobox().chips(), className)}
      {...props}
    />
  );
}

type ComboboxChipProps = BaseCombobox.Chip.Props;

function ComboboxChip({ className, ...props }: ComboboxChipProps) {
  return (
    <BaseCombobox.Chip
      data-slot="combobox-chip"
      className={mergeClassName(combobox().chip(), className)}
      {...props}
    />
  );
}

type ComboboxChipRemoveProps = BaseCombobox.ChipRemove.Props;

function ComboboxChipRemove({ className, children, ...props }: ComboboxChipRemoveProps) {
  return (
    <BaseCombobox.ChipRemove
      data-slot="combobox-chip-remove"
      className={mergeClassName(combobox().chipRemove(), className)}
      {...props}
    >
      {children ?? <X />}
    </BaseCombobox.ChipRemove>
  );
}

type ComboboxListProps = BaseCombobox.List.Props;

function ComboboxList({ className, ...props }: ComboboxListProps) {
  return (
    <BaseCombobox.List
      data-slot="combobox-list"
      className={mergeClassName(combobox().list(), className)}
      {...props}
    />
  );
}

type ComboboxPortalProps = BaseCombobox.Portal.Props;

function ComboboxPortal({ className, ...props }: ComboboxPortalProps) {
  return (
    <BaseCombobox.Portal
      data-slot="combobox-portal"
      className={mergeClassName(combobox().portal(), className)}
      {...props}
    />
  );
}

type ComboboxBackdropProps = BaseCombobox.Backdrop.Props;

function ComboboxBackdrop({ className, ...props }: ComboboxBackdropProps) {
  return (
    <BaseCombobox.Backdrop
      data-slot="combobox-backdrop"
      className={mergeClassName(combobox().backdrop(), className)}
      {...props}
    />
  );
}

type ComboboxPositionerProps = BaseCombobox.Positioner.Props;

function ComboboxPositioner({ className, sideOffset = 8, ...props }: ComboboxPositionerProps) {
  return (
    <BaseCombobox.Positioner
      data-slot="combobox-positioner"
      className={mergeClassName(combobox().positioner(), className)}
      sideOffset={sideOffset}
      {...props}
    />
  );
}

type ComboboxPopupProps = BaseCombobox.Popup.Props;

function ComboboxPopup({ className, ...props }: ComboboxPopupProps) {
  return (
    <BaseCombobox.Popup
      data-slot="combobox-popup"
      className={mergeClassName(combobox().popup(), className)}
      {...props}
    />
  );
}

type ComboboxArrowProps = BaseCombobox.Arrow.Props;

function ComboboxArrow({ className, ...props }: ComboboxArrowProps) {
  return (
    <BaseCombobox.Arrow
      data-slot="combobox-arrow"
      className={mergeClassName(combobox().arrow(), className)}
      {...props}
    />
  );
}

type ComboboxStatusProps = BaseCombobox.Status.Props;

function ComboboxStatus({ className, ...props }: ComboboxStatusProps) {
  const { size } = useCombobox();

  return (
    <BaseCombobox.Status
      data-slot="combobox-status"
      className={mergeClassName(combobox({ size }).status(), className)}
      {...props}
    />
  );
}

type ComboboxEmptyProps = BaseCombobox.Empty.Props;

function ComboboxEmpty({ className, ...props }: ComboboxEmptyProps) {
  const { size } = useCombobox();

  return (
    <BaseCombobox.Empty
      data-slot="combobox-empty"
      className={mergeClassName(combobox({ size }).empty(), className)}
      {...props}
    />
  );
}

type ComboboxCollectionProps = BaseCombobox.Collection.Props;

function ComboboxCollection(props: ComboboxCollectionProps) {
  return <BaseCombobox.Collection {...props} />;
}

type ComboboxRowProps = BaseCombobox.Row.Props;

function ComboboxRow({ className, ...props }: ComboboxRowProps) {
  return (
    <BaseCombobox.Row
      data-slot="combobox-row"
      className={mergeClassName(combobox().row(), className)}
      {...props}
    />
  );
}

type ComboboxItemProps = BaseCombobox.Item.Props;

function ComboboxItem({ className, ...props }: ComboboxItemProps) {
  const { size } = useCombobox();

  return (
    <BaseCombobox.Item
      data-slot="combobox-item"
      className={mergeClassName(combobox({ size }).item(), className)}
      {...props}
    />
  );
}

type ComboboxItemIndicatorProps = BaseCombobox.ItemIndicator.Props;

function ComboboxItemIndicator({ className, children, ...props }: ComboboxItemIndicatorProps) {
  const { size } = useCombobox();

  return (
    <BaseCombobox.ItemIndicator
      data-slot="combobox-item-indicator"
      className={mergeClassName(combobox({ size }).itemIndicator(), className)}
      {...props}
    >
      {children ?? <Check />}
    </BaseCombobox.ItemIndicator>
  );
}

type ComboboxGroupProps = BaseCombobox.Group.Props;

function ComboboxGroup({ className, ...props }: ComboboxGroupProps) {
  return (
    <BaseCombobox.Group
      data-slot="combobox-group"
      className={mergeClassName(combobox().group(), className)}
      {...props}
    />
  );
}

type ComboboxGroupLabelProps = BaseCombobox.GroupLabel.Props;

function ComboboxGroupLabel({ className, ...props }: ComboboxGroupLabelProps) {
  const { size } = useCombobox();
  return (
    <BaseCombobox.GroupLabel
      data-slot="combobox-group-label"
      className={mergeClassName(combobox({ size }).groupLabel(), className)}
      {...props}
    />
  );
}

type ComboboxSeparatorProps = BaseCombobox.Separator.Props;

function ComboboxSeparator({ className, ...props }: ComboboxSeparatorProps) {
  return (
    <BaseCombobox.Separator
      data-slot="combobox-separator"
      className={mergeClassName(combobox().separator(), className)}
      {...props}
    />
  );
}

export {
  useComboboxFilter,
  useComboboxFilteredItems,
  createComboboxItems,
  Combobox,
  ComboboxLabel,
  ComboboxValue,
  ComboboxIcon,
  ComboboxControlGroup,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxInputGroupActions,
  ComboboxClear,
  ComboboxTrigger,
  ComboboxChips,
  ComboboxChip,
  ComboboxChipRemove,
  ComboboxList,
  ComboboxPortal,
  ComboboxBackdrop,
  ComboboxPositioner,
  ComboboxPopup,
  ComboboxArrow,
  ComboboxStatus,
  ComboboxEmpty,
  ComboboxCollection,
  ComboboxRow,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxSeparator,
};
