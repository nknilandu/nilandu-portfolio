import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Bot,
  CheckCircle2,
  CreditCard,
  FileText,
  FolderGit2,
  Layers,
  Lightbulb,
  ShieldAlert,
  Sparkles,
} from "lucide-react";
import {
  FaCss3Alt,
  FaGithub,
  FaHtml5,
  FaJs,
  FaNodeJs,
  FaReact,
  FaRocket,
} from "react-icons/fa";
import {
  SiDaisyui,
  SiExpress,
  SiFirebase,
  SiMongodb,
  SiNetlify,
  SiNextdotjs,
  SiReactrouter,
  SiStripe,
  SiTailwindcss,
  SiVercel,
} from "react-icons/si";
import { TbChartBar } from "react-icons/tb";
import { useNavigate, useParams } from "react-router";
import GlassButton from "../../components/ui/GlassButton";

const getTechBadgeConfig = (techName) => {
  const key = techName.toLowerCase();

  if (key.includes("react router"))
    return { icon: <SiReactrouter size={13} />, color: "#CA4245" };
  if (key.includes("react"))
    return { icon: <FaReact size={13} />, color: "#61DAFB" };
  if (key.includes("next"))
    return { icon: <SiNextdotjs size={13} />, color: "currentColor" };
  if (key.includes("tailwind"))
    return { icon: <SiTailwindcss size={13} />, color: "#38B2AC" };
  if (key.includes("daisy"))
    return { icon: <SiDaisyui size={13} />, color: "#A855F7" };
  if (key.includes("node"))
    return { icon: <FaNodeJs size={13} />, color: "#339933" };
  if (key.includes("express"))
    return { icon: <SiExpress size={13} />, color: "currentColor" };
  if (key.includes("mongo"))
    return { icon: <SiMongodb size={13} />, color: "#47A248" };
  if (key.includes("firebase"))
    return { icon: <SiFirebase size={13} />, color: "#FFCA28" };
  if (key.includes("stripe"))
    return { icon: <SiStripe size={13} />, color: "#635BFF" };
  if (key.includes("openrouter") || key.includes("ai"))
    return { icon: <Bot size={13} />, color: "#10B981" };
  if (key.includes("netlify"))
    return { icon: <SiNetlify size={13} />, color: "#00C7B7" };
  if (key.includes("vercel"))
    return { icon: <SiVercel size={13} />, color: "currentColor" };
  if (key.includes("recharts"))
    return { icon: <TbChartBar size={13} />, color: "#22C55E" };
  if (key.includes("javascript") || key === "js")
    return { icon: <FaJs size={13} />, color: "#F7DF1E" };
  if (key.includes("html"))
    return { icon: <FaHtml5 size={13} />, color: "#E34F26" };
  if (key.includes("css"))
    return { icon: <FaCss3Alt size={13} />, color: "#1572B6" };
  if (key.includes("sweetalert"))
    return { icon: <Sparkles size={13} />, color: "#F59E0B" };

  return { icon: <CreditCard size={13} />, color: "#10B981" };
};

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetch("/projects.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.find((p) => p.id === id);
        setProject(found);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load project:", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[80vh]">
        <div className="w-12 h-12 rounded-full border-4 border-secondary/30 border-t-secondary animate-spin" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-[75vh] flex flex-col items-center justify-center gap-4 text-center px-4">
        <p className="text-lg font-semibold text-base-content/60">
          Project not found.
        </p>
        <GlassButton onClick={() => navigate("/")} accent="primary">
          Return Home
        </GlassButton>
      </div>
    );
  }

  return (
    <section className="relative max-w-6xl mx-auto py-8 sm:py-12 px-4 sm:px-6 overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div className="hidden md:block absolute w-[400px] h-[400px] bg-gradient-to-tr from-emerald-500/10 to-purple-500/10 blur-3xl rounded-full -z-10 top-16 left-1/3 -translate-x-1/2 pointer-events-none" />

      {/* 1. TOP: Clean Back Button */}
      <div className="mb-8">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-base-content/75 hover:text-primary transition-colors duration-200 cursor-pointer group"
        >
          <ArrowLeft
            size={18}
            className="transition-transform duration-200 group-hover:-translate-x-1"
          />
          <span>Back to Projects</span>
        </button>
      </div>

      {/* 2. HERO SECTION: Smaller Console (5 cols) + Title, Badge, Justified Overview & Actions (7 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pb-10 border-b border-base-content/10">
        {/* Left Side (5 cols): Compact Browser Console with Light Shadow */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl overflow-hidden border border-base-content/5 bg-base-content/5 backdrop-blur-xl shadow-lg shadow-base-content/5">
            {/* Console Header Bar */}
            <div className="flex items-center justify-between px-3.5 py-2 border-b border-base-content/10 bg-base-300/40">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
              </div>
              <span className="text-[10px] font-mono text-base-content/45 truncate max-w-[160px] sm:max-w-[200px]">
                {project.live}
              </span>
              <div className="w-6" />
            </div>

            {/* Screenshot */}
            <div className="aspect-[16/10] w-full overflow-hidden bg-base-300/20">
              <img
                src={project.img}
                alt={project.title}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>

        {/* Right Side (7 cols): Single base-content Badge, Compact Title, Justified Description & Buttons */}
        <div className="lg:col-span-7 space-y-4">
          {/* 1 Base-Content Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-base-content/5 border border-base-content/15 text-base-content/80 text-xs font-semibold">
            <FolderGit2 size={13} />
            <span>{project.category || "Featured Project"}</span>
          </div>

          {/* Smaller Title */}
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-base-content tracking-tight leading-snug">
            {project.title}
          </h1>

          {/* Justified Description */}
          <p className="text-sm sm:text-base text-base-content/70 leading-relaxed text-justify">
            {project.description}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <GlassButton href={project.live} accent="primary" className="px-6">
              Live Demo <FaRocket size={14} />
            </GlassButton>

            <GlassButton
              href={project.github}
              accent="secondary"
              className="px-6"
            >
              GitHub <FaGithub size={16} />
            </GlassButton>
          </div>
        </div>
      </div>

      {/* 3. TECHNOLOGY USED */}
      <div className="py-8 border-b border-base-content/10 space-y-3.5">
        <h2 className="text-lg font-bold text-base-content flex items-center gap-2.5">
          <Layers size={19} className="text-primary shrink-0" />
          <span>Technology Used</span>
        </h2>

        <div className="flex flex-wrap gap-2 pl-1">
          {project.tech.map((tech, idx) => {
            const { icon, color } = getTechBadgeConfig(tech);
            return (
              <div
                key={idx}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium
                           bg-base-content/5 border border-base-content/10 text-base-content/85
                           transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40"
              >
                <span style={{ color }} className="flex items-center">
                  {icon}
                </span>
                <span>{tech}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. ABOUT THE PROJECT (Clean Single Divider) */}
      <div className="py-8 border-b border-base-content/10 space-y-4">
        <h2 className="text-lg font-bold text-base-content flex items-center gap-2.5">
          <FileText size={19} className="text-secondary shrink-0" />
          <span>About the Project</span>
        </h2>

        <div className="space-y-3.5 text-sm sm:text-base text-base-content/75 leading-relaxed text-justify pl-1">
          {Array.isArray(project.longDescription) ? (
            project.longDescription.map((para, idx) => <p key={idx}>{para}</p>)
          ) : (
            <p>{project.longDescription || project.description}</p>
          )}
        </div>
      </div>

      {/* 5. KEY FEATURES (Clean Single Divider) */}
      {project.keyFeatures && project.keyFeatures.length > 0 && (
        <div className="py-8 border-b border-base-content/10 space-y-4">
          <h3 className="text-lg font-bold text-base-content flex items-center gap-2.5">
            <CheckCircle2 size={19} className="text-primary shrink-0" />
            <span>Key Features</span>
          </h3>

          <ul className="space-y-2.5 pl-1">
            {project.keyFeatures.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm sm:text-base text-base-content/75 leading-relaxed text-justify"
              >
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 6. CHALLENGES FACED & FUTURE IMPROVEMENTS */}
      <div className="pt-8 grid grid-cols-1 md:grid-cols-2 gap-15">
        {/* Challenges Faced */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-base-content flex items-center gap-2.5">
            <ShieldAlert size={19} className="text-secondary shrink-0" />
            <span>Challenges Faced</span>
          </h3>

          <ul className="space-y-2.5 pl-1">
            {project.challengeFaced?.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm sm:text-base text-base-content/75 leading-relaxed text-justify"
              >
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-secondary shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Future Improvements */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-base-content flex items-center gap-2.5">
            <Lightbulb size={19} className="text-primary shrink-0" />
            <span>Future Improvements</span>
          </h3>

          <ul className="space-y-2.5 pl-1">
            {project.futureImprovement?.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm sm:text-base text-base-content/75 leading-relaxed text-justify"
              >
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ProjectDetails;
