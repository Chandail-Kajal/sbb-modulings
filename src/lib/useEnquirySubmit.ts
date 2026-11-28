"use client";

import { useCallback, useEffect, useState } from "react";
import type { EnquiryResponse } from "./enquiry";

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void;
      execute: (siteKey: string, opts: { action: string }) => Promise<string>;
    };
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "";

/** Loads reCAPTCHA v3 (only if a site key is configured). */
function useRecaptcha() {
  useEffect(() => {
    if (!SITE_KEY || document.getElementById("recaptcha-v3")) return;
    const s = document.createElement("script");
    s.id = "recaptcha-v3";
    s.src = `https://www.google.com/recaptcha/api.js?render=${SITE_KEY}`;
    s.async = true;
    document.head.appendChild(s);
  }, []);

  return useCallback(async (action: string) => {
    if (!SITE_KEY) return "";
    for (let i = 0; i < 50 && !window.grecaptcha; i++) await new Promise((r) => setTimeout(r, 100));
    const g = window.grecaptcha;
    if (!g) return "";
    await new Promise<void>((r) => g.ready(() => r()));
    return g.execute(SITE_KEY, { action });
  }, []);
}

export type SubmitState = "idle" | "sending" | "success" | "error";

/** Posts a form to /api/enquiry with a reCAPTCHA token. */
export function useEnquirySubmit(formType: "contact" | "careers") {
  const getToken = useRecaptcha();
  const [state, setState] = useState<SubmitState>("idle");
  const [error, setError] = useState("");

  const submit = useCallback(
    async (form: HTMLFormElement) => {
      setState("sending");
      setError("");
      try {
        const fd = new FormData(form);
        fd.set("formType", formType);
        fd.set("pageUrl", window.location.href);
        fd.set("recaptchaToken", await getToken(formType === "careers" ? "careers_submit" : "enquiry_submit"));
        const res = await fetch("/api/enquiry", { method: "POST", body: fd });
        const data = (await res.json().catch(() => null)) as EnquiryResponse | null;
        if (!res.ok || !data?.success) {
          throw new Error((data && !data.success && data.error) || "Something went wrong. Please try again.");
        }
        form.reset();
        setState("success");
      } catch (e) {
        setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
        setState("error");
      }
    },
    [formType, getToken],
  );

  return { state, error, submit, reset: () => setState("idle") };
}
