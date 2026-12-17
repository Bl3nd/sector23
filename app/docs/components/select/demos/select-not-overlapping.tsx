import {
  Select,
  SelectArrow,
  SelectIcon,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectLabel,
  SelectList,
  SelectPopup,
  SelectPortal,
  SelectPositioner,
  SelectScrollDownArrow,
  SelectScrollUpArrow,
  SelectTrigger,
  SelectValue,
} from "@/registry/sector23/ui/select";

const fonts = [
  { label: "Sans-serif", value: "sans" },
  { label: "Serif", value: "serif" },
  { label: "Monospace", value: "mono" },
  { label: "Cursive", value: "cursive" },
];

export function SelectNotOverlapping() {
  return (
    <div className="flex flex-col gap-1.5">
      <Select items={fonts}>
        <SelectLabel>Font</SelectLabel>
        <SelectTrigger className="w-56">
          <SelectValue placeholder="Select font" />
          <SelectIcon />
        </SelectTrigger>
        <SelectPortal>
          <SelectPositioner alignItemWithTrigger={false}>
            <SelectPopup>
              <SelectArrow />
              <SelectScrollUpArrow />
              <SelectList>
                {fonts.map(({ label, value }) => (
                  <SelectItem key={value} value={value}>
                    <SelectItemText>{label}</SelectItemText>
                    <SelectItemIndicator />
                  </SelectItem>
                ))}
              </SelectList>
              <SelectScrollDownArrow />
            </SelectPopup>
          </SelectPositioner>
        </SelectPortal>
      </Select>
    </div>
  );
}
