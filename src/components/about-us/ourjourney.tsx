"use client";

import { useState } from "react";
import Image from "next/image";
import { Section } from "../Section";

interface JourneyItem {
  yearPrefix: string;
  yearHighlight: string;
  label: string;
  title: string;
  description: string;
  imageSrc?: string;
}

const journeyData: JourneyItem[] = [
  {
    yearPrefix: "20",
    yearHighlight: "18",
    label: "Joint Venture",
    title: "SBB Mouldings Established",
    description:
      "SBB Mouldings incorporated as a 50:50 JV between SB Felts and Panipat Texo Fabs",
    imageSrc: "",
  },
  {
    yearPrefix: "20",
    yearHighlight: "19",
    label: "Manufacturing Facility",
    title: "Initial Manufacturing Facility",
    description:
      "Unit 1 (Bawal Sector-3) commissioned; first machines installed",
    imageSrc: "",
  },
  {
    yearPrefix: "20",
    yearHighlight: "21",
    label: "Expansion",
    title: "Second Manufacturing Unit",
    description:
      "Unit 2 (Sangwari) added — 3,500 sqm",
    imageSrc: "",
  },
  {
    yearPrefix: "20",
    yearHighlight: "23",
    label: "Certification",
    title: "Industry-Focused",
    description:
      "ISO 9001:2015 and IATF 16949:2016 certification achieved",
    imageSrc: "",
  },
  {
    yearPrefix: "20",
    yearHighlight: "24",
    label: "Warehousing",
    title: "Third Facility Added",
    description:
      "Unit 3 (Bawal Sector-14) added — 4,000 sqm for new moulding, assembly & warehousing",
    imageSrc: "",
  },
  {
    yearPrefix: "20",
    yearHighlight: "26",
    label: "Ongoing Growth",
    title: "Scale & Market Leadership",
    description:
      "Revenue reaches ₹150 Cr, roughly 6x FY19-20 levels",
    imageSrc: "",
  },
  {
    yearPrefix: "20",
    yearHighlight: "27",
    label: "Future Horizons",
    title: "Next Phase Expansion",
    description:
      "Advanced automation lines, enhanced green manufacturing, and new market reach",
    imageSrc: "",
  },
];

export function OurJourney() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = journeyData[activeIndex];

  // Percentage position along the line for each of the 7 points
  const stepPositions = [10, 23, 37, 50, 63, 77, 90];
  const activePositionPercent = stepPositions[activeIndex];

  return (
    <Section className="w-full bg-gray-50">
      <div className="section-container flex flex-col">
        <div className="flex flex-col mb-14 lg:mb-16 font-neue">
          <p className="text-fluid-24 font-normal text-[#555557] mb-1">
            Our Journey
          </p>
          <h2 className="text-fluid-40 font-extrabold leading-none tracking-tight">
            <span className="text-[#212529] block">Growing Through</span>{" "}
            <span className="text-[#0052cc] block">
              Manufacturing Excellence
            </span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-14 items-center mb-16 lg:mb-20 min-h-55">
          {/* Milestone photo — only shown when one is set (TODO(SBB): add photos). */}
          {activeItem.imageSrc && (
            <div className="md:col-span-4 flex items-center justify-start">
              <div className="w-full max-w-85 aspect-16/10 bg-[#d9d9d9] rounded-md relative overflow-hidden shadow-sm">
                <Image
                  src={activeItem.imageSrc}
                  alt={activeItem.title}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          )}

          <div
            className={`${activeItem.imageSrc ? "md:col-span-8" : "md:col-span-12"} flex flex-col justify-center max-w-xl`}
          >
            <h3 className="text-fluid-40 font-bold text-[#212529] tracking-tight font-ce">
              {activeItem.title}
            </h3>
            <p className="mt-3 text-fluid-16 leading-relaxed text-[#6c757d]">
              {activeItem.description}
            </p>
          </div>
        </div>

        <div className="relative w-full pt-16 pb-4">
          <div
            className="absolute top-0 -translate-x-1/2 flex flex-col items-center pointer-events-none transition-all duration-300 ease-out"
            style={{ left: `${activePositionPercent}%` }}
          >
            <div className="text-2xl sm:text-3xl xl:text-4xl font-bold tracking-tight leading-none text-[#212529]">
              {activeItem.yearPrefix}
              <span className="text-[#0052cc]">{activeItem.yearHighlight}</span>
            </div>
            <span className="sm:text-[12px] text-[10px] text-[#6c757d] font-normal whitespace-nowrap">
              {activeItem.label}
            </span>
          </div>
          <div className="relative w-full flex items-center">
            <div className="absolute left-0 right-0 h-0.5 bg-[#212529]" />
            <div
              className="absolute left-0 h-[2.5px] bg-[#0052cc] transition-all duration-300 ease-out"
              style={{ width: `${activePositionPercent}%` }}
            />
            <div className="relative w-full flex items-center justify-between">
              {journeyData.map((item, index) => {
                const isSelected = activeIndex === index;
                const isPassed = activeIndex >= index;
                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-label={`Go to ${item.title}`}
                    className="relative z-10 flex items-center justify-center p-2 focus:outline-none transition-all"
                    style={{
                      left: `${stepPositions[index]}%`,
                      position: "absolute",
                      transform: "translateX(-50%)",
                    }}
                  >
                    <span
                      className={`block rounded-full transition-all duration-200 ${
                        isSelected
                          ? "w-4 h-4 bg-white border-[3px] border-[#0052cc] ring-2 ring-[#0052cc]/20"
                          : isPassed
                            ? "w-3 h-3 bg-[#0052cc] border-2 border-white"
                            : "w-3 h-3 bg-white border-2 border-[#212529] hover:border-[#0052cc]"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}