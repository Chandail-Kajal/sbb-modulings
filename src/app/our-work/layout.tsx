import { pageMetadata, RouteSchema } from "@/lib/seo";
import { faqs } from "@/components/products/work-faq.data";

export const metadata = pageMetadata({
  path: "/our-work",
  title: "Our Work — Moulded Parts & Cassette AC Assemblies",
  description:
    "Automotive moulded parts, complete cassette AC units, split AC indoor-unit components and decorative panel assemblies made by SBB Mouldings in Bawal, Haryana.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <RouteSchema name="Our Work" path="/our-work" faqs={faqs} />
      {children}
    </>
  );
}
