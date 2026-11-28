import Image from "next/image";
import { Section } from "../Section";
import { site, isCurrent, formatDate } from "@/lib/site";

// Certificate data lives in src/lib/site.ts. "Valid until" is shown only while
// the date is in the future, so an expired date can never appear on the site.
export function Certificate() {
  return (
    <Section className="w-full pb-(--section-y)" disablePaddingY>
      <div className="section-container">
        <div className="pt-4 sm:pt-8">
          <p className="text-fluid-24 font-normal text-neutral-500 font-neue leading-none">
            Certifications
          </p>
          <h2 className="mt-1.5 text-fluid-40 font-bold tracking-tight text-neutral-900 leading-none font-neue">
            Our Certifications
          </h2>

          {/* Certificate cards */}
          <div className="mt-20 grid grid-cols-1 gap-16 sm:mt-24 md:grid-cols-2 md:gap-x-6 xl:grid-cols-3 xl:gap-7">
            {site.certificates.map((cert) => (
              <div
                key={cert.id}
                className="relative flex flex-col rounded-3xl border border-neutral-100 bg-white p-6 shadow-[0px_8px_8px_rgba(0,0,0,0.10)] sm:p-7 lg:p-9 xl:px-10 lg:py-8"
              >
                <div
                  className="absolute inset-0 rounded-3xl pointer-events-none opacity-[0.2]"
                  style={{
                    backgroundImage: "url('/map-bg.jpg')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />

                <div className="relative z-10 flex items-start justify-between gap-3 sm:gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-fluid-16 font-normal text-[#525252] font-ce">Standard</p>
                    <p className="mt-1 text-fluid-24 font-bold tracking-tight text-neutral-900 font-neue leading-tight">
                      {cert.standard}
                    </p>
                  </div>

                  <div className="-mt-11 sm:-mt-13 lg:-mt-16 h-20 w-20 sm:h-24 sm:w-24 lg:h-28 lg:w-28 shrink-0 transition-transform duration-200 hover:scale-105">
                    <Image
                      src={cert.logo}
                      alt={`${cert.standard} logo`}
                      width={200}
                      height={200}
                      className="h-full w-full object-contain rounded-2xl"
                    />
                  </div>
                </div>

                {cert.number && (
                  <div className="relative z-10 mt-4">
                    <p className="text-fluid-16 font-normal text-[#525252] font-ce">Certificate No.</p>
                    <p className="mt-1.5 text-fluid-24 font-bold tracking-tight text-neutral-900 font-neue">
                      {cert.number}
                    </p>
                  </div>
                )}

                <div className="relative z-10 my-3 sm:my-4 lg:my-5 border-t border-neutral-200" />

                <div className="relative z-10">
                  <p className="text-fluid-16 font-normal text-[#525252] font-ce">
                    {cert.id === "msil-vsa" ? "Certified by" : "Certifying body"}
                  </p>
                  <p className="mt-1.5 text-fluid-24 font-bold tracking-tight text-neutral-900 font-neue">
                    {cert.body}
                  </p>
                </div>

                {isCurrent(cert.validUntil) && (
                  <>
                    <div className="relative z-10 my-3 sm:my-4 lg:my-5 border-t border-neutral-200" />
                    <div className="relative z-10">
                      <p className="text-fluid-16 font-normal text-[#525252] font-ce">Valid until</p>
                      <p className="mt-1.5 text-fluid-24 font-bold tracking-tight text-neutral-900 font-neue">
                        {formatDate(cert.validUntil)}
                      </p>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* <p className="mt-6 text-fluid-16 text-[#717171] font-ce sm:mt-10">
          Certificates expire 26 Oct 2026 — confirm renewal status before
          publishing this page, and update the &quot;valid until&quot; date once
          the renewed certificate is issued.
        </p> */}
      </div>
    </Section>
  );
}
