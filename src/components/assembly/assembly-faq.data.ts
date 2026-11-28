// FAQ content — shared by the FAQ section and the FAQPage structured data.
export type FaqData = { id: string; question: string; answer: string };

export const faqs: readonly FaqData[] = [
  {
    id: "lines",
    question: "What assembly lines does SBB Mouldings run?",
    answer:
      "Cassette AC lines (Daikin, and the Amber line for Panasonic, Havells, Blue Star, Mitsubishi and Hitachi), split AC indoor unit assembly, decorative panel assembly, and automotive door-visor sub-assembly.",
  },
  {
    id: "capacity",
    question: "What is the daily production capacity for cassette AC assembly?",
    answer:
      "Up to 800 units/day on the Daikin line and up to 350 units/day on the Amber line; split AC indoor units run up to 1,400 units/day.",
  },
  {
    id: "automotive",
    question: "Does SBB handle automotive sub-assembly?",
    answer: "Yes — door-visor sub-assembly running up to 1,600 car-sets per day.",
  },
  {
    id: "traceability",
    question: "Is packaging and traceability included in the assembly process?",
    answer:
      "Yes — every line ends in quality inspection, MRP labelling, barcode printing and box-packed finished goods with full traceability.",
  },
];
