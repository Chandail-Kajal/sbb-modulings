import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import ClientLayoutWrapper from "@/components/ClientLayoutWrapper";
import { site } from "@/lib/site";
import { JsonLd, organizationSchema, pageMetadata } from "@/lib/seo";

const helveticaCe = localFont({
  src: "../fonts/helvetica-ce.ttf", 
  variable: "--font-helvetica-ce",
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const home = pageMetadata({
  path: "/",
  title: "Injection Moulding & Assembly Manufacturer in Bawal, Haryana",
  description:
    "SBB Mouldings — Moulding Your Trust. IATF 16949 & ISO 9001 certified injection moulding and assembly in Bawal, Haryana for automotive and AC OEMs.",
});

export const metadata: Metadata = {
  ...home,
  metadataBase: new URL(site.url),
  title: {
    default: `Injection Moulding & Assembly Manufacturer in Bawal, Haryana | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  applicationName: site.name,
  authors: [{ name: site.legalName }],
  formatDetection: { telephone: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${helveticaCe.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <JsonLd data={organizationSchema()} />
        <ClientLayoutWrapper>{children}</ClientLayoutWrapper>
      </body>
    </html>
  );
}
