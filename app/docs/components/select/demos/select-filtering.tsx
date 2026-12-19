import {
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from "@/registry/sector23/ui/scroll-area";
import {
  Select,
  SelectClear,
  SelectEmpty,
  SelectFilterProvider,
  SelectIcon,
  SelectInput,
  SelectInputContainer,
  SelectItem,
  SelectItemIndicator,
  SelectItemText,
  SelectLabel,
  SelectList,
  SelectPopup,
  SelectPortal,
  SelectPositioner,
  SelectTrigger,
  SelectValue,
} from "@/registry/sector23/ui/select";

const languages = [
  { label: "Arabic", value: "ar" },
  { label: "Dutch", value: "nl" },
  { label: "English", value: "en" },
  { label: "French", value: "fr" },
  { label: "German", value: "de" },
  { label: "Hindi", value: "hi" },
  { label: "Italian", value: "it" },
  { label: "Japanese", value: "ja" },
  { label: "Korean", value: "ko" },
  { label: "Mandarin", value: "zh" },
  { label: "Portuguese", value: "pt" },
  { label: "Spanish", value: "es" },
];

export function SelectFiltering() {
  return (
    <div className="flex flex-col gap-1.5">
      <SelectFilterProvider>
        <Select items={languages}>
          <SelectLabel>Language</SelectLabel>
          <SelectTrigger className="w-56">
            <SelectValue placeholder="Select language" />
            <SelectIcon />
          </SelectTrigger>
          <SelectPortal>
            <SelectPositioner>
              <SelectPopup>
                <SelectInputContainer>
                  <SelectInput aria-label="Filter languages" placeholder="Filter languages..." />
                  <SelectClear aria-label="Clear filter" />
                </SelectInputContainer>
                <SelectEmpty>No languages found.</SelectEmpty>
                <ScrollArea>
                  <ScrollAreaViewport className="max-h-[min(16rem,var(--available-height))] scroll-py-1 overscroll-contain border-0">
                    <ScrollAreaContent className="gap-0 p-0">
                      <SelectList className="pe-2">
                        {languages.map(({ label, value }) => (
                          <SelectItem key={value} value={value}>
                            <SelectItemText>{label}</SelectItemText>
                            <SelectItemIndicator />
                          </SelectItem>
                        ))}
                      </SelectList>
                    </ScrollAreaContent>
                  </ScrollAreaViewport>
                  <ScrollAreaScrollbar>
                    <ScrollAreaThumb />
                  </ScrollAreaScrollbar>
                </ScrollArea>
              </SelectPopup>
            </SelectPositioner>
          </SelectPortal>
        </Select>
      </SelectFilterProvider>
    </div>
  );
}
