import { comparisonRows } from "@/data/pricing";
import type { PricingPackage } from "@/types/pricing";

export function PricingComparison({
  items,
}: {
  items: readonly PricingPackage[];
}) {
  if (!items.length) return null;
  return (
    <div
      className="pricing-table-scroll"
      role="region"
      aria-label="Scrollable package comparison"
      tabIndex={0}
    >
      <table>
        <caption>Compare package scope</caption>
        <thead>
          <tr>
            <th scope="col">Scope</th>
            {items.map((item) => (
              <th key={item.id} scope="col">
                {item.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Page scope</th>
            {items.map((item) => (
              <td key={item.id}>{item.pageScope}</td>
            ))}
          </tr>
          {comparisonRows.map(([id, label]) => (
            <tr key={id}>
              <th scope="row">{label}</th>
              {items.map((item) => (
                <td key={item.id}>
                  {item.features[id]?.status ?? "Subject to quotation"}
                </td>
              ))}
            </tr>
          ))}
          <tr>
            <th scope="row">Hosting, domain and third-party costs</th>
            {items.map((item) => (
              <td key={item.id}>
                {item.hosting} {item.domain} {item.thirdParty}
              </td>
            ))}
          </tr>
          <tr>
            <th scope="row">Revisions and support</th>
            {items.map((item) => (
              <td key={item.id}>
                {item.revisions} {item.support}
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
