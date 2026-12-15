const Footer = () => {
  return (
    <footer className="relative mt-20 bg-base-200/20 backdrop-blur-2xl border-t border-base-content/10 text-base-content py-5 px-4 text-center">
      {/* Top Subtle Gradient Line */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <p className="text-xs sm:text-sm text-base-content/70">
        Copyright © {new Date().getFullYear()} — All rights reserved by{" "}
        <span className="font-semibold text-base-content">
          Nilandu Kumar Das | Vapon
        </span>
      </p>
    </footer>
  );
};

export default Footer;