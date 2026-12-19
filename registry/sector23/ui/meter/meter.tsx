"use client";

import { Meter as BaseMeter } from "@base-ui/react";

import { mergeClassName } from "@/lib/merge-tv";

import { meter } from "./meter.styles";

type MeterProps = BaseMeter.Root.Props;

function Meter({ className, ...props }: MeterProps) {
  return (
    <BaseMeter.Root
      data-slot="meter-root"
      className={mergeClassName(meter().root(), className)}
      {...props}
    />
  );
}

type MeterTrackProps = BaseMeter.Track.Props;

function MeterTrack({ className, ...props }: MeterTrackProps) {
  return (
    <BaseMeter.Track
      data-slot="meter-track"
      className={mergeClassName(meter().track(), className)}
      {...props}
    />
  );
}

type MeterIndicatorProps = BaseMeter.Indicator.Props;

function MeterIndicator({ className, ...props }: MeterIndicatorProps) {
  return (
    <BaseMeter.Indicator
      data-slot="meter-indicator"
      className={mergeClassName(meter().indicator(), className)}
      {...props}
    />
  );
}

type MeterValueProps = BaseMeter.Value.Props;

function MeterValue({ className, ...props }: MeterValueProps) {
  return (
    <BaseMeter.Value
      data-slot="meter-value"
      className={mergeClassName(meter().value(), className)}
      {...props}
    />
  );
}

type MeterLabelProps = BaseMeter.Label.Props;

function MeterLabel({ className, ...props }: MeterLabelProps) {
  return (
    <BaseMeter.Label
      data-slot="meter-label"
      className={mergeClassName(meter().label(), className)}
      {...props}
    />
  );
}

export { Meter, MeterTrack, MeterIndicator, MeterValue, MeterLabel };
