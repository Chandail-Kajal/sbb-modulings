// FAQ content — shared by the FAQ section and the FAQPage structured data.
export type FaqData = { id: string; question: string; answer: string };

export const faqs: readonly FaqData[] = [
  {
    id: "founded",
    question: "When was SBB Mouldings founded?",
    answer:
      "Incorporated in October 2018, with the first unit commissioned in Bawal, Rewari shortly after.",
  },
  {
    id: "ownership",
    question: "Who owns SBB Mouldings?",
    answer:
      "A 50:50 joint venture between SB Felts (India) Pvt Ltd and Panipat Texo Fabs Pvt Ltd.",
  },
  {
    id: "growth",
    question: "How has SBB Mouldings grown since 2018?",
    answer:
      "From a single unit to three manufacturing units in Bawal, Rewari, with revenue growing roughly 6x — from ₹25.5 Cr (FY19-20) to ₹150 Cr (FY25-26).",
  },
  {
    id: "leadership",
    question: "Who leads SBB Mouldings today?",
    answer:
      "Mr. Narshi Chauhan (Managing Director) and Mr. Lalit Bansal (Director), supported by a team of 45+ managers, engineers and supervisors.",
  },
];
