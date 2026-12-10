import { useEffect, useState } from "react";
import Dither from "@/components/Dither";

export default function DitherBackground() {
  const [theme, setTheme] = useState(() => {
    if (typeof document !== "undefined") {
      return document.documentElement.classList.contains("dark") ? "dark" : "light";
    }
    return "dark";
  });

  useEffect(() => {
    const updateTheme = () => {
      const isDark = document.documentElement.classList.contains("dark");
      setTheme(isDark ? "dark" : "light");
    };
    updateTheme();

    const observer = new MutationObserver(updateTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });

    return () => observer.disconnect();
  }, []);

  const isDark = theme === "dark";

  // Dark mode: slate-blue wave against deep dark background
  // Light mode: dark slate wave against clean white background (generates crisp, visible dither pixels)
  const waveColor = isDark ? [0.43, 0.42, 0.42] : [0.12, 0.14, 0.17];
  const backgroundColor = isDark ? [0.043, 0.043, 0.043] : [1.0, 1.0, 1.0];

  return (
    <div className="dither-react-surface">
      <Dither
        waveColor={waveColor}
        backgroundColor={backgroundColor}
        disableAnimation={false}
        enableMouseInteraction
        mouseRadius={0.2}
        colorNum={4}
        pixelSize={2}
        waveAmplitude={0.28}
        waveFrequency={2.8}
        waveSpeed={0.06}
      />
    </div>
  );
}
