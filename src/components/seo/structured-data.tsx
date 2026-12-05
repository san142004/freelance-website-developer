import { serializeJsonLd, type JsonLdObject } from "@/lib/seo/structured-data";

export function StructuredData({
  data,
}: {
  data: JsonLdObject | readonly JsonLdObject[];
}) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
