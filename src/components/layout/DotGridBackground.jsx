import { useEffect, useState } from "react";
import DotGrid from "@/components/DotGrid";

export default function DotGridBackground() {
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

  return (
    <DotGrid
      key={theme}
      dotSize={3}
      gap={20}
      baseColor={isDark ? "#2a2a2a" : "#d4d4d4"}
      activeColor={isDark ? "#f5f5f5" : "#0d0d0d"}
      proximity={130}
      pushStrength={8}
      opacity={0.85}
    />
  );
}
