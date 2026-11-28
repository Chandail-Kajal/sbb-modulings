import { pageMetadata, RouteSchema } from "@/lib/seo";
import { faqs } from "@/components/quality/quality-faq.data";

export const metadata = pageMetadata({
  path: "/quality-certifications",
  title: "IATF 16949, ISO 9001 & MSIL VSA Certified Moulding",
  description:
    "SBB Mouldings is IATF 16949:2016 and ISO 9001:2015 certified and MSIL VSA certified, with in-process inspection, MRP labelling, barcoding and full traceability.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <RouteSchema name="Quality & Certification" path="/quality-certifications" faqs={faqs} />
      {children}
    </>
  );
}

// Re-check certificate expiry dates once a day.
export const revalidate = 86400;
