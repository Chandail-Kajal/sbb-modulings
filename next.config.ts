import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Permanent (301/308) redirects for URLs that changed in the Nov 2026 audit.
  async redirects() {
    return [
      // Clients page merged into Industries & Clients
      { source: "/clients", destination: "/industries#clients", permanent: true },
      // URL spelling fix
      { source: "/packaging-tracebility", destination: "/packaging-traceability", permanent: true },
    ];
  },
};

export default nextConfig;
