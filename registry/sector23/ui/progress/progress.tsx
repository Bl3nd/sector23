"use client";

import { Progress as BaseProgress } from "@base-ui/react";

import { mergeClassName } from "@/lib/merge-tv";

import { progress } from "./progress.styles";

type ProgressProps = BaseProgress.Root.Props;

function Progress({ className, ...props }: ProgressProps) {
  return (
    <BaseProgress.Root
      data-slot="progress-root"
      className={mergeClassName(progress().root(), className)}
      {...props}
    />
  );
}

type ProgressTrackProps = BaseProgress.Track.Props;

function ProgressTrack({ className, ...props }: ProgressTrackProps) {
  return (
    <BaseProgress.Track
      data-slot="progress-track"
      className={mergeClassName(progress().track(), className)}
      {...props}
    />
  );
}

type ProgressIndicatorProps = BaseProgress.Indicator.Props;

function ProgressIndicator({ className, ...props }: ProgressIndicatorProps) {
  return (
    <BaseProgress.Indicator
      data-slot="progress-indicator"
      className={mergeClassName(progress().indicator(), className)}
      {...props}
    />
  );
}

type ProgressValueProps = BaseProgress.Value.Props;

function ProgressValue({ className, ...props }: ProgressValueProps) {
  return (
    <BaseProgress.Value
      data-slot="progress-value"
      className={mergeClassName(progress().value(), className)}
      {...props}
    />
  );
}

type ProgressLabelProps = BaseProgress.Label.Props;

function ProgressLabel({ className, ...props }: ProgressLabelProps) {
  return (
    <BaseProgress.Label
      data-slot="progress-label"
      className={mergeClassName(progress().label(), className)}
      {...props}
    />
  );
}

export { Progress, ProgressTrack, ProgressIndicator, ProgressValue, ProgressLabel };
