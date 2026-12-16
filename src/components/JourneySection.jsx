import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const journeyData = [
  {
    title: "Experience",
    items: [
      {
        year: "2025 - Present",
        institution: "PT Indo Techno Medic",
        position: "Full-Stack Developer",
        description:
          "Developing and maintaining Hospital Information System (SIMRS) modules using CodeIgniter 3 (HMVC) and PostgreSQL—covering Electronic Medical Records (ERM), BSrE electronic signatures (TTE), BPJS & SatuSehat bridging, and dynamic hospital reporting.",
        badge: "Current",
      },
      {
        year: "1 October 2024 - 1 February 2025",
        institution: "Seven Inc.",
        position: "Frontend Developer | Intern",
        description:
          "Built responsive web applications using Laravel 10 and Tailwind CSS with Vite.js.",
        link: "https://drive.google.com/file/d/1_c8-cgRaW5R-VXD2ylZnQirk9OScNRLN/view?usp=sharing",
      },
      {
        year: "14 August - 31 December 2023",
        institution: "PT Educa Sisfomedia",
        position: "Web Full-Stack Developer | MSIB Studi Independen",
        description:
          "Worked on various portfolio website and online store projects for local clients.",
        link: "https://drive.google.com/file/d/1KD2gtP6Bw4_rkI9l3CShWUcybQ3R4IGL/view?usp=sharing",
      },
    ],
  },
  {
    title: "Education",
    items: [
      {
        year: "2021 - 2025",
        institution: "Universitas Alma Ata",
        position: "Bachelor of Information Systems",
        description:
          "Studied software development, database management, enterprise architecture, and information systems.",
      },
      {
        year: "2018 - 2021",
        institution: "MAN Kota Mojokerto",
        position: "Science Major",
        description:
          "Studied the fundamentals of mathematics, physics, and chemistry.",
      },
    ],
  },
  {
    title: "Certification",
    items: [
      {
        year: "6 May - 15 May 2024",
        institution: "freeCodeCamp.org",
        position: "Responsive Web Design",
        description:
          "Completed a comprehensive certification on responsive web design, covering semantic HTML, modern CSS, and accessibility.",
        link: "https://drive.google.com/file/d/1MCdWJJYNyin9vhQ4GH6GNveKrtHNXwY8/view?usp=sharing",
      },
    ],
  },
];

const JourneySection = () => {
  useEffect(() => {
    AOS.init({
      duration: 750,
      easing: "ease-out-cubic",
      once: true,
    });
  }, []);

  return (
    <section id="journey" className="py-20 md:py-28 px-2 sm:px-6 md:px-9">
      <div className="w-full max-w-6xl mx-auto">
        <div className="text-center mb-14" data-aos="fade-down">
          <span className="font-mono-code text-xs uppercase tracking-widest text-teal-400">
            Background
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
            My <span className="text-teal-400">Journey</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {journeyData.map((section, sectionIndex) => (
            <div
              key={section.title}
              data-aos="fade-up"
              data-aos-delay={sectionIndex * 100}
            >
              <div className="flex items-center gap-2.5 mb-5">
                <span className="h-2.5 w-2.5 rounded-full bg-teal-400 shadow-[0_0_10px_#2dd4bf]" />
                <h3 className="text-lg md:text-xl font-bold text-white">
                  {section.title}
                </h3>
              </div>

              <div className="relative pl-5 border-l border-white/10 space-y-5">
                {section.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="relative rounded-2xl p-5 bg-slate-900/70 backdrop-blur-md border border-white/10 hover:border-teal-400/35 transition-all duration-300"
                  >
                    {/* Timeline dot */}
                    <span className="absolute -left-[25px] top-6 h-2.5 w-2.5 rounded-full bg-slate-950 border-2 border-teal-400" />

                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="font-mono-code text-[11px] text-teal-300">
                        {item.year}
                      </span>
                      {item.badge && (
                        <span className="text-[10px] font-mono-code px-2 py-0.5 rounded-full bg-teal-400/15 text-teal-300 border border-teal-400/30">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    <h4 className="font-bold text-white text-base">
                      {item.institution}
                    </h4>
                    <div className="text-xs sm:text-sm font-medium text-cyan-300/90 mb-2">
                      {item.position}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {item.description}
                    </p>

                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 mt-3 text-xs font-medium text-teal-400 hover:text-teal-300 transition-colors"
                      >
                        View Certificate
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JourneySection;
