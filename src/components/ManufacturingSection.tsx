"use client";

import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback } from "react";
import Image from "next/image";
import { Section } from "./Section";
import Link from "next/link";

export const ManufacturingCarousel = () => {
  const advanceManufacturingSectionCards = [
    {
      image: "card_1.png",
      title: "Injection Moulding",
      description:
        "A 29-machine fleet spanning 90 to 2,800 tons, including large-tonnage capacity for big-format automotive and HVAC components",
      link: "/injection-moulding"
    },
    {
      image: "card_2.jpg",
      title: "Assembly",
      description:
        "Dedicated lines for cassette and split AC units and automotive sub-assemblies, running up to 1,600 units/car-sets per day.",
      link: "/assembly"
    },
    {
      image: "card_3.jpg",
      title: "Manufacturing Capabilities",
      description:
        "Three manufacturing units in Bawal, Rewari, including a 25-ton overhead crane and dedicated finished-goods warehousing",
      link: "/manufacturing-capabilities",
    },
    {
      image: "card_4.jpg",
      title: "Quality & Traceability",
      description:
        "ISO 9001:2015 and IATF 16949:2016 certified processes, with full component traceability, MRP labelling and barcode-based tracking on every shipment.",
      link: "/packaging-traceability"
    },
  ];

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      align: "start",
      loop: true,
      slidesToScroll: 1,
      skipSnaps: false,
    },
    [
      Autoplay({
        delay: 4500,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ],
  );

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  return (
    <div className="flex flex-col w-full">
      <Section className="overflow-hidden pt-(--section-y)" disablePaddingX disablePaddingY asChild>
        <div
          className="
            mx-auto
            flex
            flex-col
            lg:flex-row
            carousel-section
            items-start
            overflow-visible
            px-4 sm:px-6 lg:px-0
          "
        >
          <div
            className="
              w-full
              shrink-0
              lg:max-w-[35%]
              h-auto lg:h-123.5
              mb-6 lg:mb-0
            "
          >
            <div className="flex flex-col gap-4">
              <h2 className="text-fluid-40 w-full font-bold leading-none text-text-primary">
               What Are SBB <br className="hidden sm:inline" />Mouldings&apos; Core <br className="hidden sm:inline" />Capabilities? 
              </h2>
            </div>
          </div>

          <div className="min-w-0 max-w-full flex-1 w-full">
            <div ref={emblaRef} className="w-full overflow-hidden">
              <div className="flex -mx-3">
                {[
                  ...advanceManufacturingSectionCards,
                  ...advanceManufacturingSectionCards,
                ].map((card, index) => (
                  <div
                    key={`${card.image}-${index}`}
                    // second copy only exists for the infinite loop
                    aria-hidden={index >= advanceManufacturingSectionCards.length || undefined}
                    className="
                      min-w-0
                      flex-[0_0_85%]
                      sm:flex-[0_0_45%]
                      md:flex-[0_0_35%]
                      lg:flex-[0_0_30%]
                      px-3
                    "
                  >
                    <ManufacturingCard  {...card} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>
      <div className="mt-6 flex items-center justify-center gap-10 sm:justify-end section-container">
        <button
          type="button"
          onClick={scrollPrev}
          aria-label="Previous slide"
          className="
            flex h-10 w-10 cursor-pointer items-center justify-center
            rounded-full bg-[#D5D5D5]
          text-black
            transition-colors
          hover:bg-black
          hover:text-white
          active:bg-black
          active:text-white
          
  "
        >
          <ChevronLeft size={20} />
        </button>

        <button
          type="button"
          onClick={scrollNext}
          aria-label="Next slide"
          className="
            flex h-10 w-10 cursor-pointer items-center justify-center
            rounded-full bg-[#D5D5D5]
          text-black
            transition-colors
          hover:bg-black
          hover:text-white
          active:bg-black
          active:text-white
         
  "
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

const ManufacturingCard = ({
  image,
  title,
  description,
  link
}: {
  image: string;
  title: string;
  description: string;
  link: string
}) => {
  return (
    <Link href={link}>
      <div className="group flex w-full cursor-pointer flex-col gap-6">
        <div
          className="
            h-64
            sm:h-78
            md:h-85
            lg:h-94
            w-full
            overflow-hidden
            rounded-3xl
            border
            border-gray-200
            relative
          "
        >
          <Image src={'/advance-manufacturing/card-bg.jpg'} alt="title" fill className={`object-cover inset-0 z-10 opacity-80 ${image != "card_1.png" && "hidden"}`} />
          <Image
            src={`/advance-manufacturing/${image}`}
            alt={title}
            fill
            sizes="(max-width: 311px) 80vw, 50vw"
            className={`${image === "card_1.png" ? "object-contain" : "object-cover"} z-20`}
          />
        </div>
        <div className="flex flex-col gap-3">
          <h3 className="font-ce text-fluid-24 font-bold text-text-primary transition-colors duration-300 group-hover:text-primary">
            {title}
          </h3>

          <p className="font-neue text-fluid-16 font-normal leading-snug text-text-secondary">
            {description}
          </p>
        </div>
      </div>
    </Link>
  );
};