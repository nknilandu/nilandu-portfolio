import { Send } from "lucide-react";
import avater from "../../src/assets/avaterImg.webp";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa6";
import { LuDownload } from "react-icons/lu";
import { TypeAnimation } from "react-type-animation";
import GlassCircle from "../ui/GlassCircle";
import GlassButton from "../ui/GlassButton";

const Banner = () => {
  return (
    <div data-aos="fade-in" data-aos-delay="180" className="relative">
      {/* Grid Background */}
      <div
        className="absolute inset-y-0 inset-x-4 max-w-5xl mx-auto -z-20 pointer-events-none opacity-45"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(16, 185, 129, 0.16) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(16, 185, 129, 0.16) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
          maskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.01) 0%, black 25%, black 70%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, rgba(0,0,0,0.05) 0%, black 25%, black 70%, transparent 100%)",
        }}
      ></div>

      {/* Background Blob */}
      <div
        className="hidden md:block md:absolute w-[300px] h-[300px] bg-gradient-to-br from-emerald-500/30 to-purple-500/30 blur-3xl
                      rounded-full -z-10 top-35 left-1/2 -translate-x-1/2"
      ></div>

      {/* Main content */}
      <div className="flex flex-col-reverse lg:flex-row justify-between items-center">
        {/* Left Column: Socials using GlassCircle */}
        <div className="h-full lg:mt-10 flex flex-row lg:flex-col gap-6 mb-10 lg:mb-0 lg:mx-0 mx-auto lg:pl-20 lg:pr-8">
          {/* LinkedIn */}
          <GlassCircle
            href="https://www.linkedin.com/in/nilandu"
            hoverColor="#0A66C2"
            hoverUp={false}
          >
            <FaLinkedinIn
              size={18}
              className="text-base-content transition-colors duration-300 group-hover:text-blue-600"
            />
          </GlassCircle>

          {/* GitHub */}
          <GlassCircle href="https://github.com/nknilandu" hoverUp={false}>
            <FaGithub
              size={18}
              className="text-base-content transition-colors duration-300 group-hover:text-secondary"
            />
          </GlassCircle>

          {/* Facebook */}
          <GlassCircle
            href="https://www.facebook.com/nknilandu"
            hoverColor="#1877F2"
            hoverUp={false}
          >
            <FaFacebookF
              size={18}
              className="text-base-content transition-colors duration-300 group-hover:text-blue-600"
            />
          </GlassCircle>
        </div>

        {/* Right Column: Text + Profile */}
        <div className="w-full flex flex-col md:flex-row items-center pt-10 pb-5 md:pb-5 md:pl-5">
          {/* Text Section */}
          <div className="w-full md:w-5/9 flex flex-col gap-6 justify-center items-center text-center md:items-start md:text-start mb-10 md:mb-0 md:mr-4">
            {/* Badge */}
            <div className="badge badge-xs bg-primary/5 backdrop-blur-md text-primary border border-primary/50 rounded-full px-5 py-3.5 font-bold">
              <div className="inline-grid *:[grid-area:1/1]">
                <div className="status status-primary animate-ping"></div>
                <div className="status status-primary"></div>
              </div>
              Open for New Projects
            </div>

            {/* Title */}
            <h1 className="text-xl sm:text-2xl md:text-[26px] lg:text-[32px] xl:text-4xl font-bold text-base-content">
              <span className="font-medium">Hey! I'm </span>
              <span className="text-secondary text-4xl md:text-5xl lg:text-6xl">
                Nilandu
              </span>
              <br />
              <span className="whitespace-nowrap bg-gradient-to-r from-emerald-500 to-base-content bg-clip-text text-transparent">
                <TypeAnimation
                  preRenderFirstString={true}
                  sequence={[
                    500,
                    "Aspiring Software Engineer",
                    2000,
                    "Full-Stack MERN Developer",
                    2000,
                    "SaaS Product Builder",
                    2000,
                  ]}
                  speed={45}
                  repeat={Infinity}
                />
              </span>
            </h1>

            {/* Description */}
            <p className="text-md text-base-content/70 w-full md:max-w-lg leading-relaxed">
              I'm a CSE undergraduate at Green University of Bangladesh,
              passionate about software engineering and building practical web
              applications with the MERN stack. I enjoy solving problems and
              creating reliable, user-focused solutions.
            </p>

            {/* Buttons using GlassButton */}
            <div className="flex flex-col md:flex-row gap-3 md:mb-5">
              <GlassButton
                href="https://mail.google.com/mail/?view=cm&fs=1&to=nknilandu@gmail.com&su=Hello+Nilandu+-+Quick+Introduction&body=Hello+Nilandu,%0A%0AI+hope+this+message+finds+you+well.%0A%0AI+came+across+your+profile+and+wanted+to+reach+out+to+introduce+myself.%0AI+would+be+happy+to+connect+and+learn+more+about+your+work.%0A%0ALooking+forward+to+hearing+from+you.%0A%0ABest+regards,%0A[Your+Name]"
                accent="primary"
              >
                Say Hi
                <Send size={15} />
              </GlassButton>

              <GlassButton
                href="/Nilandu_Kumar_Das_Vapon_Resume.pdf"
                download="Nilandu_Kumar_Das_Vapon_Resume.pdf"
                accent="secondary"
              >
                Download CV
                <LuDownload size={15} />
              </GlassButton>
            </div>
          </div>

          {/* Profile Image Section */}
          <div className="w-full md:w-2/5 flex justify-center px-4 sm:px-6 md:px-6 my-10">
            <div className="relative flex justify-center items-center w-full max-w-[270px] sm:max-w-[320px] aspect-square">
              {/* Ambient Glow Blob */}
              <div className="absolute -inset-6 -z-10 rounded-[42%_58%_70%_30%/45%_45%_55%_55%] bg-gradient-to-tr from-emerald-500/35 via-teal-400/20 to-purple-600/35 blur-2xl animate-[spin_18s_linear_infinite] pointer-events-none" />

              {/* Secondary Rotating Glass Blob Layer */}
              <div className="absolute -inset-3 -z-10 rounded-[63%_37%_41%_59%/55%_63%_37%_45%] border border-primary/35 bg-gradient-to-bl from-purple-500/15 to-emerald-500/15 animate-[spin_25s_linear_infinite_reverse] pointer-events-none" />

              {/* Primary Rotating Accent Blob Outline */}
              <div className="absolute -inset-1.5 -z-10 rounded-[38%_62%_63%_37%/41%_44%_56%_59%] border border-secondary/40 animate-[spin_16s_linear_infinite] pointer-events-none" />

              {/* STATIC & SHARP Avatar Frame */}
              <div className="relative z-20 w-full h-full rounded-[38%_62%_63%_37%/41%_44%_56%_59%] p-1.5 bg-gradient-to-br from-emerald-400/70 via-base-content/10 to-purple-500/70 shadow-[0_0_35px_rgba(16,185,129,0.35)]">
                <div className="w-full h-full overflow-hidden rounded-[36%_64%_65%_35%/39%_42%_58%_61%] bg-base-300">
                  <img
                    src={avater}
                    alt="Nilandu Kumar Das Vapon"
                    className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
              </div>

              {/* Floating Glassmorphism Stat Badges */}
              {/* Top Right Badge */}
              <div className="absolute -top-2 -right-3 sm:-right-6 z-30 flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-base-100/55 backdrop-blur-xl border border-primary/30 shadow-[0_8px_25px_rgba(0,0,0,0.2)] transition-transform duration-300 hover:-translate-y-1">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <div className="flex flex-col leading-tight">
                  <span className="text-sm sm:text-base font-extrabold text-base-content">
                    1.5+
                  </span>
                  <span className="text-[11px] font-medium text-base-content/70">
                    Years Exp.
                  </span>
                </div>
              </div>

              {/* Middle Left Badge */}
              <div className="absolute bottom-14 -left-4 sm:-left-10 z-30 flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-base-100/55 backdrop-blur-xl border border-secondary/30 shadow-[0_8px_25px_rgba(0,0,0,0.2)] transition-transform duration-300 hover:-translate-y-1">
                <span className="flex h-2.5 w-2.5 rounded-full bg-purple-400 shadow-[0_0_8px_#a855f7]"></span>
                <div className="flex flex-col leading-tight">
                  <span className="text-sm sm:text-base font-extrabold text-base-content">
                    11+
                  </span>
                  <span className="text-[11px] font-medium text-base-content/70">
                    Projects
                  </span>
                </div>
              </div>

              {/* Bottom Right Badge */}
              <div className="absolute -bottom-3 right-0 sm:right-2 z-30 flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-base-100/55 backdrop-blur-xl border border-primary/30 shadow-[0_8px_25px_rgba(0,0,0,0.2)] transition-transform duration-300 hover:-translate-y-1">
                <span className="flex h-2.5 w-2.5 rounded-full bg-teal-400 shadow-[0_0_8px_#2dd4bf]"></span>
                <div className="flex flex-col leading-tight">
                  <span className="text-sm sm:text-base font-extrabold text-base-content">
                    18+
                  </span>
                  <span className="text-[11px] font-medium text-base-content/70">
                    Tech Stack
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
