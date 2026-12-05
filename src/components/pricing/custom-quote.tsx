import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function CustomQuote({
  onPricingPage = false,
}: {
  onPricingPage?: boolean;
}) {
  return (
    <aside className="custom-quote">
      <h2 className="h2">Every Great Project Starts With a Conversation</h2>
      <p>Custom functionality and add-ons are scoped in a written quotation.</p>
      <Link href="/contact?type=custom" className="pricing-action mr-4">
        Discuss a Custom Quote <ArrowUpRight size={17} aria-hidden="true" />
      </Link>
      {onPricingPage ? (
        <a className="pricing-action" href="#package-scope">
          Review package scope
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      ) : (
        <Link className="pricing-action" href="/pricing">
          View Pricing Details
          <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      )}
    </aside>
  );
}
