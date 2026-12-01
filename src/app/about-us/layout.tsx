import { pageMetadata, RouteSchema } from "@/lib/seo";
import { faqs } from "@/components/about-us/about-faq.data";

export const metadata = pageMetadata({
  path: "/about-us",
  title: "About Us — Moulding & Assembly Since 2018",
  description:
    "SBB Mouldings is a 50:50 joint venture of SB Felts and Panipat Texo Fabs, founded in 2018. Meet our directors and see how we grew to three manufacturing units in Bawal, Haryana.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <RouteSchema name="About Us" path="/about-us" faqs={faqs} />
      {children}
    </>
  );
}
