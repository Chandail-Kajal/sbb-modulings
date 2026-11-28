import { pageMetadata, RouteSchema, JsonLd, clientsSchema } from "@/lib/seo";
import { faqs } from "@/components/industries/industries-faq.data";

export const metadata = pageMetadata({
  path: "/industries",
  title: "Industries & Clients — Automotive, AC & White Goods",
  description:
    "Injection moulding and assembly for automotive, air-conditioning, white goods and industrial OEMs. Trusted by Daikin, Panasonic, Voltas, Amber, Uno Minda, Lumax and more.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <RouteSchema name="Industries & Clients" path="/industries" faqs={faqs} />
      <JsonLd data={clientsSchema()} />
      {children}
    </>
  );
}
