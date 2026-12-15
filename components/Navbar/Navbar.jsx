import { useEffect, useState } from "react";
import {
  GraduationCap,
  House,
  Layers2,
  Moon,
  Rocket,
  SendHorizontal,
  Sun,
  TextAlignStart,
  X,
} from "lucide-react";
import { Element, Link as ScrollLink } from "react-scroll";
import Banner from "../Banner/Banner";
import AboutMe from "../AboutMe/AboutMe";
import TechnicalSkill from "../TechnicalSkill/TechnicalSkill";
import Qualification from "../Qualification/Qualification";
import Projects from "../Projects/Projects";
import ContactInfo from "../ContactInfo/ContactInfo";
import logo from "../../src/assets/logo.png";

const navItems = [
  {
    to: "banner",
    label: "Home",
    offset: -80,
    icon: House,
    iconSize: 14,
    iconColor: "text-purple-500",
    activeClass: "bg-purple-500/15 text-purple-500 font-semibold",
  },
  {
    to: "tech",
    label: "Tech Stack",
    offset: -110,
    icon: Layers2,
    iconSize: 14,
    iconColor: "text-yellow-500",
    activeClass: "bg-yellow-500/15 text-yellow-500 font-semibold",
  },
  {
    to: "journey",
    label: "Qualification",
    offset: -110,
    icon: GraduationCap,
    iconSize: 16,
    iconColor: "text-cyan-500",
    activeClass: "bg-cyan-500/15 text-cyan-500 font-semibold",
  },
  {
    to: "project",
    label: "Projects",
    offset: -110,
    icon: Rocket,
    iconSize: 14,
    iconColor: "text-pink-500",
    activeClass: "bg-pink-500/15 text-pink-500 font-semibold",
  },
  {
    to: "contact",
    label: "Contact Me",
    offset: -100,
    icon: SendHorizontal,
    iconSize: 14,
    iconColor: "text-green-500",
    activeClass: "bg-green-500/15 text-green-500 font-semibold",
  },
];

const Navbar = () => {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "dark"
  );

  // থিম পরিবর্তন হলে html-এ অ্যাপ্লাই এবং localStorage-এ সেভ হবে
  useEffect(() => {
    document.querySelector("html").setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const handleThemeToggle = (e) => {
    setTheme(e.target.checked ? "dark" : "light");
  };

  // মোবাইল ড্রয়ারের লিংকে ক্লিক করলে ড্রয়ার অটো বন্ধ হবে
  const closeDrawer = () => {
    const drawerCheckbox = document.getElementById("my-drawer-2");
    if (drawerCheckbox) drawerCheckbox.checked = false;
  };

  const renderNavLinks = (isMobile = false) =>
    navItems.map((item) => {
      const IconComponent = item.icon;
      return (
        <li key={item.to}>
          <ScrollLink
            to={item.to}
            smooth
            spy
            offset={item.offset}
            duration={500}
            onClick={isMobile ? closeDrawer : undefined}
            activeClass={item.activeClass}
            className="h-fit w-full rounded-full px-4 py-2.5 lg:px-3.5 lg:py-1.5 cursor-pointer transition-all duration-200 hover:bg-base-content/5"
          >
            <div className="flex items-center justify-start lg:justify-center gap-2 lg:gap-1.5">
              <IconComponent size={item.iconSize} className={item.iconColor} />
              <span>{item.label}</span>
            </div>
          </ScrollLink>
        </li>
      );
    });

  return (
    <div className="drawer">
      <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />

      <div className="drawer-content flex flex-col">
        {/* Sticky Glass Navbar */}
        <header className="sticky top-0 z-[100] w-full bg-base-100/70 backdrop-blur-xl border-b border-base-content/10">
          <div className="navbar max-w-7xl mx-auto px-4">
            {/* Mobile Hamburger Button */}
            <div className="flex-none lg:hidden">
              <label
                htmlFor="my-drawer-2"
                aria-label="open sidebar"
                className="p-2 mr-2 rounded-xl hover:bg-base-content/10 cursor-pointer inline-flex items-center justify-center transition-colors"
              >
                <TextAlignStart size={20} />
              </label>
            </div>

            <div className="w-full flex justify-between items-center">
              {/* Brand Logo */}
              <ScrollLink
                to="banner"
                smooth
                offset={-80}
                duration={500}
                className="font-bold text-lg flex items-center gap-1.5 cursor-pointer select-none"
              >
                <img src={logo} alt="Nilandu Logo" className="w-5 h-5" />
                <span>
                  Nil<span className="text-purple-500">andu</span>
                </span>
              </ScrollLink>

              {/* Desktop Menu */}
              <div className="flex-1 hidden lg:flex lg:justify-center">
                <ul className="menu menu-horizontal flex justify-center gap-2 p-0">
                  {renderNavLinks(false)}
                </ul>
              </div>

              {/* Theme Switcher */}
              <div className="flex justify-end">
                <label
                  aria-label="Toggle Theme"
                  className="swap swap-rotate w-10 h-10 rounded-full hover:bg-base-content/10 transition-colors cursor-pointer"
                >
                  <input
                    type="checkbox"
                    onChange={handleThemeToggle}
                    checked={theme === "dark"}
                  />
                  {/* Sun Icon (Light Mode) */}
                  <div className="swap-off flex items-center justify-center text-amber-500">
                    <Sun size={20} />
                  </div>
                  {/* Moon Icon (Dark Mode) */}
                  <div className="swap-on flex items-center justify-center text-purple-400">
                    <Moon size={18} />
                  </div>
                </label>
              </div>
            </div>
          </div>
        </header>

        {/* Page Sections */}
        <main className="max-w-7xl mx-auto px-4 w-full">
          <Element name="banner">
            <Banner />
          </Element>

          <AboutMe />

          <Element name="tech">
            <TechnicalSkill />
          </Element>

          <Element name="journey">
            <Qualification />
          </Element>

          <Element name="project">
            <Projects />
          </Element>

          <Element name="contact">
            <ContactInfo />
          </Element>
        </main>
      </div>

      {/* Mobile Drawer Sidebar */}
      <div className="drawer-side z-[200]">
        <label
          htmlFor="my-drawer-2"
          aria-label="close sidebar"
          className="drawer-overlay"
        ></label>

        <div className="menu bg-base-200/95 backdrop-blur-xl min-h-full w-72 p-5 flex flex-col justify-between border-r border-base-content/10">
          <div>
            {/* Drawer Header with Close Button */}
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-base-content/10">
              <div className="font-bold text-lg flex items-center gap-1.5">
                <img src={logo} alt="Nilandu Logo" className="w-5 h-5" />
                <span>
                  Nil<span className="text-purple-500">andu</span>
                </span>
              </div>
              <label
                htmlFor="my-drawer-2"
                aria-label="close sidebar"
                className="p-1.5 rounded-lg hover:bg-base-content/10 cursor-pointer"
              >
                <X size={18} />
              </label>
            </div>

            {/* Mobile Nav Links */}
            <ul className="space-y-2">{renderNavLinks(true)}</ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;