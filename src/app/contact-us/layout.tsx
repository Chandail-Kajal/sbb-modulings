import { pageMetadata, RouteSchema, JsonLd, localBusinessSchemas } from "@/lib/seo";
import { faqs } from "@/components/contact-us/contact-faq.data";

export const metadata = pageMetadata({
  path: "/contact-us",
  title: "Contact Us — Request a Quote",
  description:
    "Request a quote or plan a vendor audit with SBB Mouldings. Three manufacturing units in Bawal, Rewari, Haryana — send your drawings and volumes to our team.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <RouteSchema name="Contact Us" path="/contact-us" faqs={faqs} />
      {localBusinessSchemas().map((d) => (
        <JsonLd key={String(d["@id"])} data={d} />
      ))}
      {children}
    </>
  );
}
