import { pageMetadata, RouteSchema } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/packaging-traceability",
  title: "Packaging, MRP Labelling & Product Traceability",
  description:
    "Box-packed finished goods with MRP labelling, barcode printing and full product traceability, built into SBB Mouldings' production process.",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <RouteSchema name="Packaging & Traceability" path="/packaging-traceability" />
      {children}
    </>
  );
}
