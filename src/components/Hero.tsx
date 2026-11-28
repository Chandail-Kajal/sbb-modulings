"use client";

import { CirclePlay } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

export const Hero = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handlePlay = () => {
    setIsPlaying(true);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play();
    }
  };

  const handleVideoClick = () => {
    if (videoRef.current) {
      if (videoRef.current.paused) {
        videoRef.current.play();
      } else {
        videoRef.current.pause();
      }
    }
  };

  const handleVideoEnded = () => {
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div className="relative w-full h-70 sm:h-95 lg:h-162.5 overflow-hidden">
      <video
        ref={videoRef}
        src="/hero-video.mp4"
        playsInline
        preload="none"
        poster="/hero_thumbnail.jpg"
        onClick={handleVideoClick}
        onEnded={handleVideoEnded}
        className={`h-full w-full object-cover cursor-pointer ${
          isPlaying ? "block" : "hidden"
        }`}
      />

      {!isPlaying && (
        <>
          <div
            onClick={handlePlay}
            role="button"
            tabIndex={0}
            aria-label="Play factory video"
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handlePlay();
              }
            }}
            className="inset-0 absolute bg-black/10 flex flex-row justify-center items-center cursor-pointer z-10"
          >
            <CirclePlay className="text-white size-16 sm:size-24 stroke-1" />
          </div>
          <Image
            className="h-full w-full object-cover"
            src="/hero_thumbnail.jpg"
            alt="Injection moulding machines on the SBB Mouldings shop floor — play video"
            height={1080}
            width={1280}
            priority
          />
        </>
      )}
    </div>
  );
};