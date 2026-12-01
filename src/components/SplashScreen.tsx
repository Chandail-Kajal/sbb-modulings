"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface SplashScreenProps {
  finishLoading: () => void;
  stableDuration?: number;
  /** Optional company name shown under the logo */
  brandName?: string;
  /** Optional line shown beneath the brand name */
  tagline?: string;
  /** White logo (SVG) used as the mask; its shape is drawn in white */
  logoSrc?: string;
}

const FADE_MS = 700;

export default function SplashScreen({
  finishLoading,
  stableDuration = 3500,
  brandName = "",
  tagline = "",
  logoSrc = "/sbb-logo-white.svg",
}: SplashScreenProps) {
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [sheenRuns, setSheenRuns] = useState(0);

  const exiting = useRef(false);
  const finishRef = useRef(finishLoading);
  const frameRef = useRef<HTMLDivElement>(null); // sized logo box (never transformed)
  const tiltRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const pressed = useRef(false);

  useEffect(() => {
    finishRef.current = finishLoading;
  }, [finishLoading]);

  const exit = useCallback(() => {
    if (exiting.current) return;
    exiting.current = true;
    setIsFadingOut(true);
    window.setTimeout(() => finishRef.current(), FADE_MS);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(exit, stableDuration);
    return () => clearTimeout(timer);
  }, [stableDuration, exit]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter") exit();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [exit]);

  /* ---------- pointer-driven logo movement ---------- */
  useEffect(() => {
    const frame = frameRef.current;
    const tilt = tiltRef.current;
    const text = textRef.current;
    const glow = glowRef.current;
    if (!frame || !tilt || !text || !glow) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const target = { x: 0, y: 0, cx: 0, cy: 0, active: false };
    const cur = { x: 0, y: 0, press: 1, light: 0 };

    const onMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2; // -1..1
      target.y = (e.clientY / window.innerHeight - 0.5) * 2;
      target.cx = e.clientX;
      target.cy = e.clientY;
      target.active = true;
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      target.active = false;
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", onMove);
    document.documentElement.addEventListener("pointerleave", onLeave);

    let raf = 0;
    const loop = () => {
      const ease = 0.08;
      cur.x += (target.x - cur.x) * ease;
      cur.y += (target.y - cur.y) * ease;
      cur.press += ((pressed.current ? 0.96 : 1) - cur.press) * 0.15;
      cur.light += ((target.active ? 1 : 0) - cur.light) * 0.1;

      if (!reduceMotion) {
        tilt.style.transform = `perspective(1000px) rotateY(${cur.x * 14}deg) rotateX(${-cur.y * 14}deg) translate3d(${cur.x * 14}px, ${cur.y * 10}px, 0) scale(${cur.press})`;
        text.style.transform = `translate3d(${-cur.x * 8}px, ${-cur.y * 5}px, 0)`;
        glow.style.transform = `translate3d(${-cur.x * 40}px, ${-cur.y * 30}px, 0)`;
      }

      // cursor position relative to the logo box, for the in-logo highlight
      const rect = frame.getBoundingClientRect();
      frame.style.setProperty("--lx", `${target.cx - rect.left}px`);
      frame.style.setProperty("--ly", `${target.cy - rect.top}px`);
      frame.style.setProperty("--lo", `${cur.light}`);

      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const wipeMask: React.CSSProperties = {
    maskImage: `url('${logoSrc}'), linear-gradient(90deg, #000 33%, transparent 66%)`,
    WebkitMaskImage: `url('${logoSrc}'), linear-gradient(90deg, #000 33%, transparent 66%)`,
  };
  const shapeMask: React.CSSProperties = {
    maskImage: `url('${logoSrc}')`,
    WebkitMaskImage: `url('${logoSrc}')`,
  };

  return (
    <div
      role="status"
      aria-label="Loading"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-black transition-opacity duration-700 ease-in-out ${
        isFadingOut ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <style>{`
        @keyframes sp-wipe {
          from { -webkit-mask-position: center, 100% 0; mask-position: center, 100% 0; }
          to   { -webkit-mask-position: center, 0% 0;   mask-position: center, 0% 0; }
        }
        @keyframes sp-settle {
          from { transform: scale(0.94); }
          to   { transform: scale(1); }
        }
        @keyframes sp-float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50%      { transform: translateY(-9px) rotate(0.5deg); }
        }
        @keyframes sp-sheen {
          from { background-position: 150% 0; }
          to   { background-position: -50% 0; }
        }
        @keyframes sp-fade {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes sp-track {
          from { opacity: 0; letter-spacing: 0.6em; }
          to   { opacity: 1; letter-spacing: 0.32em; }
        }
        @keyframes sp-line {
          from { transform: scaleX(0); }
          to   { transform: scaleX(1); }
        }
        @keyframes sp-glow {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes sp-progress {
          from { transform: scaleX(0); }
          to   { transform: scaleX(1); }
        }

        .sp-mask {
          -webkit-mask-repeat: no-repeat;  mask-repeat: no-repeat;
          -webkit-mask-position: center;   mask-position: center;
          -webkit-mask-size: contain;      mask-size: contain;
        }
        .sp-wipe {
          -webkit-mask-size: contain, 300% 100%;  mask-size: contain, 300% 100%;
          -webkit-mask-repeat: no-repeat;         mask-repeat: no-repeat;
          -webkit-mask-position: center, 100% 0;  mask-position: center, 100% 0;
          -webkit-mask-composite: source-in;      mask-composite: intersect;
          animation: sp-wipe 1.5s cubic-bezier(0.65, 0, 0.35, 1) 0.35s both;
        }
        .sp-settle { animation: sp-settle 2.2s cubic-bezier(0.22, 1, 0.36, 1) 0.35s both; }
        .sp-float  { animation: sp-float 6s ease-in-out 2s infinite; }
        .sp-sheen {
          background: linear-gradient(100deg, transparent 42%, #fff 50%, transparent 58%);
          background-size: 250% 100%;
          background-repeat: no-repeat;
          animation: sp-sheen 1.1s ease-in-out 1.95s both;
        }
        .sp-sheen-now { animation-delay: 0s; }
        .sp-light {
          background: radial-gradient(170px circle at var(--lx, 50%) var(--ly, 50%), #fff, transparent 70%);
          opacity: var(--lo, 0);
          animation: sp-glow 0.6s ease-out 1.9s both;
        }
        .sp-glow     { animation: sp-glow 2s ease-out 0.3s both; }
        .sp-brand    { animation: sp-track 1.4s cubic-bezier(0.22, 1, 0.36, 1) 1.6s both; }
        .sp-tagline  { animation: sp-fade 0.6s ease-out 0.4s both; }
        .sp-line     { animation: sp-line 1s cubic-bezier(0.65, 0, 0.35, 1) 1.7s both; }
        .sp-skip     { animation: sp-fade 0.6s ease-out 1.2s both; }
        .sp-progress { animation: sp-progress linear forwards; }

        @media (prefers-reduced-motion: reduce) {
          .sp-wipe, .sp-settle, .sp-sheen, .sp-glow, .sp-brand, .sp-light,
          .sp-tagline, .sp-line, .sp-skip { animation-duration: 0.01s !important; animation-delay: 0s !important; }
          .sp-float { animation: none !important; }
        }
      `}</style>

      {/* soft light behind the logo, drifts opposite to the pointer */}
      <div ref={glowRef} className="pointer-events-none absolute will-change-transform">
        <div
          className="sp-glow h-[30rem] w-[30rem] rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(255,255,255,0.08), transparent)",
          }}
        />
      </div>

      <div
        className={`relative flex flex-col items-center transition-transform duration-700 ease-in-out ${
          isFadingOut ? "scale-105" : "scale-100"
        }`}
      >
        {/* Logo box: stays still so cursor math is stable */}
        <div
          ref={frameRef}
          className="relative h-[4.5rem] w-[20rem] cursor-pointer touch-manipulation sm:h-28 sm:w-[31rem]"
          onPointerDown={() => {
            pressed.current = true;
          }}
          onPointerUp={() => {
            pressed.current = false;
          }}
          onPointerLeave={() => {
            pressed.current = false;
          }}
          onClick={() => setSheenRuns((n) => n + 1)}
        >
          {/* idle float */}
          <div className="sp-float absolute inset-0">
            {/* pointer tilt / parallax */}
            <div
              ref={tiltRef}
              className="absolute inset-0 will-change-transform"
            >
              {/* entrance settle */}
              <div className="sp-settle absolute inset-0">
                <div
                  className="sp-wipe absolute inset-0 bg-white/80"
                  style={wipeMask}
                />
                {/* highlight that follows the cursor, clipped to the logo */}
                <div
                  className="sp-mask sp-light absolute inset-0"
                  style={shapeMask}
                />
                {/* sheen pass (first run on load, again on every click/tap) */}
                <div
                  key={sheenRuns}
                  className={`sp-mask sp-sheen absolute inset-0 ${
                    sheenRuns > 0 ? "sp-sheen-now" : ""
                  }`}
                  style={shapeMask}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Text drifts slightly against the logo for depth */}
        <div ref={textRef} className="flex flex-col items-center will-change-transform">
          <div className="sp-line mt-8 h-px w-24 origin-center bg-gradient-to-r from-transparent via-white/60 to-transparent" />

          {brandName && (
            <p className="sp-brand mt-6 text-center text-sm font-light uppercase text-white sm:text-base font-[family-name:var(--font-helvetica-ce)]">
              {brandName}
            </p>
          )}
          {tagline && (
            <p className="sp-tagline mt-4 text-center text-xs sm:text-sm font-semibold uppercase tracking-[0.3em] text-white/80 font-[family-name:var(--font-helvetica-ce)]">
              {tagline}
            </p>
          )}
        </div>
      </div>

      {/* Progress + skip */}
      <div className="absolute inset-x-0 bottom-10 flex flex-col items-center gap-4">
        <div className="h-px w-40 overflow-hidden bg-white/10 sm:w-56">
          <div
            className="sp-progress h-full origin-left bg-white/70"
            style={{ animationDuration: `${stableDuration}ms` }}
          />
        </div>
        <button
          type="button"
          onClick={exit}
          className="sp-skip rounded px-3 py-1 text-xs tracking-wide text-white/40 outline-none transition-colors hover:text-white/80 focus-visible:ring-1 focus-visible:ring-white/60"
        >
          Skip
        </button>
      </div>
    </div>
  );
}