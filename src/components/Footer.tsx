import Image from "next/image";
import Link from "next/link";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import { SolidLocationBuildingIcon, SolidPhoneIcon, SolidMailIcon } from "./SolidLocationBuildingIcon";
import { site, listedUnits } from "@/lib/site";

const quickLinks = [
  { label: "About Us", href: "/about-us" },
  { label: "Quality & Certification", href: "/quality-certifications" },
  { label: "Industries & Clients", href: "/industries" },
  { label: "Our Work", href: "/our-work" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact-us" },
];

const manufacturingLinks = [
  { label: "Injection Moulding", href: "/injection-moulding" },
  { label: "Assembly Operations", href: "/assembly" },
  { label: "Packaging & Traceability", href: "/packaging-traceability" },
  { label: "Manufacturing Capabilities", href: "/manufacturing-capabilities" },
];

const XIcon = ({ size = 18 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const socialLinks = [
  { href: site.social.facebook, label: "Facebook", icon: <FaFacebook size={14} /> },
  { href: site.social.linkedin, label: "LinkedIn", icon: <FaLinkedin size={14} /> },
  { href: site.social.instagram, label: "Instagram", icon: <FaInstagram size={14} /> },
  { href: site.social.x, label: "X", icon: <XIcon size={12} /> },
].filter((l) => l.href);

export const Footer = () => {
  return (
    <footer className="w-full flex flex-col">
      <div className="w-full bg-linear-to-bl from-[#2E6A85] to-[#153A4C] text-white">
        {/* Adjusted vertical padding and wide letterbox spacing */}
        <div className="section-container py-14 sm:py-16 lg:py-20 xl:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-6 xl:gap-8 2xl:gap-12 items-start">

            {/* Left Column: Logo + Company Info */}
            <div className="lg:col-span-4 xl:col-span-4 flex flex-col gap-5 lg:gap-6">
              <div className="flex flex-col items-start gap-2">
                <Image
                  src="/sbb-logo-white.svg"
                  alt="SBB Mouldings — Moulding Your Trust"
                  width={209}
                  height={48}
                  unoptimized
                  className="h-12 w-auto object-contain object-left sm:h-14 lg:h-16"
                />
                {site.showTaglineWithLogo && (
                  <p className="text-sm sm:text-base font-semibold uppercase tracking-[0.22em] text-primary-foreground/90">
                    {site.tagline}
                  </p>
                )}
              </div>
              
              <p className="text-fluid-16 font-ce text-primary-foreground leading-relaxed max-w-sm">
                Advanced injection moulding and assembly solutions for the automotive, HVAC, white goods, and industrial sectors. With high-capacity manufacturing infrastructure and experienced professionals, we deliver precision components and reliable production solutions.
              </p>
            </div>

            {/* Right Columns: Adjusted 12-column grid distribution for accurate spacing */}
            <div className="grid lg:col-span-8 xl:col-span-8 lg:grid-cols-12 md:grid-cols-2 sm:grid-cols-1 gap-8 lg:gap-6 xl:gap-8 pt-1">

              {/* Quick Links (lg:col-span-3) */}
              <div className="lg:col-span-3 flex flex-col gap-5 lg:gap-6">
                <h4 className="text-fluid-24 font-semibold text-primary-foreground">
                  Quick Links
                </h4>
                <ul className="flex flex-col gap-2.5 text-fluid-16 leading-snug text-primary-foreground tracking-normal font-ce">
                  {quickLinks.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="hover:text-white transition-colors">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Manufacturing (lg:col-span-4) */}
              <div className="lg:col-span-4 flex flex-col gap-5 lg:gap-6">
                <h4 className="text-fluid-24 font-semibold text-primary-foreground">
                  Manufacturing
                </h4>
                <ul className="flex flex-col gap-2.5 text-fluid-16 leading-snug text-primary-foreground font-ce">
                  {manufacturingLinks.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="hover:text-white transition-colors">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contact Us (lg:col-span-5) */}
              <div className="lg:col-span-5 flex flex-col gap-5 lg:gap-6">
                <h4 className="text-fluid-24 font-semibold text-primary-foreground">Contact Us</h4>
                <div className="flex flex-col gap-3.5 text-fluid-16 leading-snug text-primary-foreground">
                  <h5 className="font-semibold text-primary-foreground">
                    Manufacturing Locations
                  </h5>

                  <div className="flex flex-col gap-3 text-white text-sm">
                    {listedUnits.map((u) => (
                      <div key={u.id} className="flex items-start gap-2.5">
                        <SolidLocationBuildingIcon className="shrink-0 mt-0.5" size={18} />
                        <span className="leading-snug">
                          {u.street}
                          <br />
                          {u.locality}, {u.district}, {u.region} – {u.postalCode}
                        </span>
                      </div>
                    ))}

                    {site.phone && (
                      <a href={`tel:${site.phone}`} className="flex items-center gap-2.5 pt-1 hover:underline">
                        <SolidPhoneIcon className="shrink-0" size={16} />
                        <span>{site.phoneDisplay || site.phone}</span>
                      </a>
                    )}

                    <a href={`mailto:${site.email}`} className="flex items-center gap-2.5 hover:underline">
                      <SolidMailIcon className="shrink-0" size={16} />
                      <span>{site.email}</span>
                    </a>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sub-Footer Bar */}
      <div className="w-full bg-white border-t border-gray-100 py-4 text-text-secondary">
        <div className="section-container flex flex-col sm:flex-row justify-between items-center gap-4 text-fluid-16 text-center sm:text-left">
          <p>© {new Date().getFullYear()} {site.legalName} All Rights Reserved.</p>
          {socialLinks.length > 0 && (
            <div className="flex items-center justify-center gap-2.5">
              {socialLinks.map(({ href, label, icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`SBB Mouldings on ${label}`}
                  className="w-7 h-7 rounded-full bg-primary text-white flex items-center justify-center hover:opacity-90 transition-opacity"
                >
                  {icon}
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
};