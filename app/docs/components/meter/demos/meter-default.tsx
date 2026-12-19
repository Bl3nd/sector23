import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from "@/registry/sector23/ui/meter";

export function MeterDefault() {
  return (
    <Meter value={68} className="w-full sm:w-52">
      <MeterLabel>API quota</MeterLabel>
      <MeterValue />
      <MeterTrack>
        <MeterIndicator />
      </MeterTrack>
    </Meter>
  );
}
