import { useState } from "react";
import { Check, MessageSquare } from "lucide-react";
import toast from "react-hot-toast";
import { FaFacebookF, FaGithub, FaLinkedinIn } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io";
import { IoCall, IoMailOpen } from "react-icons/io5";
import { LuArrowUpRight, LuCopy } from "react-icons/lu";
import GlassCard from "../ui/GlassCard";

const contacts = [
  {
    title: "Email Address",
    display: "nknilandu@gmail.com",
    value: "nknilandu@gmail.com",
    icon: IoMailOpen,
    color: "primary",
  },
  {
    title: "Phone Number",
    display: "+880 1986-964626",
    value: "+8801986964626",
    icon: IoCall,
    color: "secondary",
  },
  {
    title: "WhatsApp",
    display: "+880 1986-964626",
    value: "+8801986964626",
    link: "https://wa.me/8801986964626",
    icon: IoLogoWhatsapp,
    color: "primary",
  },
  {
    title: "LinkedIn",
    display: "linkedin.com/in/nilandu",
    value: "https://www.linkedin.com/in/nilandu/",
    link: "https://www.linkedin.com/in/nilandu/",
    icon: FaLinkedinIn,
    color: "secondary",
  },
  {
    title: "GitHub",
    display: "github.com/nknilandu",
    value: "https://github.com/nknilandu",
    link: "https://github.com/nknilandu",
    icon: FaGithub,
    color: "primary",
  },
  {
    title: "Facebook",
    display: "facebook.com/nknilandu",
    value: "https://www.facebook.com/nknilandu",
    link: "https://www.facebook.com/nknilandu",
    icon: FaFacebookF,
    color: "secondary",
  },
];

const ContactInfo = () => {
  const [copiedIndex, setCopiedIndex] = useState(null);

  const handleLink = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopy = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    toast.success(`${text} copied to clipboard!`);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <section
      id="contact"
      data-aos="fade-up"
      data-aos-delay="100"
      className="relative my-20 px-4 sm:px-6 overflow-hidden pb-10"
    >
      {/* Subtle Ambient Background Glow */}
      <div className="hidden md:block absolute w-[320px] h-[320px] bg-gradient-to-br from-emerald-500/10 to-purple-500/10 blur-3xl rounded-full -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      {/* Section Header */}
      <div className="text-center space-y-2 mb-12">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-base-content">
          Get In{" "}
          <span className="bg-gradient-to-r from-emerald-400 to-secondary bg-clip-text text-transparent">
            Touch
          </span>
        </h2>

        <p className="text-sm sm:text-base text-base-content/55 max-w-md mx-auto">
          Feel free to reach out for collaborations, opportunities, or just a
          friendly hello.
        </p>
      </div>

      {/* Contact Cards Grid */}
      <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
        {contacts.map((contact, index) => {
          const isSecondary = contact.color === "secondary";
          const isCopied = copiedIndex === index;
          const IconComponent = contact.icon;

          return (
            <GlassCard
              key={index}
              accent={contact.color}
              hoverUp={true}
              className={`group relative flex flex-col justify-between p-5 border-l-4 ${
                isSecondary ? "border-l-secondary" : "border-l-primary"
              }`}
            >
              {/* Top Row: Icon & Action Button */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-transform duration-300 group-hover:scale-105 ${
                    isSecondary
                      ? "bg-secondary/10 border-secondary/25 text-secondary"
                      : "bg-primary/10 border-primary/25 text-primary"
                  }`}
                >
                  <IconComponent size={17} />
                </div>

                {/* Action Button (Visit or Copy) */}
                <div className="flex items-center gap-1.5">
                  {contact.link ? (
                    <button
                      onClick={() => handleLink(contact.link)}
                      className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full border transition-all duration-200 cursor-pointer 
                        bg-base-content/5 text-base-content/80 border-base-content/15 hover:bg-base-content/15 hover:text-base-content
              "
                    >
                      <span>Visit</span>
                      <LuArrowUpRight size={13} />
                    </button>
                  ) : (
                    <button
                      onClick={() => handleCopy(contact.value, index)}
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-all duration-200 cursor-pointer ${
                        isCopied
                          ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/40"
                          : "bg-base-content/5 text-base-content/80 border-base-content/15 hover:bg-base-content/15 hover:text-base-content"
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check size={13} />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <LuCopy size={12} />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>

              {/* Bottom Row: Title & Contact Value */}
              <div>
                <h3 className="text-base font-bold text-base-content">
                  {contact.title}
                </h3>
                <p
                  onClick={() =>
                    contact.link
                      ? handleLink(contact.link)
                      : handleCopy(contact.value, index)
                  }
                  className="mt-1 text-sm text-base-content/65 truncate cursor-pointer hover:text-base-content transition-colors"
                  title={contact.value}
                >
                  {contact.display}
                </p>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </section>
  );
};

export default ContactInfo;
