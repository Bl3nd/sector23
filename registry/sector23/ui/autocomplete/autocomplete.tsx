"use client";

import type { JSX } from "react";

import { Autocomplete as BaseAutocomplete, mergeProps, useRender } from "@base-ui/react";
import { ChevronDown, X } from "lucide-react";
import { createContext, useContext } from "react";

import { mergeClassName } from "@/lib/merge-tv";

import type { AutocompleteVariantProps } from "./autocomplete.styles";

import { autocomplete } from "./autocomplete.styles";

type AutocompleteContext = AutocompleteVariantProps;

const AutocompleteContext = createContext<AutocompleteContext>({
  size: "medium",
});

function useAutocomplete() {
  return useContext(AutocompleteContext);
}

const useAutocompleteFilter = BaseAutocomplete.useFilter;
const useAutocompleteFilteredItems = BaseAutocomplete.useFilteredItems;

type AutocompleteProps<ItemValue> = Omit<BaseAutocomplete.Root.Props<ItemValue>, "items"> &
  AutocompleteVariantProps;

function Autocomplete<Items extends readonly { items: readonly any[] }[]>(
  props: AutocompleteProps<Items[number]["items"][number]> & {
    items: Items;
  },
): JSX.Element;
function Autocomplete<ItemValue>(
  props: AutocompleteProps<ItemValue> & {
    items?: readonly ItemValue[];
  },
): JSX.Element;
function Autocomplete({
  size,
  children,
  ...props
}: AutocompleteProps<any> & {
  items?: readonly any[];
}) {
  return (
    <AutocompleteContext.Provider value={{ size }}>
      <BaseAutocomplete.Root {...props}>{children}</BaseAutocomplete.Root>
    </AutocompleteContext.Provider>
  );
}

type AutocompleteValueProps = BaseAutocomplete.Value.Props;

function AutocompleteValue(props: AutocompleteValueProps) {
  return <BaseAutocomplete.Value {...props} />;
}

type AutocompleteControlGroupProps = useRender.ComponentProps<"div">;

function AutocompleteControlGroup({ className, render, ...props }: AutocompleteControlGroupProps) {
  const defaultProps = {
    className: autocomplete().controlGroup({ className }),
    "data-slot": "autocomplete-control-group",
  };

  const element = useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(defaultProps, props),
  });

  return element;
}

type AutocompleteInputProps = BaseAutocomplete.Input.Props;

function AutocompleteInput({ className, ...props }: AutocompleteInputProps) {
  const { size } = useAutocomplete();

  return (
    <BaseAutocomplete.Input
      data-slot="autocomplete-input"
      className={mergeClassName(autocomplete({ size }).input(), className)}
      {...props}
    />
  );
}

type AutocompleteInputGroupProps = BaseAutocomplete.InputGroup.Props;

function AutocompleteInputGroup({ className, ...props }: AutocompleteInputGroupProps) {
  const { size } = useAutocomplete();

  return (
    <BaseAutocomplete.InputGroup
      data-slot="autocomplete-input-group"
      className={mergeClassName(autocomplete({ size }).inputGroup(), className)}
      {...props}
    />
  );
}

type AutocompleteInputGroupActionsProps = useRender.ComponentProps<"div">;

function AutocompleteInputGroupActions({
  className,
  render,
  ...props
}: AutocompleteInputGroupActionsProps) {
  const { size } = useAutocomplete();

  const defaultProps = {
    className: autocomplete({ size }).inputGroupActions({ className }),
    "data-slot": "autocomplete-input-group-actions",
  };

  const element = useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(defaultProps, props),
  });

  return element;
}

type AutocompleteTriggerProps = BaseAutocomplete.Trigger.Props;

function AutocompleteTrigger({ className, ...props }: AutocompleteTriggerProps) {
  return (
    <BaseAutocomplete.Trigger
      data-slot="autocomplete-trigger"
      className={mergeClassName(autocomplete().trigger(), className)}
      {...props}
    />
  );
}

type AutocompleteIconProps = BaseAutocomplete.Icon.Props;

function AutocompleteIcon({ className, children, ...props }: AutocompleteIconProps) {
  const { size } = useAutocomplete();

  return (
    <BaseAutocomplete.Icon
      data-slot="autocomplete-icon"
      className={mergeClassName(autocomplete({ size }).icon(), className)}
      {...props}
    >
      {children ?? <ChevronDown />}
    </BaseAutocomplete.Icon>
  );
}

type AutocompleteClearProps = BaseAutocomplete.Clear.Props;

function AutocompleteClear({ className, children, ...props }: AutocompleteClearProps) {
  const { size } = useAutocomplete();

  return (
    <BaseAutocomplete.Clear
      data-slot="autocomplete-clear"
      className={mergeClassName(autocomplete({ size }).clear(), className)}
      {...props}
    >
      {children ?? <X />}
    </BaseAutocomplete.Clear>
  );
}

type AutocompleteListProps = BaseAutocomplete.List.Props;

function AutocompleteList({ className, ...props }: AutocompleteListProps) {
  return (
    <BaseAutocomplete.List
      data-slot="autocomplete-list"
      className={mergeClassName(autocomplete().list(), className)}
      {...props}
    />
  );
}

type AutocompletePortalProps = BaseAutocomplete.Portal.Props;

