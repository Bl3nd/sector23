import { Separator } from "@/registry/sector23/ui/separator";

export function SeparatorDefault() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3 text-sm">
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="text-foreground tabular-nums">$48.00</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Shipping</span>
          <span className="text-foreground tabular-nums">$6.00</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">Tax</span>
          <span className="text-foreground tabular-nums">$4.32</span>
        </div>
      </div>
      <Separator />
      <div className="flex items-center justify-between font-medium text-foreground">
        <span>Total</span>
        <span className="tabular-nums">$58.32</span>
      </div>
    </div>
  );
}
