"use client";

import { Slider as BaseSlider } from "@base-ui/react";
import { createContext, useContext } from "react";

import { mergeClassName } from "@/lib/merge-tv";

import type { SliderVariantProps } from "./slider.styles";

import { slider } from "./slider.styles";

type SliderContext = SliderVariantProps;

const SliderContext = createContext<SliderContext>({
  size: "medium",
});

function useSlider() {
  return useContext(SliderContext);
}

type SliderProps<Value extends number | readonly number[] = number | readonly number[]> =
  BaseSlider.Root.Props<Value>;

function Slider<Value extends number | readonly number[] = number | readonly number[]>({
  size,
  className,
  children,
  ...props
}: SliderProps<Value> & SliderVariantProps) {
  return (
    <SliderContext.Provider value={{ size }}>
      <BaseSlider.Root<Value>
        data-slot="slider"
        className={mergeClassName(slider().root(), className)}
        {...props}
      >
        {children}
      </BaseSlider.Root>
    </SliderContext.Provider>
  );
}

type SliderLabelProps = BaseSlider.Label.Props;

function SliderLabel({ className, ...props }: SliderLabelProps) {
  return (
    <BaseSlider.Label
      data-slot="slider-label"
      className={mergeClassName(slider().label(), className)}
      {...props}
    />
  );
}

type SliderValueProps = BaseSlider.Value.Props;

function SliderValue({ className, ...props }: SliderValueProps) {
  return (
    <BaseSlider.Value
      data-slot="slider-value"
      className={mergeClassName(slider().value(), className)}
      {...props}
    />
  );
}

type SliderControlProps = BaseSlider.Control.Props;

function SliderControl({ className, ...props }: SliderControlProps) {
  const { size } = useSlider();

  return (
    <BaseSlider.Control
      data-slot="slider-control"
      className={mergeClassName(slider({ size }).control(), className)}
      {...props}
    />
  );
}

type SliderTrackProps = BaseSlider.Track.Props;

function SliderTrack({ className, ...props }: SliderTrackProps) {
  return (
    <BaseSlider.Track
      data-slot="slider-track"
      className={mergeClassName(slider().track(), className)}
      {...props}
    />
  );
}

type SliderIndicatorProps = BaseSlider.Indicator.Props;

function SliderIndicator({ className, ...props }: SliderIndicatorProps) {
  return (
    <BaseSlider.Indicator
      data-slot="slider-indicator"
      className={mergeClassName(slider().indicator(), className)}
      {...props}
    />
  );
}

type SliderThumbProps = BaseSlider.Thumb.Props;

function SliderThumb({ className, ...props }: SliderThumbProps) {
  const { size } = useSlider();

  return (
    <BaseSlider.Thumb
      data-slot="slider-thumb"
      className={mergeClassName(slider({ size }).thumb(), className)}
      {...props}
    />
  );
}

export {
  Slider,
  SliderLabel,
  SliderValue,
  SliderControl,
  SliderTrack,
  SliderIndicator,
  SliderThumb,
};
