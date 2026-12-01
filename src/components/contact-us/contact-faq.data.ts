// FAQ content — shared by the FAQ section and the FAQPage structured data.
export type FaqData = { id: string; question: string; answer: string };

export const faqs: readonly FaqData[] = [
  {
    id: "request-quote",
    question: "How do I request a quote from SBB Mouldings?",
    answer:
      "Fill in the contact form with your company details, machine/process requirement and message, or reach out directly using the phone or email on this page.",
  },
  {
    id: "facility-visit",
    question: "Can I schedule a facility visit or vendor audit?",
    answer:
      "Yes — mention this in your message and our team will arrange a walkthrough of our facilities, capabilities and quality systems.",
  },
  {
    id: "quote-info",
    question: "What information should I include when requesting a quote?",
    answer:
      "Your company name, the machine/process type you need (moulding, assembly, or both), part details or drawings if available, and expected volumes.",
  },
  {
    id: "locations",
    question: "Where are SBB's manufacturing units located?",
    answer:
      "Three units, all in Bawal, District Rewari, Haryana — addresses are listed above.",
  },
];
