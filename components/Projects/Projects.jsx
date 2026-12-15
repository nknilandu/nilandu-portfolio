import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, FolderGit2 } from "lucide-react";
import { FaRocket } from "react-icons/fa";
import { MdInfo } from "react-icons/md";
import GlassButton from "../ui/GlassButton";
import GlassCard from "../ui/GlassCard";

const ProjectCard = ({ project, accent = "base-content", hoverColor }) => {
  const isSecondary = accent === "secondary";

  return (
    <GlassCard
      accent={accent}
      hoverColor={hoverColor}
      hoverUp={true}
      className="flex flex-col justify-between overflow-hidden group h-full"
    >
      <div>
        {/* Image */}
        <div className="h-56 overflow-hidden border-b border-base-content/10">
          <img
            src={project.img}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-top object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* Content */}
        <div className="p-5 pb-2">
          <h3
            className={`text-xl font-bold text-base-content transition-colors ${
              isSecondary
                ? "group-hover:text-secondary"
                : "group-hover:text-primary"
            }`}
          >
            {project.title}
          </h3>
          <p className="text-sm text-base-content/60 mt-2 line-clamp-3 leading-relaxed">
            {project.description}
          </p>

          {/* Tech Tags */}
          <div className="flex flex-wrap mt-4 gap-1.5">
            {project.tech.map((tech, idx) => (
              <span
                key={idx}
                className="bg-base-content/5 border border-base-content/10 px-2.5 py-1 rounded-md text-xs font-medium text-base-content/80"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 p-5 pt-4">
        <GlassButton
          to={`/projects/${project.id}`}
          accent="primary"
          className="w-full"
        >
          Details <MdInfo size={16} />
        </GlassButton>

        <GlassButton href={project.live} accent="secondary" className="w-full">
          Live Demo <FaRocket size={14} />
        </GlassButton>
      </div>
    </GlassCard>
  );
};

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);

  useEffect(() => {
    fetch("./projects.json")
      .then((res) => res.json())
      .then((data) => {
        setProjects(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load projects:", err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const updateVisibleCards = () => {
      if (window.innerWidth >= 1024) {
        setVisibleCards(3);
      } else if (window.innerWidth >= 768) {
        setVisibleCards(2);
      } else {
        setVisibleCards(1);
      }
    };

    updateVisibleCards();
    window.addEventListener("resize", updateVisibleCards);
    return () => window.removeEventListener("resize", updateVisibleCards);
  }, []);

  const totalSteps = Math.max(1, projects.length - visibleCards + 1);

  useEffect(() => {
    if (activeIndex >= totalSteps) {
      setActiveIndex(Math.max(0, totalSteps - 1));
    }
  }, [totalSteps, activeIndex]);

  const goToSlide = (index) => {
    const clampedIndex = Math.max(0, Math.min(index, totalSteps - 1));
    setActiveIndex(clampedIndex);
  };

  const gapPx = 20;
  const translateValue = `calc(-${activeIndex} * ((100% + ${gapPx}px) / ${visibleCards}))`;

  return (
    <section
      id="projects"
      data-aos="fade-up"
      data-aos-delay="100"
      className="relative my-20 px-4 sm:px-6 overflow-hidden"
    >
      {/* Subtle Background Ambient Glow */}
      <div className="hidden md:block absolute w-[350px] h-[350px] bg-gradient-to-br from-emerald-500/10 to-purple-500/10 blur-3xl rounded-full -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      {/* Header */}
      <div className="text-center space-y-2 mb-12">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-base-content">
          Project{" "}
          <span className="bg-gradient-to-r from-emerald-400 to-secondary bg-clip-text text-transparent">
            Overview
          </span>
        </h2>

        <p className="text-sm sm:text-base text-base-content/55">
          Explore my recent full-stack & frontend builds
        </p>
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex justify-center items-center h-[50vh]">
          <div className="w-12 h-12 rounded-full border-4 border-secondary/30 border-t-secondary animate-spin"></div>
        </div>
      ) : !projects || projects.length === 0 ? (
        <div className="h-[40vh] flex items-center justify-center font-semibold text-base-content/50">
          No projects found.
        </div>
      ) : (
        <div className="max-w-6xl mx-auto">
          <div className="overflow-hidden py-6 px-3 -my-6 -mx-3">
            <div
              style={{ transform: `translateX(${translateValue})` }}
              className="flex gap-5 transition-transform duration-500 ease-out"
            >
              {projects.map((project, idx) => (
                <div
                  key={project.id || idx}
                  className="shrink-0 w-full md:w-[calc((100%-20px)/2)] lg:w-[calc((100%-40px)/3)]"
                >
                  <ProjectCard
                    project={project}
                    accent={idx % 2 === 1 ? "secondary" : "primary"}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Accurate Center Arrow & Smooth Dot Pagination */}
          {totalSteps > 1 && (
            <div className="flex items-center justify-center gap-4 my-8">
              {/* Left Arrow */}
              <button
                onClick={() => goToSlide(activeIndex - 1)}
                disabled={activeIndex === 0}
                aria-label="Previous project"
                className="w-11 h-11 rounded-full flex items-center justify-center
                           bg-base-content/5 backdrop-blur-lg border border-base-content/10
                           text-base-content transition-all duration-300 cursor-pointer
                           hover:border-primary/60 hover:bg-primary/10 hover:text-primary
                           hover:shadow-[0_0_12px_rgba(16,185,129,0.25)] active:scale-95
                           disabled:opacity-35 disabled:pointer-events-none"
              >
                <ChevronLeft size={20} />
              </button>

              {/* Smooth Transition Dots */}
              <div className="flex items-center gap-2">
                {Array.from({ length: totalSteps }).map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => goToSlide(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-500 ease-out cursor-pointer ${
                      activeIndex === idx
                        ? "w-7 bg-gradient-to-r from-primary to-secondary shadow-[0_0_8px_rgba(16,185,129,0.35)]"
                        : "w-2 bg-base-content/20 hover:bg-base-content/40"
                    }`}
                  />
                ))}
              </div>

              {/* Right Arrow */}
              <button
                onClick={() => goToSlide(activeIndex + 1)}
                disabled={activeIndex >= totalSteps - 1}
                aria-label="Next project"
                className="w-11 h-11 rounded-full flex items-center justify-center
                           bg-base-content/5 backdrop-blur-lg border border-base-content/10
                           text-base-content transition-all duration-300 cursor-pointer
                           hover:border-secondary/60 hover:bg-secondary/10 hover:text-secondary
                           hover:shadow-[0_0_12px_rgba(168,85,247,0.25)] active:scale-95
                           disabled:opacity-35 disabled:pointer-events-none"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default Projects;
