/**
 * Single source of truth for SBB Mouldings company facts.
 *
 * Every page, the footer, the contact page and the structured data (JSON-LD)
 * read from here, so a fact only ever needs changing in ONE place.
 *
 * Items marked `TODO(SBB)` are waiting on information from SBB. Empty values
 * are hidden automatically on the site (nothing placeholder-looking is shown).
 */

export const site = {
  name: "SBB Mouldings",
  legalName: "SBB Mouldings Pvt. Ltd.",
  /** Production URL. Set NEXT_PUBLIC_SITE_URL in the hosting environment. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.sbbmoulding.com").replace(/\/$/, ""),
  foundingDate: "2018-10",
  /**
   * Brand slogan (approved by SBB, Nov 2026). Shown as text next to the logo
   * until the designed logo + slogan lock-up arrives — then swap the logo files
   * and set `showTaglineWithLogo` to false.
   */
  tagline: "Moulding Your Trust",
  showTaglineWithLogo: true,
  description:
    "SBB Mouldings is an IATF 16949 and ISO 9001 certified injection moulding and assembly manufacturer in Bawal, Rewari, Haryana, serving automotive, air-conditioning, white goods and industrial OEMs.",
  email: "info@sbbmoulding.com",
  /** TODO(SBB): real number in E.164 form, e.g. "+911234567890". Empty = hidden. */
  phone: "",
  /** How the number is shown on the page, e.g. "+91 12345 67890". */
  phoneDisplay: "",

  /** TODO(SBB): full profile URLs. Empty = icon hidden. */
  social: {
    linkedin: "",
    facebook: "",
    instagram: "",
    x: "",
  },

  /** Home-page stat tiles (per SBB feedback, Nov 2026). */
  stats: {
    established: "2018",
    professionals: 45,
    maxTonnage: 2800,
    units: 4,
    mouldingMachines: 20,
    assemblyLines: 5,
    clients: 20,
  },

  /**
   * Manufacturing units. A unit with an empty `street` is counted but not
   * listed (used for Unit 4 until SBB confirms its address).
   */
  units: [
    {
      id: "unit-1",
      name: "Unit 1 — Bawal Sector-3 (Head Office)",
      shortName: "Bawal Sector-3",
      street: "Plot No. 8 & 9, Sector 3, HSIIDC Growth Centre",
      locality: "Bawal",
      region: "Haryana",
      district: "Rewari",
      postalCode: "123501",
    },
    {
      id: "unit-2",
      name: "Unit 2 — Sangwari",
      shortName: "Sangwari",
      street: "84 KM Stone, Sangwari–Jarthal Road",
      locality: "Bawal",
      region: "Haryana",
      district: "Rewari",
      postalCode: "123501",
    },
    {
      id: "unit-3",
      name: "Unit 3 — Bawal Sector-14",
      shortName: "Bawal Sector-14",
      street: "Plot No. 58, Sector 14, HSIIDC",
      locality: "Bawal",
      region: "Haryana",
      district: "Rewari",
      postalCode: "123501",
    },
    {
      // TODO(SBB): address, area, year opened and function of the 4th unit.
      id: "unit-4",
      name: "Unit 4",
      shortName: "Unit 4",
      street: "",
      locality: "Bawal",
      region: "Haryana",
      district: "Rewari",
      postalCode: "123501",
    },
  ],

  /**
   * Certifications. `validUntil` is shown only when it is in the future,
   * so an expired date can never appear on the site again.
   * TODO(SBB): renewed ISO 9001 / IATF 16949 numbers and expiry dates,
   * and the MSIL VSA details.
   */
  certificates: [
    {
      id: "iso-9001",
      standard: "ISO 9001:2015",
      number: "44564/23/AN",
      body: "RINA Services S.p.A.",
      validUntil: "2026-10-26",
      logo: "/quality/ISO.png",
    },
    {
      id: "iatf-16949",
      standard: "IATF 16949:2016",
      number: "TS/44564/23",
      body: "RINA Services S.p.A.",
      validUntil: "2026-10-26",
      logo: "/quality/iatf.svg",
    },
    {
      id: "msil-vsa",
      standard: "VSA Certified",
      number: "",
      body: "Maruti Suzuki India Ltd (MSIL)",
      validUntil: "",
      logo: "/quality/vsa-blue.svg",
    },
  ],

  /**
   * Clients. Logos taken from each client's own website (28 Nov 2026), with
   * SBB's confirmation that they have permission to show them.
   * TODO(SBB): confirm which companies "KGAPL" and "Akabishi" are (and the
   * spelling of "Akabishi") so their logos can be added. Entries without
   * `logo` are shown as name tiles.
   */
  clients: {
    nonAutomotive: [
      { name: "Daikin", logo: "/client-logo/daikin_logo.png" },
      { name: "Panasonic", logo: "/client-logo/panasonic_logo.svg" },
      { name: "Voltas", logo: "/client-logo/voltas_logo.svg" },
      { name: "Amber", logo: "/client-logo/amber_logo.webp" },
      { name: "Mitsubishi Electric", logo: "/client-logo/mitsubishi_logo.png" },
      { name: "Blue Star", logo: "/client-logo/blue_star_logo.png" },
      { name: "Hitachi", logo: "/client-logo/hitachi_logo.png" },
      { name: "Godrej", logo: "/client-logo/godrej_logo.png" },
      { name: "Havells (LLOYD)", logo: "/client-logo/havells_logo.png" },
    ],
    automotive: [
      { name: "Uno Minda", logo: "/client-logo/uno_minda_logo.svg" },
      { name: "Lumax", logo: "/client-logo/lumax_logo.svg" },
      { name: "Sanko Gosei", logo: "/client-logo/sanko_gosei_logo.webp" },
      { name: "NTF", logo: "/client-logo/ntf_logo.png" },
      { name: "KGAPL", logo: "" },
      { name: "Akabishi", logo: "" },
    ],
  },
} as const;

export type Unit = (typeof site.units)[number];

/** Units that have a confirmed street address (safe to list publicly). */
export const listedUnits = site.units.filter((u) => u.street.trim() !== "");

export const allClients = [...site.clients.nonAutomotive, ...site.clients.automotive];

export function unitAddress(u: Unit) {
  return `${u.street}, ${u.locality}, ${u.district}, ${u.region} ${u.postalCode}`;
}

/** True when a YYYY-MM-DD date is today or later. */
export function isCurrent(date: string) {
  if (!date) return false;
  return new Date(`${date}T23:59:59+05:30`).getTime() >= Date.now();
}

export function formatDate(date: string) {
  return new Date(`${date}T00:00:00+05:30`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

export const pad2 = (n: number) => n.toString().padStart(2, "0");
