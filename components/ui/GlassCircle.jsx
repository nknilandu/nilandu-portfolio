import { useState } from "react";

const GlassCircle = ({
  children,
  href,
  title,
  tooltip,
  hoverUp = true,
  hoverColor,
  className = "",
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const activeColor =
    hoverColor && hoverColor !== "currentColor"
      ? hoverColor
      : "var(--color-secondary)";

  const floatEffect = hoverUp ? "hover:-translate-y-1" : "";

  const baseClasses = `group relative w-12 h-12 flex items-center justify-center rounded-full
    bg-base-content/5 backdrop-blur-lg border border-base-content/10
    transition-all duration-300 ${floatEffect} ${className}`;


  const dynamicHoverStyle = isHovered
    ? {
        backgroundColor: `color-mix(in srgb, ${activeColor} 12%, transparent)`,
        borderColor: `color-mix(in srgb, ${activeColor} 65%, transparent)`,
        boxShadow: `0 0 18px color-mix(in srgb, ${activeColor} 45%, transparent)`,
      }
    : {};

  const content = (
    <>
      {children}
      {tooltip ? (
        <span className="pointer-events-none absolute -top-8 scale-0 rounded-md bg-base-300 px-2 py-0.5 text-[11px] font-medium text-base-content shadow-md transition-all duration-200 group-hover:scale-100 whitespace-nowrap border border-base-content/10 z-30">
          {tooltip}
        </span>
      ) : null}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        title={title}
        style={dynamicHoverStyle}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={baseClasses}
      >
        {content}
      </a>
    );
  }

  return (
    <div
      title={title}
      style={dynamicHoverStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`cursor-pointer ${baseClasses}`}
    >
      {content}
    </div>
  );
};

export default GlassCircle;
