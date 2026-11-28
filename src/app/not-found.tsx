import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Section } from "@/components/Section";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div>
      <Header />
      <Section>
        <div className="section-container flex flex-col items-center py-16 text-center font-neue">
          <p className="text-fluid-29 font-light text-neutral-500">404</p>
          <h1 className="mt-2 text-fluid-47 font-bold tracking-tight text-neutral-900">
            We couldn&apos;t find that page
          </h1>
          <p className="mt-4 max-w-xl text-fluid-18 text-neutral-600 font-ce">
            The page may have moved. Try one of these instead:
          </p>
          <ul className="mt-8 flex flex-wrap justify-center gap-3">
            {[
              ["Home", "/"],
              ["Injection Moulding", "/injection-moulding"],
              ["Assembly", "/assembly"],
              ["Industries & Clients", "/industries"],
              ["Contact Us", "/contact-us"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link
                  href={href}
                  className="inline-block rounded-xl border border-[#0052cc] px-5 py-2.5 text-fluid-16 font-medium text-[#0052cc] hover:bg-[#0052cc]/5"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <Footer />
    </div>
  );
}
