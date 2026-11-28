// FAQ content — shared by the FAQ section and the FAQPage structured data.
export type FaqData = { id: string; question: string; answer: string };

export const faqs: readonly FaqData[] = [
  {
    id: "iso-9001",
    question: "Is SBB Mouldings ISO 9001 certified?",
    answer:
      "Yes — ISO 9001:2015, certified by RINA Services S.p.A. (certificate no. 44564/23/AN).",
  },
  {
    id: "iatf-16949",
    question: "Is SBB Mouldings IATF 16949 certified?",
    answer:
      "Yes — IATF 16949:2016, certified by RINA Services S.p.A. (certificate no. TS/44564/23).",
  },
  {
    id: "traceability",
    question: "How does SBB ensure traceability on every shipment?",
    answer:
      "MRP labelling and barcode printing on all finished goods, with full product traceability to international standards from raw material to shipped part.",
  },
  {
    id: "vendor-audit",
    question: "Can SBB support a vendor audit?",
    answer:
      "Yes — SBB Mouldings is VSA certified by Maruti Suzuki India Ltd (MSIL), and regular vendor/supplier and fire-risk assessments are part of our compliance program, so our quality systems are built to make an audit straightforward.",
  },
];
