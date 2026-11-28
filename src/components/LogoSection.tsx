import Image from "next/image";
import { allClients } from "@/lib/site";

/**
 * Scrolling strip of client logos. Clients without a logo file yet are shown
 * as name tiles (TODO(SBB): send logo files; add the path in src/lib/site.ts).
 */
export const LogoSection = () => {
  return (
    <div className="relative w-full overflow-hidden py-4" aria-label="Our clients">
      {/* Left fade */}
      <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-linear-to-r from-white to-transparent" />

      {/* Right fade */}
      <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-linear-to-l from-white to-transparent" />

      <div className="flex w-max animate-infinite-scroll hover:[animation-play-state:paused]">
        {/* First set */}
        <ul className="flex">
          {allClients.map((c) => (
            <li key={c.name} className="shrink-0 px-3">
              <LogoBlock name={c.name} logo={c.logo} />
            </li>
          ))}
        </ul>

        {/* Duplicate set for the seamless loop — hidden from screen readers */}
        <ul className="flex" aria-hidden="true">
          {allClients.map((c) => (
            <li key={`dup-${c.name}`} className="shrink-0 px-3">
              <LogoBlock name={c.name} logo={c.logo} decorative />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export const LogoBlock = ({
  name,
  logo,
  decorative = false,
}: {
  name: string;
  logo: string;
  decorative?: boolean;
}) => {
  return (
    <div className="flex h-18 w-70 items-center justify-center rounded-2xl border border-gray-400 bg-white p-4 shadow-md shadow-black/20 transition-shadow hover:shadow-lg">
      {logo ? (
        <Image
          src={logo}
          alt={decorative ? "" : `${name} logo`}
          width={120}
          height={40}
          className="h-auto max-h-12 w-auto object-contain"
        />
      ) : (
        <span className="text-fluid-24 font-bold tracking-tight text-neutral-700">{name}</span>
      )}
    </div>
  );
};
