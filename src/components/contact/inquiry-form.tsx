import { getDeliveryConfiguration } from "@/config/contact-server";
import {
  budgetOptions,
  packageOptions,
  serviceOptions,
  timelineOptions,
  type InquirySelection,
  type InquirySource,
} from "@/lib/contact/options";
import { ContactForm } from "./contact-form";

export function InquiryForm({
  source,
  selection,
}: {
  source: InquirySource;
  selection?: InquirySelection;
}) {
  return (
    <ContactForm
      enabled={Boolean(getDeliveryConfiguration())}
      source={source}
      selection={selection}
      services={serviceOptions}
      packages={packageOptions}
      budgets={budgetOptions}
      timelines={timelineOptions}
    />
  );
}
