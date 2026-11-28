"use client";

import { Switch as BaseSwitch } from "@base-ui/react";
import { createContext, useContext } from "react";

import { mergeClassName } from "@/lib/merge-tv";

import type { SwitchVariantProps } from "./switch.styles";

import { switchStyles } from "./switch.styles";

type SwitchContext = SwitchVariantProps;

const SwitchContext = createContext<SwitchContext>({
  size: "medium",
});

function useSwitch() {
  return useContext(SwitchContext);
}

type SwitchProps = BaseSwitch.Root.Props & SwitchVariantProps;

function Switch({ size, className, children, ...props }: SwitchProps) {
  return (
    <SwitchContext.Provider value={{ size }}>
      <BaseSwitch.Root
        data-slot="switch"
        className={mergeClassName(switchStyles({ size }).root(), className)}
        {...props}
      >
        {children}
      </BaseSwitch.Root>
    </SwitchContext.Provider>
  );
}

type SwitchThumbProps = BaseSwitch.Thumb.Props;

function SwitchThumb({ className, ...props }: SwitchThumbProps) {
  const { size } = useSwitch();

  return (
    <BaseSwitch.Thumb
      data-slot="switch-thumb"
      className={mergeClassName(switchStyles({ size }).thumb(), className)}
      {...props}
    />
  );
}

export { Switch, SwitchThumb };
