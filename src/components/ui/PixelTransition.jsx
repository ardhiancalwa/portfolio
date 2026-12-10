import React, { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";

export default function PixelTransition({
  firstContent,
  secondContent,
  firstImage,
  secondImage,
  lightImage,
  darkImage,
  firstAlt = "Portrait",
  secondAlt = "Avatar",
  lightAlt = "2D Avatar",
  darkAlt = "Portrait",
  gridSize = 7,
  pixelColor = "var(--border-strong, #666)",
  animationStepDuration = 0.25,
  once = false,
  aspectRatio = "100%",
  className = "",
  style = {},
}) {
  const containerRef = useRef(null);
  const pixelGridRef = useRef(null);
  const activeRef = useRef(null);
  const delayedCallRef = useRef(null);

  const [isActive, setIsActive] = useState(false);
  const isActiveRef = useRef(false);

  const isTouchDevice =
    typeof window !== "undefined" &&
    ("ontouchstart" in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia("(pointer: coarse)").matches);

  useEffect(() => {
    const pixelGridEl = pixelGridRef.current;
    if (!pixelGridEl) return;

    pixelGridEl.innerHTML = "";

    for (let row = 0; row < gridSize; row++) {
      for (let col = 0; col < gridSize; col++) {
        const pixel = document.createElement("div");
        pixel.classList.add("pixel-cell");
        pixel.style.position = "absolute";
        pixel.style.display = "none";
        pixel.style.backgroundColor = pixelColor;

        const size = 100 / gridSize;
        pixel.style.width = `${size}%`;
        pixel.style.height = `${size}%`;
        pixel.style.left = `${col * size}%`;
        pixel.style.top = `${row * size}%`;

        pixelGridEl.appendChild(pixel);
      }
    }

    return () => {
      if (delayedCallRef.current) {
        delayedCallRef.current.kill();
      }
      const pixels = pixelGridEl.querySelectorAll(".pixel-cell");
      if (pixels.length) {
        gsap.killTweensOf(pixels);
      }
    };
  }, [gridSize, pixelColor]);

  const animatePixels = (activate) => {
    isActiveRef.current = activate;
    setIsActive(activate);

    const pixelGridEl = pixelGridRef.current;
    const activeEl = activeRef.current;
    if (!pixelGridEl || !activeEl) return;

    const pixels = pixelGridEl.querySelectorAll(".pixel-cell");
    if (!pixels.length) return;

    gsap.killTweensOf(pixels);
    if (delayedCallRef.current) {
      delayedCallRef.current.kill();
      delayedCallRef.current = null;
    }

    gsap.set(pixels, { display: "none" });

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      activeEl.style.display = activate ? "block" : "none";
      activeEl.style.pointerEvents = activate ? "none" : "";
      return;
    }

    const totalPixels = pixels.length;
    const staggerDuration = animationStepDuration / totalPixels;

    // Step 1: Pixel blocks randomly flicker in to cover the image
    gsap.to(pixels, {
      display: "block",
      duration: 0,
      stagger: {
        each: staggerDuration,
        from: "random",
      },
    });

    // Step 2: Swap the active image under the pixel cover
    delayedCallRef.current = gsap.delayedCall(animationStepDuration, () => {
      activeEl.style.display = activate ? "block" : "none";
      activeEl.style.pointerEvents = activate ? "none" : "";
    });

    // Step 3: Pixel blocks randomly flicker out to reveal the swapped image
    gsap.to(pixels, {
      display: "none",
      duration: 0,
      delay: animationStepDuration,
      stagger: {
        each: staggerDuration,
        from: "random",
      },
      onComplete: () => {
        gsap.set(pixels, { display: "none" });
      },
    });
  };

  const handleEnter = () => {
    if (!isActiveRef.current) animatePixels(true);
  };
  const handleLeave = () => {
    if (isActiveRef.current && !once) animatePixels(false);
  };
  const handleClick = () => {
    if (!isActiveRef.current) animatePixels(true);
    else if (!once) animatePixels(false);
  };

  return (
    <button
      ref={containerRef}
      type="button"
      className={`relative block w-full border-0 bg-transparent p-0 overflow-hidden cursor-pointer select-none ${className}`}
      style={style}
      onMouseEnter={!isTouchDevice ? handleEnter : undefined}
      onMouseLeave={!isTouchDevice ? handleLeave : undefined}
      onClick={handleClick}
      aria-label="Toggle avatar view"
      aria-pressed={isActive}
    >
      <div style={{ paddingTop: aspectRatio }} />

      <div className="absolute inset-0 w-full h-full" aria-hidden={isActive}>
        {firstContent ||
          (lightImage && darkImage ? (
            <>
              <img
                src={lightImage}
                alt={lightAlt}
                className="hero-theme-light w-full h-full object-cover"
                style={{ objectPosition: "center" }}
              />
              <img
                src={darkImage}
                alt={darkAlt}
                className="hero-theme-dark w-full h-full object-cover filter grayscale contrast-105"
                style={{ objectPosition: "center 24%" }}
              />
            </>
          ) : (
            firstImage && (
              <img
                src={firstImage}
                alt={firstAlt}
                className="w-full h-full object-cover filter grayscale contrast-105"
                style={{ objectPosition: "center 24%" }}
              />
            )
          ))}
      </div>

      <div
        ref={activeRef}
        className="absolute inset-0 w-full h-full z-[2]"
        style={{ display: "none" }}
        aria-hidden={!isActive}
      >
        {secondContent ||
          (lightImage && darkImage ? (
            <>
              <img
                src={darkImage}
                alt={darkAlt}
                className="hero-theme-light w-full h-full object-cover filter grayscale contrast-105"
                style={{ objectPosition: "center 24%" }}
              />
              <img
                src={lightImage}
                alt={lightAlt}
                className="hero-theme-dark w-full h-full object-cover"
                style={{ objectPosition: "center" }}
              />
            </>
          ) : (
            secondImage && (
              <img
                src={secondImage}
                alt={secondAlt}
                className="w-full h-full object-cover"
                style={{ objectPosition: "center" }}
              />
            )
          ))}
      </div>

      <div ref={pixelGridRef} className="absolute inset-0 w-full h-full pointer-events-none z-[3]" />
    </button>
  );
}