function AutocompletePortal({ className, ...props }: AutocompletePortalProps) {
  return (
    <BaseAutocomplete.Portal
      data-slot="autocomplete-portal"
      className={mergeClassName(autocomplete().portal(), className)}
      {...props}
    />
  );
}

type AutocompleteBackdropProps = BaseAutocomplete.Backdrop.Props;

function AutocompleteBackdrop({ className, ...props }: AutocompleteBackdropProps) {
  return (
    <BaseAutocomplete.Backdrop
      data-slot="autocomplete-backdrop"
      className={mergeClassName(autocomplete().backdrop(), className)}
      {...props}
    />
  );
}

type AutocompletePositionerProps = BaseAutocomplete.Positioner.Props;

function AutocompletePositioner({
  className,
  sideOffset = 8,
  ...props
}: AutocompletePositionerProps) {
  return (
    <BaseAutocomplete.Positioner
      data-slot="autocomplete-positioner"
      className={mergeClassName(autocomplete().positioner(), className)}
      sideOffset={sideOffset}
      {...props}
    />
  );
}

type AutocompletePopupProps = BaseAutocomplete.Popup.Props;

function AutocompletePopup({ className, ...props }: AutocompletePopupProps) {
  return (
    <BaseAutocomplete.Popup
      data-slot="autocomplete-popup"
      className={mergeClassName(autocomplete().popup(), className)}
      {...props}
    />
  );
}

type AutocompleteArrowProps = BaseAutocomplete.Arrow.Props;

function AutocompleteArrow({ className, ...props }: AutocompleteArrowProps) {
  return (
    <BaseAutocomplete.Arrow
      data-slot="autocomplete-arrow"
      className={mergeClassName(autocomplete().arrow(), className)}
      {...props}
    />
  );
}

type AutocompleteStatusProps = BaseAutocomplete.Status.Props;

function AutocompleteStatus({ className, ...props }: AutocompleteStatusProps) {
  const { size } = useAutocomplete();

  return (
    <BaseAutocomplete.Status
      data-slot="autocomplete-status"
      className={mergeClassName(autocomplete({ size }).status(), className)}
      {...props}
    />
  );
}

type AutocompleteEmptyProps = BaseAutocomplete.Empty.Props;

function AutocompleteEmpty({ className, ...props }: AutocompleteEmptyProps) {
  const { size } = useAutocomplete();

  return (
    <BaseAutocomplete.Empty
      data-slot="autocomplete-empty"
      className={mergeClassName(autocomplete({ size }).empty(), className)}
      {...props}
    />
  );
}

type AutocompleteCollectionProps = BaseAutocomplete.Collection.Props;

function AutocompleteCollection(props: AutocompleteCollectionProps) {
  return <BaseAutocomplete.Collection {...props} />;
}

type AutocompleteRowProps = BaseAutocomplete.Row.Props;

function AutocompleteRow({ className, ...props }: AutocompleteRowProps) {
  return (
    <BaseAutocomplete.Row
      data-slot="autocomplete-row"
      className={mergeClassName(autocomplete().row(), className)}
      {...props}
    />
  );
}

type AutocompleteItemProps = BaseAutocomplete.Item.Props;

function AutocompleteItem({ className, ...props }: AutocompleteItemProps) {
  const { size } = useAutocomplete();

  return (
    <BaseAutocomplete.Item
      data-slot="autocomplete-item"
      className={mergeClassName(autocomplete({ size }).item(), className)}
      {...props}
    />
  );
}

type AutocompleteGroupProps = BaseAutocomplete.Group.Props;

function AutocompleteGroup({ className, ...props }: AutocompleteGroupProps) {
  return (
    <BaseAutocomplete.Group
      data-slot="autocomplete-group"
      className={mergeClassName(autocomplete().group(), className)}
      {...props}
    />
  );
}

type AutocompleteGroupLabelProps = BaseAutocomplete.GroupLabel.Props;

function AutocompleteGroupLabel({ className, ...props }: AutocompleteGroupLabelProps) {
  const { size } = useAutocomplete();

  return (
    <BaseAutocomplete.GroupLabel
      data-slot="autocomplete-group-label"
      className={mergeClassName(autocomplete({ size }).groupLabel(), className)}
      {...props}
    />
  );
}

type AutocompleteSeparatorProps = BaseAutocomplete.Separator.Props;

function AutocompleteSeparator({ className, ...props }: AutocompleteSeparatorProps) {
  return (
    <BaseAutocomplete.Separator
      data-slot="autocomplete-separator"
      className={mergeClassName(autocomplete().separator(), className)}
      {...props}
    />
  );
}

export {
  useAutocompleteFilter,
  useAutocompleteFilteredItems,
  Autocomplete,
  AutocompleteValue,
  AutocompleteControlGroup,
  AutocompleteInput,
  AutocompleteInputGroup,
  AutocompleteInputGroupActions,
  AutocompleteTrigger,
  AutocompleteIcon,
  AutocompleteClear,
  AutocompleteList,
  AutocompletePortal,
  AutocompleteBackdrop,
  AutocompletePositioner,
  AutocompletePopup,
  AutocompleteArrow,
  AutocompleteStatus,
  AutocompleteEmpty,
  AutocompleteCollection,
  AutocompleteRow,
  AutocompleteItem,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteSeparator,
};
