"use client";

import { useState } from "react";
import SplashScreen from "./SplashScreen";

export default function ClientLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading && (
        <SplashScreen
          finishLoading={() => setIsLoading(false)}
          stableDuration={3000}
        />
      )}
      <div
        className={`min-h-full flex flex-col transition-opacity duration-700 ${
          isLoading ? "opacity-0" : "opacity-100"
        }`}
      >
        {children}
      </div>
    </>
  );
}