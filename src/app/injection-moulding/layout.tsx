import { pageMetadata, RouteSchema } from "@/lib/seo";
import { faqs } from "@/components/injection-moulding/injection-faq.data";

export const metadata = pageMetadata({
  path: "/injection-moulding",
  title: "Injection Moulding up to 2,800 Tons in Haryana",
  description:
    "High-capacity injection moulding from 90 to 2,800 tons with tooling and design support for automotive, HVAC, white goods and industrial parts — SBB Mouldings, Bawal.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <RouteSchema name="Injection Moulding" path="/injection-moulding" faqs={faqs} />
      {children}
    </>
  );
}
