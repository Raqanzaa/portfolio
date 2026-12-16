import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import profileMain from "../assets/profile.png";
import ProfileCard from "./animation/ProfileCard.jsx";

const highlights = [
  {
    title: "Modern Frontend Engineering",
    desc: "Building responsive, accessible, and interactive user interfaces with React, Tailwind CSS, and modern JavaScript.",
  },
  {
    title: "Backend & API Architecture",
    desc: "Designing structured server-side logic, relational databases (PostgreSQL/MySQL), and third-party REST API integrations.",
  },
  {
    title: "Enterprise Systems (SIMRS)",
    desc: "Hands-on experience developing Electronic Medical Records (ERM), BSrE digital signatures, and dynamic reporting.",
  },
  {
    title: "AI-Augmented Workflow",
    desc: "Combining solid programming fundamentals with AI-assisted workflows to ship clean, maintainable code faster.",
  },
];

const AboutSection = () => {
  useEffect(() => {
    AOS.init({
      duration: 750,
      easing: "ease-out-cubic",
      once: true,
    });
  }, []);

  const scrollToContact = () => {
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      window.scrollTo({
        top: contactEl.offsetTop - 64,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="about" className="py-20 md:py-28 px-2 sm:px-6 md:px-9">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14" data-aos="fade-down">
          <span className="font-mono-code text-xs uppercase tracking-widest text-teal-400">
            Get to know me
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
            About <span className="text-teal-400">Me</span>
          </h2>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div
            className="w-full lg:w-5/12 flex justify-center"
            data-aos="zoom-in"
            data-aos-delay="150"
          >
            <ProfileCard
              name="Ahmad Rozaq"
              title="Full-Stack Web Developer"
              handle="Raqanzaa"
              status="Available"
              contactText="Contact Me"
              avatarUrl={profileMain}
              showUserInfo={true}
              enableTilt={true}
              onContactClick={scrollToContact}
            />
          </div>

          <div className="flex-1 space-y-6" data-aos="fade-left" data-aos-delay="200">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                Full-Stack Web Developer
              </h3>
              <p className="text-slate-300 leading-relaxed">
                I build modern, production-ready web applications—from responsive React and Laravel
                interfaces to enterprise backend systems such as{" "}
                <span className="text-teal-300 font-medium">
                  SIMRS at PT Indo Techno Medic
                </span>
                . My focus is writing clean, structured code that solves real-world problems
                without sacrificing maintainability.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="p-4 rounded-2xl bg-slate-900/60 backdrop-blur-md border border-white/10 hover:border-teal-400/35 transition-colors"
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="h-2 w-2 rounded-full bg-teal-400" />
                    <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
