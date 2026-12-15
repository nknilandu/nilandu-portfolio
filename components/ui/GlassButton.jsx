import { Link } from "react-router";

const GlassButton = ({
  children,
  to,
  href,
  download,
  onClick,
  disabled = false,
  accent = "primary", // "primary" | "secondary"
  className = "",
}) => {
  const accentStyles =
    accent === "secondary"
      ? "border-secondary/30 shadow-[0_0_10px_rgba(168,85,247,0.3)] bg-secondary/5 hover:bg-secondary/10 hover:text-secondary hover:shadow-[0_0_20px_rgba(168,85,247,0.6)]"
      : "border-primary/30 shadow-[0_0_10px_rgba(16,185,129,0.3)] bg-primary/5 hover:bg-primary/10 hover:text-primary hover:shadow-[0_0_20px_rgba(16,185,129,0.6)]";

  const baseClasses = `flex items-center justify-center gap-2 px-5 py-2 rounded-full font-bold text-sm text-base-content backdrop-blur-lg border transition-all duration-300 hover:-translate-y-0.5 cursor-pointer disabled:opacity-40 disabled:pointer-events-none ${accentStyles} ${className}`;

  if (to) {
    return (
      <Link to={to} className={baseClasses}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={download ? undefined : "_blank"}
        rel={download ? undefined : "noopener noreferrer"}
        download={download}
        className={baseClasses}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
    >
      {children}
    </button>
  );
};

export default GlassButton;