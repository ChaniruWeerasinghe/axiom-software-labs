"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";

/**
 * Occasional GPU-accelerated Santa sleigh flyby across the viewport
 * (runs every ~28s for 9s using pure CSS translate3d).
 */
export function SantaSleighFlyby() {
  const [isFlying, setIsFlying] = useState(false);

  useEffect(() => {
    let flyTimer: ReturnType<typeof setTimeout> | undefined;
    const triggerFlyby = () => {
      setIsFlying(true);
      flyTimer = setTimeout(() => setIsFlying(false), 9500);
    };

    const initialTimer = setTimeout(triggerFlyby, 3500);
    const intervalId = setInterval(triggerFlyby, 28000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(intervalId);
      if (flyTimer) clearTimeout(flyTimer);
    };
  }, []);

  return (
    <>
      {/* Fixed Bottom-Right Christmas Tree (z-93, behind Santa) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 right-2 z-[93] h-20 w-16 sm:right-4 sm:h-36 sm:w-32"
      >
        <Image
          src="/images/christmas-tree.svg"
          alt=""
          fill
          unoptimized
          sizes="128px"
          className="object-contain object-bottom drop-shadow-[0_10px_18px_rgba(16,20,32,0.18)]"
        />
      </div>

      {/* Occasional GPU-accelerated Santa Sleigh Flyby (z-94, over the tree) */}
      {isFlying && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed bottom-0 left-0 z-[94] h-28 w-64 will-change-transform sm:h-32 sm:w-72"
          style={{
            animation: "axiom-santa-fly 9.2s linear forwards",
          }}
        >
          <Image
            src="/images/santa-sleigh.svg"
            alt=""
            fill
            unoptimized
            sizes="288px"
            className="object-contain drop-shadow-[0_10px_18px_rgba(16,20,32,0.2)]"
          />
        </div>
      )}
    </>
  );
}
