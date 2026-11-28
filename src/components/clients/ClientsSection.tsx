import Image from "next/image";
import { Link as LinkIcon } from "lucide-react";
import { Section } from "@/components/Section";
import { site } from "@/lib/site";

type IconProps = { className?: string };

/* Filled icons to match the design. Cut-outs use the --cut CSS variable (tile colour). */
const GearIcon = ({ className }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="5.9" stroke="currentColor" strokeWidth="5.2" />
        <g stroke="currentColor" strokeWidth="3.4">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
                <line key={a} x1="12" y1="1.4" x2="12" y2="4.8" transform={`rotate(${a} 12 12)`} />
            ))}
        </g>
    </svg>
);

const ShieldCheckIcon = ({ className }: IconProps) => (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
        <path
            d="M12 2.6c2.4 1.6 5 2.3 7.6 2.4v6.5c0 4.4-3 7.6-7.6 9.5-4.6-1.9-7.6-5.1-7.6-9.5V5c2.6-.1 5.2-.8 7.6-2.4Z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
        />
        <path
            d="m8.4 12 2.5 2.5 4.8-5"
            fill="none"
            style={{ stroke: "var(--cut)" }}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);


const BarsIcon = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <g fill="currentColor">
      <rect x="2.1" y="13" width="6" height="11" rx="1.6" />
      <rect x="9" y="10.4" width="6" height="13.6" rx="1.6" />
      <rect x="15.9" y="7.6" width="6" height="16.4" rx="1.6" />
    </g>
    <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.2 8.6C7.4 7.9 11.4 5.9 15.4 2.6" />
      <path d="M12.9 1.9 16.5 1.6 16.1 5.2" />
    </g>
  </svg>
);

const ChainIcon = ({ className }: IconProps) => (
    <LinkIcon className={className} strokeWidth={2.2} />
);

const items = [
    {
        icon: GearIcon,
        text: "High-volume assembly capacity matched to OEM production schedules",
    },
    {
        icon: ShieldCheckIcon,
        text: "Certified quality systems (ISO 9001:2015, IATF 16949:2016) built for OEM audit standards",
    },
    {
        icon: ChainIcon,
        text: "Integrated moulding-to-assembly production, reducing supply-chain handoffs",
    },
    {
        icon: BarsIcon,
        text: "A track record of taking programs from drawing stage to mass production, including first-of-its-kind lines in India",
    },
];


function ClientGrid({ title, clients }: { title: string; clients: readonly { name: string; logo: string }[] }) {
    return (
        <div className="flex flex-col gap-5">
            <h3 className="text-fluid-24 font-bold text-neutral-800">{title}</h3>
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
                {clients.map((c) => (
                    <li
                        key={c.name}
                        className="flex h-24 items-center justify-center rounded-2xl border border-gray-200 bg-white p-4 shadow-sm"
                    >
                        {c.logo ? (
                            <Image
                                src={c.logo}
                                alt={`${c.name} logo`}
                                width={140}
                                height={48}
                                className="h-auto max-h-12 w-auto object-contain"
                            />
                        ) : (
                            <span className="text-center text-fluid-18 font-bold tracking-tight text-neutral-700">
                                {c.name}
                            </span>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}

/** "Trusted by Industry Leaders" block — formerly the separate /clients page. */
export function ClientsSection() {
    return (
        <>
            <Section className="scroll-mt-24" >
                <div id="clients" className="section-container scroll-mt-28 flex flex-col gap-12">
                    <div className="flex sm:flex-row flex-col justify-between items-start gap-6">
                        <div className="sm:max-w-lg w-full">
                            <p className="text-fluid-18 font-light text-neutral-500 mb-2">Our Clients</p>
                            <h2 className="text-fluid-40 font-bold text-neutral-900 leading-none">
                                Trusted by Industry <span className="text-[#0052cc]">Leaders</span>
                            </h2>
                        </div>
                        <div className="sm:max-w-[42%] w-full font-ce text-fluid-16 text-neutral-600 sm:text-right leading-relaxed">
                            <p>
                                SBB Mouldings supplies {site.stats.clients}+ clients, directly and indirectly,
                                across automotive and non-automotive manufacturing — from air conditioning
                                and white goods to automotive components.
                            </p>
                        </div>
                    </div>

                    <ClientGrid title="Non-Automotive (Air Conditioning, White Goods & Appliances)" clients={site.clients.nonAutomotive} />
                    <ClientGrid title="Automotive" clients={site.clients.automotive} />
                </div>
            </Section>

            <Section className="section-container py-(--section-y)">
                <h2 className="mb-10 text-fluid-40 font-bold text-neutral-700 lg:mb-17.5">
                    Why they work with us
                </h2>

                <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4 xl:gap-12">
                    {items.map(({ icon: Icon, text }) => (
                        <li
                            key={text}
                            className="group flex min-h-65 flex-col gap-6 rounded-4xl border border-[#dcebfd] bg-[#f1f7ff] p-6 text-neutral-800 transition-colors duration-200 hover:border-[#0e58b2] hover:bg-[#0e58b2] hover:text-white lg:min-h-[300px] lg:gap-9 lg:p-9"
                        >
                            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[20px] bg-[#dfeeff] text-[#64b0fa] transition-colors duration-200 [--cut:#dfeeff] group-hover:bg-[#f0f6ff] group-hover:text-[#0e58b2] group-hover:[--cut:#f0f6ff] lg:h-[90px] lg:w-[90px]">
                                <Icon className="h-[58%] w-[58%]" />
                            </span>
                            <p className="text-fluid-16 font-semibold leading-snug">{text}</p>
                        </li>
                    ))}
                </ul>
            </Section>
        </>
    );
}
