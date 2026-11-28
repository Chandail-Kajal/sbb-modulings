// FAQ content — shared by the FAQ section and the FAQPage structured data.
export type FaqData = { id: string; question: string; answer: string };

export const faqs: readonly FaqData[] = [
  {
    id: "components",
    question: "What kind of components does SBB Mouldings produce?",
    answer:
      "Injection-moulded automotive parts, cassette AC final assembled units, split AC indoor unit components, and decorative panel assemblies.",
  },
  {
    id: "cassette-ac",
    question: "Does SBB assemble finished cassette AC units?",
    answer:
      "Yes — full assembled units for Panasonic, LLOYD (Havells), Mitsubishi, Blue Star, Daikin, plus cassette AC units assembled for Amber (supplying Panasonic, Havells, Blue Star, Mitsubishi and Hitachi).",
  },
  {
    id: "samples",
    question: "Can I see samples or a product catalogue?",
    answer:
      "Yes — request a product catalogue or discuss your specific component using the buttons on this page.",
  },
];
