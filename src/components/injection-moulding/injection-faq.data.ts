// FAQ content — shared by the FAQ section and the FAQPage structured data.
export type FaqData = { id: string; question: string; answer: string };

export const faqs: readonly FaqData[] = [
  {
    id: "tonnage",
    question: "What tonnage range can SBB Mouldings handle?",
    answer:
      "90 to 2,800 tons — including a single 2,800-ton Haitian press for the largest components, eighteen machines in the 600–2,300 ton range, four at 250–450 tons, and six at 90 tons.",
  },
  {
    id: "tooling",
    question: "Does SBB Mouldings support tooling and part design input?",
    answer:
      "Yes — our team works alongside customer engineering teams on tooling input, part and gate optimization, and material selection before production begins.",
  },
  {
    id: "assembly",
    question: "What happens after a part is moulded — is assembly available in-house?",
    answer:
      "Yes. Moulded parts can move directly into in-house assembly, welding and finishing, followed by quality inspection and traceable packaging.",
  },
  {
    id: "industries",
    question: "Which industries use SBB's injection moulding capacity?",
    answer:
      "Automotive, Air Conditioning & HVAC, white goods and industrial components — the machine range is built to match part size rather than force a one-size-fits-all approach.",
  },
];
