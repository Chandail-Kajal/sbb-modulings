// FAQ content — shared by the FAQ section and the FAQPage structured data.
export type FaqData = { id: string; question: string; answer: string };

export const faqs: readonly FaqData[] = [
  {
    id: "capabilities",
    question: "What manufacturing capabilities does SBB Mouldings offer?",
    answer:
      "Integrated injection moulding (90–2,800 tons), dedicated assembly operations, quality inspection and finished-goods warehousing, all under one group.",
  },
  {
    id: "facilities",
    question: "How many facilities does SBB operate, and where?",
    answer:
      "Three manufacturing units, all in Bawal, District Rewari, Haryana.",
  },
  {
    id: "certifications",
    question: "What quality certifications does SBB hold?",
    answer:
      "ISO 9001:2015 and IATF 16949:2016, certified by RINA Services S.p.A.",
  },
  {
    id: "end-to-end",
    question: "Can SBB manage a project from raw material to finished, packaged product?",
    answer:
      "Yes — moulding, assembly, packaging, warehousing and quality inspection all run within the same group, so a program moves from raw material to boxed, traceable finished goods without leaving our facilities.",
  },
];
