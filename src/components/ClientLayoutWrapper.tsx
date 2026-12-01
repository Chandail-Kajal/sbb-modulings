"use client";

import { useEffect, useState } from "react";
import SplashScreen from "./SplashScreen";
import { site } from "@/lib/site";

const SEEN_KEY = "sbb-splash-seen";

/**
 * Shows the branded splash screen once per browser session (first page view
 * only), for about one second. Returning visitors and every later page view
 * go straight to the content.
 */
export default function ClientLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      // storage unavailable (private mode etc.): show the splash once
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (seen) setIsLoading(false);
  }, []);

  return (
    <>
      {isLoading && (
        <SplashScreen
          finishLoading={() => setIsLoading(false)}
          stableDuration={1400}
          tagline={site.showTaglineWithLogo ? site.tagline : ""}
        />
      )}
      <div
        className={`min-h-full flex flex-col transition-opacity duration-500 ${
          isLoading ? "opacity-0" : "opacity-100"
        }`}
      >
        {children}
      </div>
    </>
  );
}
