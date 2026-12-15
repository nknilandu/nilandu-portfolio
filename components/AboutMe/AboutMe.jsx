import React from "react";
import avater from "../../src/assets/aboutMe.webp";

const AboutMe = () => {
  return (
    <div data-aos="fade-up" data-aos-delay="200">
      <div className="flex flex-col-reverse md:flex-row justify-center items-center gap-10 mt-10">
        <div className="flex-1 flex justify-center max-w-[420px] h-fit">
          <img
            src={avater}
            alt="Nilandu Kumar Das Vapon"
            className="object-cover w-full"
          />
        </div>

        {/* ======= */}
        <div className="flex-1 space-y-3 max-w-xl">
          {/* Heading (SEO friendly h2) */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-base-content">
            About{" "}
            <span className="bg-gradient-to-r from-emerald-400 to-secondary bg-clip-text text-transparent">
              Me
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-sm sm:text-base font-semibold text-base-content/85">
            Full-Stack MERN Developer{" "}
            <span className="text-primary mx-1">•</span> Final-Year CSE
            Undergraduate <span className="text-secondary mx-1">•</span>{" "}
            Aspiring Software Engineer
          </p>

          {/* Readable Paragraphs (Scannable & Highlighted) */}

          <div className="space-y-3 text-sm sm:text-base text-base-content/70 leading-relaxed">
            <p>
              I am a final-year Computer Science and Engineering student at{" "}
              <span className="text-base-content font-medium">
                Green University of Bangladesh
              </span>
              , passionate about software engineering and problem-solving. I
              focus on building full-stack web applications using{" "}
              <span className="text-primary font-medium">
                JavaScript, React, Node.js, Express.js, and MongoDB
              </span>
              .
            </p>

            <p>
              I enjoy developing practical solutions, working with APIs,
              databases, authentication, and backend functionality. I am seeking
              a{" "}
              <span className="text-secondary font-medium">
                software engineering internship or entry-level opportunity
              </span>{" "}
              to contribute to real-world projects and grow as a software
              engineer.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
