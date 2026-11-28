import { pageMetadata, RouteSchema } from "@/lib/seo";
import { faqs } from "@/components/assembly/assembly-faq.data";

export const metadata = pageMetadata({
  path: "/assembly",
  title: "Cassette AC & Automotive Assembly Lines",
  description:
    "Dedicated assembly lines for cassette and split AC units and automotive sub-assemblies — up to 1,600 units a day, with inspection, MRP labelling and traceable packing.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <RouteSchema name="Assembly" path="/assembly" faqs={faqs} />
      {children}
    </>
  );
}
