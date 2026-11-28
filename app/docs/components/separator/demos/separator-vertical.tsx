import { Separator } from "@/registry/sector23/ui/separator";

export function SeparatorVertical() {
  return (
    <div className="flex h-10 items-center gap-6">
      <div className="flex flex-col gap-1">
        <span className="text-base leading-none font-medium text-foreground tabular-nums">
          99.98%
        </span>
        <span className="text-xs leading-none text-muted-foreground">Uptime</span>
      </div>
      <Separator orientation="vertical" />
      <div className="flex flex-col gap-1">
        <span className="text-base leading-none font-medium text-foreground tabular-nums">
          42 ms
        </span>
        <span className="text-xs leading-none text-muted-foreground">Avg latency</span>
      </div>
      <Separator orientation="vertical" />
      <div className="flex flex-col gap-1">
        <span className="text-base leading-none font-medium text-foreground tabular-nums">
          1.4k
        </span>
        <span className="text-xs leading-none text-muted-foreground">Req / min</span>
      </div>
    </div>
  );
}
