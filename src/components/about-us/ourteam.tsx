import Image, { type StaticImageData } from "next/image";
import { FaLinkedin } from "react-icons/fa";
import { Section } from "../Section";

export type Leader = {
  name: string;
  role: string;
  bio: string;
  largeImage: StaticImageData | string;
  cardImage: StaticImageData | string;
  avatarImage: StaticImageData | string;
  linkedin?: string;
};

// Update these to match your public/ or local assets
const DEFAULT_IMAGE = "/about-us/team1.png"; // photo currently used for Mr. Narshi Chauhan

// Per SBB (Nov 2026): show the two directors only.
// TODO(SBB): replace DEFAULT_IMAGE with each director's own photo
// (e.g. /about-us/narshi-chauhan.jpg) and add LinkedIn URLs if wanted.
export const leaders: Leader[] = [
  {
    name: "Mr. Narshi Chauhan",
    role: "Managing Director",
    bio: "A Computer Engineering graduate from Kurukshetra University, Narshi joined SB Felts in 2012 and led its transformation from a struggling unit into a leading supplier of NVH and filter products before co-founding SBB Mouldings.",
    largeImage: DEFAULT_IMAGE,
    cardImage: DEFAULT_IMAGE,
    avatarImage: DEFAULT_IMAGE,
    linkedin: "",
  },
  {
    name: "Mr. Lalit Bansal",
    role: "Director",
    bio: "A Certified Financial Analyst (CFA Institute) with an MBA from the University of Notre Dame (Indiana, USA) and a B.Tech in Electronics & Communication from Kurukshetra University, Lalit founded Panipat Texo Fabs Pvt Ltd in 2013 after a career spanning public and private sector enterprises.",
    largeImage: "", // TODO(SBB): photo of Mr. Lalit Bansal
    cardImage: "",
    avatarImage: "",
    linkedin: "",
  },
];

/**
 * Leadership — both directors shown side by side (SBB feedback, Nov 2026).
 * Previously a one-at-a-time slider, which hid the second director.
 */
export function OurTeam() {
  return (
    <Section
      className="relative w-full overflow-hidden bg-white pb-12 sm:py-20"
      disablePaddingY
    >
      <div className="mx-auto section-container" aria-label="Leadership team">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <span className="text-fluid-24 text-slate-500">Leadership</span>
            <h2 className="mt-1 font-extrabold tracking-tight text-[#1E2229] text-fluid-40 leading-none">
              Experience Behind Every <br />
              <span className="text-[#E3601B]">Production Decision</span>
            </h2>
          </div>
          <p className="max-w-[320px] sm:text-right text-fluid-16 text-slate-500">
            Our directors bring together experience in automotive component
            manufacturing, engineering and business management.
          </p>
        </div>

        {/* Director cards */}
        <ul className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
          {leaders.map((person) => (
            <li
              key={person.name}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-[0_16px_36px_rgba(15,23,42,0.08)]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#eef4f7]">
                {person.largeImage ? (
                  <Image
                    src={person.largeImage}
                    alt={`${person.name}, ${person.role}, SBB Mouldings`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain object-bottom grayscale transition duration-500 group-hover:grayscale-0"
                  />
                ) : (
                  // No photo yet: show initials instead of someone else's picture
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center text-[clamp(64px,10vw,120px)] font-extrabold tracking-tight text-[#E3601B]/25"
                  >
                    {person.name
                      .replace(/^(Mr|Mrs|Ms|Dr)\.?\s+/i, "")
                      .split(/\s+/)
                      .map((w) => w[0])
                      .join("")}
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-fluid-24 font-bold text-slate-900">{person.name}</h3>
                    <p className="text-fluid-16 font-semibold text-[#E3601B]">{person.role}</p>
                  </div>
                  {person.linkedin && (
                    <a
                      href={person.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${person.name} on LinkedIn`}
                      className="text-slate-700 transition hover:text-[#E3601B]"
                    >
                      <FaLinkedin className="h-5 w-5" />
                    </a>
                  )}
                </div>
                <p className="text-fluid-16 leading-relaxed text-slate-600">{person.bio}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
