import { pageMetadata, RouteSchema } from "@/lib/seo";
import { faqs } from "@/components/manufacturing-capabilities/manufacturing-faq.data";

export const metadata = pageMetadata({
  path: "/manufacturing-capabilities",
  title: "Integrated Moulding, Assembly & Packaging Capabilities",
  description:
    "Integrated injection moulding, assembly, quality inspection, packaging and warehousing under one group — SBB Mouldings capabilities for high-volume OEM programs.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <RouteSchema name="Manufacturing Capabilities" path="/manufacturing-capabilities" faqs={faqs} />
      {children}
    </>
  );
}
