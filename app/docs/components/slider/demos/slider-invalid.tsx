import { Field } from "@/registry/sector23/ui/field";
import { Fieldset, FieldsetLegend } from "@/registry/sector23/ui/fieldset";
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from "@/registry/sector23/ui/slider";

export function SliderInvalid() {
  return (
    <Field invalid className="w-56">
      <Fieldset
        render={
          <Slider
            defaultValue={[25, 80]}
            min={0}
            max={100}
            format={{
              style: "currency",
              currency: "USD",
              minimumFractionDigits: 0,
              maximumFractionDigits: 0,
            }}
            thumbAlignment="edge"
          />
        }
      >
        <FieldsetLegend className="text-sm font-medium">Price</FieldsetLegend>
        <SliderValue />
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
            <SliderThumb index={0} aria-label="Minimum price" />
            <SliderThumb index={1} aria-label="Maximum price" />
          </SliderTrack>
        </SliderControl>
      </Fieldset>
    </Field>
  );
}
