import { Select } from "@/components/ui/Select";
import type { InquiryOption } from "@/lib/contact/options";

export function BudgetSelector({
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
      name="budget"
      label="Estimated budget"
      defaultValue={initial ?? ""}
      required
      error={error}
    >
      <option value="">Choose a range</option>
      {options.map((option) => (
        <option value={option.value} key={option.value}>
          {option.label}
        </option>
      ))}
    </Select>
  );
}
