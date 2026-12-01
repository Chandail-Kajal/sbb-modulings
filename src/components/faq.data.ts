// FAQ content — shared by the FAQ section and the FAQPage structured data.
export type FaqData = { id: string; question: string; answer: string };

export const faqs: readonly FaqData[] = [
  {
    id: "manufacture",
    question: "What does SBB Mouldings manufacture?",
    answer:
      "High-precision injection moulded components and assemblies for the automotive, air conditioning/HVAC, white goods and industrial sectors, produced across a 29-machine fleet ranging from 90 to 2,800 tons.",
  },
  {
    id: "industries",
    question: "What industries does SBB Mouldings serve?",
    answer:
      "Automotive, Air Conditioning & HVAC, White Goods and Industrial Components.",
  },
  {
    id: "location",
    question: "Where are SBB Mouldings' facilities located?",
    answer: "Three manufacturing units, all in Bawal, District Rewari, Haryana.",
  },
  {
    id: "certification",
    question: "Is SBB Mouldings certified for automotive supply?",
    answer:
      "Yes — SBB Mouldings is IATF 16949:2016 and ISO 9001:2015 certified (RINA Services S.p.A.) and VSA certified by Maruti Suzuki India Ltd (MSIL).",
  },
  {
    id: "quote",
    question: "How do I request a quote or a facility visit?",
    answer:
      "Use the Request a Quote button or the Contact Us page — our team responds with next steps for a new program or vendor evaluation.",
  },
];
