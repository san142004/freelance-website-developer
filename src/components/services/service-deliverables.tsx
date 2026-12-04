import { Check } from "lucide-react";

export function ServiceDeliverables({ items }: { items: string[] }) {
  return (
    <ul className="service-deliverables">
      {items.map((item) => (
        <li key={item}>
          <Check aria-hidden="true" size={15} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
