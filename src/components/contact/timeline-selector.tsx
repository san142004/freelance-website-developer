import { Select } from "@/components/ui/Select";
import type { InquiryOption } from "@/lib/contact/options";

export function TimelineSelector({
  options,
  error,
}: {
  options: readonly InquiryOption[];
  error?: string;
}) {
  return (
    <Select
      name="timeline"
      label="Preferred timeline (optional)"
      defaultValue=""
      error={error}
    >
      <option value="">Choose a preference</option>
      {options.map((option) => (
        <option value={option.value} key={option.value}>
          {option.label}
        </option>
      ))}
    </Select>
  );
}
