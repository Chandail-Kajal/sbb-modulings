"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  User,
  Building2,
  Mail,
  Phone,
  Cog,
  MessageSquare,
  Send,
  Paperclip,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { Section } from "../Section";
import { ENQUIRY_TYPES, ENQUIRY_TYPE_VALUES, ATTACHMENT } from "@/lib/enquiry";
import { useEnquirySubmit } from "@/lib/useEnquirySubmit";
import { site } from "@/lib/site";

const inputBase =
  "w-full h-14 rounded-xl bg-[#E8E8E8] border border-neutral-300/60 pl-12 pr-4 text-neutral-800 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100";

const labelBase =
  "block text-xl font-semibold text-neutral-700 font-neue tracking-wider";

const iconBase =
  "pointer-events-none absolute left-4 text-neutral-500 transition-colors peer-focus:text-blue-500";

export default function ContactUsSection() {
  const { state, error, submit, reset } = useEnquirySubmit("contact");
  const [enquiryType, setEnquiryType] = useState("quote");
  const [fileName, setFileName] = useState("");

  // Buttons across the site link here with ?enquiry=<type> to preset the form.
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("enquiry");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (t && ENQUIRY_TYPE_VALUES.includes(t)) setEnquiryType(t);
  }, []);

  return (
    <Section disablePaddingY className="pt-24">
      <div className="section-container mx-auto space-y-12">
        {/* ================= Header ================= */}
        <div className="w-full flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-4">
          <div className="shrink-0">
            <h1 className="text-[64px] sm:text-[80px] xl:text-[92px] font-extrabold tracking-[-0.04em] leading-[0.95] text-[#262626]">
              Contact Us
            </h1>
          </div>

          <div className="flex flex-col items-start lg:items-end text-left lg:text-right space-y-3.5 max-w-[720px] pb-1">
            <h2 className="text-[32px] sm:text-[36px] lg:text-[38px] font-normal tracking-[-0.02em] leading-snug text-[#374151]">
              Get in touch with{" "}
              <span className="font-bold text-[#0B57D0]">SBB Mouldings</span>
            </h2>

            <p className="text-[17px] sm:text-[18px] lg:text-[19px] leading-[1.4] font-normal text-[#595959] tracking-tight">
              Whether you&apos;re evaluating us as a Tier-1 or Tier-2 supplier,
              planning a vendor audit, or exploring a new injection moulding or
              assembly program, our team is ready to help.
            </p>
          </div>
        </div>

        {/* ================= Content Grid ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch pt-14">
          {/* Form Card */}
          <div className="relative lg:col-span-8 bg-[#FBFBFB] border border-neutral-200 rounded-[28px] p-6 sm:p-10 flex flex-col justify-between shadow-sm">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submit(e.currentTarget).then(() => setFileName(""));
              }}
              className="space-y-6"
              noValidate={false}
            >
              {/* Honeypot — hidden from people, catches spam bots */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="website_url">Website</label>
                <input id="website_url" name="website_url" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              {/* Row 1: Name & Company Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label htmlFor="name" className={labelBase}>
                    Name <span className="text-red-600">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <input
                      id="name"
                      name="name"
                      required
                      maxLength={120}
                      autoComplete="name"
                      type="text"
                      placeholder="Your full name"
                      className={`peer ${inputBase}`}
                    />
                    <User size={20} className={iconBase} />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="company" className={labelBase}>
                    Company Name
                  </label>
                  <div className="relative flex items-center">
                    <input
                      id="company"
                      name="company"
                      maxLength={160}
                      autoComplete="organization"
                      type="text"
                      placeholder="Your company"
                      className={`peer ${inputBase}`}
                    />
                    <Building2 size={20} className={iconBase} />
                  </div>
                </div>
              </div>

              {/* Row 2: Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label htmlFor="email" className={labelBase}>
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <input
                      id="email"
                      name="email"
                      required
                      maxLength={160}
                      autoComplete="email"
                      type="email"
                      placeholder="you@company.com"
                      className={`peer ${inputBase}`}
                    />
                    <Mail size={20} className={iconBase} />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="phone" className={labelBase}>
                    Phone Number <span className="text-red-600">*</span>
                  </label>
                  <div className="relative flex items-center">
                    <input
                      id="phone"
                      name="phone"
                      required
                      maxLength={20}
                      pattern="[+()0-9\s\-]{7,20}"
                      autoComplete="tel"
                      type="tel"
                      placeholder="+91"
                      className={`peer ${inputBase}`}
                    />
                    <Phone size={20} className={iconBase} />
                  </div>
                </div>
              </div>

              {/* Row 3: Enquiry type (preset from ?enquiry=) */}
              <div className="space-y-2">
                <label htmlFor="enquiryType" className={labelBase}>
                  Enquiry Type
                </label>
                <div className="relative flex items-center">
                  <select
                    id="enquiryType"
                    name="enquiryType"
                    value={enquiryType}
                    onChange={(e) => setEnquiryType(e.target.value)}
                    className={`peer appearance-none ${inputBase}`}
                  >
                    {ENQUIRY_TYPES.map((t) => (
                      <option key={t.value} value={t.value}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                  <Cog size={20} className={iconBase} />
                </div>
              </div>

              {/* Row 4: Message */}
              <div className="space-y-2">
                <label htmlFor="message" className={labelBase}>
                  Message <span className="text-red-600">*</span>
                </label>
                <div className="relative">
                  <textarea
                    id="message"
                    name="message"
                    required
                    maxLength={5000}
                    rows={6}
                    placeholder="Part details, material, expected volumes, timelines…"
                    className="peer w-full rounded-xl bg-[#E8E8E8] border border-neutral-300/60 py-4 pl-12 pr-4 text-neutral-800 outline-none resize-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
                  />
                  <MessageSquare
                    size={20}
                    className="pointer-events-none absolute left-4 top-4 text-neutral-500 transition-colors peer-focus:text-blue-500"
                  />
                </div>
              </div>

              {/* Row 5: Optional attachment (drawings) */}
              <div className="space-y-2">
                <label htmlFor="attachment" className={labelBase}>
                  Drawing or Specification{" "}
                  <span className="text-base font-normal text-neutral-500">(optional)</span>
                </label>
                <label
                  htmlFor="attachment"
                  className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-neutral-300 bg-white px-4 py-4 text-neutral-600 transition hover:border-blue-500"
                >
                  <Paperclip size={20} className="shrink-0 text-neutral-500" />
                  <span className="truncate">
                    {fileName || "PDF, image, DWG/DXF or STEP — up to 10 MB"}
                  </span>
                </label>
                <input
                  id="attachment"
                  name="attachment"
                  type="file"
                  accept={ATTACHMENT.extensions.join(",")}
                  className="sr-only"
                  onChange={(e) => setFileName(e.target.files?.[0]?.name || "")}
                />
              </div>

              {/* Status */}
              <div aria-live="polite">
                {state === "success" && (
                  <p className="flex items-start gap-2 rounded-xl bg-green-50 p-4 text-green-800">
                    <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
                    <span>
                      Thank you — your enquiry has been sent. Our team will get back to you shortly.{" "}
                      <button type="button" onClick={reset} className="underline">
                        Send another
                      </button>
                    </span>
                  </p>
                )}
                {state === "error" && (
                  <p className="flex items-start gap-2 rounded-xl bg-red-50 p-4 text-red-800">
                    <AlertCircle size={20} className="mt-0.5 shrink-0" />
                    <span>{error}</span>
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={state === "sending"}
                className="disabled:opacity-60 disabled:cursor-wait w-full py-3.5 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#1560BD] hover:from-[#2563EB] hover:to-[#104899] text-white font-semibold text-base shadow-md transition-all active:scale-[0.99] flex items-center justify-center gap-2.5"
              >
                <Send size={20} />
                <span className="tracking-wide">
                  {state === "sending" ? "Sending…" : "Send Message"}
                </span>
              </button>

              <p className="text-sm text-neutral-500">
                Prefer email? Write to{" "}
                <a href={`mailto:${site.email}`} className="font-medium text-[#0B57D0] underline">
                  {site.email}
                </a>
                {site.phone && (
                  <>
                    {" "}or call{" "}
                    <a href={`tel:${site.phone}`} className="font-medium text-[#0B57D0] underline">
                      {site.phoneDisplay || site.phone}
                    </a>
                  </>
                )}
                .
              </p>
            </form>
          </div>

          {/* Image */}
          <div className="lg:col-span-4 min-h-140 lg:min-h-160 rounded-[28px] overflow-hidden relative shadow-sm">
            <Image
              src="/contact-us.jpg"
              alt="Assembly line at SBB Mouldings"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </Section>
  );
}