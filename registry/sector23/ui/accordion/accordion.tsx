"use client";

import type { ComponentProps, ReactElement } from "react";

import { Accordion as BaseAccordion } from "@base-ui/react";
import { ChevronDown } from "lucide-react";
import { createContext, useContext } from "react";

import { mergeClassName } from "@/lib/merge-tv";

import { accordion } from "./accordion.styles";

type AccordionIcon = ReactElement | null | false;

type AccordionContext = {
  icon: AccordionIcon;
};

const AccordionContext = createContext<AccordionContext>({
  icon: <ChevronDown />,
});

function useAccordion() {
  return useContext(AccordionContext);
}

type AccordionProps<TValue = any> = BaseAccordion.Root.Props<TValue> & {
  icon?: AccordionIcon;
};

function Accordion<TValue = any>({
  icon = <ChevronDown />,
  className,
  children,
  ...props
}: AccordionProps<TValue>) {
  return (
    <AccordionContext.Provider value={{ icon }}>
      <BaseAccordion.Root<TValue>
        data-slot="accordion"
        className={mergeClassName(accordion().root(), className)}
        {...props}
      >
        {children}
      </BaseAccordion.Root>
    </AccordionContext.Provider>
  );
}

type AccordionItemProps = BaseAccordion.Item.Props;

function AccordionItem({ className, ...props }: AccordionItemProps) {
  return (
    <BaseAccordion.Item
      data-slot="accordion-item"
      className={mergeClassName(accordion().item(), className)}
      {...props}
    />
  );
}

type AccordionHeaderProps = BaseAccordion.Header.Props;

function AccordionHeader({ className, ...props }: AccordionHeaderProps) {
  return (
    <BaseAccordion.Header
      data-slot="accordion-header"
      className={mergeClassName(accordion().header(), className)}
      {...props}
    />
  );
}

type AccordionTriggerProps = BaseAccordion.Trigger.Props;

function AccordionTrigger({ className, children, ...props }: AccordionTriggerProps) {
  const { icon } = useAccordion();

  return (
    <BaseAccordion.Trigger
      data-slot="accordion-trigger"
      className={mergeClassName(accordion().trigger(), className)}
      {...props}
    >
      <span data-slot="accordion-trigger-content" className={accordion().triggerContent()}>
        {children}
      </span>
      {icon != null && icon !== false && (
        <span
          aria-hidden="true"
          data-slot="accordion-trigger-icon"
          className={accordion().triggerIcon()}
        >
          {icon}
        </span>
      )}
    </BaseAccordion.Trigger>
  );
}

type AccordionPanelProps = BaseAccordion.Panel.Props & {
  contentProps?: ComponentProps<"div">;
};

function AccordionPanel({ contentProps, className, children, ...props }: AccordionPanelProps) {
  return (
    <BaseAccordion.Panel
      data-slot="accordion-panel"
      className={mergeClassName(accordion().panel(), className)}
      {...props}
    >
      <div
        data-slot="accordion-panel-content"
        className={accordion().panelContent({ className: contentProps?.className })}
        {...contentProps}
      >
        {children}
      </div>
    </BaseAccordion.Panel>
  );
}

export { Accordion, AccordionItem, AccordionHeader, AccordionTrigger, AccordionPanel };
