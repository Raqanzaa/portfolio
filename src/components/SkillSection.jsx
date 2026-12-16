import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const skillsByCategory = {
  "Frontend & UI": [
    { name: "HTML5", icon: "vscode-icons:file-type-html", level: 95 },
    { name: "CSS3", icon: "vscode-icons:file-type-css", level: 90 },
    { name: "JavaScript", icon: "logos:javascript", level: 90 },
    { name: "TypeScript", icon: "logos:typescript-icon", level: 80 },
    { name: "React", icon: "logos:react", level: 90 },
    { name: "Tailwind CSS", icon: "logos:tailwindcss-icon", level: 95 },
    { name: "Bootstrap", icon: "logos:bootstrap", level: 90 },
    { name: "jQuery", icon: "logos:jquery", level: 90 },
  ],
  "Backend & APIs": [
    { name: "PHP", icon: "logos:php", level: 92 },
    { name: "CodeIgniter 3", icon: "logos:codeigniter-icon", level: 95 },
    { name: "Laravel", icon: "logos:laravel", level: 85 },
    { name: "Node.js", icon: "logos:nodejs-icon", level: 80 },
    { name: "REST / Bridging API", icon: "mdi:api", level: 90 },
  ],
  Databases: [
    { name: "PostgreSQL", icon: "logos:postgresql", level: 92 },
    { name: "MySQL", icon: "logos:mysql", level: 90 },
    { name: "SQLite", icon: "logos:sqlite", level: 75 },
  ],
  "Tools & Platforms": [
    { name: "Git", icon: "logos:git-icon", level: 90 },
    { name: "GitHub", icon: "mdi:github", level: 90 },
    { name: "VS Code", icon: "logos:visual-studio-code", level: 95 },
    { name: "Vite", icon: "logos:vitejs", level: 85 },
    { name: "Laragon", icon: "simple-icons:laragon", level: 90 },
    { name: "Docker", icon: "logos:docker-icon", level: 75 },
    { name: "Postman", icon: "logos:postman-icon", level: 88 },
    { name: "Figma", icon: "logos:figma", level: 75 },
  ],
};

const SkillSection = () => {
  useEffect(() => {
    AOS.init({
      duration: 750,
      easing: "ease-out-cubic",
      once: true,
    });

    const script = document.createElement("script");
    script.src = "https://code.iconify.design/3/3.1.0/iconify.min.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <section id="skills" className="py-20 md:py-28 px-2 sm:px-6 md:px-9">
      <div className="w-full max-w-6xl mx-auto">
        <div className="text-center mb-14" data-aos="fade-down">
          <span className="font-mono-code text-xs uppercase tracking-widest text-teal-400">
            Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">
            My <span className="text-teal-400">Tech Stack</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto mt-3">
            Technologies I use to build modern web applications and enterprise backend systems.
          </p>
        </div>

        <div className="space-y-10">
          {Object.entries(skillsByCategory).map(([category, skills], categoryIndex) => (
            <div key={category} data-aos="fade-up" data-aos-delay={categoryIndex * 80}>
              <div className="flex items-center gap-3 mb-5">
                <h3 className="text-base sm:text-lg font-semibold text-slate-200">{category}</h3>
                <div className="flex-1 h-px bg-white/10" />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {skills.map((tech) => (
                  <div
                    key={tech.name}
                    className="group relative flex flex-col items-center justify-between p-4 rounded-2xl bg-slate-900/70 backdrop-blur-md border border-white/10 hover:border-teal-400/40 hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="flex flex-col items-center my-2">
                      <span className="text-3xl sm:text-4xl mb-2.5 text-slate-200">
                        <span className="iconify" data-icon={tech.icon}></span>
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-center text-slate-200 group-hover:text-teal-300 transition-colors">
                        {tech.name}
                      </span>
                    </div>

                    {/* Subtle proficiency bar */}
                    <div className="w-full mt-2">
                      <div className="flex justify-between text-[10px] font-mono-code text-slate-500 mb-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <span>Proficiency</span>
                        <span className="text-teal-400">{tech.level}%</span>
                      </div>
                      <div className="w-full h-1 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-teal-400 to-cyan-400 transition-all duration-500"
                          style={{ width: `${tech.level}%` }}
                        />
                      </div>
                    </div>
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

export default SkillSection;
