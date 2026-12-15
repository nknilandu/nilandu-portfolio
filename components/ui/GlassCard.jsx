import { useState } from "react";

const GlassCard = ({
  children,
  accent = "primary", // "primary" | "secondary"
  hoverColor, // "#61DAFB" বা "#0A66C2"
  hoverUp = false,
  className = "",
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const activeColor =
    hoverColor && hoverColor !== "currentColor"
      ? hoverColor
      : accent === "secondary"
        ? "var(--color-secondary)"
        : "var(--color-primary)";

  const floatEffect = hoverUp ? "hover:-translate-y-1" : "";

  const dynamicHoverStyle = isHovered
    ? {
        backgroundColor: `color-mix(in srgb, ${activeColor} 5%, transparent)`,
        borderColor: `color-mix(in srgb, ${activeColor} 35%, transparent)`,
        boxShadow: `0 0 15px color-mix(in srgb, ${activeColor} 18%, transparent)`,
      }
    : {};

  return (
    <div
      style={dynamicHoverStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`bg-base-content/5 backdrop-blur-lg rounded-2xl border border-base-content/10 transition-all duration-300 ${floatEffect} ${className}`}
    >
      {children}
    </div>
  );
};

export default GlassCard;
