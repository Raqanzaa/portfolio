import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import profileMain from "../assets/pro-profile.jpg";
import TrueFocusText from "./animation/TrueFocusText.jsx";

const HomeSection = () => {
  useEffect(() => {
    AOS.init({
      duration: 750,
      easing: "ease-out-cubic",
      once: true,
    });
  }, []);

  return (
    <section
      id="home"
      className="md:min-h-screen flex flex-col-reverse md:flex-row items-center justify-center md:justify-between gap-7 sm:gap-9 md:gap-10 px-2 sm:px-6 md:px-9 pt-24 pb-12 md:py-24 text-slate-100"
    >
      <div className="max-w-2xl lg:max-w-3xl flex flex-col items-center md:items-start text-center md:text-left">
        {/* Status Pill */}
        <div
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-400/10 border border-teal-400/25 text-teal-300 text-xs sm:text-sm font-medium mb-4 sm:mb-5"
          data-aos="fade-down"
          data-aos-delay="50"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-400"></span>
          </span>
          Full-Stack Web Developer
        </div>

        <h1
          className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-3 sm:mb-4 leading-tight"
          data-aos="fade-right"
          data-aos-delay="100"
        >
          <span className="text-white">Ahmad Rozaq </span>
          <span className="bg-gradient-to-r from-teal-300 via-cyan-300 to-teal-400 bg-clip-text text-transparent">
            Ubaidillah
          </span>
        </h1>

        <div className="mb-5 sm:mb-6 flex justify-center md:justify-start" data-aos="fade-right" data-aos-delay="200">
          <TrueFocusText
            sentence="Full-Stack Web Developer"
            manualMode={false}
            blurAmount={3}
            borderColor="#2dd4bf"
            glowColor="rgba(45, 212, 191, 0.55)"
            animationDuration={0.5}
            pauseBetweenAnimations={1.4}
          />
        </div>

        <p
          className="text-sm sm:text-lg text-slate-300 leading-relaxed mb-6 sm:mb-8 max-w-2xl"
          data-aos="fade-right"
          data-aos-delay="300"
        >
          A passionate full-stack web developer specializing in building responsive, scalable web
          applications and enterprise systems—including experience developing{" "}
          <span className="text-slate-100 font-medium">Hospital Information Systems (SIMRS)</span>{" "}
          modules—while leveraging AI-assisted workflows for faster, high-quality delivery.
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-wrap items-center justify-center md:justify-start mb-6 sm:mb-8 gap-3 sm:gap-4"
          data-aos="fade-up"
          data-aos-delay="350"
        >
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-400 hover:to-cyan-400 text-slate-950 font-semibold shadow-lg shadow-teal-500/20 hover:shadow-teal-400/30 transition-all duration-300 text-sm sm:text-base"
          >
            Let&apos;s Collaborate
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href={`${import.meta.env.BASE_URL}cv.html`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 hover:border-teal-400/40 text-slate-100 font-semibold backdrop-blur-sm transition-all duration-300 text-sm sm:text-base"
          >
            <svg className="w-4 h-4 text-teal-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download CV
          </a>
        </div>

        {/* Social Links */}
        <div
          className="flex items-center justify-center md:justify-start gap-3"
          data-aos="fade-up"
          data-aos-delay="450"
        >
          <span className="text-xs uppercase tracking-wider text-slate-500 font-semibold mr-1">
            Connect
          </span>
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-teal-300 hover:border-teal-400/40 hover:bg-teal-400/10 hover:-translate-y-0.5 transition-all duration-300"
              aria-label={link.label}
            >
              {link.icon}
            </a>
          ))}
        </div>
      </div>

      {/* Hero Visual */}
      <div
        className="relative w-44 h-44 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-96 lg:h-96 flex-shrink-0"
        data-aos="zoom-in"
        data-aos-delay="250"
      >
        <div className="absolute -inset-3 rounded-full bg-gradient-to-tr from-teal-500/30 via-cyan-400/20 to-indigo-500/30 blur-2xl animate-pulse" />
        <div className="relative w-full h-full rounded-full p-1 bg-gradient-to-tr from-teal-400/70 via-cyan-300/40 to-white/20 shadow-2xl">
          <div className="w-full h-full rounded-full bg-slate-900 overflow-hidden">
            <img
              src={profileMain}
              alt="Ahmad Rozaq Ubaidillah"
              className="w-full h-full object-cover object-[50%_28%] hover:scale-105 transition-transform duration-500"
            />
          </div>
        </div>

        {/* Floating Experience Pill */}
        <div className="hidden sm:flex items-center gap-2.5 absolute -bottom-2 -left-4 px-4 py-2.5 rounded-2xl bg-slate-900/90 backdrop-blur-md border border-white/15 shadow-xl">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-400/15 text-teal-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </span>
          <div>
            <p className="text-xs font-semibold text-white">Full-Stack Developer</p>
            <p className="text-[11px] text-slate-400">Web &amp; Enterprise Systems</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const socialLinks = [
  {
    url: "https://github.com/Raqanzaa",
    label: "GitHub",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fillRule="evenodd"
          d="M12.006 2a9.847 9.847 0 0 0-6.484 2.44 10.32 10.32 0 0 0-3.393 6.17 10.48 10.48 0 0 0 1.317 6.955 10.045 10.045 0 0 0 5.4 4.418c.504.095.683-.223.683-.494 0-.245-.01-1.052-.014-1.908-2.78.62-3.366-1.21-3.366-1.21a2.711 2.711 0 0 0-1.11-1.5c-.907-.637.07-.621.07-.621.317.044.62.163.885.346.266.183.487.426.647.71.135.253.318.476.538.655a2.079 2.079 0 0 0 2.37.196c.045-.52.27-1.006.635-1.37-2.219-.259-4.554-1.138-4.554-5.07a4.022 4.022 0 0 1 1.031-2.75 3.77 3.77 0 0 1 .096-2.713s.839-.275 2.749 1.05a9.26 9.26 0 0 1 5.004 0c1.906-1.325 2.74-1.05 2.74-1.05.37.858.406 1.828.101 2.713a4.017 4.017 0 0 1 1.029 2.75c0 3.939-2.339 4.805-4.564 5.058a2.471 2.471 0 0 1 .679 1.897c0 1.372-.012 2.477-.012 2.814 0 .272.18.592.687.492a10.05 10.05 0 0 0 5.388-4.421 10.473 10.473 0 0 0 1.313-6.948 10.32 10.32 0 0 0-3.39-6.165A9.847 9.847 0 0 0 12.007 2Z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
  {
    url: "https://www.instagram.com/a.rozaq_u/",
    label: "Instagram",
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M3 8a5 5 0 0 1 5-5h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8Zm5-3a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H8Zm7.597 2.214a1 1 0 0 1 1-1h.01a1 1 0 1 1 0 2h-.01a1 1 0 0 1-1-1ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm-5 3a5 5 0 1 1 10 0 5 5 0 0 1-10 0Z"
          clipRule="evenodd"
        />
      </svg>
    ),
  },
  {
    url: "https://www.linkedin.com/in/ahmadrozaq/",
    label: "LinkedIn",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path
          fillRule="evenodd"
          d="M12.51 8.796v1.697a3.738 3.738 0 0 1 3.288-1.684c3.455 0 4.202 2.16 4.202 4.97V19.5h-3.2v-5.072c0-1.21-.244-2.766-2.128-2.766-1.827 0-2.139 1.317-2.139 2.676V19.5h-3.19V8.796h3.168ZM7.2 6.106a1.61 1.61 0 0 1-.988 1.483 1.595 1.595 0 0 1-1.743-.348A1.607 1.607 0 0 1 5.6 4.5a1.601 1.601 0 0 1 1.6 1.606Z"
          clipRule="evenodd"
        />
        <path d="M7.2 8.809H4V19.5h3.2V8.809Z" />
      </svg>
    ),
  },
];

export default HomeSection;
