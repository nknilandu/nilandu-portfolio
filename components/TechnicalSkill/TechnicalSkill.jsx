import { Bot, Sparkles } from "lucide-react";
import { BiLogoMongodb, BiLogoNetlify } from "react-icons/bi";
import { FaGitAlt, FaHtml5, FaJava, FaPython, FaStripeS } from "react-icons/fa";
import { GrMysql, GrReactjs } from "react-icons/gr";
import { IoLogoCss3, IoLogoJavascript } from "react-icons/io";
import { IoColorPaletteSharp } from "react-icons/io5";
import { RiDatabase2Fill, RiTailwindCssFill } from "react-icons/ri";
import { SiDaisyui, SiExpress, SiFirebase } from "react-icons/si";
import { TbBrandNextjs, TbBrandNodejs } from "react-icons/tb";
import GlassCircle from "../ui/GlassCircle";
import GlassCard from "../ui/GlassCard";

const TechnicalSkill = () => {
  const skills = [
    { icon: <GrReactjs size={22} />, name: "React", color: "#61DAFB" },
    {
      icon: <TbBrandNextjs size={24} />,
      name: "Next.js",
      color: "currentColor",
    },
    { icon: <TbBrandNodejs size={24} />, name: "Node.js", color: "#339933" },
    {
      icon: <SiExpress size={22} />,
      name: "Express.js",
      color: "currentColor",
    },
    { icon: <SiFirebase size={20} />, name: "Firebase", color: "#FFCA28" },
    { icon: <BiLogoMongodb size={24} />, name: "MongoDB", color: "#47A248" },
    {
      icon: <RiTailwindCssFill size={24} />,
      name: "Tailwind CSS",
      color: "#38B2AC",
    },
    { icon: <SiDaisyui size={24} />, name: "DaisyUI", color: "#1AD1A5" },
    {
      icon: <IoLogoJavascript size={24} />,
      name: "JavaScript",
      color: "#F7DF1E",
    },
    { icon: <FaStripeS size={20} />, name: "Stripe", color: "#635BFF" },
    { icon: <Bot size={22} />, name: "AI Agents", color: "#10B981" },
    { icon: <FaPython size={24} />, name: "Python", color: "#3776AB" },
    { icon: <FaHtml5 size={24} />, name: "HTML5", color: "#E34F26" },
    { icon: <IoLogoCss3 size={24} />, name: "CSS3", color: "#2ea5d6" },
    { icon: <FaJava size={24} />, name: "Java", color: "#f89820" },
    { icon: <GrMysql size={22} />, name: "MySQL", color: "#00758F" },
    { icon: <FaGitAlt size={22} />, name: "Git", color: "#F05032" },
    { icon: <BiLogoNetlify size={24} />, name: "Netlify", color: "#00C7B7" },
  ];

  // FrontEnd: 6 Items
  const frontendItems = [
    {
      name: "React.js",
      role: "SPA & Hooks",
      icon: <GrReactjs size={18} color="#61DAFB" />,
    },
    {
      name: "Next.js",
      role: "SSR & Routing",
      icon: <TbBrandNextjs size={19} />,
    },
    {
      name: "Tailwind CSS",
      role: "Responsive UI",
      icon: <RiTailwindCssFill size={18} color="#38B2AC" />,
    },
    {
      name: "JavaScript",
      role: "ES6+ & Async",
      icon: <IoLogoJavascript size={18} color="#F7DF1E" />,
    },
    {
      name: "DaisyUI",
      role: "Component System",
      icon: <SiDaisyui size={19} color="#1AD1A5" />,
    },
    {
      name: "Lucide React",
      role: "Modern Iconography",
      icon: <Sparkles size={18} color="#F472B6" />,
    },
  ];

  // BackEnd: 6 Items
  const backendItems = [
    {
      name: "Node.js",
      role: "Runtime & API",
      icon: <TbBrandNodejs size={19} color="#339933" />,
    },
    {
      name: "Express.js",
      role: "REST & Middleware",
      icon: <SiExpress size={18} />,
    },
    {
      name: "MongoDB",
      role: "NoSQL & Aggregation",
      icon: <BiLogoMongodb size={19} color="#47A248" />,
    },
    {
      name: "Firebase",
      role: "Auth & Hosting",
      icon: <SiFirebase size={18} color="#FFCA28" />,
    },
    {
      name: "Stripe",
      role: "Payment & Webhooks",
      icon: <FaStripeS size={17} color="#635BFF" />,
    },
    {
      name: "AI Automation",
      role: "Agent Making & LLM",
      icon: <Bot size={19} color="#10B981" />,
    },
  ];

  return (
    <section
      id="skills"
      data-aos="fade-up"
      data-aos-delay="100"
      className="my-14 px-4"
    >
      {/* Header */}
      <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center">
        Technical{" "}
        <span className="bg-gradient-to-r from-emerald-500 to-secondary bg-clip-text text-transparent">
          Skills
        </span>
      </h2>
      <p className="text-center text-sm text-base-content/50 mt-1">
        My tech stack & core competencies
      </p>

      {/* Top Icon Bubbles using GlassCircle */}
      <div className="flex flex-wrap justify-center items-center gap-3.5 sm:gap-5 my-8 mx-auto max-w-2xl">
        {skills.map((skill, index) => (
          <GlassCircle
            key={index}
            title={skill.name}
            tooltip={skill.name}
            hoverColor={skill.color}
          >
            <div style={{ color: skill.color }}>{skill.icon}</div>
          </GlassCircle>
        ))}
      </div>

      {/* FrontEnd & BackEnd Cards using GlassCard (6 items each) */}
      <div className="flex flex-col lg:flex-row justify-center items-stretch w-full gap-5 max-w-4xl mx-auto">
        {/* FrontEnd Card */}
        <GlassCard accent="primary" className="flex-1 p-5 sm:p-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="bg-primary/10 w-9 h-9 rounded-xl flex items-center justify-center border border-primary/20">
                <IoColorPaletteSharp size={17} className="text-primary" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-base-content leading-none">
                  Front<span className="text-primary">End</span>
                </h3>
                <span className="text-[11px] text-base-content/50">
                  Client-Side Architecture
                </span>
              </div>
            </div>
            <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
              UI / UX
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {frontendItems.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 p-3 rounded-xl bg-base-100/40 border border-base-content/5 transition-all duration-200 hover:border-primary/30 hover:bg-base-100/70"
              >
                <div className="w-8 h-8 rounded-lg bg-base-content/5 flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-base-content/90 truncate">
                    {item.name}
                  </p>
                  <p className="text-[11px] text-base-content/55 truncate">
                    {item.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* BackEnd Card */}
        <GlassCard accent="secondary" className="flex-1 p-5 sm:p-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-3">
              <div className="bg-secondary/10 w-9 h-9 rounded-xl flex items-center justify-center border border-secondary/20">
                <RiDatabase2Fill size={17} className="text-secondary" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-base-content leading-none">
                  Back<span className="text-secondary">End</span>
                </h3>
                <span className="text-[11px] text-base-content/50">
                  Server & Data Layer
                </span>
              </div>
            </div>
            <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-secondary/10 text-secondary border border-secondary/20">
              API & DB
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {backendItems.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 p-3 rounded-xl bg-base-100/40 border border-base-content/5 transition-all duration-200 hover:border-secondary/30 hover:bg-base-100/70"
              >
                <div className="w-8 h-8 rounded-lg bg-base-content/5 flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-base-content/90 truncate">
                    {item.name}
                  </p>
                  <p className="text-[11px] text-base-content/55 truncate">
                    {item.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </section>
  );
};

export default TechnicalSkill;
