import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Section } from "@/components/Section";
import { pageMetadata } from "@/lib/seo";

/*
 * The previous blog layout only contained Lorem Ipsum placeholder posts.
 * It has been replaced with this holding page (hidden from search engines
 * and removed from the menu/footer) until real articles are ready.
 * The old carousel layout is still in git history (before commit "audit fixes").
 */

export const metadata = pageMetadata({
  path: "/blog",
  title: "Insights",
  description: "News, facility updates and manufacturing insights from SBB Mouldings — coming soon.",
  noindex: true,
});

export default function BlogPage() {
  return (
    <div>
      <Header />
      <Section>
        <div className="section-container flex flex-col items-center text-center font-neue">
          <p className="text-fluid-29 font-light text-neutral-500 tracking-tight mb-2">Insights</p>
          <h1 className="text-fluid-47 font-bold tracking-tight text-neutral-900 leading-tight max-w-4xl">
            Articles from the shop floor are{" "}
            <span className="text-[#0052cc]">coming soon.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-fluid-18 text-neutral-600 leading-relaxed font-ce">
            We&apos;re preparing articles on our facilities, injection moulding and assembly know-how,
            and quality practices. In the meantime, explore what we do or get in touch with our team.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/manufacturing-capabilities"
              className="rounded-xl bg-[#0052cc] px-6 py-3 text-fluid-16 font-medium text-white transition-colors hover:bg-[#0041a3]"
            >
              Our Capabilities
            </Link>
            <Link
              href="/contact-us"
              className="rounded-xl border border-[#0052cc] px-6 py-3 text-fluid-16 font-medium text-[#0052cc] transition-colors hover:bg-[#0052cc]/5"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </Section>
      <Footer />
    </div>
  );
}
