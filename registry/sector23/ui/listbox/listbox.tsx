"use client";

import { ListboxPreview as BaseListbox } from "@base-ui/react";
import { Check } from "lucide-react";
import { createContext, useContext } from "react";

import { mergeClassName } from "@/lib/merge-tv";

import type { ListboxVariantProps } from "./listbox.styles";

import { listbox } from "./listbox.styles";

type ListboxContext = ListboxVariantProps;

const ListboxContext = createContext<ListboxContext>({
  size: "medium",
});

function useListboxContext() {
  return useContext(ListboxContext);
}

type ListboxProps<
  Value,
  Multiple extends boolean | "opt-in" | undefined = false,
> = BaseListbox.Root.Props<Value, Multiple> & ListboxVariantProps;

function ListBox<Value, Multiple extends boolean | "opt-in" | undefined = false>({
  size,
  children,
  ...props
}: ListboxProps<Value, Multiple>) {
  return (
    <ListboxContext.Provider value={{ size }}>
      <BaseListbox.Root<Value, Multiple> {...props}>{children}</BaseListbox.Root>
    </ListboxContext.Provider>
  );
}

type ListboxLabelProps = BaseListbox.Label.Props;

function ListboxLabel({ className, ...props }: ListboxLabelProps) {
  return (
    <BaseListbox.Label
      data-slot="listbox-label"
      className={mergeClassName(listbox().label(), className)}
      {...props}
    />
  );
}

type ListboxListProps = BaseListbox.List.Props;

function ListboxList({ className, ...props }: ListboxListProps) {
  return (
    <BaseListbox.List
      data-slot="listbox-list"
      className={mergeClassName(listbox().list(), className)}
      {...props}
    />
  );
}

type ListboxItemProps = BaseListbox.Item.Props;

function ListboxItem({ className, ...props }: ListboxItemProps) {
  const { size } = useListboxContext();

  return (
    <BaseListbox.Item
      data-slot="listbox-item"
      className={mergeClassName(listbox({ size }).item(), className)}
      {...props}
    />
  );
}

type ListboxItemIndicatorProps = BaseListbox.ItemIndicator.Props;

function ListboxItemIndicator({ className, children, ...props }: ListboxItemIndicatorProps) {
  const { size } = useListboxContext();

  return (
    <BaseListbox.ItemIndicator
      data-slot="listbox-item-indicator"
      className={mergeClassName(listbox({ size }).itemIndicator(), className)}
      keepMounted
      {...props}
    >
      {children ?? <Check />}
    </BaseListbox.ItemIndicator>
  );
}

type ListboxGroupProps = BaseListbox.Group.Props;

function ListboxGroup({ className, ...props }: ListboxGroupProps) {
  return (
    <BaseListbox.Group
      data-slot="listbox-group"
      className={mergeClassName(listbox().group(), className)}
      {...props}
    />
  );
}

type ListboxGroupLabelProps = BaseListbox.GroupLabel.Props;

function ListboxGroupLabel({ className, ...props }: ListboxGroupLabelProps) {
  return (
    <BaseListbox.GroupLabel
      data-slot="listbox-group-label"
      className={mergeClassName(listbox().groupLabel(), className)}
      {...props}
    />
  );
}

export {
  ListBox,
  ListboxLabel,
  ListboxList,
  ListboxItem,
  ListboxItemIndicator,
  ListboxGroup,
  ListboxGroupLabel,
};
