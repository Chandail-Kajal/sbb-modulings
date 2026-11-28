// FAQ content — shared by the FAQ section and the FAQPage structured data.
export type FaqData = { id: string; question: string; answer: string };

export const faqs: readonly FaqData[] = [
  {
    id: "automotive",
    question: "Does SBB Mouldings supply the automotive industry?",
    answer:
      "Yes — including door-visor sub-assembly running up to 1,600 car-sets per day, backed by a leadership team with deep Tier-1 automotive experience.",
  },
  {
    id: "hvac",
    question: "Does SBB Mouldings work with air conditioning/HVAC manufacturers?",
    answer:
      "Yes — this is SBB's deepest assembly specialization, including cassette AC lines for Daikin, Panasonic, Havells, Blue Star, Mitsubishi and Hitachi, plus split AC indoor unit assembly.",
  },
  {
    id: "white-goods",
    question: "Does SBB handle white goods components?",
    answer:
      "Yes — white goods diversification was the original reason SBB was formed, and injection moulding capacity supports large-format white goods housings and components.",
  },
  {
    id: "industrial",
    question: "Can SBB support small industrial component orders too?",
    answer:
      "Yes — our 250–450T and 90T machines are sized for precision industrial components and fittings alongside larger automotive and HVAC programs.",
  },
];
