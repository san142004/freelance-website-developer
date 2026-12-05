import { Select } from "@/components/ui/Select";
import type { InquiryOption } from "@/lib/contact/options";

export function ServiceSelector({
  options,
  initial,
  error,
}: {
  options: readonly InquiryOption[];
  initial?: string;
  error?: string;
}) {
  return (
    <Select
      name="service"
      label="Project type"
      defaultValue={initial ?? ""}
      required
      error={error}
    >
      <option value="">Choose a service</option>
      {options.map((option) => (
        <option value={option.value} key={option.value}>
          {option.label}
        </option>
      ))}
    </Select>
  );
}
