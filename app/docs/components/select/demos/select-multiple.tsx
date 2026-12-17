"use client";

import {
  Select,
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

const teams = [
  { label: "Design", value: "design" },
  { label: "Engineering", value: "engineering" },
  { label: "Product", value: "product" },
  { label: "Marketing", value: "marketing" },
  { label: "Support", value: "support" },
  { label: "Security", value: "security" },
] as const;

type Team = (typeof teams)[number]["value"];

function formatSelectedTeams(selected: Team[]) {
  if (selected.length === 0) {
    return "Select teams";
  }

  const labels = selected
    .map((value) => teams.find((team) => team.value === value)?.label)
    .filter((label) => label !== undefined);

  if (labels.length <= 2) {
    return labels.join(", ");
  }

  return `${labels[0]}, ${labels[1]} (+${labels.length - 2} more)`;
}

export function SelectMultiple() {
  return (
    <div className="flex flex-col gap-1.5">
      <Select multiple items={teams} defaultValue={["design", "engineering"]}>
        <SelectLabel>Teams</SelectLabel>
        <SelectTrigger className="w-56">
          <SelectValue>{formatSelectedTeams}</SelectValue>
          <SelectIcon />
        </SelectTrigger>
        <SelectPortal>
          <SelectPositioner>
            <SelectPopup>
              <SelectScrollUpArrow />
              <SelectList>
                {teams.map(({ label, value }) => (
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
