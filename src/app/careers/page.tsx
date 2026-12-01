import { Factory, GraduationCap, TrendingUp } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Section } from "@/components/Section";
import CareersForm from "@/components/careers/CareersForm";
import { site } from "@/lib/site";
import { JsonLd, breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/careers",
  title: "Careers — Manufacturing Jobs in Bawal, Haryana",
  description:
    "Build your career in injection moulding and assembly at SBB Mouldings, Bawal (Rewari, Haryana). Roles across production, tooling, quality and engineering — send us your CV.",
});

const reasons = [
  {
    icon: Factory,
    title: "Hands-on with high-tonnage moulding",
    text: `Work on a ${site.stats.mouldingMachines}+ machine fleet up to ${site.stats.maxTonnage.toLocaleString("en-IN")} tons and ${site.stats.assemblyLines} high-volume assembly lines.`,
  },
  {
    icon: GraduationCap,
    title: "Learn from industry leaders",
    text: "Work alongside experienced Tier-1 automotive and air-conditioning professionals.",
  },
  {
    icon: TrendingUp,
    title: "A growing company",
    text: `From one unit in 2018 to ${site.stats.units} manufacturing units in Bawal — and still growing.`,
  },
];

// TODO(SBB): list current openings here when available, e.g.
// { title: "Quality Engineer", location: "Bawal", type: "Full-time" }
const openings: { title: string; location: string; type: string }[] = [];

const careersFaqs = [
  {
    question: "Is SBB Mouldings hiring?",
    answer:
      "We hire across production, tooling, quality and engineering as our units grow. Send your CV using the form on this page and we will contact you when a suitable role opens.",
  },
  {
    question: "Where are the jobs based?",
    answer: "All roles are based at our manufacturing units in Bawal, District Rewari, Haryana.",
  },
  {
    question: "How do I apply?",
    answer: "Fill in the application form on this page and attach your CV as a PDF or Word document.",
  },
];

export default function CareersPage() {
  return (
    <div>
      <JsonLd data={breadcrumbSchema([{ name: "Careers", path: "/careers" }])} />
      <JsonLd data={faqSchema(careersFaqs)} />
      <Header />

      <Section>
        <div className="section-container flex flex-col items-center text-center font-neue">
          <p className="text-fluid-29 font-light text-neutral-500 tracking-tight mb-2">Careers</p>
          <h1 className="text-fluid-47 font-bold tracking-tight text-neutral-900 leading-tight max-w-5xl">
            Build Your Career in <span className="text-[#E3601B]">Manufacturing</span>
          </h1>
          <p className="mt-6 max-w-3xl text-fluid-18 text-neutral-600 leading-relaxed font-ce">
            SBB Mouldings is growing — {site.stats.units} manufacturing units, a {site.stats.mouldingMachines}+
            machine fleet and a team of {site.stats.professionals}+ professionals across engineering, tooling,
            operations and quality. Join us.
          </p>
        </div>
      </Section>

      <Section disablePaddingY>
        <div className="section-container">
          <h2 className="text-fluid-40 font-bold text-neutral-900 leading-none mb-10">Why Work at SBB Mouldings?</h2>
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {reasons.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex flex-col gap-4 rounded-3xl border border-[#d9e6ec] bg-[#f3f7f9] p-7">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#dce8ee] text-[#E3601B]">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="text-fluid-24 font-bold text-neutral-900">{title}</h3>
                <p className="text-fluid-16 text-neutral-600 leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section>
        <div className="section-container grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <h2 className="text-fluid-40 font-bold text-neutral-900 leading-none">Current Openings</h2>
            {openings.length > 0 ? (
              <ul className="flex flex-col gap-3">
                {openings.map((o) => (
                  <li key={o.title} className="rounded-2xl border border-neutral-200 bg-white p-5">
                    <p className="text-fluid-18 font-semibold text-neutral-900">{o.title}</p>
                    <p className="text-fluid-16 text-neutral-500">
                      {o.location} · {o.type}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-fluid-16 text-neutral-600 leading-relaxed">
                There are no advertised openings right now, but we&apos;re always keen to hear from skilled people in
                production, tooling, quality and engineering. Send us your CV and we&apos;ll be in touch when a
                suitable role opens.
              </p>
            )}
            <div className="rounded-2xl bg-[#f3f7f9] p-6">
              <h3 className="text-fluid-18 font-semibold text-neutral-900">Frequently asked</h3>
              <dl className="mt-3 space-y-4">
                {careersFaqs.map((f) => (
                  <div key={f.question}>
                    <dt className="font-semibold text-neutral-800">{f.question}</dt>
                    <dd className="text-neutral-600">{f.answer}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className="lg:col-span-7">
            <h2 className="sr-only">Apply</h2>
            <CareersForm />
          </div>
        </div>
      </Section>

      <Footer />
    </div>
  );
}
