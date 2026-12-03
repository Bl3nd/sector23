import { ExternalLink } from "lucide-react";

import {
  PreviewCard,
  PreviewCardArrow,
  PreviewCardPopup,
  PreviewCardPortal,
  PreviewCardPositioner,
  PreviewCardTrigger,
} from "@/registry/sector23/ui/preview-card";

export function PreviewCardDefault() {
  return (
    <PreviewCard>
      <p className="text-sm text-muted-foreground">
        Built on top of{" "}
        <PreviewCardTrigger href="https://base-ui.com" target="_blank" rel="noopener noreferrer">
          Base UI
          <ExternalLink />
        </PreviewCardTrigger>{" "}
        primitives.
      </p>

      <PreviewCardPortal>
        <PreviewCardPositioner>
          <PreviewCardPopup>
            <PreviewCardArrow />
            <div className="flex max-w-64 flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-medium">Base UI</p>
                <span className="text-xs text-muted-foreground">base-ui.com</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Unstyled UI components for building accessible web apps and design systems.
              </p>
            </div>
          </PreviewCardPopup>
        </PreviewCardPositioner>
      </PreviewCardPortal>
    </PreviewCard>
  );
}
