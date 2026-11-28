"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2, Paperclip, Send } from "lucide-react";
import { ATTACHMENT } from "@/lib/enquiry";
import { useEnquirySubmit } from "@/lib/useEnquirySubmit";

const input =
  "w-full h-14 rounded-xl bg-[#E8E8E8] border border-neutral-300/60 px-4 text-neutral-800 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100";
const label = "block text-lg font-semibold text-neutral-700 font-neue";

export const ROLE_AREAS = [
  "Production / Moulding",
  "Assembly",
  "Tooling & Maintenance",
  "Quality",
  "Engineering & Development",
  "Stores & Logistics",
  "Accounts, HR & Admin",
  "Other",
];

export default function CareersForm() {
  const { state, error, submit, reset } = useEnquirySubmit("careers");
  const [fileName, setFileName] = useState("");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        submit(e.currentTarget).then(() => setFileName(""));
      }}
      className="relative space-y-6 rounded-[28px] border border-neutral-200 bg-[#FBFBFB] p-6 shadow-sm sm:p-10"
    >
      {/* Honeypot */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="cw_website_url">Website</label>
        <input id="cw_website_url" name="website_url" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="c-name" className={label}>
            Full Name <span className="text-red-600">*</span>
          </label>
          <input id="c-name" name="name" required maxLength={120} autoComplete="name" className={input} />
        </div>
        <div className="space-y-2">
          <label htmlFor="c-email" className={label}>
            Email <span className="text-red-600">*</span>
          </label>
          <input id="c-email" name="email" type="email" required maxLength={160} autoComplete="email" className={input} />
        </div>
        <div className="space-y-2">
          <label htmlFor="c-phone" className={label}>
            Phone <span className="text-red-600">*</span>
          </label>
          <input
            id="c-phone"
            name="phone"
            type="tel"
            required
            maxLength={20}
            pattern="[+()0-9\s\-]{7,20}"
            placeholder="+91"
            autoComplete="tel"
            className={input}
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="c-position" className={label}>
            Area of Interest
          </label>
          <select id="c-position" name="position" className={`appearance-none ${input}`} defaultValue="">
            <option value="">Select…</option>
            {ROLE_AREAS.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </div>
        <div className="space-y-2 sm:col-span-2">
          <label htmlFor="c-exp" className={label}>
            Years of Experience
          </label>
          <select id="c-exp" name="experience" className={`appearance-none ${input}`} defaultValue="">
            <option value="">Select…</option>
            <option>Fresher</option>
            <option>1–3 years</option>
            <option>3–7 years</option>
            <option>7–15 years</option>
            <option>15+ years</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="c-message" className={label}>
          Tell us about yourself
        </label>
        <textarea
          id="c-message"
          name="message"
          rows={4}
          maxLength={3000}
          className="w-full resize-none rounded-xl border border-neutral-300/60 bg-[#E8E8E8] p-4 text-neutral-800 outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
        />
      </div>

      <div className="space-y-2">
        <span className={label}>
          Your CV <span className="text-red-600">*</span>
        </span>
        <label
          htmlFor="c-cv"
          className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-neutral-300 bg-white px-4 py-4 text-neutral-600 transition hover:border-blue-500"
        >
          <Paperclip size={20} className="shrink-0 text-neutral-500" />
          <span className="truncate">{fileName || "PDF or Word document — up to 10 MB"}</span>
        </label>
        <input
          id="c-cv"
          name="attachment"
          type="file"
          required
          accept={ATTACHMENT.careersExtensions.join(",")}
          className="sr-only"
          onChange={(e) => setFileName(e.target.files?.[0]?.name || "")}
        />
      </div>

      <div aria-live="polite">
        {state === "success" && (
          <p className="flex items-start gap-2 rounded-xl bg-green-50 p-4 text-green-800">
            <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
            <span>
              Thank you — your application has been received. We&apos;ll contact you if there&apos;s a suitable
              opening.{" "}
              <button type="button" onClick={reset} className="underline">
                Submit another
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

      <button
        type="submit"
        disabled={state === "sending"}
        className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#1560BD] py-3.5 text-base font-semibold text-white shadow-md transition-all hover:from-[#2563EB] hover:to-[#104899] active:scale-[0.99] disabled:cursor-wait disabled:opacity-60"
      >
        <Send size={20} />
        <span>{state === "sending" ? "Sending…" : "Submit Application"}</span>
      </button>
    </form>
  );
}
